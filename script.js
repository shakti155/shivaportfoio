const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Scroll reveals: graceful fallback if IntersectionObserver is unavailable.
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(el => revealObserver.observe(el));
} else $$('.reveal').forEach(el => el.classList.add('visible'));

// Mobile navigation.
const nav = $('#nav');
const menuToggle = $('#menuToggle');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuToggle.textContent = isOpen ? '×' : '☰';
});
function closeNavigation() {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  menuToggle.textContent = '☰';
}
$$('#nav a').forEach(link => link.addEventListener('click', closeNavigation));
document.addEventListener('click', event => {
  if (!nav.contains(event.target) && !menuToggle.contains(event.target)) closeNavigation();
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 650) closeNavigation();
});

// Pointer-driven 3D tilt, disabled for touch and reduced-motion preferences.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
  $$('.tilt-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-2px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

// Small rotating role line.
const roleText = $('#roleText');
const roles = ['B.Tech Information Technology Student', 'Exploring Software Development', 'Interested in Artificial Intelligence', 'Learning Through Projects'];
let roleIndex = 0;
if (!reduceMotion) setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  roleText.classList.add('role-fade');
  setTimeout(() => { roleText.textContent = roles[roleIndex]; roleText.classList.remove('role-fade'); }, 220);
}, 3000);

// Lightweight canvas particle field creates depth without a 3D framework dependency.
const canvas = $('#particleCanvas');
const stage = $('#heroStage');
const ctx = canvas.getContext('2d');
let particles = [], pointer = { x: .5, y: .5 }, frame = 0;
function resizeCanvas() {
  const rect = stage.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  canvas.style.width = `${rect.width}px`; canvas.style.height = `${rect.height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const particleLimit = window.matchMedia('(max-width: 650px)').matches ? 34 : 72;
  particles = Array.from({ length: Math.min(particleLimit, Math.round(rect.width / 10)) }, () => ({
    x: Math.random() * rect.width, y: Math.random() * rect.height,
    z: .25 + Math.random() * .75, r: .5 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2
  }));
  drawParticles();
}
function drawParticles() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  ctx.clearRect(0, 0, w, h);
  particles.forEach((p, i) => {
    const drift = reduceMotion ? 0 : Math.sin(frame * .008 + p.phase) * 7;
    const x = p.x + (pointer.x - .5) * p.z * 18 + drift;
    const y = p.y + (pointer.y - .5) * p.z * 18 + Math.cos(frame * .006 + p.phase) * (reduceMotion ? 0 : 5);
    ctx.beginPath(); ctx.arc(x, y, p.r * p.z, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(133,190,245,${.18 + p.z * .5})`; ctx.fill();
    if (window.matchMedia('(min-width: 651px)').matches) {
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j]; const dx = x - q.x, dy = y - q.y; const distance = Math.hypot(dx, dy);
        if (distance < 78) {
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(112,174,230,${(1 - distance / 78) * .10})`; ctx.lineWidth = .6; ctx.stroke();
        }
      }
    }
  });
  if (!reduceMotion) { frame++; requestAnimationFrame(drawParticles); }
}
if ('ResizeObserver' in window) new ResizeObserver(resizeCanvas).observe(stage); else window.addEventListener('resize', resizeCanvas);
resizeCanvas();
stage.addEventListener('pointermove', event => {
  const rect = stage.getBoundingClientRect(); pointer = { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height };
  const portrait = $('#portraitShell');
  if (event.pointerType !== 'touch' && !reduceMotion) {
    const x = pointer.x - .5, y = pointer.y - .5;
    portrait.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 7}deg) translateZ(12px)`;
  }
});
stage.addEventListener('pointerleave', () => { pointer = { x: .5, y: .5 }; $('#portraitShell').style.transform = ''; });

// Accessible modal helpers.
function openModal(modal) { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; $('.modal-close', modal).focus(); }
function closeModal(modal) { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
const resumeModal = $('#resumeModal');
$('#resumeBtn').addEventListener('click', () => openModal(resumeModal));
$('#modalClose').addEventListener('click', () => closeModal(resumeModal));

const projectInfo = {
  trash: { title: 'Trash to Cash', text: 'Presented at the Project Expo organised by KPRIET. The project focuses on waste management and recycling awareness, and explores ways to convert waste materials into useful resources.' },
  document: { title: 'AI-Powered Document Verification for Faster AICTE Approvals', text: 'Presented at the Smart India Hackathon 2026 Internal Hackathon. The concept explores the application of artificial intelligence in document verification, with a focus on improving the efficiency of document approval processes.' }
};
const projectModal = $('#projectModal');
$$('.project-detail').forEach(button => button.addEventListener('click', () => {
  const project = projectInfo[button.dataset.project];
  $('#projectModalTitle').textContent = project.title;
  $('#projectModalText').textContent = project.text;
  openModal(projectModal);
}));
$('#projectModalClose').addEventListener('click', () => closeModal(projectModal));
$$('.modal').forEach(modal => modal.addEventListener('click', event => { if (event.target === modal) closeModal(modal); }));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { [resumeModal, projectModal].forEach(modal => closeModal(modal)); }
});
$('#year').textContent = new Date().getFullYear();
