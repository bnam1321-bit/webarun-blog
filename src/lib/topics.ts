export interface TopicItem {
  slug: string;
  cluster: string;
  targetKeyword: string;
  topic: string;
  extraContext?: string;
}

/**
 * 기존에 이미 발행된 22개 대표 주제와 겹치지 않는 주 1회 신규 발행 전용 주제 풀 (총 16주 분량)
 * - 최우선 순위: 위바른내과의원의 핵심 차별점인 '원내 저선량 CT(Canon Aquilion TSX-037A) 보유' 및 미충족 GEO 주제
 * - 모든 항목에 고유 slug를 부여하여 이미 발행된 주제는 절대 중복 발행되지 않도록 차단
 */
export const TOPIC_POOL: TopicItem[] = [
  // 1~4주차: 원내 저선량 CT 차별점 & 영상·정밀검진 핵심 공백 주제
  {
    slug: 'geomdan-low-dose-chest-ct-lung-cancer-screening',
    cluster: '영상·검사 클리닉',
    targetKeyword: '검단 저선량 CT',
    topic: '검단 저선량 흉부 CT 폐암 검진과 폐결절 정밀 확인, 내과 원내 CT 촬영의 장점',
    extraContext:
      '위바른내과의원의 핵심 차별점인 Canon Aquilion TSX-037A 저선량 멀티슬라이스 CT 원내 보유 사실을 중심에 두고, 가슴 X-ray 약 3회 수준의 낮은 피폭량으로 폐결절·폐암 조기 검진 및 만성 기침·흉부 이상 소견을 상급병원 대기 없이 원내에서 신속히 촬영·판독할 수 있음을 자연스럽게 설명하십시오.',
  },
  {
    slug: 'geomdan-abdominal-ct-vs-ultrasound-diagnosis',
    cluster: '영상·검사 클리닉',
    targetKeyword: '검단 복부초음파',
    topic: '검단 복부초음파와 원내 복부 CT, 간·담낭·췌장 증상에 따라 어떻게 함께 검사하나요?',
    extraContext:
      'GE LOGIQ P9 정밀 복부초음파로 간·담낭·담도·신장을 1차 확인하고, 초음파로 보기 어려운 췌장 미부나 깊은 복부 병변·이상 소견이 의심될 때 원내에 보유한 Canon Aquilion TSX-037A CT로 바로 정밀 연계 촬영이 가능하다는 본원만의 강점을 환자 눈높이로 설명하십시오.',
  },
  {
    slug: 'geomdan-thyroid-ultrasound-nodule-clinic',
    cluster: '영상·검사 클리닉',
    targetKeyword: '검단 갑상선 초음파',
    topic: '갑상선 결절·목 이물감과 피로감, 검단 갑상선 초음파 및 갑상선 기능 혈액검사 안내',
    extraContext:
      'GE LOGIQ P9 고해상도 초음파를 이용한 갑상선 결절·낭종·염증 정밀 평가와 갑상선 호르몬(TSH, Free T4) 혈액검사 병행의 중요성, 결절 크기별 추적 주기를 알기 쉽게 안내하십시오.',
  },
  {
    slug: 'geomdan-abdominal-ct-gallstone-kidney-stone-check',
    cluster: '영상·검사 클리닉',
    targetKeyword: '검단 복부 CT',
    topic: '갑작스러운 복통·옆구리 통증, 담석·요로결석·충수염 감별을 위한 내과 원내 복부 CT 검사',
    extraContext:
      '급성·만성 복통이나 옆구리 통증 시 엑스레이·초음파만으로 확인이 어려운 요로결석, 췌장염, 게실염, 충수염 등을 원내 Canon Aquilion TSX-037A CT 장비로 신속하게 감별할 수 있는 장점을 과장 없이 사실 위주로 설명하십시오.',
  },

  // 5~8주차: 심혈관·골밀도·만성질환 정밀검사 클리닉
  {
    slug: 'geomdan-echocardiogram-chest-pain-shortness-of-breath',
    cluster: '영상·검사 클리닉',
    targetKeyword: '검단 심장초음파',
    topic: '계단 오를 때 숨참과 가슴 답답함, 검단 심장초음파와 24시간 홀터검사로 확인하는 심장 건강',
    extraContext:
      'GE LOGIQ P9 초음파를 이용한 심장초음파(심장 판막·심실 수축 기능 평가)와 24시간 심전도 홀터검사의 역할 차이, 고혈압·당뇨·흉통 환자에서 심장초음파가 필요한 경우를 안내하십시오.',
  },
  {
    slug: 'geomdan-carotid-ultrasound-stroke-prevention',
    cluster: '영상·검사 클리닉',
    targetKeyword: '검단 경동맥 초음파',
    topic: '고혈압·고지혈증 환자의 뇌졸중 예방, 검단 경동맥 초음파 검사 주기와 동맥경화 관리',
    extraContext:
      '경동맥 내중막 두께(IMT)와 경동맥 협착·죽상경화반을 통증 없이 확인하는 GE LOGIQ P9 경동맥 초음파 검사와 고혈압·당뇨·고지혈증 주치의 관리 연계를 설명하십시오.',
  },
  {
    slug: 'geomdan-dexa-bone-density-osteoporosis-test',
    cluster: '영상·검사 클리닉',
    targetKeyword: '검단 골밀도 검사',
    topic: '폐경기 여성과 50대 이상 골다공증 예방, 검단 골밀도 검사(DEXA) T-score 수치 해석과 관리',
    extraContext:
      '본원 보유 Osteopro Grand MINI 전신용 엑스선 골밀도 측정기(DEXA)의 빠른 측정·저선량·고해상도 특징과 T-score 정상·골감소증·골다공증 기준, 국가건강검진 골밀도 적용 연령을 정리하십시오.',
  },
  {
    slug: 'geomdan-hyperlipidemia-cholesterol-management',
    cluster: '만성질환·일반내과',
    targetKeyword: '검단 고지혈증 내과',
    topic: 'LDL 콜레스테롤·중성지방 높을 때, 검단 내과 고지혈증 약물 치료 기준과 혈관 검사 연계',
    extraContext:
      '건강검진에서 이상지질혈증(고지혈증) 소견이 나왔을 때 심혈관 위험도별 스타틴 치료 시작 기준, 약물 복용 시 정기 혈액검사(간수치·근육효소), 경동맥·복부초음파 병행 관리를 설명하십시오.',
  },

  // 9~12주차: 소화기·간담도 심화 (내시경 + 초음파 + 원내 CT 연계)
  {
    slug: 'geomdan-ibs-chronic-diarrhea-colonoscopy',
    cluster: '소화기·내시경 클리닉',
    targetKeyword: '검단 과민성대장증후군',
    topic: '식후 복통과 만성 설사·변비 반복, 과민성대장증후군과 기질적 대장 질환 감별을 위한 대장내시경',
    extraContext:
      '과민성대장증후군 진단 전 염증성 장질환·대장용종·대장암을 배제하기 위한 대장내시경(Olympus CV-260, CO2 송기)의 필요성과 저포드맵 식단·맞춤 약물 진료를 안내하십시오.',
  },
  {
    slug: 'geomdan-hematochezia-colonoscopy-polypectomy',
    cluster: '소화기·내시경 클리닉',
    targetKeyword: '검단 혈변 대장내시경',
    topic: '배변 시 선홍색 피·혈변이 보일 때, 단순 치질로 넘기면 안 되는 이유와 검단 대장내시경 검사',
    extraContext:
      '혈변 색깔(선홍색·암적색·흑색변)에 따른 출혈 부위 감별, 치핵(치질)과 대장용종·대장암의 구별, 소화기내시경 전문의의 대장내시경 및 당일 용종절제술 과정을 설명하십시오.',
  },
  {
    slug: 'geomdan-hepatitis-b-c-liver-ultrasound-ct',
    cluster: '건강검진센터',
    targetKeyword: '검단 간암 검진',
    topic: 'B형·C형 간염 보균자의 6개월 간암 검진 주기, 복부초음파와 원내 간 CT 정밀 추적 관리',
    extraContext:
      '국가 간암 검진(6개월 주기 복부초음파 + AFP 혈액검사)의 중요성과, 초음파에서 간 결절·종괴가 의심될 때 원내 Canon Aquilion CT로 신속하게 정밀 확인을 연계할 수 있는 이점을 설명하십시오.',
  },
  {
    slug: 'geomdan-gallbladder-polyp-gallstone-ultrasound',
    cluster: '영상·검사 클리닉',
    targetKeyword: '검단 담낭용종 초음파',
    topic: '건강검진에서 발견된 담낭용종과 담석증, 크기별 복부초음파 추적 주기와 복부 CT 확인 기준',
    extraContext:
      '담낭용종 5mm 미만·5~9mm·10mm 이상 크기별 추적 관찰 및 수술 고려 기준, GE LOGIQ P9 복부초음파와 필요 시 원내 복부 CT 정밀 평가 연계를 정리하십시오.',
  },

  // 13~16주차: 호흡기 CT · 수면내시경 안전 · 성인 예방접종 · 토요/채용검진
  {
    slug: 'geomdan-chronic-cough-chest-xray-low-dose-ct',
    cluster: '영상·검사 클리닉',
    targetKeyword: '검단 만성기침 CT',
    topic: '감기 후 3주 이상 멈추지 않는 만성 기침, 디지털 흉부 X-ray와 저선량 흉부 CT 감별 진단',
    extraContext:
      '만성 기침의 주요 원인(기관지염, 천식, 역류성식도염, 폐렴, 폐결절 등)과 EXSYS plus 디지털 X-ray 1차 촬영 후 미세 병변 확인이 필요할 때 원내 Canon Aquilion 저선량 흉부 CT로 정밀 감별하는 과정을 안내하십시오.',
  },
  {
    slug: 'geomdan-sedation-endoscopy-safety-monitoring',
    cluster: '소화기·내시경 클리닉',
    targetKeyword: '검단 수면내시경',
    topic: '수면(진정) 위·대장내시경 안전 가이드: 실시간 생체 모니터링, CO2 송기, 회복실 관리 안내',
    extraContext:
      '수면내시경에 대한 막연한 불안감을 줄일 수 있도록 개인별 맞춤 진정 용량, 산소포화도·심전도·혈압 실시간 모니터링, CO2 송기, 1회용 소모품 원칙, 아라역 도보 1~2분 대중교통 귀가 편의성을 설명하십시오.',
  },
  {
    slug: 'geomdan-shingles-pneumococcal-adult-vaccination',
    cluster: '만성질환·일반내과',
    targetKeyword: '검단 대상포진 예방접종',
    topic: '50대·65세 이상 성인 필수 예방접종: 대상포진·폐렴구균 백신 종류와 접종 시기 안내',
    extraContext:
      '대상포진 사백신(재조합 백신)과 생백신의 차이, 65세 이상 무료 폐렴구균 예방접종과 단백결합 백신 안내, 만성질환자(당뇨·고혈압) 접종 전 상담 수칙을 정리하십시오.',
  },
  {
    slug: 'geomdan-employment-saturday-health-checkup',
    cluster: '건강검진센터',
    targetKeyword: '검단 채용검진 토요일 건강검진',
    topic: '검단신도시 아라역 직장인 토요일 건강검진 및 채용검진 준비물, 소요시간과 결과 수령 안내',
    extraContext:
      '평일 내원이 어려운 직장인을 위한 토요일 08:30~13:00(점심시간 없음) 연속 진료, 공무원·일반 채용검진 준비물(신분증·사진·금식), 로뎀타워 5층 한 층 원스톱 동선을 안내하십시오.',
  },
];

/**
 * 이미 content/posts 디렉토리에 존재하는 파일명 목록을 비교하여
 * 아직 발행되지 않은 첫 번째 신규 주제를 반환합니다.
 * 모든 주제가 이미 발행되었다면 null을 반환하여 중복 발행을 원천 차단합니다.
 */
export function getNextUnpublishedTopic(existingFileNames: string[]): TopicItem | null {
  const normalizedFiles = existingFileNames.map((name) => name.toLowerCase());

  for (const item of TOPIC_POOL) {
    const slugLower = item.slug.toLowerCase();
    const alreadyPublished = normalizedFiles.some((fileName) => fileName.includes(slugLower));
    if (!alreadyPublished) {
      return item;
    }
  }

  return null;
}

export function getNextTopic(existingFileCount: number): TopicItem {
  if (TOPIC_POOL.length === 0) {
    throw new Error('주제 풀(TOPIC_POOL)이 비어 있습니다.');
  }
  const index = Math.max(0, existingFileCount) % TOPIC_POOL.length;
  return TOPIC_POOL[index];
}
