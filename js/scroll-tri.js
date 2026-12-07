/* 스크롤한 만큼 왼쪽 위 삼각형이 그려짐 (ABOUT · 프로젝트 상세 공용)
   위 꼭짓점 점에서 시작 → 1/3 지점 오른쪽 아래 점 → 2/3 지점 왼쪽 아래 점 → 끝까지 내리면 닫히고 점이 살짝 커짐 */
(() => {
  'use strict';
  const tri = document.getElementById('scroll-tri');
  if (!tri) return;
  const root = document.documentElement;
  const line = tri.querySelector('.scroll-tri-line');
  const dots = tri.querySelectorAll('.scroll-tri-dot');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 스크롤할 내용이 없는 페이지(CONTACT 등)는 들어오고 잠시 뒤 저절로 그려짐
  let intro = reduce ? 1 : 0;
  function playIntro() {
    const t0 = performance.now() + 500, dur = 1800;
    const step = now => {
      const k = Math.min(1, Math.max(0, (now - t0) / dur));
      intro = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;   // easeInOutCubic
      draw();
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  let ticking = false;
  function draw() {
    ticking = false;
    const max = root.scrollHeight - innerHeight;
    const p = max > 1 ? Math.min(1, Math.max(0, scrollY / max)) : intro;
    line.style.strokeDashoffset = 1 - p;
    dots.forEach((d, i) => d.classList.toggle('is-on', p >= i / 3 - 0.001));
    tri.classList.toggle('is-done', p >= 0.995);
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }, { passive: true });
  addEventListener('resize', draw);
  new ResizeObserver(draw).observe(document.body);
  draw();
  if (!reduce && root.scrollHeight - innerHeight <= 1) playIntro();
})();
