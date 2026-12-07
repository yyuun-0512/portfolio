(() => {
  'use strict';
  const root = document.documentElement;
  const $ = s => document.getElementById(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // 블록 안의 줄이 차례로 올라오도록 순서 번호
  document.querySelectorAll('.reveal').forEach(b => b.querySelectorAll('.ln').forEach((ln, i) => ln.style.setProperty('--d', Math.min(i, 20))));

  // ── 1920 × 1080 기준 축소/확대 ──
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

  // ── 이메일 복사 ──
  document.querySelectorAll('.contact-copy').forEach(btn => btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    if (!text) return;
    try { await navigator.clipboard.writeText(text); } catch { return; }
    btn.classList.add('is-done');
    clearTimeout(btn._t);
    btn._t = setTimeout(() => btn.classList.remove('is-done'), 1600);
  }));

  // ── 들어오면 줄이 아래에서 올라옴 (한 화면이라 차례로 바로) ──
  const ready = document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3000))]) : Promise.resolve();
  ready.then(() => {
    document.body.classList.add('is-ready');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.body.classList.add('is-shown');
      document.querySelectorAll('.reveal').forEach((b, i) => setTimeout(() => b.classList.add('is-in'), reduce.matches ? 0 : 150 + i * 220));
    }));
  });
})();
