// ============================================
// PORTFOLIO STYLE SELECTOR
// ============================================
const styleSelector = document.getElementById('styleSelector');
const accentColorPicker = document.getElementById('accentColor');
let hasCustomAccent = false;
let particleAccentColor = accentColorPicker.value;
const defaultAccents = {
  skeuo: '#8e482b', neumorphism: '#7651b5', glass: '#b9a4ff', 'liquid-glass': '#8be9df',
  clay: '#8a50c7', aurora: '#5eead4', iridescent: '#8fffea', metallic: '#b8d1e6',
  squircle: '#5c5fd6', 'bento-glass': '#93d7ff', 'aurora-glass': '#5eead4',
  material: '#5c5fd6', 'material-you': '#7b65c5', fluent: '#3976bb',
  'bento-grid': '#416b9e', 'card-based': '#426bba',
  flat: '#145fc2', minimal: '#a14d35', swiss: '#a14d35', editorial: '#a14d35',
  dashboard: '#145fc2', corporate: '#225b91', accessible: '#145fc2', brutal: '#ef3e8d', 'anti-design': '#ff3d00',
  neo: '#c7ff38', dark: '#9caeff', mono: '#222222', gradient: '#ef94d4', neon: '#38e7f2',
  retro: '#e64c9b', y2k: '#76e8e3', memphis: '#e64c9b', pixel: '#78efbe',
  cyberpunk: '#ff58d2', synthwave: '#ff59c7', terminal: '#75f59a', organic: '#467c55',
  spatial: '#83c5ff', isometric: '#ffb44a', playful: '#d44f9e', cartoon: '#ff6b35',
  anime: '#df70c8', illustrative: '#437e6b', luxury: '#d3b778'
};

function applyPortfolioStyle() {
  const selectedStyle = styleSelector.options[styleSelector.selectedIndex];
  document.body.dataset.style = selectedStyle.textContent.trim();
  document.body.dataset.styleFamily = selectedStyle.value;
  if (!hasCustomAccent) accentColorPicker.value = defaultAccents[selectedStyle.value] || '#a14d35';
  applyAccentColor();
  syncThemeParticles();
}

styleSelector.addEventListener('change', applyPortfolioStyle);

function applyAccentColor() {
  const hex = accentColorPicker.value;
  particleAccentColor = hex;
  const channels = hex.match(/[0-9a-f]{2}/gi).map(channel => parseInt(channel, 16) / 255);
  const luminance = channels.map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  const brightness = 0.2126 * luminance[0] + 0.7152 * luminance[1] + 0.0722 * luminance[2];
  document.body.style.setProperty('--user-accent', hex);
  document.body.style.setProperty('--user-accent-contrast', brightness > 0.42 ? '#171717' : '#ffffff');
  document.body.style.setProperty('--user-bg-tint', `color-mix(in srgb, ${hex} 30%, transparent)`);
}

accentColorPicker.addEventListener('input', () => {
  hasCustomAccent = true;
  applyAccentColor();
  syncThemeParticles();
});
applyAccentColor();

// ============================================
// PARTICLE CANVAS
// ============================================
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animFrame;

function syncThemeParticles() {
  particles.forEach(particle => { particle.color = particleAccentColor; });
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.5 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = particleAccentColor;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function initParticles() {
  particles = [];
  const count = Math.floor((canvas.width * canvas.height) / 12000);
  for (let i = 0; i < Math.min(count, 120); i++) particles.push(new Particle());
}

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.save();
        ctx.globalAlpha = (1 - dist / 100) * 0.15;
        ctx.strokeStyle = particleAccentColor;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawConnections();
  particles.forEach(p => { p.update(); p.draw(); });
  animFrame = requestAnimationFrame(animate);
}

resizeCanvas();
initParticles();
animate();
window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });

// ============================================
// TYPEWRITER
// ============================================
const roles = [
  'Software Developer',
  'AI/ML Enthusiast',
  'Full Stack Developer',
  'Problem Solver',
  'Tech Innovator',
  'Data Science Explorer'
];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typeEl = document.getElementById('typewriter');

function typeWriter() {
  const current = roles[roleIndex];
  if (isDeleting) {
    typeEl.textContent = current.slice(0, --charIndex);
  } else {
    typeEl.textContent = current.slice(0, ++charIndex);
  }
  let delay = isDeleting ? 50 : 90;
  if (!isDeleting && charIndex === current.length) { delay = 2000; isDeleting = true; }
  else if (isDeleting && charIndex === 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 400; }
  setTimeout(typeWriter, delay);
}
typeWriter();

// ============================================
// NAVBAR SCROLL
// ============================================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // scrolled class
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  // active link
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

// ============================================
// HAMBURGER MENU
// ============================================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const open = mobileMenu.classList.contains('open');
  spans[0].style.transform = open ? 'rotate(45deg) translate(5px,5px)' : '';
  spans[1].style.opacity = open ? '0' : '1';
  spans[2].style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}));

// ============================================
// REVEAL ON SCROLL (IntersectionObserver)
// ============================================
const revealEls = document.querySelectorAll(
  '.about-card, .skill-category, .project-card, .contact-card, .contact-form, .tech-chip, .detail-item, .timeline-item, .prof-skill-card, .cert-card, .achievement-card, .passion-card'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => observer.observe(el));

// ============================================
// SKILL BAR ANIMATION
// ============================================
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(fill => {
        const w = fill.getAttribute('data-width');
        setTimeout(() => { fill.style.width = w + '%'; }, 300);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-category').forEach(el => skillObserver.observe(el));

// ============================================
// CONTACT FORM
// ============================================
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const span = submitBtn.querySelector('span');
  span.textContent = 'Sending...';
  submitBtn.disabled = true;
  setTimeout(() => {
    span.textContent = 'Send Message 🚀';
    submitBtn.disabled = false;
    form.reset();
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 4000);
  }, 1500);
});

// ============================================
// SMOOTH HOVER TILT ON PROJECT CARDS
// ============================================
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ============================================
// CURSOR GLOW
// ============================================
const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
  position: fixed; width: 300px; height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--user-accent) 10%, transparent) 0%, transparent 70%);
  pointer-events: none; z-index: 9998;
  transform: translate(-50%, -50%);
  transition: opacity 0.3s ease;
`;
document.body.appendChild(cursorGlow);
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

// ============================================
// COUNTER ANIMATION FOR HERO STATS
// ============================================
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const text = el.textContent;
    const match = text.match(/(\d+)/);
    if (!match) return;
    const target = parseInt(match[1]);
    const suffix = text.replace(match[1], '');
    let current = 0;
    const step = Math.ceil(target / 40);
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      el.textContent = current + suffix;
    }, 40);
  });
}

// Run counters when hero is visible
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      heroObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
const heroSection = document.getElementById('home');
if (heroSection) heroObserver.observe(heroSection);
