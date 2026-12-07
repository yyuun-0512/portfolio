(() => {
  'use strict';
  const root = document.documentElement;
  const $ = s => document.getElementById(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // ── 작업 목록 (works-data.js) ──
  const list = $('about-works');
  (window.WORKS || []).forEach(w => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = 'project.html?id=' + w.no;
    a.setAttribute('aria-label', `${w.no} ${w.title} · ${w.cat}`);
    [['no', w.no], ['title', w.title], ['cat', w.cat]].forEach(([c, t]) => {
      const m = document.createElement('span'); m.className = 'm ' + c;
      const ln = document.createElement('span'); ln.className = 'ln'; ln.textContent = t;
      m.append(ln); a.append(m);
    });
    li.append(a); list.append(li);
  });

  // 블록 안의 줄이 차례로 올라오도록 순서 번호
  document.querySelectorAll('.reveal').forEach(b => b.querySelectorAll('.ln').forEach((ln, i) => ln.style.setProperty('--d', Math.min(i, 20))));

  // ── 1920 × 1080 기준 축소/확대 · 보드 높이만큼 스크롤 ──
  const about = $('about'), board = $('about-board');
  function fit() {
    const scale = Math.min(root.clientWidth / 1920, innerHeight / 1080);
    root.style.setProperty('--scale', scale);
    about.style.height = Math.ceil(board.offsetHeight * scale) + 'px';
  }
  fit();
  addEventListener('resize', fit);
  new ResizeObserver(fit).observe(root);

  window.outline?.();   // 글자 → 외곽선 (js/outline.js)
  fit();

  // ── 화면에 들어오면 줄이 아래에서 올라옴 ──
  const blocks = document.querySelectorAll('.reveal');
  if (reduce.matches || !('IntersectionObserver' in window)) blocks.forEach(b => b.classList.add('is-in'));
  else {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    blocks.forEach(b => io.observe(b));
  }

  // ── 스크롤 바: 진행도 표시 + 끌기/누르기로 이동 ──
  const bar = $('about-bar');
  const maxScroll = () => Math.max(0, root.scrollHeight - innerHeight);
  let ticking = false;
  function paint() {
    ticking = false;
    const max = maxScroll();
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 1;
    bar.style.setProperty('--p', p);
    bar.classList.toggle('is-done', p >= 0.995);
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
  addEventListener('resize', paint);
  paint();
  const seek = e => {
    const r = bar.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    scrollTo({ top: p * maxScroll(), behavior: 'instant' });
  };
  bar.addEventListener('pointerdown', e => {
    e.preventDefault();
    bar.setPointerCapture(e.pointerId);
    bar.classList.add('is-drag');
    seek(e);
  });
  bar.addEventListener('pointermove', e => { if (bar.classList.contains('is-drag')) seek(e); });
  const end = () => bar.classList.remove('is-drag');
  bar.addEventListener('pointerup', end);
  bar.addEventListener('pointercancel', end);

  // ── 맨 위로 ──
  document.querySelector('.about-top').addEventListener('click', e => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' });
  });

  const ready = document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3000))]) : Promise.resolve();
  ready.then(() => {
    document.body.classList.add('is-ready');
    requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('is-shown')));
  });
})();
