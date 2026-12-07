(() => {
  'use strict';
  const root = document.documentElement;
  const $ = s => document.getElementById(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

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

  // 왼쪽 위 삼각형은 js/scroll-tri.js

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
