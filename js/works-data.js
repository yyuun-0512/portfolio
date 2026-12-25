/* 작업 목록 (Figma LIST 468:1915 순서) — WORK 페이지와 프로젝트 페이지가 함께 사용
   사진이 생기면 img: 'assets/work/01.jpg' 처럼 경로를 추가하세요 (WORK 카드 사진)
   cover: 프로젝트 페이지 첫 화면 사진(920×532) · detail: 첫 화면 아래 이미지 묶음 [[파일, 설명], ...]
   (Figma "PROJECT 상세" 파일의 moa 섹션 순서: cover → m1–m3 → m4–m7) */
const MOA = 'assets/work/moa/';
const VERSO = 'assets/work/verso/';   // Figma "PROJECT 상세" verso 섹션: v_cover → v1–v4 → v5–v10 (v6만 높이 574)
const COFFEE = 'assets/work/coffee/';   // Figma "PROJECT 상세" hand drip coffee 섹션(72:148): h_TN → h1–h3 → h4–h6
const KURLY = 'assets/work/kurly/';   // 같은 파일 kurly 섹션(93:7938): k1 → cover, 나머지 위→아래 k2–k13 (k12 폰 화면 영상: Desktop 화면 기록 10.34.46 → fx/k12-ui.mp4)
const EMORA = 'assets/work/emora/';   // 같은 파일 emora 섹션(92:4224): em1 → cover, 나머지 위→아래 e2–e15 (e6 Features · e10 Watch face: 원본 사이트 emora2026.github.io 의 자동 전환을 녹화해 프레임에 맞춘 영상 / e8 로고 · e14 Archive: 원본 영상)
const TYPE = 'assets/work/type/';   // 같은 파일 '서체꼴 이야기' 페이지 안상수체 섹션(186:2299): 섬네일(194:2429) → cover, h1 → an2–an5, 타이포그래피 에세이
const TRACING = 'assets/work/tracing/';   // Figma "VERSO — Flower Carrier Dieline" 파일 tracing 섹션(82:13326): 첫 프레임 → cover, 나머지 위→아래 e1–e18
window.WORKS = [
  { no: '01', year: '2026', cat: 'UI/UX',    title: '새로운 소설형 적금의 시작, MOA',
    cover: MOA + 'cover.jpg',
    // ↓ 임시 예시 (레이아웃 확인용) — 실제 내용으로 바꿔 주세요. 한 줄 = 화면의 한 줄
    info: {
      ko: ['MOA는 혼자 하던 적금을', '함께하는 경험으로 바꾸는', '소셜형 적금 서비스입니다.', '친구의 응원과 랭킹으로', '저축을 꾸준히 이어 가도록 돕습니다.'],
      en: ['MOA turns solo saving into a shared', 'experience. With cheers and rankings', 'from friends, it helps you keep saving.'],
      rows: [['Terms', 'MAR–JUN, 2026'], ['Type', 'UX/UI Service'], ['Tools', 'Figma, After Effects'], ['Format', 'Team Project (3)'], ['Contribution', 'UX Research, UI Design, App Icon']]
    },
    note: ['혼자서는 쉽게 멈추는 저축을', '누군가와 함께라면 이어 갈 수 있을까', '하는 질문에서 시작했습니다.'],
    detail: [
      [[MOA + 'm1.jpg', '데스크 리서치 — 2030 세대의 저축 경험 변화'], [MOA + 'm2.jpg', 'MOA 앱 아이콘'], [MOA + 'm3.jpg', 'MOA 로고와 컬러 시스템', 0, { draw: true }]],
      [[MOA + 'm4.jpg', '마음에 드는 적금은 스크랩'], [MOA + 'm5.jpg', '응원금을 통한 관계 기반 동기 부여'], [MOA + 'm6.jpg', '소셜 랭킹 · 소셜 적금 화면'], [MOA + 'm7.jpg', 'MOA 앱 화면 목업']]
    ] },
  { no: '02', year: '2026', cat: 'UI/UX',    title: '매일을 나답게 더 좋은 취향의 발견, 뷰티 컬리',
    cover: KURLY + 'cover.jpg',
    detail: [
      [[KURLY + 'k2.jpg', '뷰티 컬리 소개 — Every day, more you'],
        [KURLY + 'k3.jpg', '뷰티 시장 배경 — 70개 · 2.3조 · 6.6조'],
        [KURLY + 'k4.jpg', 'Problem — 복잡하고 분산된 큐레이션'],
        [KURLY + 'k5.jpg', 'Design Keywords — For me · Unified · Simple'],
        [KURLY + 'k6.jpg', 'Persona — 이다연'],
        [KURLY + 'k7.jpg', 'Color · Typography — Beauty Kurly Purple, Pretendard'],
        [KURLY + 'k8.jpg', '아이콘 시스템', 0, { seq: { box: [91.5, 131.5, 291, 291], n: 7, hold: .1, fade: 1.022, bg: '#701996' } }],
        [KURLY + 'k8b.jpg', 'UI 컴포넌트 — 상품 카드 · 큐레이션 · 탭 바']],
      [[KURLY + 'k9.jpg', '와이어프레임'],
        [KURLY + 'k10.jpg', 'FOR ME 화면 목업'],
        [KURLY + 'k11.jpg', '데일리 메이크업 STEP', 0, { toggle: { box: [147.586, 253.02, 165, 162], px: [330, 324], radius: '0 0 2.9% 2.9% / 0 0 2.96% 2.96%', a: 1.5, ab: 1.022, b: 1.5, ba: 1.022,
          parts: [['k11-patch.png', 0, 0, 330, 324, 'still'], ['k11-move.png', 58, 69, 272, 194, 'move', 57.5], ['k11-out.png', 58, 0, 272, 69, 'out'], ['k11-in.png', 0, 0, 330, 129, 'in']] } }],
        [KURLY + 'k12.jpg', '뷰티 컬리 홈 화면', 0, { video: [362.35, 56.69, 192.32, 418.66, 24], over: [351.78, 49, 214.89, 434.1] }],
        [KURLY + 'k13.jpg', '뷰티 컬리 앱 화면 목업']]
    ] },
  { no: '03', year: '2026', cat: 'UI/UX',    title: '마음을 알아채는 순간, EMORA',
    cover: EMORA + 'cover.jpg',
    detail: [
      [[EMORA + 'e2.jpg', 'Overview — 복잡한 마음을 알아차리고, 감정과 행동 사이에 틈을 만듭니다'],
        [EMORA + 'e3.jpg', 'Background — 여러 감정이 함께하는 우리의 일상'],
        [EMORA + 'e4.jpg', '감정에 머무르지 않고 충동 행동으로 이어지는 순간'],
        [EMORA + 'e5.jpg', 'Persona — 윤서아'],
        [EMORA + 'e6.jpg', 'Features — 생체 신호의 변화를 감지하는 감지 단계', 0, { video: [44, 180, 841, 310, 0] }],
        [EMORA + 'e7.jpg', 'Strategy — Watch · Mobile · User 흐름']],
      [[EMORA + 'e8.jpg', 'Brand — emora 로고', 0, { video: [44, 184, 406, 303, 0] }],
        [EMORA + 'e9.jpg', 'Color — emora 컬러 시스템', 0, { swatch: { text: [44, 184, 831, 26], boxes: [
          { box: [44, 184, 406, 303], r: 17.17, solid: '#09d5c7', rows: [[184, 43.7, '#07a095'], [227.69, 42.98, '#07aa9f'], [270.67, 43.7, '#08c0b3'], [314.37, 42.26, '#09d5c7'], [356.63, 43.7, '#b3f2ee'], [400.24, 42.98, '#daf9f7'], [443.31, 43.7, '#e6fbf9']] },
          { box: [469, 184, 406, 303], r: 17.17, solid: '#52f882', rows: [[184, 43.7, '#24d457'], [227.69, 42.98, '#2deb64'], [270.67, 43.7, '#52f882'], [314.37, 42.26, '#8cfbac'], [356.63, 43.7, '#bfffd1'], [400.24, 43.7, '#e0ffe9'], [443.62, 43.7, '#eafff0']] }] } }],
        [EMORA + 'e10.jpg', 'Watch face — 생체신호로 구분되는 네 가지 감정 상태', 0, { video: [180, 244, 700, 247, 0] }],
        [EMORA + 'e11.jpg', '마음을 알아채고, 나만의 회복으로'],
        [EMORA + 'e12.jpg', 'Check — Sensing · Check · Result'],
        [EMORA + 'e13.jpg', 'Care — 케어 화면'],
        [EMORA + 'e14.jpg', 'Archive — 감정 기록 화면', 0, { video: [328, 45, 203.3, 442, 10] }],
        [EMORA + 'e15.jpg', 'emora UI 컴포넌트']]
    ] },
  { no: '04', year: '2026', cat: 'UI/UX',    title: '매일을 쉽게 나답게, Trac:ing',
    cover: TRACING + 'cover.jpg',
    detail: [
      [[TRACING + 'e1.jpg', 'PROJECT APPROACH — 출근 준비 시간과 피부 관리'],
        [TRACING + 'e2.jpg', '출근 준비 시간에 맞춘 화장 단계'],
        [TRACING + 'e3.jpg', '페르소나 — 한지우, 34세'],
        [TRACING + 'e4.jpg', 'Trac:ing 로고', 0, { draw: true }],
        [TRACING + 'e5.jpg', 'DESIGN MOTIF — 겹쳐지는 순간, 피부의 변화'],
        [TRACING + 'e6.jpg', 'COLOR SYSTEM — 맑고 선명한 블루'],
        [TRACING + 'e7.jpg', 'EVERY DAY EFFORTLESSLY YOU']],
      [[TRACING + 'e8.jpg', '아침 루틴 — 미러 화면', 0, { fx: ['bg', 'dial', 'title', 'ui', 'side'], video: [70, 241, 465, 263.5, 7] }],
        [TRACING + 'e9.jpg', '관심 지표 — 수분 · 유분', 0, { fx: ['bg', 'ui', 'side'] }],
        [TRACING + 'e10.jpg', '메이크업 기록', 0, { fx: ['ui', 'side'], bg: '#f3f7fc' }],
        [TRACING + 'e11.jpg', '시간대별 피부 기록', 0, { fx: ['dial', 'title', 'ui', 'side'], bg: '#f3f7fc' }],
        [TRACING + 'e12.jpg', 'Product Insight — 내 피부에 맞춰가는 제품 관리', 0, { fx: ['ui', 'side'], bg: '#f3f7fc' }],
        [TRACING + 'e13.jpg', 'Scan Ready — 하루의 끝, 피부를 살피는 시간', 0, { fx: ['dial', 'title', 'ui', 'side'], video: [70, 241, 465, 263.5, 7], bg: '#EEF4FB' }],
        [TRACING + 'e14.jpg', 'Personalized Care — 내 피부에 맞춘 관리 루틴', 0, { fx: ['bg', 'ui', 'side'], video: [385, 241, 465, 263.5, 7] }],
        [TRACING + 'e15.jpg', 'Skin Tracking — 기록으로 알아가는 나의 피부', 0, { fx: ['bg', 'ui', 'side'], video: [70, 175, 465, 263.5, 7] }],
        [TRACING + 'e16.jpg', 'Connected Routine — 나의 일상에 맞춰가는 뷰티 루틴', 0, { fx: ['bg', 'ui', 'side'] }],
        [TRACING + 'e17.jpg', '미러와 모바일 연동', 0, { video: [589, 181, 201.5, 189, 12] }],
        [TRACING + 'e18.jpg', '부위별 피부 고민 단계', 0, { video: [537, 370, 305.5, 62, 15] }]]
    ] },
  { no: '05', year: '2026', cat: 'BRANDING', title: '차와 제주가 선사하는 삶의 아름다움, 오셜록' },
  { no: '06', year: '2026', cat: 'BRANDING', title: 'SAY IT WITHOUT WORDS, VERSO',
    cover: VERSO + 'cover.jpg',
    detail: [
      [[VERSO + 'v1.jpg', 'VERSO 브랜드 소개 — 꽃이 지닌 말 없는 언어'], [VERSO + 'v2.jpg', '브랜드 핵심 가치 — MEANING · CURATION · EXPRESSION'], [VERSO + 'v3.jpg', '디자인 확장 — Duality · Unspoken · Expression', 0, { draw: true }], [VERSO + 'v4.jpg', 'SAY IT WITHOUT WORDS 로고']],
      [[VERSO + 'v5.jpg', 'VERSO 심볼과 로고타입 그리드'], [VERSO + 'v6.jpg', '심볼 패턴', 574], [VERSO + 'v7.jpg', '컬러 시스템 #A79BC8 · #EEE3A5 · #F8F7F4'], [VERSO + 'v8.jpg', '명함과 포장지 목업'], [VERSO + 'v9.jpg', '쇼핑백 패키지'], [VERSO + 'v10.jpg', '쇼핑백 거리 목업']]
    ] },
  { no: '07', year: '2026', cat: 'GRAPHIC',  title: '안상수체 2012, 네모틀 밖의 이야기',
    cover: TYPE + 'cover.jpg',
    detail: [
      [[TYPE + 'h1.jpg', 'Beyond the Square — 안상수체 2012 타이포그래피 에세이'], [TYPE + 'an2.jpg', '안상수체 2012 — AGAhnSangSoo2012']],
      [[TYPE + 'an3.jpg', '굵기 변화 — 틀을 벗어나, 글자 본연의 모습으로'], [TYPE + 'an4.jpg', '자소의 구조와 비례 — 서로 다른 형태, 하나의 리듬'], [TYPE + 'an5.jpg', '탈네모틀 — 자간 행간 사이사이']]
    ] },
  { no: '08', year: '2026', cat: 'GRAPHIC',  title: 'HAND DRIP COFFEE 아이콘 디자인',
    cover: COFFEE + 'cover.jpg',
    detail: [
      [[COFFEE + 'h1.jpg', '핸드드립 커피가 한 방울씩 떨어지는 순간에서 받은 영감'], [COFFEE + 'h2.jpg', 'VISUAL TRANSLATION — 추출의 간격과 리듬을 선과 여백으로'], [COFFEE + 'h3.jpg', '아이콘 규칙 — Corner & line gap · Line interval']],
      [[COFFEE + 'h4.jpg', 'Grinder · Dripper · Kettle 아이콘', 0, { draw: true }], [COFFEE + 'h5.jpg', '핸드드립 도구 아이콘 세트'], [COFFEE + 'h6.mp4', 'How to make drip coffee — Scoop · Grind · Transfer → Pour · Brew · Serve', 0, { steps: { steps: ['h6-overlay.png', 'h7-overlay.png'], hold: 2.6, fade: 0.9, keep: [70, 34] } }]]
    ] }
];
