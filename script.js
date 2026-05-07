/* ============================================================
   GNB — scroll + mobile menu
   ============================================================ */
const gnb = document.getElementById('gnb');
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');
const iconMenu = document.getElementById('icon-menu');
const iconX = document.getElementById('icon-x');

window.addEventListener('scroll', () => {
  gnb.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

hamburgerBtn.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  iconMenu.style.display = isOpen ? 'none' : '';
  iconX.style.display  = isOpen ? '' : 'none';
});

mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    iconMenu.style.display = '';
    iconX.style.display  = 'none';
  });
});

/* ============================================================
   HERO — mouse parallax
   ============================================================ */
const heroSection = document.getElementById('hero');
const heroCards  = document.querySelectorAll('.hero-card');

heroSection.addEventListener('mousemove', (e) => {
  const rect = heroSection.getBoundingClientRect();
  const mx = ((e.clientX - rect.left) / rect.width  - 0.5) * 2;
  const my = ((e.clientY - rect.top)  / rect.height - 0.5) * 2;

  heroCards.forEach(card => {
    const factor = parseFloat(card.dataset.parallax) || 6;
    card.style.marginLeft  = `${mx * factor}px`;
    card.style.marginTop   = `${my * -5}px`;
  });
}, { passive: true });

/* ============================================================
   SCROLL REVEAL — IntersectionObserver
   ============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ============================================================
   STEP UNDERLINES + CONNECTOR — reveal on scroll
   ============================================================ */
const stepCards = document.querySelectorAll('.step-card');
const connector = document.getElementById('steps-connector');

const stepObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.step-underline').forEach((line, i) => {
        setTimeout(() => line.classList.add('visible'), i * 150);
      });
      stepObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

stepCards.forEach(card => stepObserver.observe(card));

if (connector) {
  const connectorObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      connector.classList.add('visible');
      connectorObserver.unobserve(connector);
    }
  }, { threshold: 0.5 });
  connectorObserver.observe(connector);
}

/* ============================================================
   STATS — counter animation
   ============================================================ */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1500;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    const value    = Math.round(eased * target);

    if (suffix === 'K') {
      el.textContent = value >= 1000 ? `${(value / 1000).toFixed(0)}K` : value;
    } else {
      el.textContent = value;
    }

    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

const statsSection = document.getElementById('stats');
if (statsSection) counterObserver.observe(statsSection);

/* ============================================================
   MARQUEE — duplicate tracks for seamless loop
   ============================================================ */
['track-1', 'track-2'].forEach(id => {
  const track = document.getElementById(id);
  if (!track) return;
  const clone = track.cloneNode(true);
  clone.removeAttribute('id');
  track.parentElement.appendChild(clone);
});

/* ============================================================
   USE CASES — tab switching
   ============================================================ */
const tabBtns  = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    tabBtns.forEach(b => b.classList.remove('active'));
    tabPanes.forEach(p => p.classList.remove('active'));

    btn.classList.add('active');
    document.getElementById(`tab-${target}`)?.classList.add('active');
  });
});

/* ============================================================
   SMOOTH SCROLL — anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
