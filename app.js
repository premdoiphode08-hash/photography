// ── Theme toggle ──
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

themeToggle.addEventListener('click', () => {
  const isDark = html.dataset.theme === 'dark';
  html.dataset.theme = isDark ? 'light' : 'dark';
  themeToggle.textContent = isDark ? '🌞' : '🌙';
});

// ── Mobile menu ──
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));

// Close menu on link click
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ── Gallery filter ──
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.photo-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

// ── View toggle (grid3 / grid2 / masonry) ──
const viewBtns = document.querySelectorAll('.view-btn');
const galleryGrid = document.getElementById('galleryGrid');

viewBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    viewBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    galleryGrid.className = 'gallery-grid ' + btn.dataset.view;
  });
});

// ── Lightbox ──
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let visibleCards = [];
let currentIndex = 0;

function getVisibleCards() {
  return [...cards].filter(c => !c.classList.contains('hidden'));
}

function updateLightbox() {
  const card = visibleCards[currentIndex];
  lightboxImg.src = card.querySelector('img').src;
  lightboxImg.alt = card.querySelector('img').alt;
  lightboxCaption.textContent = card.querySelector('.overlay span').textContent;
  lightboxCounter.textContent = `${currentIndex + 1} / ${visibleCards.length}`;
}

function openLightbox(index) {
  visibleCards = getVisibleCards();
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function navigate(dir) {
  currentIndex = (currentIndex + dir + visibleCards.length) % visibleCards.length;
  updateLightbox();
}

cards.forEach(card => {
  card.addEventListener('click', () => {
    visibleCards = getVisibleCards();
    openLightbox(visibleCards.indexOf(card));
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => navigate(-1));
lightboxNext.addEventListener('click', () => navigate(1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navigate(-1);
  if (e.key === 'ArrowRight') navigate(1);
});

// ── Load More (show first 9, reveal rest) ──
const allCards = [...cards];
const loadMoreBtn = document.getElementById('loadMoreBtn');
let showing = 9;

allCards.forEach((c, i) => { if (i >= showing) c.classList.add('hidden'); });

loadMoreBtn.addEventListener('click', () => {
  const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
  let revealed = 0;
  allCards.forEach((c, i) => {
    if (i >= showing && (activeFilter === 'all' || c.dataset.category === activeFilter)) {
      c.classList.remove('hidden');
      revealed++;
    }
  });
  showing = allCards.length;
  if (revealed === 0 || showing >= allCards.length) loadMoreBtn.style.display = 'none';
});

// ── Animated counters + skill bars ──
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = +el.dataset.target;
    const step = target / (1500 / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current);
    }, 16);
  });
}

function animateSkills() {
  document.querySelectorAll('.skill-fill').forEach(el => {
    el.style.width = el.dataset.width + '%';
  });
}

const aboutSection = document.querySelector('.about-section');
let counted = false;
new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !counted) {
    counted = true;
    animateCounters();
    animateSkills();
  }
}, { threshold: 0.3 }).observe(aboutSection);

// ── Testimonials slider ──
const testimonials = document.querySelectorAll('.testimonial');
const dotsContainer = document.getElementById('testimonialDots');
let currentSlide = 0;

testimonials.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

function goToSlide(index) {
  testimonials[currentSlide].classList.remove('active');
  dotsContainer.children[currentSlide].classList.remove('active');
  currentSlide = index;
  testimonials[currentSlide].classList.add('active');
  dotsContainer.children[currentSlide].classList.add('active');
}

setInterval(() => goToSlide((currentSlide + 1) % testimonials.length), 5000);

// ── Contact form ──
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  success.style.display = 'block';
  e.target.reset();
  setTimeout(() => success.style.display = 'none', 4000);
});

// ── Back to top ──
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));