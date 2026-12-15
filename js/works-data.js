/* 작업 목록 (Figma LIST 468:1915 순서) — WORK 페이지와 프로젝트 페이지가 함께 사용
   사진이 생기면 img: 'assets/work/01.jpg' 처럼 경로를 추가하세요 (WORK 카드 사진)
   cover: 프로젝트 페이지 첫 화면 사진(920×532) · detail: 첫 화면 아래 이미지 묶음 [[파일, 설명], ...]
   (Figma "PROJECT 상세" 파일의 moa 섹션 순서: cover → m1–m3 → m4–m7) */
const MOA = 'assets/work/moa/';
const VERSO = 'assets/work/verso/';   // Figma "PROJECT 상세" verso 섹션: v_cover → v1–v4 → v5–v10 (v6만 높이 574)
const COFFEE = 'assets/work/coffee/';   // Figma "PROJECT 상세" hand drip coffee 섹션(72:148): h_TN → h1–h3 → h4–h6
window.WORKS = [
  { no: '01', year: '2026', cat: 'UI/UX',    title: '새로운 소설형 적금의 시작, MOA',
    cover: MOA + 'cover.jpg',
    detail: [
      [[MOA + 'm1.jpg', '데스크 리서치 — 2030 세대의 저축 경험 변화'], [MOA + 'm2.jpg', 'MOA 앱 아이콘'], [MOA + 'm3.jpg', 'MOA 로고와 컬러 시스템']],
      [[MOA + 'm4.jpg', '마음에 드는 적금은 스크랩'], [MOA + 'm5.jpg', '응원금을 통한 관계 기반 동기 부여'], [MOA + 'm6.jpg', '소셜 랭킹 · 소셜 적금 화면'], [MOA + 'm7.jpg', 'MOA 앱 화면 목업']]
    ] },
  { no: '02', year: '2026', cat: 'UI/UX',    title: '매일을 나답게 더 좋은 취향의 발견, 뷰티 컬리' },
  { no: '03', year: '2026', cat: 'UI/UX',    title: '차와 제주가 선사하는 삶의 아름다움, 오셜록' },
  { no: '04', year: '2026', cat: 'UI/UX',    title: '마음을 알아채는 순간, EMORA' },
  { no: '05', year: '2026', cat: 'UI/UX',    title: '매일을 쉽게 나답게, Trac:ing' },
  { no: '06', year: '2026', cat: 'BRANDING', title: '차와 제주가 선사하는 삶의 아름다움, 오셜록' },
  { no: '07', year: '2026', cat: 'BRANDING', title: 'SAY IT WITHOUT WORDS, VERSO',
    cover: VERSO + 'cover.jpg',
    detail: [
      [[VERSO + 'v1.jpg', 'VERSO 브랜드 소개 — 꽃이 지닌 말 없는 언어'], [VERSO + 'v2.jpg', '브랜드 핵심 가치 — MEANING · CURATION · EXPRESSION'], [VERSO + 'v3.jpg', '디자인 확장 — Duality · Unspoken · Expression'], [VERSO + 'v4.jpg', 'SAY IT WITHOUT WORDS 로고']],
      [[VERSO + 'v5.jpg', 'VERSO 심볼과 로고타입 그리드'], [VERSO + 'v6.jpg', '심볼 패턴', 574], [VERSO + 'v7.jpg', '컬러 시스템 #A79BC8 · #EEE3A5 · #F8F7F4'], [VERSO + 'v8.jpg', '명함과 포장지 목업'], [VERSO + 'v9.jpg', '쇼핑백 패키지'], [VERSO + 'v10.jpg', '쇼핑백 거리 목업']]
    ] },
  { no: '08', year: '2026', cat: 'WEB',      title: '서체꼴 이야기, 자간 행간 사이사이' },
  { no: '09', year: '2026', cat: 'GRAPHIC',  title: 'HAND DRIP COFFEE 아이콘 디자인',
    cover: COFFEE + 'cover.jpg',
    detail: [
      [[COFFEE + 'h1.jpg', '핸드드립 커피가 한 방울씩 떨어지는 순간에서 받은 영감'], [COFFEE + 'h2.jpg', 'VISUAL TRANSLATION — 추출의 간격과 리듬을 선과 여백으로'], [COFFEE + 'h3.jpg', '아이콘 규칙 — Corner & line gap · Line interval']],
      [[COFFEE + 'h4.jpg', 'Grinder · Dripper · Kettle 아이콘'], [COFFEE + 'h5.jpg', '핸드드립 도구 아이콘 세트'], [COFFEE + 'h6.mp4', 'How to make drip coffee — 아이콘으로 보는 추출 순서']]
    ] },
  { no: '10', year: '2026', cat: 'GRAPHIC',  title: '서울 역사 박물관 엽서 디자인' }
];
