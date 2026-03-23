// ============================================
// FUTURE LEARNING — MAIN JS
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- LOADER ----
  const loader = document.createElement('div');
  loader.id = 'loader';
  loader.innerHTML = `
    <img src="assets/logo.png" alt="Future" class="loader-logo" />
    <div class="loader-bar"><div class="loader-bar-fill"></div></div>
  `;
  document.body.prepend(loader);
  setTimeout(() => { loader.classList.add('hidden'); setTimeout(() => loader.remove(), 500); }, 1800);

  // ---- PARTICLES ----
  initParticles();

  // ---- CUSTOM CURSOR ----
  initCursor();

  // ---- NAVBAR ----
  initNavbar();

  // ---- REVEAL OBSERVER ----
  initReveal();

  // ---- RENDER DATA ----
  renderCourses('all');
  renderInstructors();
  renderTestimonials();

  // ---- FILTER TABS ----
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderCourses(tab.dataset.filter);
    });
  });

  // ---- COUNTER ANIMATION ----
  initCounters();

  // ---- TESTIMONIAL SLIDER ----
  initSlider();

  // ---- CONTACT FORM ----
  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✅', 'Message Sent!', 'We\'ll get back to you within 24 hours.');
    e.target.reset();
  });

  // ---- SCROLL TOP ----
  const scrollTopBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  });

  // ---- NAV ACTIVE LINK ----
  updateActiveLink();
  window.addEventListener('scroll', updateActiveLink);

});

// ============================================
// PARTICLES
// ============================================
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  const COUNT = 80;

  const resize = () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['#FFD700','#00C8FF','#E0007A','#A8C500','#FF6B00'];
  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2 + 0.5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.2
    });
  }

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  };
  draw();
}

// ============================================
// CUSTOM CURSOR
// ============================================
function initCursor() {
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  const moveCursor = () => {
    dot.style.transform = `translate(${mx}px, ${my}px)`;
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(moveCursor);
  };
  moveCursor();
}

// ============================================
// NAVBAR
// ============================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
  });
}

// ============================================
// REVEAL
// ============================================
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ============================================
// COUNTERS
// ============================================
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.dataset.target;
        const duration = 1800;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(ease * target).toLocaleString();
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

// ============================================
// RENDER COURSES
// ============================================
function renderCourses(filter) {
  const grid = document.getElementById('coursesGrid');
  const filtered = filter === 'all' ? COURSES : COURSES.filter(c => c.category === filter);
  grid.innerHTML = '';

  filtered.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'course-card reveal';
    card.style.transitionDelay = `${i * 0.08}s`;
    const stars = '⭐'.repeat(Math.round(c.rating));
    card.innerHTML = `
      <div class="course-thumb" style="background:${c.bg}">
        <span style="font-size:5rem;position:relative;z-index:1">${c.emoji}</span>
        <span class="course-badge" style="background:rgba(0,0,0,0.5);color:${c.labelColor};border:1px solid ${c.labelColor}">${c.label}</span>
      </div>
      <div class="course-body">
        <div class="course-category" style="color:${c.labelColor}">${c.cat}</div>
        <div class="course-title">${c.title}</div>
        <div class="course-meta">
          <span>⏱ ${c.duration}</span>
          <span>👥 ${c.students}</span>
          <span>📶 ${c.level}</span>
          <span>${c.rating} ${stars}</span>
        </div>
        <div class="course-footer">
          <div>
            <div class="course-price">${c.price} <small>${c.oldPrice}</small></div>
          </div>
          <button class="enroll-btn ripple-btn" onclick="openModal('enroll')">Enroll Now</button>
        </div>
      </div>
    `;
    card.addEventListener('mouseenter', () => addRipple(card));
    grid.appendChild(card);
  });

  // Re-observe new cards
  setTimeout(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.05 });
    grid.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }, 50);
}

// ============================================
// RENDER INSTRUCTORS
// ============================================
function renderInstructors() {
  const grid = document.getElementById('instructorsGrid');
  INSTRUCTORS.forEach((inst, i) => {
    const card = document.createElement('div');
    card.className = 'instructor-card reveal';
    card.style.transitionDelay = `${i * 0.07}s`;
    const stars = Array(5).fill('★').map((s, idx) => `<span style="color:${idx < Math.round(inst.rating) ? 'var(--yellow)' : 'rgba(255,255,255,0.2)'}">${s}</span>`).join('');
    card.innerHTML = `
      <div class="instructor-avatar">${inst.emoji}</div>
      <div class="instructor-name">${inst.name}</div>
      <div class="instructor-role">${inst.role}</div>
      <div class="instructor-courses">${inst.courses} courses</div>
      <div class="instructor-rating">${stars} ${inst.rating}</div>
    `;
    grid.appendChild(card);
  });
  setTimeout(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.05 });
    grid.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  }, 50);
}

// ============================================
// TESTIMONIAL SLIDER
// ============================================
let currentSlide = 0;

function renderTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const dots = document.getElementById('sliderDots');

  TESTIMONIALS.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'testimonial-card';
    const starsHtml = '★'.repeat(t.stars) + '☆'.repeat(5 - t.stars);
    card.innerHTML = `
      <div class="testimonial-inner">
        <div class="stars">${starsHtml}</div>
        <p class="testimonial-text">${t.text}</p>
        <div class="testimonial-author">
          <div class="author-avatar">${t.emoji}</div>
          <div>
            <div class="author-name">${t.name}</div>
            <div class="author-course">${t.course}</div>
          </div>
        </div>
      </div>
    `;
    track.appendChild(card);

    const dot = document.createElement('div');
    dot.className = `dot ${i === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToSlide(i));
    dots.appendChild(dot);
  });

  document.getElementById('prevBtn').addEventListener('click', () => goToSlide((currentSlide - 1 + TESTIMONIALS.length) % TESTIMONIALS.length));
  document.getElementById('nextBtn').addEventListener('click', () => goToSlide((currentSlide + 1) % TESTIMONIALS.length));

  // Auto-play
  setInterval(() => goToSlide((currentSlide + 1) % TESTIMONIALS.length), 5000);
}

function goToSlide(idx) {
  currentSlide = idx;
  document.getElementById('testimonialsTrack').style.transform = `translateX(-${idx * 100}%)`;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === idx));
}

// ============================================
// MODAL
// ============================================
const MODALS = {
  login: {
    title: 'Welcome Back', sub: 'Log in to continue your learning journey',
    content: `
      <div class="modal-form">
        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />
        <button class="btn-glow big full" onclick="closeModal();showToast('👋','Welcome back!','Redirecting to dashboard...')">Log In</button>
        <div class="modal-divider">Don't have an account? <a href="#" onclick="openModal('signup')" style="color:var(--yellow);font-weight:700">Sign Up</a></div>
      </div>`
  },
  signup: {
    title: 'Join Future Learning', sub: 'Start your learning journey today',
    content: `
      <div class="modal-form">
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Create Password" />
        <input type="tel" placeholder="Phone Number" />
        <button class="btn-glow big full" onclick="closeModal();showToast('🎉','Account Created!','Welcome to Future Learning!')">Create Account</button>
        <div class="modal-divider">Already have an account? <a href="#" onclick="openModal('login')" style="color:var(--yellow);font-weight:700">Log In</a></div>
      </div>`
  },
  enroll: {
    title: 'Enroll Now', sub: 'Choose your preferred learning mode',
    content: `
      <div style="display:flex;flex-direction:column;gap:16px">
        <div style="background:var(--card-bg);border:1px solid var(--border);border-radius:14px;padding:20px;cursor:pointer;transition:0.3s" 
             onmouseenter="this.style.borderColor='var(--cyan)'" onmouseleave="this.style.borderColor='var(--border)'"
             onclick="closeModal();showToast('🌐','Enrolled Online!','Check your email for class details.')">
          <div style="font-size:2rem;margin-bottom:8px">🌐</div>
          <div style="font-weight:800;margin-bottom:4px">Online Learning</div>
          <div style="color:var(--text-muted);font-size:0.9rem">Flexible, learn from anywhere</div>
        </div>
        <div style="background:var(--card-bg);border:1px solid var(--border);border-radius:14px;padding:20px;cursor:pointer;transition:0.3s"
             onmouseenter="this.style.borderColor='var(--magenta)'" onmouseleave="this.style.borderColor='var(--border)'"
             onclick="closeModal();showToast('🏫','Seat Reserved!','Our team will contact you shortly.')">
          <div style="font-size:2rem;margin-bottom:8px">🏫</div>
          <div style="font-weight:800;margin-bottom:4px">Offline / Classroom</div>
          <div style="color:var(--text-muted);font-size:0.9rem">In-person, hands-on experience</div>
        </div>
      </div>`
  },
  demo: {
    title: 'Platform Demo', sub: 'See how Future Learning works',
    content: `
      <div style="background:#000;border-radius:12px;overflow:hidden;aspect-ratio:16/9;display:flex;align-items:center;justify-content:center;font-size:4rem;cursor:pointer;border:1px solid var(--border)"
           onclick="showToast('▶️','Demo Video','Full demo coming soon!')">
        <div style="text-align:center">
          <div>▶</div>
          <div style="font-size:1rem;font-weight:700;margin-top:8px;color:var(--text-muted)">Click to Play Demo</div>
        </div>
      </div>`
  }
};

function openModal(type) {
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');
  const m = MODALS[type];
  if (!m) return;
  content.innerHTML = `
    <h2 class="gradient-text">${m.title}</h2>
    <p>${m.sub}</p>
    ${m.content}
  `;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ============================================
// TOAST
// ============================================
function showToast(icon, title, msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<div class="toast-icon">${icon}</div><strong>${title}</strong><div class="toast-msg">${msg}</div>`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => { requestAnimationFrame(() => { toast.classList.add('show'); }); });
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 3500);
}

// ============================================
// RIPPLE
// ============================================
function addRipple(el) {
  el.style.overflow = 'hidden';
}

// ============================================
// SCROLL HELPER
// ============================================
function scrollTo(selector) {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}
