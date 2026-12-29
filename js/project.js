(() => {
  'use strict';
  // 다이얼 숫자용 AG 최정호 민부리 Regular 글자 외곽선 (0–9, :) — [글자 폭, SVG 경로] (1000 단위)
  const DIAL_GLYPHS = {"0":[682,"M341-676C169-676 70-527 70-302C70-77 169 72 341 72C513 72 612-77 612-302C612-527 513-676 341-676ZM341-616C470-616 540-491 540-302C540-113 470 12 341 12C212 12 142-113 142-302C142-491 212-616 341-616Z"],"1":[403,"M220 60L292 60L292-666L220-666C154-624 93-588 18-548L56-494C118-529 169-561 220-595Z"],"2":[518,"M37-643L47-576C94-603 157-618 219-618C316-618 378-575 378-477C378-342 296-263 23-12L23 60L469 60L469-1L101 2C365-243 451-328 451-477C451-604 358-678 221-678C159-678 92-665 37-643Z"],"3":[526,"M27-643L38-577C89-606 152-618 210-618C319-618 383-575 383-482C383-396 309-337 198-337L125-337L125-275L198-275C313-275 388-224 388-136C388-32 317 12 209 12C150 12 88 1 32-31L21 36C78 58 144 72 210 72C360 72 461-3 461-136C461-221 404-280 319-307C402-337 455-399 455-482C455-609 359-678 211-678C147-678 82-665 27-643Z"],"4":[597,"M454-159L454-666L337-666L25-156L25-101L384-101L384 60L454 60L454-101L564-101L564-159ZM384-158L100-157L386-626Z"],"5":[541,"M164-607L473-607L473-666L98-666L73-290C123-312 179-322 232-322C346-322 419-270 419-157C419-44 346 12 232 12C175 12 114-3 61-31L50 35C103 59 168 72 234 72C382 72 491-11 491-157C491-303 382-384 234-384C205-384 177-381 149-377Z"],"6":[606,"M498-579L517-643C474-667 416-678 361-678C173-678 66-522 66-273C66-59 133 72 319 72C454 72 553-18 553-155C553-292 462-384 322-384C254-384 189-362 141-325C152-507 228-618 361-618C411-618 459-607 498-579ZM139-243C179-293 249-325 316-325C416-325 480-256 480-155C480-54 416 12 316 12C182 12 143-83 139-243Z"],"7":[529,"M147 60L510-608L510-666L24-666L24-605L434-608L71 60Z"],"8":[643,"M321-678C171-678 90-600 90-491C90-414 133-353 212-324C120-295 70-226 70-136C70-15 158 72 321 72C485 72 573-15 573-136C573-226 523-295 431-324C510-353 552-414 552-491C552-600 472-678 321-678ZM321-619C428-619 480-563 480-486C480-410 428-352 321-352C215-352 163-410 163-486C163-563 215-619 321-619ZM321 13C201 13 143-52 143-140C143-229 201-292 321-292C442-292 500-229 500-140C500-52 442 13 321 13Z"],"9":[610,"M287-678C152-678 53-588 53-451C53-315 144-223 285-223C353-223 417-244 466-281C454-99 378 12 245 12C195 12 148 0 108-28L89 37C132 60 190 72 245 72C434 72 540-84 540-333C540-547 473-678 287-678ZM467-364C428-313 357-282 290-282C190-282 126-350 126-451C126-552 190-618 290-618C424-618 463-524 467-364Z"],":":[293,"M100-422L193-422L193-536L100-536ZM100 0L193 0L193-114L100-114Z"]};
  const root = document.documentElement;
  const $ = s => document.getElementById(s);
  let scale = 1;

  // ?id=01 → 해당 프로젝트 (없으면 01)
  const WORKS = window.WORKS;
  const id = new URLSearchParams(location.search).get('id');
  const i = Math.max(0, WORKS.findIndex(w => w.no === id));
  const w = WORKS[i];
  // NEXT는 상세가 있는(열린) 프로젝트끼리만 이어짐 — 준비 중(Coming soon)은 건너뜀
  const nextOpen = from => { for (let k = 1; k <= WORKS.length; k++) { const c = WORKS[(from + k) % WORKS.length]; if (c.detail) return c; } return WORKS[(from + 1) % WORKS.length]; };
  const next = nextOpen(i);
  const hasMore = Array.isArray(w.detail) && w.detail.length > 0;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const av = window.av || (s => s);   // 이미지·영상 주소에 내용 버전(?v=…)을 붙여 교체된 파일이 바로 보이게 (js/asset-v.js)
  const photo = (src, alt) => { const img = el('img'); img.src = av(src); img.alt = alt || ''; return img; };

  // ── 첫 화면 ──
  document.title = `${w.title} — yunjeongcho`;
  $('project-no').textContent = w.no;
  $('project-title').textContent = w.title;
  $('project-year').textContent = w.year;
  $('project-cat').textContent = w.cat;
  const pic = $('project-pic');
  const cover = w.cover || w.img;
  pic.setAttribute('aria-label', cover ? w.title + ' 대표 이미지' : w.title + ' 이미지 자리');
  if (cover) pic.append(photo(cover));
  const nextLink = $('project-next');
  nextLink.href = 'project.html?id=' + next.no;
  nextLink.querySelector('.line').textContent = `NEXT  ${next.no}`;
  nextLink.setAttribute('aria-label', `다음 프로젝트: ${next.no} ${next.title}`);

  // 썸네일 아래 정보: TERMS · TYPE · TOOLS · ROLE 네 칸 (works-data facts). 있으면 아래 연도 · 분류 줄 대신 보임
  if (w.facts) {
    const dl = el('dl', 'project-facts');
    dl.setAttribute('aria-label', '프로젝트 정보');
    w.facts.forEach(([k, v]) => {
      const c = el('div', 'fact');
      const dt = el('dt', 'mask'); dt.append(el('span', 'line', k));
      const dd = el('dd', 'mask'); dd.append(el('span', 'line', v));
      c.append(dt, dd); dl.append(c);
    });
    $('project').querySelector('.project-visual').after(dl);
    $('project').classList.add('has-facts');
  }

  // ── 첫 화면 아래: 이미지 묶음 + 다음 프로젝트 (Figma "PROJECT · 01 MOA 상세") ──
  const more = $('project-more'), inner = $('project-more-inner');
  if (hasMore) {
    document.body.classList.add('has-more');
    more.hidden = false;
    const content = $('project-content');
    // 묶음을 하나로 이어 붙임 → 모든 프로젝트가 01–04(Figma _최종 한 장)처럼 같은 폭·같은 간격(40)으로 끊김 없이 이어짐
    [w.detail.flat(1)].forEach(group => {
      const g = el('div', 'project-group');
      group.forEach(([src, alt, h, opt]) => {   // h: 높이가 532가 아닌 이미지만 (예: 574) · opt.fx: 기능 설명 모션 레이어
        let img;
        // 화면 속 기능 영상: 레퍼런스 프로토타입을 녹화한 반복 영상(fx/<이름>-ui.mp4)을 opt.video = [x, y, w, h, 모서리] 자리(920×532 기준)에 겹침.
        // 첫 장면 = Figma 화면과 같은 상태라 이미지 → 영상 전환이 이어져 보임
        const fxVideo = (box, base) => {
          const v = el('video', 'fx-vid');
          ['muted', 'loop', 'playsinline', 'autoplay'].forEach(a => v.setAttribute(a, ''));
          v.muted = true; v.autoplay = true; v.preload = 'auto';
          v.poster = av(base + 'ui.jpg'); v.src = av(base + 'ui.mp4');
          const [x, y, w, hh, r] = box;
          Object.assign(v.style, { left: x / 9.2 + '%', top: y / 5.32 + '%', width: w / 9.2 + '%', height: hh / 5.32 + '%', borderRadius: r + 'px' });
          return v;
        };
        if (opt?.page) {
          // 한 장으로 이어지는 상세 페이지 (예: 03 emora — Figma emora_최종 그대로): 잘라 둔 조각 이미지를 위→아래로 붙이고,
          // Figma 안의 영상(같은 폴더 <이름>.mp4 · 첫 화면 <이름>.jpg)을 vids = [이름, x, y, w, h] 자리(page.w × page.h 기준)에 겹침
          const { w: PW, h: PH, parts, vids = [] } = opt.page, dir = src.replace(/[^/]+$/, '');
          img = el('div', 'project-page');
          img.setAttribute('role', 'img'); img.setAttribute('aria-label', alt || '');
          img.style.setProperty('--ar', `${PW} / ${PH}`);
          // 조각을 정확한 자리에 겹쳐 놓고, 마지막 조각이 아니면 아래로 1.5px(기준) 더 늘려 다음 조각 밑에 깔리게 함 → 조각 경계에 흰 선이 생기지 않음
          let py = 0;
          parts.forEach(([file, ph], i) => {
            const p = photo(dir + file, ''); p.loading = 'lazy'; p.decoding = 'async';
            p.width = PW * 4; p.height = ph * 4; // 고해상도 조각
            p.className = 'page-part';
            Object.assign(p.style, { top: py / PH * 100 + '%', height: (ph + (i < parts.length - 1 ? 1.5 : 0)) / PH * 100 + '%' });
            py += ph; img.append(p);
          });
          const at = (n, [x, y, bw, bh]) => Object.assign(n.style, { left: x / PW * 100 + '%', top: y / PH * 100 + '%', width: bw / PW * 100 + '%', height: bh / PH * 100 + '%' });
          // slides: 같은 자리의 사진들이 차례로 겹쳐 바뀌며 끝없이 반복 (hold초 머묾 → fade초 전환). 스크롤·클릭 없이 시계로 계속 움직임.
          // 다음 장을 맨 위에 올려 0 → 1로 서서히 나타나게 하고, 다 덮은 뒤에 이전 장을 내림 → 전환 중에 밝기가 꺼지거나 깜빡이지 않음 (03 → 01도 같은 방식)
          (opt.page.slides || []).forEach(({ box, imgs, hold, fade }) => {
            const sl = el('div', 'page-slides'); at(sl, box);
            sl.style.setProperty('--fade', fade + 's');
            const ps = imgs.map((file, i) => { const p = photo(dir + file, ''); p.decoding = 'async'; if (i === 0) p.classList.add('is-on'); sl.append(p); return p; });
            let cur = 0, z = 1;
            setInterval(() => {
              const prev = ps[cur]; cur = (cur + 1) % ps.length;
              const nx = ps[cur]; nx.style.zIndex = ++z; nx.classList.add('is-on');
              setTimeout(() => prev.classList.remove('is-on'), fade * 1000 + 50);
            }, (hold + fade) * 1000);
            img.append(sl);
          });
          // swaps: 두 상태(A ↔ B)를 오가는 카테고리 + 사진 (예: Watch Face — 기본·긴장 ↔ 유지·고조).
          // bg: 글자 없는 배경 [파일, x, y, w, h] 으로 원래 글자를 덮고, labels: [파일, w, y, A일 때 x, B일 때 x, A에서 강조?, B에서 강조?]
          // 강조된 항목은 오른쪽으로 들어가며 또렷해지고(점이 따라 이동), 아닌 항목은 왼쪽으로 나오며 흐려짐. photo: B 상태 사진 [파일, x, y, w, h] 이 같이 겹쳐 바뀜
          (opt.page.swaps || []).forEach(({ bg, photo: ph, labels, dot, hold, move }) => {
            const wrap = el('div', 'page-swap'); wrap.style.setProperty('--move', move + 's');
            const b = photo(dir + bg[0], ''); b.className = 'swap-bg'; at(b, bg.slice(1)); wrap.append(b);
            const pb = photo(dir + ph[0], ''); pb.className = 'swap-photo'; pb.decoding = 'async'; at(pb, ph.slice(1)); wrap.append(pb);
            const items = labels.map(([file, lw, y, xa, xb, ha, hb]) => {
              const l = photo(dir + file, ''); l.className = 'swap-label'; at(l, [xa, y, lw, 32]);
              l.dataset.xa = xa / PW * 100; l.dataset.xb = xb / PW * 100; l.dataset.ha = ha ? 1 : .5; l.dataset.hb = hb ? 1 : .5;
              l.style.opacity = l.dataset.ha; wrap.append(l); return l;
            });
            const dots = dot.ya.map((ya, k) => {
              const d = el('i', 'swap-dot'); at(d, [dot.x, ya, dot.d, dot.d]);
              d.dataset.ya = ya / PH * 100; d.dataset.yb = dot.yb[k] / PH * 100; wrap.append(d); return d;
            });
            img.append(wrap);
            let on = false;
            setInterval(() => {
              on = !on;
              wrap.classList.toggle('is-b', on);
              items.forEach(l => { l.style.left = (on ? l.dataset.xb : l.dataset.xa) + '%'; l.style.opacity = on ? l.dataset.hb : l.dataset.ha; });
              dots.forEach(d => { d.style.top = (on ? d.dataset.yb : d.dataset.ya) + '%'; });
            }, (hold + move) * 1000);
          });
          // seqs: 워치 화면 흐름. steps[k] = [화면, 'f'(제자리 전환) | 'p'(옆으로 넘김), 전환 초, 머무는 초, 누르는 곳[x, y]?]
          // 누르는 곳이 있으면 먼저 터치가 퍼지고 0.22초 뒤 화면이 바뀜. 'f'는 새 화면을 위에 겹쳐 서서히 드러내 바뀐 부분(선택 테두리·버튼 색)만 변하는 것처럼 보임
          (opt.page.seqs || []).forEach(({ box, r, over, imgs, steps, tw, scan, press = [] }) => {
            const wrap = el('div', 'page-seq'); at(wrap, box);
            wrap.style.borderRadius = `${r / box[2] * 100}% / ${r / box[3] * 100}%`;
            const ims = imgs.map((file, i) => { const p = photo(dir + file, ''); p.className = 'seq-img'; p.decoding = 'async'; p.loading = 'eager'; p.style.opacity = i === steps[0][0] ? 1 : 0; wrap.append(p); return p; });
            const dot = el('i', 'seq-tap'); wrap.append(dot);
            if (tw) { dot.style.width = tw * 100 + '%'; dot.style.margin = '-' + tw * 50 + '% 0 0 -' + tw * 50 + '%'; }
            // scan: [x, y, w, h](화면 안 비율) — 's' 단계 동안 얼굴 위로 스캔선이 위→아래로 지나감
            let sc = null;
            if (scan) { sc = el('div', 'seq-scan'); Object.assign(sc.style, { left: scan[0] * 100 + '%', top: scan[1] * 100 + '%', width: scan[2] * 100 + '%', height: scan[3] * 100 + '%' }); sc.append(el('i', 'seq-scan-line')); wrap.append(sc); }
            // press: 화면 밖(페이지 기준) 버튼 [x, y, 지름] — 화면 안을 누를 때 같은 타이밍에 같이 눌림
            const presses = press.map(([px, py, pd]) => { const p = el('i', 'page-press'); at(p, [px - pd / 2, py - pd / 2, pd, pd]); return p; });
            img.append(wrap); presses.forEach(p => img.append(p));
            if (over) { const o = photo(dir + over[0], ''); o.className = 'page-over'; at(o, over.slice(1)); img.append(o); }
            let cur = steps[0][0], k = 0, z = 1;
            const go = (a, b, kind, dur) => {
              const ease = kind === 'p' ? 'cubic-bezier(.32, .72, 0, 1)' : 'cubic-bezier(.45, 0, .55, 1)';
              b.style.transition = 'none'; b.style.zIndex = ++z; b.style.opacity = 0; b.style.transform = kind === 'p' ? 'translateX(18%)' : 'none';
              void b.offsetWidth;
              const tr = `opacity ${dur}s ${ease}, transform ${dur}s ${ease}`;
              b.style.transition = tr; b.style.opacity = 1; b.style.transform = 'none';
              if (kind === 'p') { a.style.transition = tr; a.style.opacity = 0; a.style.transform = 'translateX(-14%)'; }
              setTimeout(() => { if (a === b) return; a.style.transition = 'none'; a.style.opacity = 0; a.style.transform = 'none'; }, dur * 1000 + 60);
            };
            const next = () => {
              k = (k + 1) % steps.length;
              const [n, kind, dur, hold, tp] = steps[k];
              if (tp) { dot.style.left = tp[0] * 100 + '%'; dot.style.top = tp[1] * 100 + '%'; [dot, ...presses].forEach(e => { e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); }); }
              setTimeout(() => {
                if (kind === 's' && sc) { sc.style.setProperty('--d', hold + 's'); sc.classList.remove('go'); void sc.offsetWidth; sc.classList.add('go'); }
                if (n !== cur) go(ims[cur], ims[n], kind === 's' ? 'f' : kind, dur);
                cur = n; setTimeout(next, (dur + hold) * 1000);
              }, tp ? 220 : 0);
            };
            setTimeout(next, steps[0][3] * 1000);
          });
          // tabs: 휴대폰 화면 안 탭 전환 (02 컬리 좋아요 — 상품 ↔ 브랜드). 탭을 누르면 터치가 퍼지고, 밑줄이 옆 탭으로 미끄러지며
          //   위 머리(제목·탭 글자)는 제자리에서 바뀌고 아래 목록은 옆으로 밀려 넘어감. 잠시 뒤 다른 탭을 눌러 되돌아오며 반복
          //   heads/bodies: 두 상태의 머리(split 위)·목록(split 아래) 이미지, bar: 밑줄 {y, h, x: [A일 때, B일 때], w, c}(화면 비율), taps: 누르는 곳 [A 탭, B 탭]
          (opt.page.tabs || []).forEach(({ box, r, over, split, heads, bodies, bar, taps, hold = 2.6, move = 0.6 }) => {
            const wrap = el('div', 'page-tabs'); at(wrap, box);
            wrap.style.borderRadius = `${r / box[2] * 100}% / ${r / box[3] * 100}%`;
            const body = el('div', 'tabs-body'); body.style.top = split * 100 + '%'; wrap.append(body);
            const bs = bodies.map((file, i) => { const p = photo(dir + file, ''); p.className = 'tabs-list'; p.decoding = 'async'; p.loading = 'eager'; p.style.transform = `translateX(${i * 100}%)`; body.append(p); return p; });
            const hs = heads.map((file, i) => { const p = photo(dir + file, ''); p.className = 'tabs-head'; p.decoding = 'async'; p.loading = 'eager'; p.style.height = split * 100 + '%'; p.style.opacity = i ? 0 : 1; wrap.append(p); return p; });
            const ln = el('i', 'tabs-bar'); Object.assign(ln.style, { top: bar.y * 100 + '%', height: bar.h * 100 + '%', left: bar.x[0] * 100 + '%', width: bar.w * 100 + '%', background: bar.c }); wrap.append(ln);
            const dot = el('i', 'seq-tap'); wrap.append(dot);
            img.append(wrap);
            if (over) { const o = photo(dir + over[0], ''); o.className = 'page-over'; at(o, over.slice(1)); img.append(o); }
            wrap.style.setProperty('--move', move + 's');
            let on = 0;
            const flip = () => {
              const n = 1 - on, [tx, ty] = taps[n];
              dot.style.left = tx * 100 + '%'; dot.style.top = ty * 100 + '%';
              dot.classList.remove('go'); void dot.offsetWidth; dot.classList.add('go');
              setTimeout(() => {
                ln.style.transform = `translateX(${(bar.x[n] - bar.x[0]) / bar.w * 100}%)`;
                hs[1].style.opacity = n; // 아래 A 머리는 그대로 두고 위 B 머리만 나타났다 사라짐 → 바뀌는 중에 글자가 옅어지지 않음
                bs.forEach((p, i) => { p.style.transform = `translateX(${(i - n) * 100}%)`; });
                on = n; setTimeout(flip, (move + hold) * 1000);
              }, 220);
            };
            setTimeout(flip, hold * 1000);
          });
          // dots: 통계 카드의 점 지표가 왼쪽부터 차오름 (04 Trac:ing 67.1% · 32분 · 57.2%). 화면에 들어오면 시작해 반복
          //   x0, y: 첫 점 왼쪽 위, d: 지름, step: 점 간격, n: 점 개수, v: 채워질 값(6.71 → 6개 + 7번째 71%), c: [채움 색, 빈 색], bg: 카드 바탕색
          //   점 하나하나가 왼쪽에서 오른쪽으로 쓸리듯 차오르고, 다 차면 바로 다음 점이 이어서 차오름 → 전체가 한 줄기로 흐르듯 채워짐
          //   전체 속도는 천천히 시작해 가운데서 빠르고 끝에서 다시 느려짐(ease-in-out). 다 찬 뒤 머물렀다 서서히 사라지고 다시 처음부터
          const DT = 1.9, DHOLD = 2.6, DOUT = 0.6;
          const tAt = x => Math.acos(1 - 2 * Math.min(1, Math.max(0, x))) / Math.PI * DT; // ease-in-out 곡선에서 진행 x에 닿는 시각
          const dotSets = (opt.page.dots || []).map(({ x0, y, d = 12, step = 19, n = 10, v, c: [on, off], bg }) => {
            const row = el('div', 'page-dots');
            const ds = [];
            for (let i = 0; i < n; i++) {
              const cell = el('i', 'dot-cell'); at(cell, [x0 + step * i - 2, y - 2, d + 4, d + 4]); cell.style.background = bg; // 원래 그려진 점을 카드 바탕색으로 넉넉히 덮고
              const o = el('i', 'dot-off'); o.style.background = off; cell.append(o); // 그 위에 빈 점
              const k = Math.max(0, Math.min(1, v - i));
              if (k > 0) { const f = el('i', 'dot-fill'); f.style.background = on; cell.append(f); const s = tAt(i / v); ds.push({ f, k, s, dur: tAt((i + k) / v) - s }); }
              row.append(cell);
            }
            img.append(row); return ds;
          });
          if (dotSets.length) {
            const all = dotSets.flat();
            const fill = () => {
              all.forEach(({ f }) => { f.style.transition = 'none'; f.style.opacity = 1; f.style.clipPath = 'inset(-1px 100% -1px -1px)'; });
              void img.offsetWidth;
              all.forEach(({ f, k, s, dur }) => { f.style.transition = `clip-path ${dur}s linear ${s}s`; f.style.clipPath = `inset(-1px ${(1 - k) * 100}% -1px -1px)`; });
              setTimeout(() => all.forEach(({ f }) => { f.style.transition = `opacity ${DOUT}s ease`; f.style.opacity = 0; }), (DT + DHOLD) * 1000);
            };
            let started = false;
            new IntersectionObserver((es, ob) => { if (!started && es.some(e => e.isIntersecting)) { started = true; ob.disconnect(); fill(); setInterval(fill, (DT + DHOLD + DOUT + 0.35) * 1000); } }, { threshold: 0.4 })
              .observe(img.querySelector('.dot-cell'));
          }
          // scrolls: 휴대폰 화면 안에서 긴 화면이 아래로 스크롤되며 아래 콘텐츠가 보였다가 다시 위로 (스크롤·클릭 없이 반복)
          //   box: 화면 자리, img: 긴 화면 [파일, 원본 w, 원본 h], top: 위에 고정되는 상태 막대 [파일, 원본 높이], over: 기기 테두리, hold/down/up: 초
          (opt.page.scrolls || []).forEach(({ box, img: [file, iw, ih], top, over, hold, down, up }) => {
            const wrap = el("div", "page-scroll"); at(wrap, box);
            const long = photo(dir + file, ""); long.className = "scroll-img"; long.decoding = "async"; wrap.append(long);
            if (top) { const t = photo(dir + top[0], ""); t.className = "scroll-top"; t.style.height = (top[1] * box[2] / iw) / box[3] * 100 + "%"; wrap.append(t); }
            img.append(wrap);
            if (over) { const o = photo(dir + over[0], ""); o.className = "page-over"; at(o, over.slice(1)); img.append(o); }
            const dist = (1 - box[3] / (ih * box[2] / iw)) * 100; // 긴 화면 높이 대비 이동 비율(%)
            // CSS 애니메이션으로 반복 (사파리 포함 모든 브라우저에서 타이머 없이 계속 움직임): 위에서 hold초 → down초 동안 아래로 → hold초 → up초 동안 위로
            const T = hold * 2 + down + up, pct = v => (v / T * 100).toFixed(2) + "%";
            long.style.setProperty("--dist", "-" + dist + "%");
            long.style.setProperty("--k1", pct(hold)); long.style.setProperty("--k2", pct(hold + down)); long.style.setProperty("--k3", pct(hold * 2 + down));
            long.style.animation = `page-scroll-${Math.round(T * 10)} ${T}s infinite`;
            const css = document.createElement("style");
            css.textContent = `@keyframes page-scroll-${Math.round(T * 10)} { 0%, ${pct(hold)} { transform: translateY(0); animation-timing-function: cubic-bezier(.45, .05, .2, 1); } ${pct(hold + down)}, ${pct(hold * 2 + down)} { transform: translateY(-${dist}%); animation-timing-function: cubic-bezier(.45, .05, .2, 1); } 100% { transform: translateY(0); } }`;
            document.head.append(css);
          });
          // dials: 원형 시간 다이얼 — 작은 시간 숫자들이 원을 따라 한 칸씩 돌고, 가운데 큰 시간이 10분씩 바뀌며 반복
          //   range: [lo, hi] 시작 시간 기준 10분 칸 수 — 이 범위 안에서만 앞으로 가고, 끝에 닿으면 잠깐 사라졌다가 처음 시간부터 다시 (예: [-2, 3] = 07:50 ~ 08:40)
          //   box: Figma 숫자 프레임 자리, c: 원 중심(box 안), r: 반지름, a: 칸당 위치 각도, t: 칸당 글자 회전, time: 시작 시간, big: 큰 시간 왼쪽 위(box 안)
          (opt.page.dials || []).forEach(({ box, c: [cx, cy], r, a, t: ta, time, big: [bx, by], range = [-3, 3], hold = 1.5, move = 0.9 }) => {
            const NS = 'http://www.w3.org/2000/svg', mk = (n, at = {}) => { const e = document.createElementNS(NS, n); for (const k in at) e.setAttribute(k, at[k]); return e; };
            const wrap = el('div', 'page-dial'); at(wrap, box);
            const svg = mk('svg', { viewBox: `0 0 ${box[2]} ${box[3]}`, preserveAspectRatio: 'none' });
            const defs = mk('defs'); svg.append(defs);
            const uid = 'dg' + Math.random().toString(36).slice(2, 7);
            Object.entries(DIAL_GLYPHS).forEach(([ch, [, d]]) => defs.append(mk('path', { id: uid + (ch === ':' ? 'c' : ch), d })));
            const wid = (str, size) => [...str].reduce((s, ch) => s + DIAL_GLYPHS[ch][0], 0) * size / 1000;
            const word = (g, str) => { let x = 0; [...str].forEach(ch => { g.append(mk('use', { href: '#' + uid + (ch === ':' ? 'c' : ch), x })); x += DIAL_GLYPHS[ch][0]; }); };
            const fmt = m => { m = ((m % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
            const base = +time.slice(0, 2) * 60 + +time.slice(3);
            const pos = u => { const al = -a * u * Math.PI / 180; return [cx + r * Math.cos(al), cy - r * Math.sin(al), ta * u]; };
            // 원래 그림의 숫자 가리개 (흰 바탕)
            const cover = mk('g', { fill: '#fff' }); svg.append(cover);
            for (let k = -8; k <= 8; k++) { if (!k) continue; const [x, y, rot] = pos(k), w = wid(fmt(base + k * 10), 12.5) + 6;
              cover.append(mk('rect', { x: -w / 2, y: -9.5, width: w, height: 19, transform: `translate(${x} ${y}) rotate(${rot})` })); }
            cover.append(mk('rect', { x: bx - 2, y: by - 1, width: wid(time, 26) + 5, height: 36 }));
            // 작은 숫자 17개 + 큰 숫자 2개(지금/다음)
            const small = [], ring = mk('g', { fill: '#99a3ab' }); svg.append(ring);
            for (let k = -8; k <= 8; k++) { const o = mk('g'), inner = mk('g'); o.append(inner); ring.append(o); small.push({ k, o, inner, txt: '' }); }
            const bigs = [0, 1].map(() => { const g = mk('g', { fill: '#3e8ede' }), inner = mk('g', { transform: `scale(${26 / 1000})` }); g.append(inner); svg.append(g); return { g, inner, txt: '' }; });
            wrap.append(svg); img.append(wrap);
            const setTxt = (o, str, size) => { if (o.txt === str) return; o.txt = str; o.inner.replaceChildren(); word(o.inner, str); o.w = wid(str, size); };
            const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
            const [lo, hi] = range, P = hi - lo + 1, off = n => lo + ((((n - lo) % P) + P) % P);
            const T = hold + move; let t0 = performance.now(), on = true;
            new IntersectionObserver(es => es.forEach(en => { on = en.isIntersecting; if (on) requestAnimationFrame(tick); })).observe(wrap);
            const tick = now => {
              if (!on) return;
              const t = (now - t0) / 1000, n = Math.floor(t / T), p = ease(Math.min(1, Math.max(0, (t - n * T - hold) / move))), o0 = off(n), jump = off(n + 1) !== o0 + 1, o = jump && p >= .5 ? off(n + 1) : o0, d = jump ? 0 : 1;
              ring.setAttribute('opacity', jump ? Math.abs(1 - 2 * p) : 1);
              small.forEach(s => { const u = s.k - d * p, [x, y, rot] = pos(u); setTxt(s, fmt(base + (o + s.k) * 10), 12.5);
                const au = Math.abs(u), op = Math.min(1, Math.max(0, (au - .45) / .55));
                s.inner.setAttribute('transform', `translate(${-s.w / 2} 4.5) scale(${12.5 / 1000})`);
                s.o.setAttribute('transform', `translate(${x} ${y}) rotate(${rot})`); s.o.setAttribute('opacity', op); });
              bigs.forEach((b, i) => { setTxt(b, fmt(base + (i ? off(n + 1) : o0) * 10), 26); const v = i ? p : 1 - p;
                b.g.setAttribute('transform', `translate(${bx} ${by + 26 + (i ? (1 - p) * 10 : -p * 10)})`); b.g.setAttribute('opacity', v); });
              requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          });
          // cars: 카드 캐러셀 — 카드들이 한 칸씩 왼쪽으로 넘어가며 끝없이 반복 (box: 보이는 칸, x0: 첫 카드 x(box 안), y: 카드 y, w/h: 카드 크기, gap: 카드 간격)
          (opt.page.cars || []).forEach(({ box, bg, imgs, x0, y, w: cw, h: ch, gap, hold = 2.4, move = 0.9 }) => {
            const wrap = el('div', 'page-car'); at(wrap, box); wrap.style.background = bg;
            const strip = el('div', 'page-car-strip'); wrap.append(strip);
            const N = imgs.length;
            for (let j = 0; j < N * 2; j++) { const p = photo(dir + imgs[j % N], ''); p.decoding = 'async';
              Object.assign(p.style, { left: (x0 + j * gap) / box[2] * 100 + '%', top: y / box[3] * 100 + '%', width: cw / box[2] * 100 + '%', height: ch / box[3] * 100 + '%' }); strip.append(p); }
            img.append(wrap);
            let n = 0;
            const step = () => { n++; strip.style.transition = `transform ${move}s cubic-bezier(.65, 0, .35, 1)`; strip.style.transform = `translateX(${-n * gap / box[2] * 100}%)`;
              setTimeout(() => { if (n === N) { n = 0; strip.style.transition = 'none'; strip.style.transform = 'none'; } setTimeout(step, hold * 1000); }, move * 1000 + 30); };
            setTimeout(step, hold * 1000);
          });
          // motifs: 아이덴티티 원 모션 (04 Trac:ing) — 원본 사이트의 Scale · Overlap · Intensity 원 움직임
          //   kind: scale(작은 원은 살짝 숨쉬고 큰 원이 커졌다 작아짐) | overlap(세 원이 벌어졌다 겹침) | intensity(원 진하기가 차례로 옅어졌다 진해짐)
          //   cover: 원래 그림의 원을 덮는 자리(페이지 좌표), bg: 바탕색, c: [cx, cy, r, 진하기, (dx, dy)]
          (opt.page.motifs || []).forEach(({ kind, cover, bg = '#f5f5f5', c }) => {
            const NS = 'http://www.w3.org/2000/svg', mk = (n, a = {}) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
            const wrap = el('div', 'page-motif is-' + kind); at(wrap, cover);
            const svg = mk('svg', { viewBox: cover.join(' '), preserveAspectRatio: 'none' });
            svg.append(mk('rect', { x: cover[0], y: cover[1], width: cover[2], height: cover[3], fill: bg }));
            c.forEach(([cx, cy, r, a, dx = 0, dy = 0], i) => { const ci = mk('circle', { class: 'x-mc', cx, cy, r, fill: '#3988d5', 'fill-opacity': a, stroke: '#3e8ede', 'stroke-width': .4, 'stroke-dasharray': '.8 .8' });
              ci.style.setProperty('--i', i); ci.style.setProperty('--a', a); ci.style.setProperty('--dx', dx + 'px'); ci.style.setProperty('--dy', dy + 'px'); svg.append(ci); });
            wrap.append(svg); img.append(wrap);
            new IntersectionObserver(es => es.forEach(en => wrap.classList.toggle('is-on', en.isIntersecting))).observe(wrap);
          });
          // floats: 사진 위 라벨(점 + 글자)이 살짝 떠다님 (01 MOA — No Reference Point · Hard Alone · Low Achivement)
          //   bg: 라벨 없는 사진 [파일, x, y, w, h] 으로 원래 라벨을 덮고, items: [라벨 이미지, x, y, w, h, 점 중심 x, 점 중심 y, 점 색]
          //   라벨마다 위아래로 천천히 오르내리고(엇갈린 박자), 점에서는 옅은 원이 퍼져 나감
          (opt.page.floats || []).forEach(({ bg, items }) => {
            const wrap = el('div', 'page-floats');
            const b = photo(dir + bg[0], ''); b.className = 'floats-bg'; b.decoding = 'async'; at(b, bg.slice(1)); wrap.append(b);
            items.forEach(([file, x, y, w, h, dx, dy, c], i) => {
              const it = el('div', 'float-item'); at(it, [x, y, w, h]); it.style.setProperty('--i', i);
              const l = photo(dir + file, ''); l.className = 'float-label'; l.decoding = 'async'; it.append(l);
              const p = el('i', 'float-pulse'); Object.assign(p.style, { left: dx / w * 100 + '%', top: dy / h * 100 + '%', color: c }); it.append(p);
              wrap.append(it);
            });
            img.append(wrap);
            new IntersectionObserver(es => es.forEach(en => wrap.classList.toggle('is-on', en.isIntersecting))).observe(b);
          });
          // mirrors: 거울 화면 모션 (04 Trac:ing) — 원본 사이트 yflora0512.github.io/tracing 의 화면 모션을 같은 레이어 이미지·타이밍으로 옮김
          //   kind: 'home'(08:10 홈 — 홈 버튼 눌림 → 알림 · 그래프 · 막대) | 'change'(21:53 피부 변화 — 전체·이마·볼·턱 탭이 바뀌며 그래프가 움직임) | 'guide'(블러셔 진행 바)
          //   box: 화면 자리. 레이어 좌표는 원본과 같은 1151×653(guide는 638×130) 기준, --k = 화면 폭 / 기준 폭
          if ((opt.page.mirrors || []).length && !document.getElementById('pretendard-css')) {
            const l = document.createElement('link'); l.id = 'pretendard-css'; l.rel = 'stylesheet';
            l.href = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css'; document.head.append(l);
          }
          (opt.page.mirrors || []).forEach(({ kind, box, r }) => {
            const wrap = el('div', 'page-mir'); at(wrap, box);
            wrap.style.borderRadius = `${r / box[2] * 100}% / ${r / box[3] * 100}%`;
            const K = v => `calc(${v} * var(--k))`;
            const pos = (n, [x, y, w, h]) => Object.assign(n.style, { left: K(x), top: K(y), width: K(w), height: K(h) });
            const im = (file, cls) => { const p = photo(dir + file, ''); p.decoding = 'async'; if (cls) p.className = cls; return p; };
            const NS = 'http://www.w3.org/2000/svg', mk = (n, a = {}) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
            let seen = false; new IntersectionObserver(es => es.forEach(en => { seen = en.isIntersecting; }), { rootMargin: '0px 0px -10% 0px' }).observe(wrap);
            const loop = (fn, first) => { const run = () => { const ms = seen ? fn() : 300; setTimeout(run, ms); }; setTimeout(run, first); };
            if (kind === 'home') {
              const P = { home: [1063, 100.9, 41.6, 41.6], ftitle: [746.5, 186.5, 262.2, 32], farea: [755.3, 255.4, 244.7, 43], fline: [755.2, 254.6, 244.8, 26.3], ftoday: [999.5, 280, .8, 18.4], fdot: [995.2, 275.2, 9.6, 9.6], ftip: [943.3, 228.1, 77.4, 58.4],
                b1: [744.1, 478.9, 32.6, 113.8], b2: [783.2, 485.4, 32.7, 107.3], b3: [822.2, 475.6, 32.7, 117], b4: [861.3, 495.1, 32.7, 97.5], b5: [900.3, 508.1, 32.7, 84.5], b6: [939.4, 521.1, 32.7, 71.5], b7: [978.4, 540.6, 32.7, 52], bdot: [990.7, 536.7, 8, 7.9], btip: [933, 425.3, 89.2, 69.2] };
              const x = el('div', 'x-hm'); x.style.setProperty('--base', 1151);
              x.append(im('hm-bg.jpg', 'x-hm__bg'));
              const ring = el('i', 'x-hm__ring'); pos(ring, P.home); x.append(ring);
              const hb = im('hm-home.png', 'x-hm__home'); pos(hb, P.home); x.append(hb);
              const al = el('div', 'x-hm__alert'); pos(al, [725.7, 89, 303.7, 43.2]);
              al.append(im('hm-bar.png'));
              const at1 = im('hm-alert.png', 'x-hm__atxt'); pos(at1, [740.1 - 725.7, 101.7 - 89, 176.6, 17.6]);
              const at2 = im('hm-arr.png', 'x-hm__atxt'); pos(at2, [1010.1 - 725.7, 102.5 - 89, 5, 16]);
              al.append(at1, at2); x.append(al);
              const L = (n, cls, d) => { const p = im(`hm-${n}.png`, `x-hm__l ${cls}`); pos(p, P[n]); p.style.setProperty('--d', d + 's'); x.append(p); };
              L('ftitle', 'x-hm__up', .4); L('farea', 'x-hm__wipe', .5); L('fline', 'x-hm__wipe', .4); L('ftoday', 'x-hm__up', 1.2); L('fdot', 'x-hm__pop', 1.2); L('ftip', 'x-hm__up', 1.3);
              ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'].forEach((n, i) => L(n, 'x-hm__bar', .4 + i * .06)); L('bdot', 'x-hm__pop', 1.15); L('btip', 'x-hm__up', 1.25);
              wrap.append(x);
              loop(() => { const on = !x.classList.contains('is-on'); x.classList.toggle('is-on', on); return on ? 4200 : 1000; }, 1100);
            }
            if (kind === 'change') {
              const U = [[84.4,0,[.09,.33,.36,.3,.07],[269.1,269.1,330.6,310.1]],[107.4,0,[.06,.18,.46,.26,.16],[269.1,269.1,310.1,310.1]],[130.3,0,[.17,.26,.41,.17],[289.6,289.6,310.1,310.1]],[153.2,0,[.11,.26,.33,.3,.09],[289.6,289.6,289.6,310.1]],[176.2,0,[.23,.35,.27,.2],[310.1,310.1,289.6,310.1]],[199.1,0,[.09,.34,.44,.2,.1],[310.1,330.6,269.1,289.6]],[222.1,0,[.17,.46,.34,.13],[330.6,351.1,269.1,289.6]],[245,0,[.14,.26,.51,.24,.05],[330.6,330.6,269.1,289.6]],[268,0,[.05,.27,.36,.37,.12],[330.6,330.6,248.6,248.6]],[290.9,0,[.15,.42,.29,.2],[351.1,351.1,289.6,269.1]],[313.9,0,[.18,.27,.39,.16],[351.1,330.6,310.1,269.1]],[336.8,0,[.23,.36,.26,.2],[351.1,330.6,310.1,248.6]],[359.7,0,[.18,.47,.33,.12],[351.1,310.1,330.6,269.1]],[382.7,0,[.05,.27,.36,.37,.12],[330.6,289.6,330.6,269.1]],[405.6,0,[.12,.22,.46,.21,.08],[330.6,289.6,330.6,289.6]],[428.5,0,[.24,.37,.26,.19],[330.6,310.1,330.6,310.1]],[451.5,0,[.11,.24,.55,.26,.07],[310.1,310.1,310.1,310.1]],[474.5,0,[.14,.4,.31,.23],[310.1,330.6,289.6,310.1]],[497.4,0,[.11,.26,.33,.3,.09],[289.6,330.6,269.1,310.1]],[520.3,1,[.12,.25,.53,.25,.06],[269.1,330.6,269.1,310.1]],[543.3,1,[.13,.39,.31,.23],[269.1,351.1,269.1,310.1]],[566.3,1,[.23,.3,.34,.11],[269.1,351.1,289.6,310.1]],[589.2,1,[.34,.44,.2,.1],[269.1,371.7,310.1,310.1]],[612.1,1,[.25,.52,.24,.05],[269.1,371.7,310.1,289.6]],[635.1,1,[.33,.36,.3,.07],[269.1,371.7,330.6,289.6]],[658,1,[.2,.49,.23,.11],[269.1,371.7,330.6,269.1]]];
              const Y = [{g:[317.4,323.9,332.1,341.4,351.1,360.9,370.3,378.4,384.9,389.4,391.9,391.9,389.4,384.9,378.4,370.3,360.9,351.1,341.4],b:[318.6,310.5,303.9,299.4,297,297,299.4]},{g:[327.1,333.1,340.1,349.1,360.1,372.1,381.1,387.1,389.1,385.1,376.1,365.1,355.1,348.1,345.1,347.1,353.1,362.1,372.1],b:[381.2,388.2,392.2,394.2,395.2,396.2,397.2]},{g:[382.1,375.1,362.1,346.1,330.1,317.1,309.1,307.1,312.1,325.1,342.1,360.1,375.1,383.1,382.1,373.1,358.1,340.1,325.1],b:[316.2,315.2,322.2,334.2,347.2,359.2,367.2]},{g:[362.1,365.1,367.1,365.1,358.1,347.1,334.1,322.1,311.1,304.1,301.1,303.1,309.1,319.1,331.1,343.1,353.1,359.1,361.1],b:[358.2,351.2,341.2,330.2,320.2,312.2,307.2]}];
              const H2 = [95.8,118.8,141.8,164.8,187.7,210.6,233.6,256.6,279.4,302.4,325.4,348.3,371.3,394.1,417.1,440.1,463.1,485.9,508.9], H3 = [531.8,554.8,577.7,600.7,623.6,646.5,669.5];
              const CX = [57.5, 215, 372.5, 529.9], V = [['68', '31', '+18%'], ['55', '25', '+09%'], ['76', '30', '+30%'], ['76', '55', '+24%']], TABS = [['전체', 497.9, 48.8], ['이마', 548.3, 48.8], ['볼', 598.6, 38.8], ['턱', 639, 38.8]];
              const x = el('div', 'x-chg'); x.style.setProperty('--base', 1151);
              x.append(im('change-bg.jpg', 'x-chg__bg'));
              const pill = el('i', 'x-chg__pill'); x.append(pill);
              const tabs = TABS.map(([t, l, w]) => { const s = el('span', 'x-chg__tab'); s.textContent = t; s.style.left = K(l); s.style.width = K(w); x.append(s); return s; });
              [['최고', 57.5], ['최저', 111.1], ['최근 4주 변화', 165.7]].forEach(([t, l]) => { const s = el('span', 'x-chg__lab'); s.textContent = t; s.style.left = K(l); x.append(s); });
              const vals = [57.5, 111.1, 165.7].map((l, i) => { const s = el('span', 'x-chg__val' + (i === 2 ? ' is-blue' : '')); s.style.left = K(l); x.append(s); return s; });
              const svg = mk('svg', { class: 'x-chg__svg', viewBox: '0 0 1151 653' }), cid = 'xc' + Math.random().toString(36).slice(2, 7);
              const defs = mk('defs'), cp = mk('clipPath', { id: cid }); cp.append(mk('rect', { x: 84, y: 269.1, width: 597, height: 164 })); defs.append(cp); svg.append(defs);
              const gg = mk('g', { 'clip-path': `url(#${cid})` }); svg.append(gg);
              const cols = U.map(([cx0, blue, ops, ys], A) => { const g = mk('g', { class: 'x-chg__col' }); g.style.transitionDelay = A * 18 + 'ms';
                ops.forEach((o, q) => g.append(mk('rect', { x: cx0, y: ys[0] + 20.5 * q, width: 21.48, height: 19.02, rx: 2.24, fill: blue ? '#3e8ede' : '#9e9e9e', 'fill-opacity': o }))); gg.append(g); return [g, ys]; });
              const gl = mk('polyline', { class: 'x-chg__gline' }), bl = mk('polyline', { class: 'x-chg__bline' }); svg.append(gl, bl);
              const gd = H2.map(cx0 => { const c = mk('circle', { cx: cx0, r: 2.24, fill: '#9e9e9e' }); svg.append(c); return c; });
              const bd = H3.map(cx0 => { const c = mk('circle', { cx: cx0, r: 2.98, fill: '#222' }); svg.append(c); return c; });
              x.append(svg);
              const card = el('i', 'x-chg__card'); x.append(card); x.append(im('change-cards.png', 'x-chg__cards'));
              wrap.append(x);
              const M = { g: [...Y[0].g], b: [...Y[0].b] };
              const draw = () => { gl.setAttribute('points', H2.map((v, i) => `${v},${M.g[i]}`).join(' ')); bl.setAttribute('points', [`${H2[18]},${M.g[18]}`, ...H3.map((v, i) => `${v},${M.b[i]}`)].join(' '));
                M.g.forEach((v, i) => gd[i].setAttribute('cy', v)); M.b.forEach((v, i) => bd[i].setAttribute('cy', v)); };
              const ez = l => l < .5 ? 4 * l * l * l : 1 - Math.pow(-2 * l + 2, 3) / 2;
              let c = 0, raf = 0;
              const set = (n, first) => { c = n; const [l, w] = [TABS[c][1], TABS[c][2]]; pill.style.left = K(l); pill.style.width = K(w);
                tabs.forEach((t, i) => t.classList.toggle('is-on', i === c));
                vals.forEach((s, i) => { const b = document.createElement('b'); b.textContent = V[c][i]; s.replaceChildren(b); });
                cols.forEach(([g, ys]) => { g.style.transform = `translateY(${ys[c] - ys[0]}px)`; });
                card.style.left = K(CX[c]);
                if (first) { draw(); return; }
                const from = { g: [...M.g], b: [...M.b] }, to = Y[c]; let t0; cancelAnimationFrame(raf);
                const step = now => { t0 ??= now; const dt = now - t0; let done = true;
                  const m = (a, b2, k) => { const z = Math.min(1, Math.max(0, (dt - k * 14) / 650)); if (z < 1) done = false; return a + (b2 - a) * ez(z); };
                  M.g = from.g.map((v, i) => m(v, to.g[i], i)); M.b = from.b.map((v, i) => m(v, to.b[i], i + 19)); draw(); if (!done) raf = requestAnimationFrame(step); };
                raf = requestAnimationFrame(step); };
              set(0, true);
              loop(() => { set((c + 1) % 4); return 1500; }, 1500);
            }
            if (kind === 'guide') {
              const G = [{ a: '광대 위쪽에 ', b: '두드려요', step: '블러셔 3/4', left: '4분' }, { a: '남은 색을 ', b: '블렌딩해요', step: '블러셔 4/4', left: '2분' }];
              const SEG = [[128, 114.3], [246.4, 76.2], [326.7, 114.3], [445, 76.2]], DL = 1300, EC = [150, 450];
              const x = el('div', 'x-guide'); x.style.setProperty('--base', 638);
              x.append(im('m4-bg.jpg'));
              const sets = G.map(g => { const d = el('div', 'x-guide__set');
                const msg = el('p', 'x-guide__msg'); msg.append(g.a); const em = document.createElement('em'); em.textContent = '가볍게'; msg.append(em, ' ' + g.b);
                const st = el('p', 'x-guide__step'); st.textContent = g.step;
                const lf = el('p', 'x-guide__left'); const bb = document.createElement('b'); bb.textContent = g.left; lf.append(bb, ' 남음');
                d.append(msg, st, lf); x.append(d); return d; });
              const segs = SEG.map(([l, w]) => { const i = el('i', 'x-guide__seg'); i.style.left = K(l); i.style.width = K(w); const b = document.createElement('b'); i.append(b); x.append(i); return [i, b]; });
              wrap.append(x);
              let c = 0, f = false;
              const paint = () => { const g = 2 + c; sets.forEach((s, i) => s.classList.toggle('is-on', i === c));
                segs.forEach(([i, b], k) => { const done = k < g, on = (k === g && f) || done; i.classList.toggle('is-done', done);
                  b.style.transitionDuration = k === g && f ? `${DL}ms, 0.4s` : '0s, 0.4s'; b.style.transform = `scaleX(${on ? 1 : 0})`; }); };
              paint();
              loop(() => { if (!f) { f = true; paint(); return DL + EC[c]; } f = false; c = 1 - c; paint(); return 80; }, 400);
            }
            img.append(wrap);
          });
          // vids 여섯째 칸(선택): { r: 모서리, over: [파일, x, y, w, h] 영상 위 기기 테두리(투명 PNG),
          //   toggle: { box, knob: [x, y, w, h](box 안), imgs: [A 글자, B 글자], at: 초 } — 영상 재생 시간에 맞춰 바뀌는 일간/주간 토글 (at초부터 끝까지 B)
          vids.forEach(([name, x, y, vw, vh, o = {}]) => {
            const v = el('video', 'page-vid');
            ['muted', 'loop', 'playsinline', 'autoplay'].forEach(a => v.setAttribute(a, ''));
            v.muted = true; v.autoplay = true; v.preload = 'auto';
            v.poster = av(dir + name + '.jpg'); v.src = av(dir + name + '.mp4');
            at(v, [x, y, vw, vh]);
            if (o.r) v.style.borderRadius = (o.r / vw * 100) + '% / ' + (o.r / vh * 100) + '%';
            img.append(v);
            if (o.over) { const ov = photo(dir + o.over[0], ''); ov.className = 'page-over'; ov.decoding = 'async'; at(ov, o.over.slice(1)); img.append(ov); }
            if (o.toggle) {
              const { box, knob: [kx, ky, kw, kh], imgs: [ia, ib], at: t0 } = o.toggle, [, , bw, bh] = box;
              const tg = el('div', 'page-tg'); at(tg, box);
              const kn = el('i', 'page-tg-knob');
              Object.assign(kn.style, { left: kx / bw * 100 + '%', top: ky / bh * 100 + '%', width: kw / bw * 100 + '%', height: kh / bh * 100 + '%' });
              const ta = photo(dir + ia, ''), tb = photo(dir + ib, ''); ta.className = 'page-tg-a'; tb.className = 'page-tg-b';
              tg.append(kn, ta, tb); img.append(tg);
              // 영상의 현재 재생 시간으로 상태 결정 (Safari가 영상을 이미지로 바꿔 끼운 경우엔 시계 기준으로 같은 주기)
              let dur = 0; v.addEventListener('loadedmetadata', () => { dur = v.duration; });
              const tick = () => {
                const t = v.isConnected ? v.currentTime : (dur ? performance.now() / 1000 % dur : 0);
                tg.classList.toggle('is-b', t >= t0);
                requestAnimationFrame(tick);
              };
              requestAnimationFrame(tick);
            }
          });
          img.classList.add('project-shot');
          g.append(img);
          return;
        }
        if (opt?.toggle) {
          // 두 상태를 오가는 화면 모션 (예: 02 k11 메이크업 STEP 카드: 항목 → 설명 카드가 열리고 아래 항목이 내려감 → 다시 닫힘).
          // toggle.box = [x, y, w, h] (920×532 기준), parts = [파일, x, y, w, h, 종류, 내려가는 거리] (box 안 픽셀 기준, box 크기 = toggle.px).
          // 종류: still(고정) · out(사라짐) · in(나타남) · move(아래로 이동). 시간: a(A 머묾) → ab(전환) → b(B 머묾) → ba(전환), 반복.
          const { box: [x, y, w, hh], px: [pw, ph], parts, a, ab, b, ba, radius } = opt.toggle;
          img = el('div', 'project-fx fx-plain');
          img.setAttribute('role', 'img'); img.setAttribute('aria-label', alt || '');
          const still = photo(src, ''); still.loading = 'lazy'; still.decoding = 'async'; still.className = 'fx-bg';
          const card = el('div', 'fx-toggle');
          Object.assign(card.style, { left: x / 9.2 + '%', top: y / 5.32 + '%', width: w / 9.2 + '%', height: hh / 5.32 + '%' });
          if (radius) card.style.borderRadius = radius;
          const T = a + ab + b + ba, pct = t => (t / T * 100).toFixed(3) + '%';
          const name = 'fxtg' + [a, ab, b, ba].map(v => Math.round(v * 1000)).join('_');
          if (!document.getElementById(name)) {
            const k = (from, to) => `0%, ${pct(a)} { ${from} } ${pct(a + ab)}, ${pct(a + ab + b)} { ${to} } 100% { ${from} }`;
            const st = document.createElement('style'); st.id = name;
            st.textContent = `@keyframes ${name}-out { ${k('opacity: 1', 'opacity: 0')} } @keyframes ${name}-in { ${k('opacity: 0', 'opacity: 1')} } @keyframes ${name}-move { ${k('transform: none', 'transform: translateY(var(--dy))')} }`;
            document.head.append(st);
          }
          parts.forEach(([file, px, py, pw2, ph2, kind, dy]) => {
            const p = photo(src.replace(/[^/]+\.jpg$/, 'fx/' + file), ''); p.decoding = 'async';
            Object.assign(p.style, { left: px / pw * 100 + '%', top: py / ph * 100 + '%', width: pw2 / pw * 100 + '%', height: ph2 / ph * 100 + '%' });
            if (kind === 'in') p.style.opacity = 0;
            if (kind !== 'still') p.style.animation = `${name}-${kind} ${T}s infinite ease-in-out`;
            if (dy) p.style.setProperty('--dy', dy / ph2 * 100 + '%');
            card.append(p);
          });
          img.append(still, card);
        } else if (opt?.draw) {
          // 아이콘이 그려지는 모션 (예: 08 h4 Grinder · Dripper · Kettle): 아이콘을 뺀 배경(fx/<이름>-bg.jpg) 위에
          // 선이 차례로 그려지는 SVG(fx/<이름>-draw.svg, 안에 CSS 애니메이션 포함)를 겹침. 그려진 뒤 잠시 머물고 사라졌다 다시 그려짐 (반복)
          img = el('div', 'project-fx fx-plain');
          img.setAttribute('role', 'img'); img.setAttribute('aria-label', alt || '');
          const bg = photo(src.replace(/([^/]+)\.jpg$/, 'fx/$1-bg.jpg'), ''); bg.loading = 'lazy'; bg.decoding = 'async'; bg.className = 'fx-bg';
          const dr = photo(src.replace(/([^/]+)\.jpg$/, 'fx/$1-draw.svg'), ''); dr.decoding = 'async';
          img.append(bg, dr);
        } else if (opt?.swatch) {
          // 컬러 칩 모션 (예: 03 e9 Color): 줄무늬 칸은 그대로 두고, 칸마다 색이 대표색으로 부드럽게 바뀜 (위 칸부터 차례로).
          // 모두 대표색이 되어 잠시 머문 뒤, 다시 위 칸부터 차례로 원래 톤으로 부드럽게 돌아옴. 끝없이 반복.
          // swatch.boxes = [{ box: [x, y, w, h], r: 모서리, rows: [[y, h, 색], …] (위→아래, 920×532 기준), solid: 대표색 }]
          // swatch.text = [x, y, w, h]: 칩 위 글자(fx/<이름>-text.png, 투명 배경)를 다시 얹는 자리
          const STRIPES = 2.4, FADE = 1.8, STAGGER = .2, SOLID = 1.6, EASE = 'cubic-bezier(.37, 0, .63, 1)';
          img = el('div', 'project-fx fx-plain');
          img.setAttribute('role', 'img'); img.setAttribute('aria-label', alt || '');
          const still = photo(src, ''); still.loading = 'lazy'; still.decoding = 'async'; still.className = 'fx-bg';
          img.append(still);
          const css = [];
          opt.swatch.boxes.forEach(({ box: [x, y, w, hh], r, rows, solid }, bi) => {
            const chip = el('div', 'fx-swatch');
            Object.assign(chip.style, { left: x / 9.2 + '%', top: y / 5.32 + '%', width: w / 9.2 + '%', height: hh / 5.32 + '%', borderRadius: (r / w * 100) + '% / ' + (r / hh * 100) + '%', background: solid });
            const wave = FADE + (rows.length - 1) * STAGGER, T = STRIPES + wave + SOLID + wave, pct = t => (t / T * 100).toFixed(3) + '%';
            rows.forEach(([ry, rh, c], k) => {
              const row = el('i');
              const bottom = k === rows.length - 1 ? hh : rows[k + 1][0] - y;   // 다음 칸까지 이어 칠해 틈이 없게
              Object.assign(row.style, { top: (ry - y) / hh * 100 + '%', height: (Math.max(bottom, ry - y + rh) - (ry - y)) / hh * 100 + '%', background: c });
              if (c.toLowerCase() !== solid.toLowerCase()) {
                const go = STRIPES + k * STAGGER, back = STRIPES + wave + SOLID + k * STAGGER;
                const name = 'fxsw' + bi + '_' + k;
                css.push(`@keyframes ${name} { 0%, ${pct(go)} { background-color: ${c}; animation-timing-function: ${EASE} } ${pct(go + FADE)}, ${pct(back)} { background-color: ${solid}; animation-timing-function: ${EASE} } ${pct(back + FADE)}, 100% { background-color: ${c} } }`);
                row.style.animation = `${name} ${T}s linear infinite`;
              }
              chip.append(row);
            });
            img.append(chip);
          });
          const st = document.createElement('style'); st.textContent = css.join('\n'); document.head.append(st);
          if (opt.swatch.text) {
            const [x, y, w, hh] = opt.swatch.text;
            const t = photo(src.replace(/([^/]+)\.jpg$/, 'fx/$1-text.png'), ''); t.decoding = 'async'; t.className = 'fx-swtext';
            Object.assign(t.style, { left: x / 9.2 + '%', top: y / 5.32 + '%', width: w / 9.2 + '%', height: hh / 5.32 + '%' });
            img.append(t);
          }
        } else if (opt?.seq) {
          // 아이콘 모션 (예: 02 k8 % 아이콘): Figma 변형 n개가 차례로 교차 전환(머묾 hold초 → 전환 fade초), 끝없이 반복.
          // fx/<이름>-s1.png … -sN.png (투명 배경 흰 모양) 을 seq.box [x, y, w, h] 자리에 겹치고, 원본의 첫 모양은 seq.bg 색으로 덮음.
          const { box: [x, y, w, hh], n, hold, fade, bg } = opt.seq;
          img = el('div', 'project-fx fx-plain');
          img.setAttribute('role', 'img'); img.setAttribute('aria-label', alt || '');
          const still = photo(src, ''); still.loading = 'lazy'; still.decoding = 'async'; still.className = 'fx-bg';
          const seq = el('div', 'fx-seq');
          Object.assign(seq.style, { left: x / 9.2 + '%', top: y / 5.32 + '%', width: w / 9.2 + '%', height: hh / 5.32 + '%', background: bg });
          const T = n * (hold + fade), pct = t => (t / T * 100).toFixed(3) + '%';
          const name = 'fxseq' + Math.round(T * 1000) + '_' + Math.round(hold * 1000);
          if (!document.getElementById(name)) {
            const st = document.createElement('style'); st.id = name;
            st.textContent = `@keyframes ${name} { 0%, ${pct(hold)} { opacity: 1 } ${pct(hold + fade)}, ${pct(T - fade)} { opacity: 0 } 100% { opacity: 1 } }`;
            document.head.append(st);
          }
          for (let i = 0; i < n; i++) {
            const s = photo(src.replace(/([^/]+)\.jpg$/, `fx/$1-s${i + 1}.png`), ''); s.decoding = 'async';
            s.style.animation = `${name} ${T}s ${i * (hold + fade) - T}s infinite ease-in-out`;
            seq.append(s);
          }
          img.append(still, seq);
        } else if (opt?.video && !opt.fx) {
          // 레이어 없는 화면 (예: e17 카드 · e18 가이드): 원본 이미지 위에 영상만
          img = el('div', 'project-fx fx-plain');
          img.setAttribute('role', 'img'); img.setAttribute('aria-label', alt || '');
          const still = photo(src, ''); still.loading = 'lazy'; still.decoding = 'async'; still.className = 'fx-bg';
          img.fxVideo = fxVideo(opt.video, src.replace(/([^/]+)\.jpg$/, 'fx/$1-'));
          img.append(still, img.fxVideo);
          if (opt.over) {
            // 영상 위에 오는 기기 테두리 (예: 02 k12 폰 목업) — fx/<이름>-over.png, [x, y, w, h] 920×532 기준
            const o = photo(src.replace(/([^/]+)\.jpg$/, 'fx/$1-over.png'), ''); o.loading = 'lazy'; o.decoding = 'async';
            const [x, y, w, hh] = opt.over;
            Object.assign(o.style, { left: x / 9.2 + '%', top: y / 5.32 + '%', width: w / 9.2 + '%', height: hh / 5.32 + '%' });
            img.append(o);
          }
        } else if (opt?.fx) {
          // 기능 설명 모션 (05 Trac:ing): 배경 → 다이얼 → 제목 → 화면 → 옆 글 순서로 겹친 투명 레이어.
          // 파일: 같은 폴더 fx/<이름>-<층>.webp (배경만 .jpg). 화면에 들어오면 .is-in 으로 차례로 등장.
          img = el('div', 'project-fx');
          img.setAttribute('role', 'img'); img.setAttribute('aria-label', alt || '');
          if (opt.bg) img.style.background = opt.bg;
          const base = src.replace(/([^/]+)\.jpg$/, 'fx/$1-');
          opt.fx.forEach(L => {
            let layer = photo(base + L + (L === 'bg' ? '.jpg' : '.webp'), '');
            layer.loading = 'lazy'; layer.decoding = 'async';
            if (L === 'ui' && opt.video) {   // UI 패널이 다 올라온 뒤 재생
              const wrap = el('div'); wrap.append(layer); layer = wrap;
              img.fxVideo = fxVideo(opt.video, base);
              wrap.append(img.fxVideo);
            }
            layer.classList.add('fx-' + L);
            img.append(layer);
          });
        } else if (src.endsWith('.mp4')) {
          // 영상: 소리 없이 자동 재생 · 반복.
          // 층: 영상(첫 화면 .jpg) → Figma 색 레이어(#313131 50%) → 아이콘·글자(-overlay.png)
          img = el('div', 'project-video');
          img.setAttribute('role', 'img'); img.setAttribute('aria-label', alt || '');
          const v = el('video');
          // Safari 자동 재생: src보다 먼저 muted · playsinline 속성을 달아야 함
          ['muted', 'loop', 'autoplay', 'playsinline'].forEach(a => v.setAttribute(a, ''));
          v.muted = true; v.preload = 'auto';
          v.poster = av(src.replace(/\.mp4$/, '.jpg'));
          v.src = av(src);
          if (opt?.steps) {
            // 영상은 그대로 반복하고, 그 위의 아이콘·글자 층(steps: [<이름>-overlay.png, …])만 차례로 부드럽게 바뀌며 끝없이 반복.
            // keep = [y, h] (920×532 기준): 모든 층에 같은 제목 줄 — 첫 층에서 잘라 늘 보이게 두고, 바뀌는 층에서는 빼서 깜빡임이 없게
            const { steps, hold = 5, fade = 1.2, keep } = opt.steps, n = steps.length, T = n * (hold + fade), pc = t => (t / T * 100).toFixed(2) + '%';
            const dir = src.replace(/[^/]+$/, '');
            img.append(v, el('div', 'project-video-tint'));
            const ins = keep ? [keep[0] / 5.32, (532 - keep[0] - keep[1]) / 5.32] : null;
            const css = [];
            steps.forEach((name, i) => {
              const ov = photo(dir + name, ''); ov.decoding = 'async';
              if (ins) ov.style.clipPath = `polygon(0 0, 100% 0, 100% ${ins[0]}%, 0 ${ins[0]}%, 0 ${100 - ins[1]}%, 100% ${100 - ins[1]}%, 100% 100%, 0 100%)`;
              // 층마다 hold초 보이고 fade초 동안 다음 층과 겹쳐 바뀜 (P = hold + fade 간격으로 차례로)
              const k = 'vstep' + n + '_' + i, P = hold + fade, io = 'animation-timing-function:ease-in-out';
              css.push(i === 0
                ? `@keyframes ${k}{0%,${pc(hold)}{opacity:1;${io}}${pc(P)},${pc(T - fade)}{opacity:0;${io}}100%{opacity:1}}`
                : `@keyframes ${k}{0%,${pc(P * i - fade)}{opacity:0;${io}}${pc(P * i)},${pc(P * i + hold)}{opacity:1;${io}}${pc(P * i + P)},100%{opacity:0}}`);
              ov.style.animation = `${k} ${T}s linear infinite`;
              img.append(ov);
            });
            if (ins) {
              const t = photo(dir + steps[0], ''); t.decoding = 'async';
              t.style.clipPath = `inset(${ins[0]}% 0 ${ins[1]}% 0)`;
              img.append(t);
            }
            const st = document.createElement('style'); st.textContent = css.join('\n'); document.head.append(st);
          } else {
            const ov = photo(src.replace(/\.mp4$/, '-overlay.png'), '');
            img.append(v, el('div', 'project-video-tint'), ov);
          }
        } else {
          img = photo(src, alt);
          img.loading = 'lazy'; img.decoding = 'async';
        }
        img.classList.add('project-shot');
        img.width = 920; img.height = h || 532;
        if (h) img.style.setProperty("--ar", `920 / ${h}`);   // 폭에 맞춰 같은 비율로 (데스크톱 926 · 모바일 화면 폭)
        // card: 'l' | 'r' — Tracing·MOA(Figma _최종)처럼 섹션 앞에 놓는 회색 설명 카드(463×179, 4배 이미지). 칸 절반 폭으로 왼쪽/오른쪽에 붙음
        if (opt?.card) { img.classList.add('project-note', 'is-' + opt.card); img.width = 463; img.height = 179; img.style.setProperty('--ar', '463 / 179'); }
        g.append(img);
      });
      content.append(g);
    });

    // 다음 프로젝트: 라벨 · 메타 줄 (썸네일 카드 없음) — 제목을 누르면 다음 프로젝트로
    const up = el('div', 'project-group project-upnext');
    const label = el('header', 'project-label');
    const h2 = el('h2', 'title');
    const nextTitle = el('a', 'project-upnext-link', next.title);
    nextTitle.href = 'project.html?id=' + next.no;
    nextTitle.dataset.cursor = 'detail-dark';
    nextTitle.setAttribute('aria-label', `다음 프로젝트: ${next.no} ${next.title}`);
    h2.append(nextTitle);
    label.append(el('span', 'no', next.no), h2);
    const meta = el('footer', 'project-meta');
    const back = el('a', 'project-back', 'ALL WORK'); back.href = 'work.html#all';
    // 아래 NEXT도 위 제목과 같은 다음 프로젝트로 (한 칸 건너뛰지 않게)
    const nn = el('a', 'project-next', `NEXT  ${next.no}`); nn.href = 'project.html?id=' + next.no;
    nn.dataset.cursor = 'detail-dark';
    nn.setAttribute('aria-label', `다음 프로젝트: ${next.no} ${next.title}`);
    meta.append(el('span', 'no', next.year), el('span', 'title', next.cat), back, nn);
    up.append(label, meta);
    content.append(up);
  }

  // 스크롤해도 로고는 왼쪽 같은 자리에: 화면에 고정된 별도 층(같은 1920×1080 좌표)으로 옮김
  const brandStage = el('div', 'stage brand-stage');
  if (hasMore) {
    const layer = el('div', 'brand-layer');
    layer.append(brandStage);
    document.body.append(layer);
    brandStage.append($('brand'));
    // 스크롤한 만큼 그려지는 왼쪽 위 삼각형 (js/scroll-tri.js)
    brandStage.insertAdjacentHTML('beforeend', '<svg class="scroll-tri" id="scroll-tri" viewBox="0 0 44 38" aria-hidden="true"><polygon class="scroll-tri-line" points="22,1.5 42.5,36.5 1.5,36.5" pathLength="1" /><rect class="scroll-tri-dot" x="20.5" y="0" width="3" height="3" /><rect class="scroll-tri-dot" x="41" y="35" width="3" height="3" /><rect class="scroll-tri-dot" x="0" y="35" width="3" height="3" /></svg>');
  }

  // 1920 × 1080 기준 축소/확대. 아래 내용은 transform이라 높이를 직접 맞춰 줌
  // 모바일(폭 760px 이하): 축소 없이 첫 화면과 상세 이미지가 화면 폭에 맞춰 위아래로 이어짐 (css/mobile.css)
  const mobileQ = matchMedia('(max-width: 760px)');
  function fit() {
    if (mobileQ.matches) { scale = 1; root.style.setProperty('--scale', 1); if (hasMore) more.style.height = ''; return; }
    scale = Math.min(root.clientWidth / 1920, innerHeight / 1080);
    root.style.setProperty('--scale', scale);
    if (hasMore) more.style.height = Math.ceil(inner.offsetHeight * scale) + 'px';
  }
  fit();
  addEventListener('resize', fit);
  if (hasMore) new ResizeObserver(fit).observe(root);

  window.outline?.();   // 글자 → 외곽선 (js/outline.js)

  // 이미지가 화면에 들어오면 아래에서 떠오름
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const shots = document.querySelectorAll('.project-shot');
  if (reduce.matches || !('IntersectionObserver' in window)) shots.forEach(s => s.classList.add('is-in'));
  else {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    shots.forEach(s => io.observe(s));
    // 기능 설명 모션: 화면이 절반쯤 보일 때 층별로 시작
    const fxo = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('fx-on'); fxo.unobserve(e.target); }
    }), { threshold: .45 });
    document.querySelectorAll('.project-fx').forEach(s => fxo.observe(s));
  }
  // 페이지의 모든 영상: 열자마자 재생되고, 클릭 · 호버 · 스크롤 없이 계속 반복 재생.
  // 멈춰 있으면 1.5초마다 다시 재생. 브라우저가 자동 재생 자체를 막으면(Safari 저전력 모드 등)
  // Safari는 <img>로 mp4를 재생할 수 있으므로 같은 자리의 이미지로 바꿔 끼워 계속 움직이게 함.
  const vids = [...document.querySelectorAll('#project-more video')];
  const apple = /Apple/.test(navigator.vendor || '');
  const asImage = v => {
    if (!v.isConnected || !apple) return;
    const i = new Image(); i.alt = ''; i.className = (v.className + ' vid-img').trim(); i.style.cssText = v.style.cssText;
    i.src = v.currentSrc || v.src; v.replaceWith(i);
  };
  const tryPlay = v => { if (!v.isConnected || !v.paused || document.hidden) return; const p = v.play(); if (p) p.catch(e => { if (e && e.name === 'NotAllowedError') asImage(v); }); };
  vids.forEach(v => { v.addEventListener('pause', () => tryPlay(v)); v.addEventListener('canplay', () => tryPlay(v)); tryPlay(v); });
  setInterval(() => vids.forEach(tryPlay), 1500);
  document.addEventListener('visibilitychange', () => vids.forEach(tryPlay));

  // 페이지를 떠날 때 살짝 흐려지며 이동
  const stage = $('stage');
  const leave = on => { [stage, brandStage, more].forEach(n => n.classList.toggle('is-leaving', on)); };
  document.querySelectorAll('.project-meta a, .project-upnext-link').forEach(a => a.addEventListener('click', e => {
    if (reduce.matches || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    leave(true);
    setTimeout(() => { location.href = a.href; }, 450);
  }));
  addEventListener('pageshow', () => leave(false));

  const ready = document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3000))]) : Promise.resolve();
  ready.then(() => {
    document.body.classList.add('is-ready');
    requestAnimationFrame(() => requestAnimationFrame(() => { stage.classList.add('is-shown'); brandStage.classList.add('is-shown'); }));
  });
})();
