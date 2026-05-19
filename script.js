// ===== STARFIELD BACKGROUND =====
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let stars = [];
let w, h;

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

for (let i = 0; i < 300; i++) {
  stars.push({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.8 + 0.2,
    speed: Math.random() * 0.5 + 0.1,
    opacity: Math.random()
  });
}

function drawStars() {
  ctx.clearRect(0, 0, w, h);
  stars.forEach(s => {
    s.y += s.speed;
    s.opacity += (Math.random() - 0.5) * 0.02;
    s.opacity = Math.max(0.1, Math.min(1, s.opacity));
    if (s.y > h) { s.y = 0; s.x = Math.random() * w; }
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,212,255,${s.opacity * 0.6})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}
drawStars();

// ===== ATOM / ORBIT ANIMATION =====
const pCanvas = document.getElementById('physicsCanvas');
if (pCanvas) {
  const pCtx = pCanvas.getContext('2d');
  let pW, pH;
  function resizeP() {
    const rect = pCanvas.parentElement.getBoundingClientRect();
    pW = pCanvas.width = rect.width;
    pH = pCanvas.height = rect.width;
  }
  resizeP();
  window.addEventListener('resize', resizeP);

  const electrons = [
    { angle: 0, speed: 0.03, rx: 0.38, ry: 0.12, tilt: -30, color: '#00d4ff' },
    { angle: 2, speed: 0.025, rx: 0.35, ry: 0.14, tilt: 90, color: '#7b2ff7' },
    { angle: 4, speed: 0.035, rx: 0.4, ry: 0.1, tilt: 30, color: '#ff6b35' }
  ];

  const particles = [];
  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * pW, y: Math.random() * pH,
      vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 2 + 0.5, opacity: Math.random() * 0.5
    });
  }

  function drawAtom() {
    pCtx.clearRect(0, 0, pW, pH);
    const cx = pW / 2, cy = pH / 2;

    // Floating particles
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > pW) p.vx *= -1;
      if (p.y < 0 || p.y > pH) p.vy *= -1;
      pCtx.beginPath();
      pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(0,212,255,${p.opacity})`;
      pCtx.fill();
    });

    // Draw orbits and electrons
    electrons.forEach(e => {
      pCtx.save();
      pCtx.translate(cx, cy);
      pCtx.rotate((e.tilt * Math.PI) / 180);

      // Orbit path
      pCtx.beginPath();
      pCtx.ellipse(0, 0, pW * e.rx, pH * e.ry, 0, 0, Math.PI * 2);
      pCtx.strokeStyle = `rgba(0,212,255,0.12)`;
      pCtx.lineWidth = 1;
      pCtx.stroke();

      // Electron
      const ex = Math.cos(e.angle) * pW * e.rx;
      const ey = Math.sin(e.angle) * pH * e.ry;

      // Glow
      const grd = pCtx.createRadialGradient(ex, ey, 0, ex, ey, 15);
      grd.addColorStop(0, e.color);
      grd.addColorStop(1, 'transparent');
      pCtx.beginPath();
      pCtx.arc(ex, ey, 15, 0, Math.PI * 2);
      pCtx.fillStyle = grd;
      pCtx.fill();

      // Core
      pCtx.beginPath();
      pCtx.arc(ex, ey, 4, 0, Math.PI * 2);
      pCtx.fillStyle = e.color;
      pCtx.fill();

      e.angle += e.speed;
      pCtx.restore();
    });

    // Nucleus glow
    const nGrd = pCtx.createRadialGradient(cx, cy, 0, cx, cy, 30);
    nGrd.addColorStop(0, 'rgba(123,47,247,0.8)');
    nGrd.addColorStop(0.5, 'rgba(0,212,255,0.3)');
    nGrd.addColorStop(1, 'transparent');
    pCtx.beginPath();
    pCtx.arc(cx, cy, 30, 0, Math.PI * 2);
    pCtx.fillStyle = nGrd;
    pCtx.fill();

    pCtx.beginPath();
    pCtx.arc(cx, cy, 10, 0, Math.PI * 2);
    pCtx.fillStyle = '#fff';
    pCtx.fill();

    requestAnimationFrame(drawAtom);
  }
  drawAtom();
}

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ===== TYPED EFFECT =====
const typedEl = document.getElementById('typed');
if (typedEl) {
  const phrases = [
    'Making Physics Simple & Fun',
    'Unlocking the Secrets of the Universe',
    'From Mechanics to Modern Physics'
  ];
  let pi = 0, ci = 0, deleting = false;
  function typeEffect() {
    const current = phrases[pi];
    typedEl.textContent = current.substring(0, ci);
    if (!deleting) {
      ci++;
      if (ci > current.length) { deleting = true; setTimeout(typeEffect, 1500); return; }
    } else {
      ci--;
      if (ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; ci = 0; }
    }
    setTimeout(typeEffect, deleting ? 40 : 80);
  }
  typeEffect();
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.num').forEach(el => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.ceil(target / 60);
    const interval = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(interval); }
      el.textContent = current + suffix;
    }, 30);
  });
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { animateCounters(); counterObserver.disconnect(); }
  });
}, { threshold: 0.3 });

const statsRow = document.querySelector('.stats-row');
if (statsRow) counterObserver.observe(statsRow);

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== 3D TUBES INTERACTIVE BACKGROUND =====
(async function initTubes() {
  const tubesCanvas = document.getElementById('tubesCanvas');
  if (!tubesCanvas) return;
  try {
    const module = await import('https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js');
    const TubesCursor = module.default;
    const app = TubesCursor(tubesCanvas, {
      tubes: {
        colors: ["#00d4ff", "#7b2ff7", "#ff6b35"],
        lights: {
          intensity: 200,
          colors: ["#00d4ff", "#7b2ff7", "#ff008a", "#60aed5"]
        }
      }
    });
    // Click to randomize colors
    const heroSection = document.getElementById('home');
    if (heroSection) {
      heroSection.addEventListener('click', () => {
        const rc = (n) => new Array(n).fill(0).map(() =>
          "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
        app.tubes.setColors(rc(3));
        app.tubes.setLightsColors(rc(4));
      });
    }
  } catch (err) {
    console.log('Tubes effect loading:', err);
  }
})();
