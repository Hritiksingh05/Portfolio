/* =============================================
   MAIN.JS — Cosmic Portfolio Animations
   ============================================= */

// ── STARFIELD ──────────────────────────────────
(function initStarfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.3 + 0.05,
        drift: (Math.random() - 0.5) * 0.1
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
      ctx.fill();
      s.alpha += (Math.random() - 0.5) * 0.015;
      s.alpha = Math.max(0.05, Math.min(0.95, s.alpha));
      s.y -= s.speed;
      s.x += s.drift;
      if (s.y < -5) { s.y = H + 5; s.x = Math.random() * W; }
      if (s.x < -5) s.x = W + 5;
      if (s.x > W + 5) s.x = -5;
    }
    requestAnimationFrame(draw);
  }

  resize();
  createStars(180);
  draw();
  window.addEventListener('resize', () => { resize(); createStars(180); });
})();


// ── NAVBAR SCROLL ──────────────────────────────
(function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
})();


// ── MOBILE NAV TOGGLE ──────────────────────────
(function initMobileNav() {
  const btn   = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('.nav-link').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
})();


// ── ACTIVE NAV LINK (IntersectionObserver) ──────
(function initActiveNav() {
  const sections = document.querySelectorAll('.section');
  const links    = document.querySelectorAll('.nav-link');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => obs.observe(s));
})();


// ── REVEAL ON SCROLL ───────────────────────────
(function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        const el = e.target;
        const delay = parseFloat(el.dataset.delay || '0');
        setTimeout(() => el.classList.add('visible'), delay * 1000);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  // stagger siblings
  reveals.forEach(el => {
    const parent = el.parentElement;
    const siblings = [...parent.querySelectorAll('.reveal')];
    const idx = siblings.indexOf(el);
    el.dataset.delay = (idx * 0.12).toString();
    obs.observe(el);
  });
})();


// ── TYPEWRITER ─────────────────────────────────
(function initTyped() {
  const el = document.getElementById('typedText');
  if (!el) return;
  const roles = [
    'Cloud Developer',
    'Full Stack Engineer',
    'AI Systems Builder',
    'Azure Specialist',
    'Power BI Developer',
    'LeetCode Grinder'
  ];
  let ri = 0, ci = 0, deleting = false;

  function tick() {
    const word = roles[ri];
    if (!deleting) {
      el.textContent = word.slice(0, ci + 1);
      ci++;
      if (ci === word.length) { deleting = true; setTimeout(tick, 1600); return; }
      setTimeout(tick, 90);
    } else {
      el.textContent = word.slice(0, ci - 1);
      ci--;
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
      setTimeout(tick, 45);
    }
  }
  tick();
})();


// ── COUNTER ANIMATION ──────────────────────────
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.target, 10);
      let current = 0;
      const step = Math.ceil(target / 40);
      const interval = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current;
        if (current >= target) clearInterval(interval);
      }, 40);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
})();


// ── LEETCODE BAR ANIMATION ─────────────────────
(function initLcBars() {
  const bars = document.querySelectorAll('.lc-fill');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const bar = e.target;
        const target = bar.style.getPropertyValue('--w');
        setTimeout(() => { bar.style.width = target; }, 300);
        obs.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });
  bars.forEach(b => obs.observe(b));
})();


// ── CURSOR PARALLAX on ORBS ────────────────────
(function initParallax() {
  document.addEventListener('mousemove', e => {
    const xFrac = (e.clientX / window.innerWidth  - 0.5);
    const yFrac = (e.clientY / window.innerHeight - 0.5);
    const orb1 = document.querySelector('.orb-1');
    const orb2 = document.querySelector('.orb-2');
    if (orb1) orb1.style.transform = `translate(${xFrac * -30}px, ${yFrac * -20}px)`;
    if (orb2) orb2.style.transform = `translate(${xFrac * 20}px,  ${yFrac * 15}px)`;
  });
})();


// ── SMOOTH SCROLL for anchor links ────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = document.getElementById('navbar')?.offsetHeight || 68;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
