(() => {
  'use strict';
  const root = document.documentElement;
  const $ = s => document.getElementById(s);
  let scale = 1;

  // ?id=01 → 해당 프로젝트 (없으면 01)
  const WORKS = window.WORKS;
  const id = new URLSearchParams(location.search).get('id');
  const i = Math.max(0, WORKS.findIndex(w => w.no === id));
  const w = WORKS[i], next = WORKS[(i + 1) % WORKS.length], after = WORKS[(i + 2) % WORKS.length];
  const hasMore = Array.isArray(w.detail) && w.detail.length > 0;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const photo = (src, alt) => { const img = el('img'); img.src = src; img.alt = alt || ''; return img; };

  // ── 첫 화면 ──
  document.title = `${w.title} — Yoonjeong Cho`;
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

  // ── 첫 화면 아래: 이미지 묶음 + 다음 프로젝트 (Figma "PROJECT · 01 MOA 상세") ──
  const more = $('project-more'), inner = $('project-more-inner');
  if (hasMore) {
    document.body.classList.add('has-more');
    more.hidden = false;
    const content = $('project-content');
    w.detail.forEach(group => {
      const g = el('div', 'project-group');
      group.forEach(([src, alt, h]) => {   // h: 높이가 532가 아닌 이미지만 (예: 574)
        const img = photo(src, alt);
        img.className = 'project-shot';
        img.width = 920; img.height = h || 532;
        if (h) img.style.height = h + "px";
        img.loading = 'lazy'; img.decoding = 'async';
        g.append(img);
      });
      content.append(g);
    });

    // 다음 프로젝트: 라벨 · 카드(377×532) · 메타 줄
    const up = el('div', 'project-group project-upnext');
    const label = el('header', 'project-label');
    label.append(el('span', 'no', next.no), el('h2', 'title', next.title));
    const card = el('a', 'project-card');
    card.href = 'project.html?id=' + next.no;
    card.dataset.cursor = 'detail';
    card.setAttribute('aria-label', `다음 프로젝트: ${next.no} ${next.title}`);
    const nextCover = next.img || next.cover;
    if (nextCover) card.append(photo(nextCover));
    const meta = el('footer', 'project-meta');
    const back = el('a', 'project-back', 'ALL WORK'); back.href = 'work.html#all';
    const nn = el('a', 'project-next', `NEXT  ${after.no}`); nn.href = 'project.html?id=' + after.no;
    nn.dataset.cursor = 'detail-dark';
    nn.setAttribute('aria-label', `다음 프로젝트: ${after.no} ${after.title}`);
    meta.append(el('span', 'no', next.year), el('span', 'title', next.cat), back, nn);
    up.append(label, card, meta);
    content.append(up);
  }

  // 스크롤해도 로고는 왼쪽 같은 자리에: 화면에 고정된 별도 층(같은 1920×1080 좌표)으로 옮김
  const brandStage = el('div', 'stage brand-stage');
  if (hasMore) {
    const layer = el('div', 'brand-layer');
    layer.append(brandStage);
    document.body.append(layer);
    brandStage.append($('brand'));
  }

  // 1920 × 1080 기준 축소/확대. 아래 내용은 transform이라 높이를 직접 맞춰 줌
  function fit() {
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
  const shots = document.querySelectorAll('.project-shot, .project-card');
  if (reduce.matches || !('IntersectionObserver' in window)) shots.forEach(s => s.classList.add('is-in'));
  else {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    shots.forEach(s => io.observe(s));
  }

  // 페이지를 떠날 때 살짝 흐려지며 이동
  const stage = $('stage');
  const leave = on => { [stage, brandStage, more].forEach(n => n.classList.toggle('is-leaving', on)); };
  document.querySelectorAll('.project-meta a, .project-card').forEach(a => a.addEventListener('click', e => {
    if (reduce.matches || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    leave(true);
    setTimeout(() => { location.href = a.href; }, 450);
  }));
  addEventListener('pageshow', () => leave(false));

  const ready = document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3000))]) : Promise.resolve();
  ready.then(() => {
    document.body.classList.add('is-ready');
    requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.add('is-shown')));
  });
})();
