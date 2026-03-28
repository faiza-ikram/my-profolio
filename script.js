/* ============================================================
   FAIZA IKRAM PORTFOLIO — SCRIPT.JS
   ============================================================ */

/* ---------- PARTICLES ---------- */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const colors = ['#7c3aed', '#06b6d4', '#a78bfa', '#f59e0b', '#34d399'];
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = Math.random() * 6 + 2;
    particle.style.cssText = `
      width:${size}px; height:${size}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      left:${Math.random() * 100}%;
      animation-duration:${Math.random() * 15 + 10}s;
      animation-delay:${Math.random() * 10}s;
      opacity:0;
    `;
    container.appendChild(particle);
  }
}
createParticles();

/* ---------- NAVBAR SCROLL ---------- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  updateActiveNav();
});

/* ---------- HAMBURGER ---------- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ---------- ACTIVE NAV LINK ---------- */
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navEl     = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navEl.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
}

/* ---------- TYPEWRITER ---------- */
const phrases = [
  'Web Developer 🌐',
  'Mobile Developer 📱',
  'AI Enthusiast 🤖',
  'Full-Stack Innovator 🚀',
  'Problem Solver 💡',
];
let phraseIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typedText');

function typeLoop() {
  if (!typedEl) return;
  const current = phrases[phraseIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
    setTimeout(typeLoop, 90);
  } else {
    typedEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
    setTimeout(typeLoop, 50);
  }
}
typeLoop();

/* ---------- SKILL BARS ANIMATION ---------- */
function animateBars() {
  const bars = document.querySelectorAll('.tab-content.active .skill-fill');
  bars.forEach(bar => {
    bar.style.width = bar.style.width; // trigger reflow
    const w = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => { bar.style.width = w; }, 50);
  });
}

/* ---------- TABS ---------- */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    const content = document.getElementById(`tab-${tab}-content`);
    if (content) content.classList.add('active');
    setTimeout(animateBars, 50);
  });
});

/* ---------- INTERSECTION OBSERVER (animations) ---------- */
const observerOpts = { threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      // Animate skill bars when skills section visible
      if (entry.target.classList.contains('skills')) {
        setTimeout(animateBars, 300);
      }
    }
  });
}, observerOpts);

document.querySelectorAll('.about-card, .skill-card, .project-card, .contact-info, .contact-form, .skills').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
observer.observe(document.querySelector('.skills'));

/* ---------- CONTACT FORM ---------- */
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
const sendBtn = document.getElementById('sendBtn');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name    = document.getElementById('from_name').value.trim();
    const email   = document.getElementById('reply_to').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      note.textContent = '⚠️ Please fill in all required fields.';
      note.style.color = '#f87171';
      return;
    }

    sendBtn.disabled = true;
    sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    note.textContent = '';

    // Mailto fallback (works without a backend)
    const subject = encodeURIComponent(document.getElementById('subject').value || 'Portfolio Contact');
    const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:faizaikram787@gmail.com?subject=${subject}&body=${body}`;

    setTimeout(() => {
      sendBtn.disabled = false;
      sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      note.textContent = '✅ Your email client has been opened!';
      note.style.color = '#34d399';
      form.reset();
    }, 1000);
  });
}

/* ---------- SMOOTH REVEAL ON LOAD ---------- */
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
  // Re-trigger bars on initial tab
  setTimeout(animateBars, 600);
});
