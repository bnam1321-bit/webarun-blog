import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { buildUserPrompt, SYSTEM_PROMPT, validateOutput, sanitizeContent } from '@/lib/prompts';
import { getNextUnpublishedTopic } from '@/lib/topics';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function GET(request: Request) {
  try {
    // 1. Vercel Cron 보안 검증
    const authHeader = request.headers.get('authorization');
    const cronSecret = process.env.CRON_SECRET;

    // 로컬 환경(development)이 아니고 CRON_SECRET이 정의되어 있을 때만 검증을 강제
    if (process.env.NODE_ENV === 'production' && cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return new Response('Unauthorized', { status: 401 });
    }

    // 2. 환경 변수 추출
    const githubToken = process.env.GITHUB_TOKEN;
    const googleApiKey = process.env.GOOGLE_API_KEY;

    if (!githubToken) {
      return NextResponse.json({ error: 'GITHUB_TOKEN 환경 변수가 누락되었습니다.' }, { status: 500 });
    }
    if (!googleApiKey) {
      return NextResponse.json({ error: 'GOOGLE_API_KEY 환경 변수가 누락되었습니다.' }, { status: 500 });
    }

    const owner = process.env.GITHUB_OWNER || 'bnam1321-bit';
    const repo = process.env.GITHUB_REPO || 'webarun-blog';

    // 3. GitHub API로 기존 posts 파일 목록 확인 (중복 주제 발행 원천 차단)
    let existingFileNames: string[] = [];
    const listUrl = `https://api.github.com/repos/${owner}/${repo}/contents/content/posts`;

    const listRes = await fetch(listUrl, {
      method: 'GET',
      headers: {
        'Authorization': `token ${githubToken}`,
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'webarun-blog-scheduler',
      },
      next: { revalidate: 0 }, // 캐시 방지
    });

    if (listRes.ok) {
      const files = await listRes.json();
      if (Array.isArray(files)) {
        existingFileNames = files
          .filter((f: any) => f.name.endsWith('.md') && f.type === 'file')
          .map((f: any) => String(f.name));
      }
    } else if (listRes.status !== 404) {
      const errText = await listRes.text();
      return NextResponse.json(
        {
          error: `GitHub 글 목록 조회 실패 (상태: ${listRes.status})`,
          details: errText,
        },
        { status: 500 }
      );
    }

    // 4. 아직 발행되지 않은 다음 신규 주제 1건 선정 (중복 방지)
    const activeTopic = getNextUnpublishedTopic(existingFileNames);
    if (!activeTopic) {
      console.log('[Auto-Post] TOPIC_POOL의 모든 신규 주제가 이미 발행되었습니다. 중복 방지를 위해 종료합니다.');
      return NextResponse.json({
        success: true,
        skipped: true,
        message: '예정된 모든 신규 주제가 이미 발행 완료되어 중복 방지를 위해 발행을 건너뛰었습니다.',
      });
    }

    const { slug: fixedSlug, cluster, targetKeyword, topic, extraContext = '' } = activeTopic;

    // 5. Gemini API를 활용한 건강정보 본문 자동생성 (최대 2회 재시도)
    const genAI = new GoogleGenerativeAI(googleApiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 10000,
      },
    });

    const userPrompt = buildUserPrompt({ topic, targetKeyword, cluster, extraContext });
    const fullPrompt = `${SYSTEM_PROMPT}\n\n${userPrompt}`;

    let content = '';
    let validationPassed = false;
    let lastIssues: string[] = [];
    const MAX_RETRIES = 2;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      try {
        console.log(`[Auto-Post] 주 1회 신규 글 작성 시도 중 (${attempt}/${MAX_RETRIES}): ${topic}`);
        const genResult = await model.generateContent(fullPrompt);
        const rawContent = genResult.response.text();

        // 1차 자동 순화 (금지어, 닫힘 백틱 누락, 불필요 주석 교정)
        const cleanedContent = sanitizeContent(rawContent);

        // 유효성 검증
        const validation = validateOutput(cleanedContent);
        if (validation.passed) {
          content = cleanedContent;
          validationPassed = true;
          console.log('[Auto-Post] 검증 통과!');
          break;
        } else {
          lastIssues = validation.issues;
          console.warn(`[Auto-Post] 검증 실패 (시도 ${attempt}/${MAX_RETRIES}):`, validation.issues);
        }
      } catch (err: any) {
        console.error(`[Auto-Post] Gemini 호출 에러 (시도 ${attempt}/${MAX_RETRIES}):`, err.message);
      }
    }

    if (!validationPassed || !content) {
      console.warn('[Auto-Post] 최대 재시도 횟수 초과, 검증 불통과로 저장하지 않습니다.', lastIssues);
      return NextResponse.json({
        success: false,
        message: '검증 불통과(최대 재시도 초과)로 포스트를 저장하지 않았습니다.',
        topic,
        issues: lastIssues,
      });
    }

    // 6. 메타데이터 파싱 (h1, seo_title, meta_description) + 결정론적 고정 슬러그 사용
    const slug = fixedSlug
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    let h1 = topic;
    const h1Match = content.match(/"?h1"?\s*:\s*"?([^"\n\r]+)"?/i);
    if (h1Match) {
      h1 = h1Match[1].trim().replace(/['",]+$/g, '').replace(/^['"]+/g, '');
    }

    let seoTitle = h1;
    const seoTitleMatch = content.match(/"?seo_title"?\s*:\s*"?([^"\n\r]+)"?/i);
    if (seoTitleMatch) {
      seoTitle = seoTitleMatch[1]
        .trim()
        .replace(/['",]+$/g, '')
        .replace(/^['"]+/g, '')
        .replace(/\s*[|｜:]\s*위바른내과(?:의원)?\s*$/, '')
        .trim();
    }

    let description = '';
    const descMatch = content.match(/"?meta_description"?\s*:\s*"?([^"\n\r]+)"?/i);
    if (descMatch) {
      description = descMatch[1].trim().replace(/['",]+$/g, '').replace(/^['"]+/g, '');
    }

    // 7. frontmatter 조립 (JSON 이스케이프 안전 처리)
    const today = new Date().toISOString().split('T')[0];
    const esc = (s: string) => s.replace(/"/g, '\\"');
    const frontmatter = `---
title: "${esc(h1)}"
date: "${today}"
description: "${esc(description)}"
tags: ["${esc(cluster)}", "${esc(targetKeyword)}"]
author: "위바른내과의원"
coverImage: ""
published: "${today}"
modified: "${today}"
targetKeyword: "${esc(targetKeyword)}"
cluster: "${esc(cluster)}"
seoTitle: "${esc(seoTitle)}"
metaDescription: "${esc(description)}"
---

${content}
`;

    // 8. GitHub API를 통해 신규 파일 커밋 & 푸시
    const commitFilename = `${today}-${slug}.md`;
    const uploadUrl = `https://api.github.com/repos/${owner}/${repo}/contents/content/posts/${commitFilename}`;
    const base64Content = Buffer.from(frontmatter, 'utf-8').toString('base64');

    const uploadRes = await fetch(uploadUrl, {
      method: 'PUT',
      headers: {
        'Authorization': `token ${githubToken}`,
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
        'User-Agent': 'webarun-blog-scheduler',
      },
      body: JSON.stringify({
        message: `chore: [Auto-Post] ${h1}`,
        content: base64Content,
        branch: 'main',
      }),
    });

    if (!uploadRes.ok) {
      const uploadErr = await uploadRes.text();
      return NextResponse.json(
        {
          error: `GitHub 글 업로드 실패 (상태: ${uploadRes.status})`,
          details: uploadErr,
        },
        { status: 500 }
      );
    }

    const uploadData = await uploadRes.json();

    return NextResponse.json({
      success: true,
      message: `🎉 주 1회 자동 포스팅 발행 성공! (${commitFilename})`,
      topic: h1,
      cluster,
      targetKeyword,
      commitSha: uploadData.commit?.sha,
    });
  } catch (error: any) {
    console.error('Cron Auto Post Error:', error);
    return NextResponse.json(
      {
        error: '자동 포스팅 실행 중 예상치 못한 치명적인 오류가 발생했습니다.',
        details: error.message,
      },
      { status: 500 }
    );
  }
}
