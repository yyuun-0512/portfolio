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

  // ── 스크롤한 만큼 왼쪽 위 삼각형이 그려짐 ──
  const tri = $('about-tri');
  const triLine = tri.querySelector('.about-tri-line');
  const dots = tri.querySelectorAll('.about-tri-dot');
  let ticking = false;
  function drawTri() {
    ticking = false;
    const max = root.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 1;
    triLine.style.strokeDashoffset = 1 - p;
    dots.forEach((d, i) => d.classList.toggle('is-on', p >= i / 3 - 0.001));
    tri.classList.toggle('is-done', p >= 0.995);
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(drawTri); } }, { passive: true });
  addEventListener('resize', drawTri);
  drawTri();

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
