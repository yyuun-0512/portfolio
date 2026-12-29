// ABOUT · CONTACT 칸 위 가는 선을 모두 같은 굵기로:
// 보드가 화면 비율로 축소(--scale)되면 1px 선이 0.75px처럼 픽셀 사이에 걸려 줄마다 굵기가 달라 보임
// → 선 두께를 화면에서 정확히 1px(= 1 / scale)로, 위치도 화면 픽셀 줄에 딱 맞게 살짝 내려 놓음
(() => {
  const root = document.documentElement;
  const SEL = '.about-hist-group, .about-step, .about-rows .about-row';
  const fix = () => {
    const s = parseFloat(getComputedStyle(root).getPropertyValue('--scale')) || 1;
    const dpr = window.devicePixelRatio || 1;
    root.style.setProperty('--hair', (1 / s) + 'px');
    const els = document.querySelectorAll(SEL);
    els.forEach(el => el.style.setProperty('--hy', '0px'));
    els.forEach(el => {
      const y = el.getBoundingClientRect().top * dpr;          // 화면 픽셀 단위 위치
      const d = Math.ceil(y - 0.001) - y;                       // 다음 픽셀 줄까지 (0 이상)
      el.style.setProperty('--hy', (d / (dpr * s)) + 'px');     // 보드 단위로 되돌림
    });
  };
  const later = () => requestAnimationFrame(() => requestAnimationFrame(fix));
  addEventListener('resize', later);
  addEventListener('load', later);
  if (document.fonts) document.fonts.ready.then(later);
  [100, 600, 1500].forEach(t => setTimeout(later, t));
})();
