// ===== Hero title letter-by-letter reveal =====
const heroTitle = document.getElementById('heroTitle');
if(heroTitle){
  const lines = heroTitle.innerHTML.split('<br>');
  heroTitle.innerHTML = lines.map(line => {
    const chars = line.split('').map((ch, i) =>
      `<span class="char" style="animation-delay:${i * 0.035}s">${ch === ' ' ? '&nbsp;' : ch}</span>`
    ).join('');
    return `<span class="line" style="display:block;">${chars}</span>`;
  }).join('');
}

// ===== Scroll progress rail =====
const progressFill = document.getElementById('progressFill');
function updateProgress(){
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if(progressFill) progressFill.style.width = pct + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// ===== Cursor glow (desktop only) =====
const cursorGlow = document.getElementById('cursorGlow');
if(cursorGlow && window.matchMedia('(hover:hover)').matches){
  window.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
    cursorGlow.classList.add('is-active');
  });
  window.addEventListener('mouseleave', () => cursorGlow.classList.remove('is-active'));
}

// ===== Magnetic hover elements =====
document.querySelectorAll('[data-magnetic]').forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.15;
    const y = (e.clientY - r.top - r.height / 2) * 0.15;
    el.style.transform = `translate(${x}px, ${y}px)`;
  });
  el.addEventListener('mouseleave', () => { el.style.transform = ''; });
});

// ===== Tilt cards (dossiers) =====
document.querySelectorAll('[data-tilt]').forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(700px) rotateX(${py * -8}deg) rotateY(${px * 10}deg) translateY(-6px)`;
  });
  el.addEventListener('mouseleave', () => { el.style.transform = ''; });
});

// ===== Badge 3D tilt-on-hover (independent of click-flip) =====
const badgeWrap = document.getElementById('badgeWrap');
const badgeEl = document.getElementById('badge');
if(badgeWrap && badgeEl && window.matchMedia('(hover:hover)').matches){
  badgeWrap.addEventListener('mousemove', (e) => {
    const r = badgeEl.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    badgeEl.classList.add('is-tilting');
    badgeEl.style.transform = `rotate(0deg) perspective(900px) rotateX(${py * -12}deg) rotateY(${px * 16}deg)`;
  });
  badgeWrap.addEventListener('mouseleave', () => {
    badgeEl.classList.remove('is-tilting');
    badgeEl.style.transform = '';
  });
}

// ===== Badge flip (GTM <-> Dev clearance) =====
const badge = document.getElementById('badge');

function toggleBadge(){
  const flipped = badge.classList.toggle('is-flipped');
  badge.setAttribute('aria-pressed', flipped ? 'true' : 'false');
}

badge.addEventListener('click', toggleBadge);
badge.addEventListener('keydown', (e) => {
  if(e.key === 'Enter' || e.key === ' '){
    e.preventDefault();
    toggleBadge();
  }
});

// Auto-flip once after load to hint the interaction, then let user control it
window.addEventListener('load', () => {
  setTimeout(() => {
    if(!badge.matches(':hover')) toggleBadge();
    setTimeout(() => { if(badge.classList.contains('is-flipped')) toggleBadge(); }, 2200);
  }, 2600);
});

// ===== Scroll reveal =====
const revealTargets = document.querySelectorAll(
  '.record__item, .dossier, .permit, .cert, .edu-row, .contact__card, .certs__title'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

revealTargets.forEach(el => io.observe(el));

// ===== Smooth-scroll for nav links (fallback / offset) =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if(id.length > 1){
      const target = document.querySelector(id);
      if(target){
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});
