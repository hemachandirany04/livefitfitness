/* ============================================
   LIVEFIT FITNESS STUDIO — MAIN SCRIPT
   ============================================ */

'use strict';

/* ─── DOM Helpers ─── */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ─── NAVBAR ─── */
const navbar    = $('#navbar');
const hamburger = $('#hamburger');
const navMenu   = $('#navMenu');
const navLinks  = $$('.nav-link');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');

  // Active nav link
  const sections = $$('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
  });

  // Scroll-to-top button
  const st = $('#scrollTop');
  if (window.scrollY > 400) st.classList.add('visible');
  else st.classList.remove('visible');
}, { passive: true });

hamburger.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

// Close menu on nav-link click
navLinks.forEach(l => {
  l.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Close on outside click
document.addEventListener('click', e => {
  if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});


/* ─── SCROLL-TO-TOP ─── */
$('#scrollTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


/* ─── POPUP ─── */
function openPopup() {
  const p = $('#trialPopup');
  p.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closePopup() {
  const p = $('#trialPopup');
  p.classList.remove('active');
  document.body.style.overflow = '';
}

$('#popupClose').addEventListener('click', closePopup);
$('#trialPopup').addEventListener('click', e => { if (e.target === e.currentTarget) closePopup(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopup(); });

// Trigger buttons — all open the popup
$$('#heroTrialBtn, #heroBookBtn, #navTrialBtn, #programConsultBtn, #ctaTrialBtn, #transformTrialBtn, .membership-btn, .branch-enquire, .program-link').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    // Transfer data to popup if available
    const branch = btn.dataset.branch;
    const plan   = btn.dataset.plan;
    const prog   = btn.dataset.program;
    if (branch) {
      const sel = $('#trialBranch');
      [...sel.options].forEach(o => { if (o.value.toLowerCase() === branch.toLowerCase()) sel.value = o.value; });
    }
    openPopup();
  });
});

$('#trialForm').addEventListener('submit', e => {
  e.preventDefault();
  const name  = $('#trialName').value.trim();
  const phone = $('#trialPhone').value.trim();
  if (!name || !phone) {
    alert('Please enter your name and phone number.');
    return;
  }
  // Simulate form success
  const btn = $('#trialSubmit');
  btn.textContent = '✅ Booked! We\'ll call you soon.';
  btn.style.background = '#25d366';
  btn.disabled = true;
  setTimeout(closePopup, 2500);
});

// Show popup after 8 seconds (first visit only)
if (!sessionStorage.getItem('lf_popup_shown')) {
  setTimeout(() => {
    openPopup();
    sessionStorage.setItem('lf_popup_shown', '1');
  }, 8000);
}


/* ─── SCROLL REVEAL ─── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay || (Array.from(el.parentElement?.children || []).indexOf(el) * 80);
      setTimeout(() => el.classList.add('visible'), Math.min(Number(delay), 600));
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

$$('.reveal').forEach(el => revealObserver.observe(el));


/* ─── ANIMATED COUNTERS ─── */
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1800;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      $$('[data-target]', entry.target.ownerDocument || document).forEach(el => {
        if (entry.target.contains(el) || entry.target === el) animateCounter(el);
      });
    }
  });
}, { threshold: 0.4 });

$$('[data-target]').forEach(el => {
  counterObserver.observe(el);
});

// Hero stats on load
window.addEventListener('load', () => {
  setTimeout(() => {
    $$('.hstat-num[data-target]').forEach(animateCounter);
  }, 800);
});


/* ─── TESTIMONIALS SLIDER ─── */
const track = $('#testimonialsTrack');
const cards  = $$('.testimonial-card');
let testIdx  = 0;
let testInterval = null;
const cardsPerView = () => window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;

function moveTestTrack() {
  const cpv  = cardsPerView();
  const max  = Math.max(0, cards.length - cpv);
  testIdx    = Math.min(testIdx, max);
  const cardW = track.parentElement.offsetWidth / cpv;
  track.style.transform = `translateX(-${testIdx * cardW}px)`;
}

function goTest(dir) {
  const cpv = cardsPerView();
  const max = Math.max(0, cards.length - cpv);
  testIdx = Math.max(0, Math.min(testIdx + dir, max));
  if (testIdx === max && dir > 0) testIdx = 0;
  moveTestTrack();
}

$('#testNext').addEventListener('click', () => { goTest(1); resetTestInterval(); });
$('#testPrev').addEventListener('click', () => { goTest(-1); resetTestInterval(); });

function resetTestInterval() {
  clearInterval(testInterval);
  testInterval = setInterval(() => goTest(1), 4000);
}
testInterval = setInterval(() => goTest(1), 4000);
window.addEventListener('resize', moveTestTrack, { passive: true });


/* ─── CONTACT FORM ─── */
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name  = $('#contactName').value.trim();
  const phone = $('#contactPhone').value.trim();
  if (!name || !phone) {
    alert('Please fill in your name and phone number.');
    return;
  }
  const btn = $('#contactSubmit');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  // Build WhatsApp message
  const branch  = $('#contactBranch').value || 'Not specified';
  const program = $('#contactProgram').value || 'Not specified';
  const msg     = $('#contactMsg').value.trim() || '';
  const wa = encodeURIComponent(
    `Hi LiveFit! 👋\nName: ${name}\nPhone: ${phone}\nBranch: ${branch}\nProgram: ${program}${msg ? '\nMessage: ' + msg : ''}`
  );
  setTimeout(() => {
    window.open(`https://wa.me/918939646255?text=${wa}`, '_blank');
    const success = $('#contactSuccess');
    success.style.display = 'block';
    btn.textContent = '✅ Message Sent!';
    btn.style.background = '#25d366';
    setTimeout(() => {
      e.target.reset();
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.disabled = false;
      success.style.display = 'none';
    }, 4000);
  }, 800);
});


/* ─── SMOOTH SECTION REVEAL STAGGER ─── */
$$('.why-card, .program-card, .trainer-card, .tr-card').forEach((el, i) => {
  el.style.transitionDelay = `${i * 60}ms`;
});
