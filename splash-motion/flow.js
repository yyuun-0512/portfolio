/* 화면 흐름: Figma 모션 클립에서 '깨끗한 상태' 프레임만 뽑아 쓰고, 전환·타이핑은 여기서 직접 합성 */
const SW = 804, SH = 1748, U = 2;               // 402×874 디자인 × 2
const cl = v => Math.max(0, Math.min(1, v));
const EIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const EO = t => 1 - Math.pow(1 - t, 3), EO4 = t => 1 - Math.pow(1 - t, 4);
const cnv = () => { const c = new OffscreenCanvas(SW, SH); return [c, c.getContext('2d', { willReadFrequently: true })]; };

async function grab(file, times) {
  const v = document.createElement('video'); v.muted = true; v.src = file; await new Promise(r => v.onloadeddata = r);
  const out = [];
  for (const t of times) { await new Promise(r => { v.onseeked = r; v.currentTime = Math.min(t, v.duration - .02); }); const [c, x] = cnv(); x.drawImage(v, 0, 0, SW, SH); out.push(c); }
  return out;
}

async function buildFlow() {
  const [[E1], [E2]] = await Promise.all([grab('v01.mp4', [0]), grab('v02.mp4', [0])]);

  /* 시트 윗선: E2에서 가운데 세로줄을 내려가며 처음 흰색이 되는 지점 */
  const e2 = E2.getContext('2d').getImageData(0, 0, SW, SH).data;
  let sheetTop = 1000; for (let y = 900; y < 1300; y++) { const i = (y * SW + 400) * 4; if (e2[i] > 248 && e2[i + 1] > 248 && e2[i + 2] > 248) { sheetTop = y; break; } }
  const trueTop = sheetTop; let rad = 40; for (let x = 0; x < 200; x++) { const i = ((trueTop + 2) * SW + x) * 4; if (e2[i] > 248 && e2[i + 1] > 248 && e2[i + 2] > 248) { rad = Math.max(16, x + 4); break; } }
  sheetTop -= 34;

  /* 스플래시·시트 윗배경을 화면 기록의 민트색으로 교체 (같은 위치이므로 그대로 덮고, 아래 경계는 색 차이를 서서히 줄임) */
  { const hv = document.createElement("video"); hv.muted = true; hv.src = "rec.mov"; await new Promise(r => hv.onloadeddata = r); await new Promise(r => { hv.onseeked = r; hv.currentTime = 6.8; });
    const [H, hx] = cnv(); hx.drawImage(hv, 0, 0, SW, 1, 0, 0, SW, 4); hx.drawImage(hv, 0, 0, SW, 1706, 0, 4, SW, 1706); const hd = hx.getImageData(0, 0, SW, SH).data;
    for (const src of [E1, E2]) { const x = src.getContext("2d", { willReadFrequently: true }); const im = x.getImageData(0, 0, SW, SH), d = im.data;
      const ry = trueTop - 6, delta = []; for (let X = 0; X < SW; X++) { const i = (ry * SW + X) * 4; delta.push([hd[i] - d[i], hd[i + 1] - d[i + 1], hd[i + 2] - d[i + 2]]); }
      if (src === E1) { const A0 = ry - 300; for (let y = 0; y < ry + 6; y++) { const u = Math.max(0, Math.min(1, (y - A0) / 306)), sm = u * u * (3 - 2 * u); for (let X = 0; X < SW; X++) { const i = (y * SW + X) * 4; for (let k = 0; k < 3; k++) d[i + k] = hd[i + k] * (1 - sm) + d[i + k] * sm; } } }
      else for (let y = 0; y < SH; y++) { const f = y <= ry ? -1 : 0; if (f === 0) continue;
        for (let X = 0; X < SW; X++) { const i = (y * SW + X) * 4; if (f < 0) { d[i] = hd[i]; d[i + 1] = hd[i + 1]; d[i + 2] = hd[i + 2]; } else if (src === E1) { const g = Math.max(0, 1 - (y - ry) / 34); const m = Math.min(d[i], d[i + 1], d[i + 2]); const wf = 1 - Math.max(0, Math.min(1, (m - 205) / 50)); for (let k = 0; k < 3; k++) d[i + k] = Math.max(0, Math.min(255, d[i + k] + delta[X][k] * g * wf)); } } }
      if (src === E2) { /* 시트 윗부분(둥근 모서리 바깥)만 교체, 시트 자체는 유지 */ const o = E2.getContext("2d").getImageData(0, 0, SW, SH).data; for (let y = ry + 1; y < trueTop + rad; y++) for (let X = 0; X < SW; X++) { const i = (y * SW + X) * 4; const cxr = X < rad ? rad - X : (X > SW - 1 - rad ? X - (SW - 1 - rad) : 0), cyr = trueTop + rad - y; if (y < trueTop || (cxr > 0 && cyr > 0 && cxr * cxr + cyr * cyr > rad * rad)) { d[i] = hd[i]; d[i + 1] = hd[i + 1]; d[i + 2] = hd[i + 2]; } else { d[i] = o[i]; d[i+1] = o[i+1]; d[i+2] = o[i+2]; } } for (let y = trueTop + rad; y < SH; y++) for (let X = 0; X < SW; X++) { const i = (y * SW + X) * 4; d[i] = o[i]; d[i+1] = o[i+1]; d[i+2] = o[i+2]; } }
      x.putImageData(im, 0, 0); } }

  /* 인트로 배경: E1에서 로고·하단 버튼 지우기 (행마다 좌우 끝 색을 이어 채움) */
  const [BG1, bx] = cnv(); bx.drawImage(E1, 0, 0);
  const e1d = bx.getImageData(0, 0, SW, SH), d = e1d.data;
  const LX0 = 105 * U, LX1 = 297 * U, LY0 = 225 * U, LY1 = 365 * U;          // 로고 영역(여유 포함)
  const logoA = new Uint8ClampedArray(SW * SH * 4);
  for (let y = LY0; y < LY1; y++) {
    const a = (y * SW + LX0) * 4, b = (y * SW + LX1) * 4;
    for (let x = LX0; x < LX1; x++) {
      const t = (x - LX0) / (LX1 - LX0), i = (y * SW + x) * 4;
      for (let k = 0; k < 3; k++) {
        const bgv = d[a + k] * (1 - t) + d[b + k] * t;
        if (k === 0) { /* 흰 로고를 원래 밝기 그대로 분리: 배경 + a·(255 − 배경) = 원래 픽셀 */ let al = 0; for (let c = 0; c < 3; c++) { const bg = d[a + c] * (1 - t) + d[b + c] * t; al = Math.max(al, (d[i + c] - bg) / Math.max(1, 255 - bg)); } al = cl(al); logoA[i] = logoA[i + 1] = logoA[i + 2] = 255; logoA[i + 3] = Math.round(al * 255); }
        d[i + k] = bgv;
      }
    }
  }
  const BTN_Y = 590 * U;
  { const ry = BTN_Y - 1; for (let y = BTN_Y; y < SH; y++) { const f = Math.min(1, (y - BTN_Y) / 60); for (let x = 0; x < SW; x++) { const i = (y * SW + x) * 4, a = (ry * SW + x) * 4; for (let k = 0; k < 3; k++) d[i + k] = d[a + k] * (1 - f) + 255 * f; } } }
  bx.putImageData(e1d, 0, 0);
  const [LOGO, lx] = cnv(); lx.putImageData(new ImageData(logoA, SW, SH), 0, 0);
  const LOGO_CY = (LY0 + LY1) / 2, SCREEN_CY = SH * .5;
  const E1L = (() => { const [c, x] = cnv(); x.drawImage(BG1, 0, 0); x.drawImage(LOGO, 0, 0); x.drawImage(E1, 0, BTN_Y, SW, SH - BTN_Y, 0, BTN_Y, SW, SH - BTN_Y); return c; })();

  /* 빈 시트(흰색) — 내용이 바뀔 때 거쳐 가는 상태 */
  const blankSheet = (src) => { const [c, x] = cnv(); x.drawImage(src, 0, 0); x.fillStyle = '#fff'; x.fillRect(0, sheetTop + 60, SW, SH - sheetTop - 60); return c; };
  const B2 = blankSheet(E2);

  /* 직사각형 영역 */
  const R = (x, y, w, h) => [x * U, y * U, w * U, h * U];
  const INPUT = R(20, 645, 362, 48);
  const BOX = i => R(47 + 55 * i, 645, 45, 48);
  const clipDraw = (x, img, [rx, ry, rw, rh]) => x.drawImage(img, rx, ry, rw, rh, rx, ry, rw, rh);
  /* 입력값이 차지하는 가로 범위(채워진 상태 − 빈 상태 차이) → 왼쪽부터 글자 단위로 드러냄 */
  const span = (full, empty, [rx, ry, rw, rh]) => {
    const a = full.getContext('2d').getImageData(rx, ry, rw, rh).data, b = empty.getContext('2d').getImageData(rx, ry, rw, rh).data;
    let x0 = rw, x1 = 0; for (let y = 8; y < rh - 8; y++) for (let x = 6; x < rw - 6; x++) { const i = (y * rw + x) * 4; if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 90) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
    return [rx + x0 - 2, rx + x1 + 3];
  };

  /* ---------- 타임라인 ---------- */
  const T = []; let t = 0; const seg = (dur, fn) => { T.push({ t0: t, t1: t + dur, fn }); t += dur; };
  const draw = (x, img, a = 1) => { if (a <= 0) return; x.globalAlpha = a; x.drawImage(img, 0, 0); x.globalAlpha = 1; };
  const below = (x, img, a, dy = 0, top = sheetTop) => { if (a <= 0) return; x.save(); x.globalAlpha = a; x.beginPath(); x.rect(0, top + dy, SW, SH); x.clip(); x.drawImage(img, 0, dy); x.restore(); };
  const above = (x, img, top = sheetTop) => { x.save(); x.beginPath(); x.rect(0, 0, SW, top); x.clip(); x.drawImage(img, 0, 0); x.restore(); };
  const logoAt = (x, k, a) => { if (a <= 0) return; const dy = (SCREEN_CY - LOGO_CY) * (1 - k); x.save(); x.globalAlpha = a; x.drawImage(LOGO, 0, dy); x.restore(); };

  // 1) 스플래시: 로고가 화면 가운데에 나타남
  seg(1300, (x, k) => { draw(x, BG1); const s = EO(cl(k / .7)); x.save(); x.globalAlpha = s; const sc = .92 + .08 * s; x.translate(SW / 2, SCREEN_CY); x.scale(sc, sc); x.translate(-SW / 2, -SCREEN_CY); x.drawImage(LOGO, 0, SCREEN_CY - LOGO_CY); x.restore(); });
  // 2) 로고가 제자리로 올라가고, 아래 버튼들이 떠오름
  seg(1300, (x, k) => { draw(x, BG1); logoAt(x, EIO(cl(k / .75)), 1); const b = EO(cl((k - .4) / .6)); below(x, E1, b, 60 * U * (1 - b), BTN_Y); });
  seg(1200, x => { draw(x, E1L); });
  // 3) 로그인 → 로그인 방법 시트가 아래에서 올라옴
  /* 시트가 올라오는 동안 뒤 배경: E2 윗배경을 아래로 이어 붙인 민트 화면 */
  const HX = (() => { const [c, x] = cnv(); x.drawImage(E2, 0, 0); const ry = trueTop - 6; x.drawImage(E2, 0, ry, SW, 1, 0, ry, SW, SH - ry); return c; })();
  seg(950, (x, k) => { draw(x, E1L); draw(x, HX, EIO(cl(k / .8)));
    const s = EO4(cl((k - .12) / .88)); const dy = (SH - trueTop) * (1 - s);
    if (s > 0) { x.save(); x.beginPath(); x.roundRect(0, trueTop + dy, SW, SH, [rad, rad, 0, 0]); x.clip(); x.drawImage(E2, 0, dy); x.restore(); } });
  seg(1300, x => draw(x, E2));

  /* ---------- 화면 기록(Figma 프로토타입)에서 뽑은 프레임: 기록 = 화면을 4px 내린 위치, 아래 38px는 E2에서 채움 ---------- */
  const rv = document.createElement('video'); rv.muted = true; rv.src = 'rec.mov'; await new Promise(r => rv.onloadeddata = r);
  const seek = t => new Promise(r => { rv.onseeked = r; rv.currentTime = t; });
  const DY = 4, RB = 1706 + DY;
  const recFull = async t => { await seek(t); const [c, x] = cnv(); x.drawImage(E2, 0, 0); x.drawImage(rv, 0, 0, SW, 1, 0, 0, SW, DY); x.drawImage(rv, 0, 0, SW, 1706, 0, DY, SW, 1706); x.drawImage(E2, 0, RB, SW, SH - RB, 0, RB, SW, SH - RB); return c; };
  const recSeq = async (t0, t1, y0, y1, fps = 30) => { const out = []; for (let t = t0; t <= t1 + 1e-6; t += 1 / fps) { await seek(t); const c = new OffscreenCanvas(SW, y1 - y0); c.getContext('2d').drawImage(rv, 0, y0 - DY, SW, y1 - y0, 0, 0, SW, y1 - y0); out.push(c); } return { out, y0, fps }; };
  const F = {}; for (const [k, t] of Object.entries({ E0: 6.8, ET: 11.55, C0: 12.45, CF: 12.8, CR: 18.35, CT: 21.98, CB: 22.5, P0: 24.95, DONE: 29.3 })) F[k] = await recFull(t);
  const S_EMAIL = await recSeq(6.8, 10.9, 1290, 1392), S_EBTN = await recSeq(11.1, 11.55, 1530, 1660);
  const S_PW = await recSeq(24.95, 27.05, 1290, 1392), S_PBTN = await recSeq(27.2, 27.6, 1530, 1660);
  const S_DONE = await recSeq(27.6, 29.3, sheetTop, RB);

  /* 비밀번호: 입력된 점·커서를 입력칸 가운데로 */
  const IN = [64, 1298, 676, 80];
  let PW_LAST = null; const centerInput = (c, oy, fixed) => { const x = c.getContext("2d", { willReadFrequently: true }); const [ix, iy, iw, ih] = [IN[0], IN[1] - oy, IN[2], IN[3]];
    const d = x.getImageData(ix, iy, iw, ih).data; let x0 = iw, x1 = -1;
    for (let y = 4; y < ih - 4; y++) for (let X = 0; X < iw; X++) { const i = (y * iw + X) * 4; if (d[i] + d[i + 1] + d[i + 2] < 3 * 150) { if (X < x0) x0 = X; if (X > x1) x1 = X; } }
    if (fixed) { [x0, x1] = fixed; } if (x1 < 0) return; PW_LAST = [x0, x1]; const cw = x1 - x0 + 1, dx = Math.round(iw / 2 - (x0 + cw / 2)); if (Math.abs(dx) < 2) return;
    const tmp = new OffscreenCanvas(cw + 8, ih); tmp.getContext("2d").drawImage(c, ix + x0 - 4, iy, cw + 8, ih, 0, 0, cw + 8, ih);
    x.fillStyle = "#fff"; x.fillRect(ix, iy + 2, iw, ih - 4); x.drawImage(tmp, 0, 2, cw + 8, ih - 4, ix + x0 - 4 + dx, iy + 2, cw + 8, ih - 4); };
  centerInput(F.P0, 0); S_PW.out.forEach(c => centerInput(c, S_PW.y0));
  S_DONE.out.forEach((c, i) => { if (27.6 + i / 30 < 27.97) centerInput(c, S_DONE.y0, PW_LAST); });

  /* 두 번째 확인 코드 1 3 5 7 9 0: 민트 칸의 숫자를 지우고 Pretendard Medium으로 다시 씀 */
  const pf = new FontFace("PM", "url(https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Medium.woff2)"); await pf.load(); document.fonts.add(pf);
  const CODE2 = "135790", DCX = [140, 250, 360, 469, 580, 690];
  { const x = F.CT.getContext("2d", { willReadFrequently: true });
    DCX.forEach((cx, i) => { const p = x.getImageData(cx - 30, 1338, 1, 1).data; x.fillStyle = `rgb(${p[0]},${p[1]},${p[2]})`; x.fillRect(cx - 20, 1310, 40, 56);
      x.fillStyle = "#000"; x.font = "32px PM"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(CODE2[i], cx, 1339); }); }
  { const x = F.CB.getContext("2d"); x.drawImage(F.CT, 0, 1280, SW, 110, 0, 1280, SW, 110); }
  const play = (x, S, ms, speed = 1) => { const i = Math.min(S.out.length - 1, Math.floor(ms / 1000 * S.fps * speed)); x.drawImage(S.out[i], 0, S.y0); };
  const segSeq = (base, S, speed = 1) => seg(S.out.length / S.fps / speed * 1000, (x, k, ms) => { draw(x, base); play(x, S, ms, speed); });

  const blank = src => blankSheet(src);
  /* 시트 내용 바꾸기: 윗배경은 천천히 이어 바꾸고, 시트는 이전 내용이 완전히 사라진 뒤 새 내용이 나타남 */
  const swap2 = (from, to, out = 280, inn = 380) => { const bf = blank(from), bt = blank(to), D = out + inn;
    seg(D, (x, k, ms) => { draw(x, from); draw(x, to, EIO(k));
      if (ms < out) { below(x, from, 1); below(x, bf, EIO(ms / out)); } else { below(x, to, 1); below(x, bt, 1 - EIO((ms - out) / inn)); } }); };

  const BOXR = i => [86 + 110 * i, 1282, 100, 106];
  const ROW = [0, 1280, SW, 110], TXT = [0, 1398, SW, 110], BTN = [0, 1534, SW, 124];
  const reg = (x, img, [rx, ry, rw, rh], a = 1, dx = 0, sc = 1) => { if (a <= 0) return; x.save(); x.globalAlpha = a; x.beginPath(); x.rect(rx + dx - 2, ry, rw + 4, rh); x.clip(); x.translate(rx + rw / 2 + dx, ry + rh / 2); x.scale(sc, sc); x.translate(-(rx + rw / 2), -(ry + rh / 2)); x.drawImage(img, 0, 0); x.restore(); };
  const white = (x, [rx, ry, rw, rh]) => { x.fillStyle = '#fff'; x.fillRect(rx, ry, rw, rh); };
  const txtSwap = (x, a, b, ms, o = 200, i = 260) => { white(x, TXT); if (ms < o) reg(x, a, TXT, 1 - EIO(ms / o)); else reg(x, b, TXT, EIO(cl((ms - o) / i))); };

  // 4) 이메일: 한 글자씩 입력 → 확인 버튼이 민트색으로
  swap2(E2, F.E0);
  seg(400, x => draw(x, F.E0));
  segSeq(F.E0, S_EMAIL);
  seg(250, x => { draw(x, F.E0); play(x, S_EMAIL, 1e9); });
  seg(S_EBTN.out.length / 30 * 1000, (x, k, ms) => { draw(x, F.ET); play(x, S_EMAIL, 1e9); play(x, S_EBTN, ms); });
  seg(700, x => draw(x, F.ET));

  // 5) 확인 코드: 한 칸씩 1 2 3 4 5 6 → 오류(빨강, 흔들림) → 지워짐 → 다시 한 칸씩 → 민트 → 버튼 활성
  swap2(F.ET, F.C0);
  seg(500, x => draw(x, F.C0));
  const STEP = 430, typeIn = (base, src, pop) => seg(6 * STEP + 150, (x, k, ms) => { draw(x, base); for (let i = 0; i < 6; i++) { const p = cl((ms - i * STEP) / 180); if (p > 0) { white(x, BOXR(i)); reg(x, base, BOXR(i), 1 - p); reg(x, src, BOXR(i), p, 0, pop ? 1 + .08 * Math.sin(Math.PI * p) : .94 + .06 * EO(p)); } } });
  typeIn(F.C0, F.CF, false);
  seg(450, x => draw(x, F.CF));
  seg(900, (x, k, ms) => { draw(x, F.CF); const sh = ms > 120 && ms < 720 ? 9 * Math.sin((ms - 120) * .055) * (1 - (ms - 120) / 600) : 0;
    white(x, ROW); for (let i = 0; i < 6; i++) { const p = EIO(cl((ms - i * 60) / 220)); reg(x, F.CF, BOXR(i), 1, sh); reg(x, F.CR, BOXR(i), p, sh); }
    txtSwap(x, F.CF, F.CR, ms); });
  seg(1100, x => draw(x, F.CR));
  seg(600, (x, k, ms) => { draw(x, F.CR); white(x, ROW); for (let i = 0; i < 6; i++) { const p = EIO(cl((ms - i * 40) / 260)); reg(x, F.CR, BOXR(i), 1 - p); reg(x, F.C0, BOXR(i), p); } txtSwap(x, F.CR, F.C0, ms); });
  seg(450, x => draw(x, F.C0));
  typeIn(F.C0, F.CT, true);
  seg(250, x => draw(x, F.CT));
  seg(380, (x, k) => { draw(x, F.CT); reg(x, F.CB, BTN, EIO(k)); });
  seg(800, x => draw(x, F.CB));

  // 6) 비밀번호: 점이 하나씩 → 버튼 활성
  swap2(F.CB, F.P0);
  seg(400, x => draw(x, F.P0));
  segSeq(F.P0, S_PW);
  seg(200, x => { draw(x, F.P0); play(x, S_PW, 1e9); });
  seg(S_PBTN.out.length / 30 * 1000, (x, k, ms) => { draw(x, F.P0); play(x, S_PW, 1e9); play(x, S_PBTN, ms); });
  seg(600, x => { draw(x, F.P0); play(x, S_PW, 1e9); play(x, S_PBTN, 1e9); });

  // 7) 완료
  segSeq(F.DONE, S_DONE);
  seg(2200, x => draw(x, F.DONE));
  const TOTAL = t;

  const paint = (ms, x) => {
    x.fillStyle = '#fff'; x.fillRect(0, 0, SW, SH);
    const s = T.find(o => ms < o.t1) || T[T.length - 1];
    const lms = Math.min(ms, s.t1) - s.t0; s.fn(x, cl(lms / (s.t1 - s.t0)), lms);
  };
  return { paint, TOTAL, info: { sheetTop, trueTop, segs: T.map(o => Math.round(o.t0)) } };
}
