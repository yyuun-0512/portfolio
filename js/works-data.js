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
    // 썸네일 아래 정보 (TERMS · TYPE · TOOLS · ROLE) — Figma Section 25(681:7103)
    facts: [['TERMS', 'JUN–NOV, 2026'], ['TYPE', 'UI/UX'], ['TOOLS', 'Figma, Claude, Midjourney'], ['ROLE', 'Icon, UI/UX Design']],
    // 상세: Figma "VERSO — Flower Carrier Dieline" 파일 moa_최종(613:28007, 926×8256)을 그대로 — 4배 이미지 8조각(p1–p8) + Figma 안의 영상 원본.
    // 영상 원본(바탕화면 Kaywon/2026/moa, Figma 영상과 SHA-1 일치): 인터뷰 타이핑(it) · 리스트 선택(ls) · 목표 진행(gp) · 바텀시트 스크롤(bs) · 스크랩 스위치(sc) · 응원 메시지(cm) · 응원 카드 슬라이딩(cc)
    // 이전 m1–m7 구성은 assets/work/moa/ 에 그대로 남아 있음
    detail: [
      [[MOA + 'page/p1.jpg', 'MOA — Background · Desk Research · In-Depth Interview · Design Strategy · Tutorial · Home · Scrap · Cheer · 앱 화면 목업', 0, { page: {
        w: 926, h: 8256, parts: [['p1.jpg', 1032], ['p2.jpg', 1032], ['p3.jpg', 1032], ['p4.jpg', 1032], ['p5.jpg', 1032], ['p6.jpg', 1032], ['p7.jpg', 1032], ['p8.jpg', 1032]],
        // Design Strategy 사진 라벨: 라벨 없는 사진(lbg)으로 덮고 점+글자(lab0–2)를 따로 올려 살짝 떠다니게 함
        floats: [{ bg: ['lbg.jpg', 0, 1805, 463, 536], items: [['lab0.png', 73, 1890, 149, 28, 74.5, 2.5, '#111'], ['lab1.png', 266, 1994, 149, 28, 74.5, 2.5, '#e8736f'], ['lab2.png', 30, 2234, 149, 28, 74.5, 2.5, '#111']] }],
        vids: [['it', 0, 1012, 925, 358], ['ls', 0, 4456, 329, 536], ['gp', 329, 4456, 597, 536], ['bs', 463, 5031, 463, 269], ['sc', 0, 6352, 597, 535],
          ['cm', 0, 7146, 463.5, 536], ['cc', 0, 7721, 926, 535]] } }]]
    ] },
  { no: '02', year: '2026', cat: 'UI/UX',    title: '매일을 나답게 더 좋은 취향의 발견, 뷰티 컬리',
    cover: KURLY + 'cover.jpg',
    // 썸네일 아래 정보 (TERMS · TYPE · TOOLS · ROLE) — Figma Section 23(645:9279)
    facts: [['TERMS', 'APR–MAY, 2026'], ['TYPE', 'UI/UX'], ['TOOLS', 'Figma, Illustrator'], ['ROLE', 'All, Personal Project']],
    // 상세: Figma "VERSO — Flower Carrier Dieline" 파일 Kurly_최종(512:27053, 926×9222)을 그대로 — 4배 이미지 10조각(p1–p10) + Figma 안의 영상 원본.
    // 이전 k2–k13 구성은 assets/work/kurly/ 에 그대로 남아 있음
    detail: [
      [[KURLY + 'page/p1.jpg', '뷰티 컬리 — Background · Beauty Trend · Problem · Pain point · Icon Design · Unified Curation · Light Personalization · Brand/Item Archive · 앱 화면 목업', 0, { page: {
        w: 926, h: 9222, parts: [['p1.jpg', 981], ['p2.jpg', 981], ['p3.jpg', 981], ['p4.jpg', 981], ['p5.jpg', 981], ['p6.jpg', 981], ['p7.jpg', 981], ['p8.jpg', 981], ['p9.jpg', 981], ['p10.jpg', 393]],
        // Figma 안의 영상 원본(바탕화면 Kaywon/2026/kurly): 타이포 모션(ty) · 컬리 모티프(mo) · 뷰티 셀렉션(bs) · 타이포 모션 02(ty2) · SK-II 슬라이딩(sk)
        // 폰 목업(8237): 원래 사이트와 같은 홈 화면 녹화(ui = fx/k12-ui.mp4) 위에 Figma 아이폰 테두리(phone-full.png, 잘리지 않은 원본)
        // Problem 카드 슬라이딩: 01 FRAGMENTATION · 02 FRICTION · 03 INCONSISTENCY가 한 칸씩 왼쪽으로 넘어가며 반복
        cars: [{ box: [1, 1012, 925, 534], bg: '#f6f6f6', imgs: ['cd1.jpg', 'cd2.jpg', 'cd3.jpg'], x0: 84, y: 92, w: 308, h: 350, gap: 376 }],
        // Brand/Item Archive 좋아요 화면: 상품(100) ↔ 브랜드(10) 탭을 눌러 오감 (Figma 533:18174 like_01 → like_02)
        tabs: [{ box: [564.33, 6464.96, 126.31, 273.5], r: 15.44, over: ['phone-full.png', 555.01, 6456.94, 146.21, 291.56], split: 192 / 1094,
          heads: ['lk-ha.png', 'lk-hb.png'], bodies: ['lk-ba.jpg', 'lk-bb.jpg'], bar: { y: 188 / 1094, h: 2 / 1094, x: [0, 252 / 506], w: 253 / 506, c: '#701996' },
          taps: [[0.27, 0.146], [0.73, 0.146]] }],
        vids: [['ty', 0, 2600, 329, 268], ['mo', 0, 3393, 926, 536], ['bs', 463, 4761, 463, 536], ['ty2', 0, 6349, 330, 184], ['sk', 594, 6925, 332, 352],
          ['ui', 399.9, 8242.42, 125.5, 273.21, { r: 15.69, over: ['phone-full.png', 390.01, 8233.36, 146.21, 291.39] }]] } }]]
    ] },
  { no: '03', year: '2026', cat: 'UI/UX',    title: '마음을 알아채는 순간, EMORA',
    cover: EMORA + 'cover.jpg',
    // 썸네일 아래 정보 (TERMS · TYPE · TOOLS · ROLE)
    facts: [['TERMS', 'JUN–NOV, 2026'], ['TYPE', 'UI/UX'], ['TOOLS', 'Figma, Claude, Midjourney'], ['ROLE', 'Planning, UI/UX Design']],
    // 상세: Figma "VERSO — Flower Carrier Dieline" 파일 emora_최종(434:36735, 926×7307)을 그대로 — 2배 이미지를 8조각(p1–p8)으로 잘라 이어 붙이고,
    // Figma 안의 영상 4개(va–vd)를 원래 자리에 겹침. vids = [이름, x, y, w, h] (926×7307 기준). 이전 e1–e15 구성은 assets/work/emora/ 에 그대로 남아 있음
    detail: [
      [[EMORA + 'page/p1.jpg', 'emora — Planning · Identity · Watch Face · Check · Care · Archive · Exhibition', 0, { page: {
        w: 926, h: 7307, parts: [['p1.jpg', 795], ['p2.jpg', 795], ['p3.jpg', 898], ['p4.jpg', 795], ['p5.jpg', 795], ['p6.jpg', 795], ['p7.jpg', 1103], ['p8.jpg', 1331]],
        // 맨 위 01 사진 칸: Figma 'emora 1' 섹션(434:36693)의 01 → 02 → 03 카드가 차례로 부드럽게 바뀌며 반복
        slides: [{ box: [-1, 219, 463, 536], imgs: ['h1.jpg', 'h2.jpg', 'h3.jpg'], hold: 2.8, fade: 1.4 }],
        // Watch Face 줄: Figma Section 6(390:10481) — 기본·긴장 ↔ 유지·고조 카테고리가 바뀌고, 오른쪽 시계 사진도 같이 바뀜 (3초 머묾 · 1.1초 전환, 반복)
        swaps: [{ bg: ['wf-bg.png', -1, 2708, 463, 268], photo: ['wf-b.jpg', 462, 2707, 463, 536], hold: 3, move: 1.1,
          labels: [['wf-k.png', 116, 2765, 187.77, 152, 1, 0], ['wf-m.png', 129, 2805.98, 152, 188, 0, 1], ['wf-n.png', 125, 2846.97, 188, 152, 1, 0], ['wf-i.png', 118, 2887.96, 152, 188, 0, 1]],
          dot: { x: 163.92, d: 5.96, ya: [2778.41, 2860], yb: [2819.4, 2901] } }],
        // Check 줄 왼쪽 워치: Figma Section 8(407:12241) 화면들을 실제 사용 흐름대로 — 맞아요 누름 → 감정 선택(슬픔) → 크기 1·2·3 차례로 채움 → 충동(관계 갈등) → 상황(대인관계) → 처음으로, 반복 — 화면이 옆으로 밀리지 않고 제자리에서 겹쳐 바뀜
        // 단계: [화면 번호, f=제자리에서 서서히 바뀜(밀림 없음), 전환 초, 머무는 초, 누르는 위치[x, y](화면 안 비율)]
        seqs: [{ box: [132, 3656, 191, 233.44], r: 14.04, over: ['ck-bezel.png', 102, 3632, 260, 276],
          imgs: ['ck-c1.jpg', 'ck-c2.jpg', 'ck-c3a.jpg', 'ck-c3b.jpg', 'ck-c40.jpg', 'ck-c41.jpg', 'ck-c42.jpg', 'ck-c43.jpg', 'ck-c5a.jpg', 'ck-c5b.jpg', 'ck-c6a.jpg', 'ck-c6b.jpg'],
          steps: [[0, 'f', 0, 2.2], [1, 'f', 0.4, 0.7, [0.5, 0.66]], [2, 'f', 0.6, 1.0], [3, 'f', 0.4, 1.1, [0.5, 0.5]],
            [4, 'f', 0.6, 0.7, [0.5, 0.85]], [5, 'f', 0.3, 0.25, [0.174, 0.59]], [6, 'f', 0.3, 0.25, [0.335, 0.59]], [7, 'f', 0.3, 1.1, [0.497, 0.59]],
            [8, 'f', 0.6, 1.0, [0.5, 0.85]], [9, 'f', 0.4, 1.1, [0.5, 0.738]], [10, 'f', 0.6, 1.0, [0.5, 0.85]], [11, 'f', 0.4, 1.3, [0.5, 0.569]],
            [0, 'f', 0.6, 2.2, [0.5, 0.85]]] }],
        // Check 줄 오른쪽 휴대폰: Figma pro_check_결과(407:12609, 402×874 전체 화면)를 길게 내보내 화면 안에서 아래로 스크롤 → 추천케어까지 보였다가 다시 위로
        scrolls: [{ box: [616, 3801, 179, 237], img: ['ph-scroll.jpg', 402, 975], top: ['ph-status.png', 62], over: ['ph-bezel.png', 607, 3790, 200, 247], hold: 2.2, down: 2.8, up: 1.8 }],
        vids: [['va', 462, 219, 463, 538], ['vc', 0, 1590, 463, 538], ['vb', 0, 2168, 926, 280], ['vd', 462, 4297, 463, 536],
          // Identity 줄 왼쪽: Figma splash2(434:36727)의 손에 든 폰 스플래시 영상 — 원본 고화질 파일(emora-splash-mockup.mp4, 2242×2806) → sp.mp4, 칸에 맞춰 가운데 기준으로 채움
          ['sp', -1, 1014, 463, 536],
          // Archive: 원본 사이트(emora2026.github.io) 아카이브 화면 영상(assets/akive.mp4) → arc.mp4, 폰 화면 자리 + 기기 테두리 + 6.0초에 주간으로 바뀌는 왼쪽 토글
          ['arc', 535, 5168.79, 185, 402.21, { r: 20.37, over: ['arc-bezel.png', 527, 5157, 201, 427.24],
            toggle: { box: [50, 5210, 227, 33], knob: [1.57, 1.57, 111.93, 29.74], imgs: ['arc-tgA.png', 'arc-tgB.png'], at: 5.5 } }]] } }]]
    ] },
  { no: '04', year: '2026', cat: 'UI/UX',    title: '매일을 쉽게 나답게, Trac:ing',
    cover: TRACING + 'cover.jpg',
    // 썸네일 아래 정보 (TERMS · TYPE · TOOLS · ROLE) — Figma Section 23(645:9279)
    facts: [['TERMS', 'JUN–NOV, 2026'], ['TYPE', 'UI/UX'], ['TOOLS', 'Figma, Claude, Midjourney'], ['ROLE', 'All, Personal Project']],
    // 상세: Figma "VERSO — Flower Carrier Dieline" 파일 Tracing 최종(465:5171, 926×10486)을 그대로 — 3배 이미지 10조각(p1–p10) + Figma 영상·모션.
    // 이전 e1–e18 구성은 assets/work/tracing/ 에 그대로 남아 있음
    detail: [
      [[TRACING + 'page/p1.jpg', 'Trac:ing — Background · Imagery · Logo Type · Motif · Identity · Morning · Make-up · Lunch · Night · Skin Tracking · Connected Routine', 0, { page: {
        w: 926, h: 10486, parts: [['p1.jpg', 1049], ['p2.jpg', 1049], ['p3.jpg', 1049], ['p4.jpg', 1049], ['p5.jpg', 1049], ['p6.jpg', 1049], ['p7.jpg', 1049], ['p8.jpg', 1049], ['p9.jpg', 1049], ['p10.jpg', 1045]],
        // Night Check 거울 화면: 스캔 준비 → 스캔 시작 누름 → 얼굴 위로 스캔선 → 스캔 결과(21:52, Figma 471:11262) → 닫기 누름 → 처음으로, 반복
        //   (원본 사이트 yflora0512.github.io/tracing 의 Scan Ready 흐름 참고) · 화면 안을 누를 때 왼쪽 큰 메뉴 막대의 피부 버튼도 같은 타이밍에 눌림
        seqs: [{ box: [394, 7924, 463, 262.69], r: 9, tw: 0.09, imgs: ['sc-a.jpg', 'sc-b.jpg'],
          scan: [13 / 463, 35 / 262.69, 271 / 463, 216 / 262.69], press: [[163, 7962.2, 33.1]],
          steps: [[0, 'f', 0, 2.2], [0, 's', 0, 2.3, [0.7624, 0.918]], [1, 'f', 0.8, 3.4], [0, 'f', 0.8, 0.1, [0.68, 0.927]]] }],
        // 원형 시간 다이얼 2개 (Morning 08:10 · Night 21:40): 숫자가 원을 따라 한 칸씩 돌고 가운데 시간이 10분씩 바뀜
        dials: [{ box: [635.5, 5081, 180, 268], c: [-34.714, 134.219], r: 161.665, a: 7.385, t: 6.4545, time: '08:10', big: [90.5, 117], range: [-2, 3] },
          { box: [634.5, 8582, 180, 268], c: [-34.714, 134.219], r: 161.665, a: 7.385, t: 6.4545, time: '21:40', big: [93.5, 117], range: [0, 8] }],
        // Lunch Check 수분 그래프 캐러셀(Figma 512:23953): 카드 41 · 38 · 40이 한 칸씩 왼쪽으로 넘어가며 반복
        cars: [{ box: [463, 7261, 463, 268], bg: '#f5f5f5', imgs: ['cr1.png', 'cr2.png', 'cr3.png'], x0: -163.5, y: 49.722, w: 230, h: 168.556, gap: 280 }],
        // 아이덴티티 원 모션 — 원본 사이트와 같은 Scale · Overlap · Intensity 움직임
        motifs: [{ kind: 'scale', cover: [380, 3140, 140, 95], c: [[403.94, 3187.01, 15.94, .3], [469.65, 3187.01, 39.83, .3]] },
          { kind: 'overlap', cover: [538, 3112, 158, 150], c: [[594.83, 3171.91, 41.83, .3, -13.9, -5.7], [638.65, 3171.91, 41.83, .3, 13.9, -5.7], [616.74, 3201.79, 41.83, .3, 0, 12.2]] },
          { kind: 'intensity', cover: [718, 3157, 155, 52], c: [[743.94, 3182.83, 19.94, .2], [795.78, 3182.83, 19.94, .45], [847.61, 3182.83, 19.94, .75]] }],
        // 거울 화면 모션 — 원본 사이트(yflora0512.github.io/tracing)와 같은 레이어 이미지 · 타이밍: 08:10 홈 · 21:53 피부 변화 · 블러셔 진행 바
        mirrors: [{ kind: 'home', box: [66, 5217, 465, 263.82], r: 9.04 }, { kind: 'change', box: [66, 8719, 463, 262.69], r: 9 },
          { kind: 'guide', box: [540.13, 10321.39, 307.34, 62.15], r: 14.45 }],
        // Background 통계 카드(Figma 512:24019) 점 지표: 67.1% · 32분 · 57.2% 만큼 왼쪽부터 하나씩 채워짐
        dots: [{ x0: 85.62, y: 580, v: 6.71, c: ['#3e8ede', '#dde4e8'], bg: '#fff' }, { x0: 371, y: 496, v: 5 + 4 / 12, c: ['#fff', '#b7dafa'], bg: '#80b7ef' }, { x0: 656.69, y: 580.11, v: 5.72, c: ['#3e8ede', '#dde4e8'], bg: '#fff' }],
        // Figma 안의 영상: Identity 줄 플로우 다이어그램(fl, Figma 키프레임 모션 그대로) · Logo Type 드로잉(lg) · 가로 배너(bn)
        vids: [['fl', 463, 1012, 463, 536], ['lg', 463, 1807, 463, 536], ['bn', 0, 2381, 926, 279]] } }]]
    ] },
  { no: '05', year: '2026', cat: 'BRANDING', title: '차와 제주가 선사하는 삶의 아름다움, 오셜록' },
  { no: '06', year: '2026', cat: 'BRANDING', title: 'SAY IT WITHOUT WORDS, VERSO',
    cover: VERSO + 'cover.jpg',
    // 썸네일 아래 정보 (TERMS · TYPE · TOOLS · ROLE) — Figma Section 23(645:9279)
    facts: [['TERMS', 'NOV–DEC, 2026'], ['TYPE', 'BRANDING'], ['TOOLS', 'Figma, Claude, Midjourney'], ['ROLE', 'All, Personal Project']],
    // 상세: Figma moa_최종 수정본(640:8984) — 소개 이미지 → 설명 카드(463×179, 왼쪽/오른쪽 번갈아) → 이미지
    detail: [[
      [VERSO + 'v1.png', 'VERSO 브랜드 소개 — 꽃이 지닌 말 없는 언어'],
      [VERSO + 'card-bg.png', "Core Value — VERSO는 꽃이 지닌 말 없는 언어에서 영감을 받아, 꽃 한 송이에 담긴 숨은 의미를 전하는 플라워 브랜드입니다. 꽃말을 이해하고 그 안에서 메시지를 발견하는 Meaning, 메시지를 가장 잘 전달하는 꽃을 선별하는 Curation, 선택한 꽃을 통해 말하지 않고 마음을 전달하는 Expression을 핵심 가치로 삼아, 보이는 아름다움 너머 말로 다 전하지 못한 마음을 표현합니다.", 0, { card: 'l' }], [VERSO + 'v2.jpg', '브랜드 핵심 가치 — MEANING · CURATION · EXPRESSION'],
      [VERSO + 'card-de.png', "Design Expansion — 브랜드의 핵심 가치를 세 가지 그래픽 형태로 확장했습니다. 두 곡선이 엇갈려 하나를 이루듯 꽃 너머에 존재하는 또 다른 마음을 담은 Duality, 직접적으로 전하지 못한 마음을 괄호 속 여백으로 담아낸 Unspoken, 마음을 대신 전하는 꽃을 형상화한 Expression이 VERSO의 시각 언어가 됩니다. 세 형태는 로고와 패턴, 패키지 전반에 일관되게 쓰입니다.", 0, { card: 'r' }], [VERSO + 'v3.jpg', '디자인 확장 — Duality · Unspoken · Expression', 0, { draw: true }],
      [VERSO + 'card-logo.png', "Logo — Design Expansion의 곡선에서 출발한 심볼과 가늘고 섬세한 로고타입을 그리드 위에서 다듬어, 꽃잎의 우아함과 말 없는 여백을 함께 담았습니다. 심볼은 두 곡선이 맞물려 하나의 꽃을 이루는 형태로, 서로에게 전하는 마음을 상징합니다. ‘SAY IT WITHOUT WORDS’ 슬로건과 함께 쓰여 말로 다 하지 못한 마음을 조용히 전하는 브랜드의 인상을 완성합니다.", 0, { card: 'l' }], [VERSO + 'v4.png', 'SAY IT WITHOUT WORDS 로고'], [VERSO + 'v5.png', 'VERSO 심볼과 로고타입 그리드'],
      [VERSO + 'card-pat.png', "Pattern — 심볼을 일정한 간격과 방향으로 반복해 브랜드 패턴을 만들었습니다. 반복되는 곡선이 꽃잎이 겹겹이 피어나는 듯한 리듬을 만들어, 단독으로 쓰일 때보다 풍성한 인상을 줍니다. 라벤더와 아이보리 두 가지 바탕으로 포장지와 쇼핑백, 패키지 곳곳에 적용되어 꽃을 감싸는 모든 면에서 VERSO를 자연스럽게 알아볼 수 있도록 했습니다.", 0, { card: 'r' }], [VERSO + 'v6.jpg', '심볼 패턴'],
      [VERSO + 'card-col.png', "Color — 꽃의 은은한 빛을 담은 라벤더 #A79BC8을 메인 컬러로 정해 VERSO만의 차분하고 섬세한 분위기를 만들었습니다. 부드러운 옐로 #EEE3A5는 꽃술의 따뜻함을, 아이보리 #F8F7F4는 종이와 여백의 질감을 표현하는 보조 컬러로 사용합니다. 세 가지 색이 함께 어우러져 조용하면서도 다정한, 마음을 건네는 브랜드의 톤을 완성합니다.", 0, { card: 'l' }], [VERSO + 'v7.jpg', '컬러 시스템 #A79BC8 · #EEE3A5 · #F8F7F4'],
      [VERSO + 'card-app.png', "Application — 명함과 포장지, 플라워 캐리어 쇼핑백에 아이덴티티를 적용했습니다. 꽃을 고르고 감싸 손에 드는 순간부터 받는 사람에게 건네기까지, 모든 접점에서 같은 곡선과 컬러가 이어지도록 설계했습니다. 말 대신 꽃으로 마음을 전하는 VERSO의 경험이 거리 위에서도 자연스럽게 드러나, 보는 사람에게까지 조용한 메시지를 남기도록 디자인했습니다.", 0, { card: 'r' }], [VERSO + 'v8.jpg', '명함과 포장지 목업'], [VERSO + 'v9.png', '쇼핑백 패키지'], [VERSO + 'v10.jpg', '쇼핑백 거리 목업']
    ]] },
  { no: '07', year: '2026', cat: 'GRAPHIC',  title: '안상수체 2012, 네모틀 밖의 이야기',
    cover: TYPE + 'cover.jpg',
    // 썸네일 아래 정보 (TERMS · TYPE · TOOLS · ROLE) — Figma Section 23(645:9279)
    facts: [['TERMS', 'NOV–DEC, 2026'], ['TYPE', 'GRAPHIC'], ['TOOLS', 'Illustrator, Indesign'], ['ROLE', 'All, Personal Project']],
    // 상세: Figma 안상수_최종(663:10407) — 소개 이미지 → 설명 카드(왼쪽/오른쪽 번갈아) → 이미지
    detail: [[
      [TYPE + 'h1.png', 'Beyond the Square — 안상수체 2012 타이포그래피 에세이'],
      [TYPE + 'card-bg.png', "Background — 한글의 정형화된 네모틀에서 벗어난 안상수체 2012의 조형적 특성에 주목하여, 자소의 형태와 비례, 글자 사이의 여백을 탐구합니다. 한글의 구조적 자유로움과 비정형적 리듬을 타이포그래피 에세이로 재해석하여, 글자가 지닌 시각적 표현 가능성을 확장합니다. 정해진 틀이 아닌 글자 본연의 모습에서 출발한 한글의 아름다움을 지면 위에 담았습니다.", 0, { card: 'l' }], [TYPE + 'an2.png', '안상수체 2012 — AGAhnSangSoo2012'],
      [TYPE + 'card-wt.png', "Weight — 같은 문장을 여러 굵기로 반복해 안상수체 2012의 굵기 변화를 한 지면에 보여 줍니다. 틀을 벗어나 글자 본연의 모습으로 돌아간 형태가 가는 굵기에서는 가볍고 경쾌하게, 굵은 굵기에서는 단단하고 힘 있게 읽히는 차이를 비교할 수 있도록 구성했습니다. 오른쪽 지면에는 ‘가’ 한 글자를 겹쳐 굵기에 따른 획의 변화를 시각적으로 드러냈습니다.", 0, { card: 'r' }], [TYPE + 'an3.png', '굵기 변화 — 틀을 벗어나, 글자 본연의 모습으로'],
      [TYPE + 'card-st.png', "Structure — 특징적인 ‘랑’의 글자를 크게 펼쳐 자소의 구조와 비례를 분석했습니다. 초성과 중성, 종성이 네모틀에 맞춰 크기를 줄이지 않고 각자의 형태를 유지한 채 모이는 방식을 기준선과 함께 보여 줍니다. 서로 다른 형태의 자소가 하나의 리듬을 이루는 과정을 낱자 단위로 나열해, 탈네모틀 글꼴만의 결합 원리를 한눈에 이해할 수 있도록 했습니다.", 0, { card: 'l' }], [TYPE + 'an4.png', '자소의 구조와 비례 — 서로 다른 형태, 하나의 리듬'],
      [TYPE + 'card-bs.png', "Beyond the Square — 탈네모틀 글자가 만들어 내는 자간과 행간 사이사이의 여백을 노란 지면 위에 배치했습니다. 글자마다 높이와 너비가 달라 생기는 고르지 않은 여백이 오히려 글을 읽는 리듬이 되어, 문장이 하나의 그래픽처럼 보이도록 구성했습니다. 네모틀 밖에서 확장되는 한글의 표현 가능성을 에세이의 마지막 장으로 담아, 글자 자체가 이야기가 되도록 했습니다.", 0, { card: 'r' }], [TYPE + 'an5.png', '탈네모틀 — 자간 행간 사이사이']
    ]] },
  { no: '08', year: '2026', cat: 'GRAPHIC',  title: 'HAND DRIP COFFEE 아이콘 디자인',
    cover: COFFEE + 'cover.jpg',
    // 썸네일 아래 정보 (TERMS · TYPE · TOOLS · ROLE) — Figma Section 23(645:9279)
    facts: [['TERMS', 'APR–MAY, 2026'], ['TYPE', 'GRAPHIC'], ['TOOLS', 'Figma, Illustrator'], ['ROLE', 'All, Personal Project']],
    // 상세: Tracing처럼 설명 카드 → 이미지. 글만 있던 h1은 첫 카드로 옮김
    detail: [[
      [COFFEE + 'card-bg.png', "Background — 핸드드립 커피가 한 방울씩 떨어지는 순간에서 영감을 받아, 방울 사이의 간격을 선과 여백의 조형적 언어로 풀어냈습니다. 원두를 덜고, 갈고, 물을 붓고 기다리는 추출 과정에서 느껴지는 여유와 리듬을 담아 핸드드립 도구를 간결하고 일관된 아이콘으로 표현합니다. 방울과 방울 사이의 고요한 리듬, The rhythm between drops를 시각화했습니다.", 0, { card: 'r' }], [COFFEE + 'h2.png', 'VISUAL TRANSLATION — 추출의 간격과 리듬을 선과 여백으로'],
      [COFFEE + 'card-rule.png', "Icon Rule — 모든 아이콘은 같은 규칙으로 그렸습니다. 모서리는 5px과 10px 두 가지 라운드로 맞추고, 선의 끝을 의도적으로 끊어 낸 Line gap으로 방울 사이의 간격을 표현했습니다. 김이 오르는 선은 일정한 Line interval을 유지해 추출의 리듬을 담았습니다. 같은 선 굵기와 간격 규칙을 세트 전체에 적용해, 어떤 도구를 그려도 하나의 리듬이 흐르도록 했습니다.", 0, { card: 'l' }], [COFFEE + 'h3.png', '아이콘 규칙 — Corner & line gap · Line interval'],
      [COFFEE + 'card-set.png', "Icon Set — Grinder, Dripper, Kettle을 시작으로 Scales, Filter, Server, Tamper, Beans까지 핸드드립에 쓰이는 도구를 같은 그리드 위에서 그렸습니다. 도구마다 형태는 다르지만 같은 라운드와 Line gap 규칙을 적용해, 함께 놓였을 때 하나의 세트로 읽히도록 했습니다. 아이콘은 하나씩 그려지는 모션으로 추출 과정의 차분한 흐름을 함께 전달합니다.", 0, { card: 'r' }], [COFFEE + 'h4.jpg', 'Grinder · Dripper · Kettle 아이콘', 0, { draw: true }], [COFFEE + 'h5.png', '핸드드립 도구 아이콘 세트'],
      [COFFEE + 'card-how.png', "How to Make — 완성한 아이콘으로 핸드드립 커피를 내리는 과정을 Scoop, Grind, Transfer, Pour, Brew, Serve 여섯 단계로 정리했습니다. 원두를 덜고 분쇄해 드리퍼에 옮기는 준비 과정과, 물을 붓고 추출해 잔에 담는 과정을 두 장면으로 나누었습니다. 실제 추출 영상 위에 단계별 아이콘과 설명이 차례로 나타나, 아이콘이 쓰이는 맥락을 직관적으로 보여 줍니다.", 0, { card: 'l' }], [COFFEE + 'h6.mp4', 'How to make drip coffee — Scoop · Grind · Transfer → Pour · Brew · Serve', 0, { steps: { steps: ['h6-overlay.png', 'h7-overlay.png'], hold: 2.6, fade: 0.9, keep: [70, 34] } }]
    ]] }
];
