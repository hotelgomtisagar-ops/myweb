/* ============================================================
   HOTEL GOMTI SAGAR — script.js
   ============================================================ */

'use strict';

/* ── Navbar scroll ─────────────────────────────────────────── */
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* ── Active nav link ───────────────────────────────────────── */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

/* ── Mobile hamburger ──────────────────────────────────────── */
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

/* ── Scroll-to-top button ──────────────────────────────────── */
const scrollTopBtn = document.querySelector('.scroll-top');
if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  });
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── Reveal on scroll (IntersectionObserver) ───────────────── */
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));
}

/* ── Hero Swiper ───────────────────────────────────────────── */
if (document.querySelector('.hero-swiper')) {
  new Swiper('.hero-swiper', {
    loop: true,
    autoplay: { delay: 5000, disableOnInteraction: false },
    speed: 1200,
    effect: 'fade',
    fadeEffect: { crossFade: true },
    pagination: {
      el: '.hero .swiper-pagination',
      clickable: true
    }
  });
}

/* ── Testimonials Swiper ───────────────────────────────────── */
if (document.querySelector('.test-swiper')) {
  new Swiper('.test-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: { delay: 4500, disableOnInteraction: false },
    breakpoints: {
      640:  { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    },
    pagination: { el: '.test-swiper .swiper-pagination', clickable: true }
  });
}

/* ── Rooms Swiper (rooms page) ─────────────────────────────── */
if (document.querySelector('.rooms-swiper')) {
  new Swiper('.rooms-swiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: false,
    navigation: {
      nextEl: '.rooms-next',
      prevEl: '.rooms-prev'
    },
    breakpoints: {
      640:  { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }
  });
}

/* ── Marquee strip duplication ─────────────────────────────── */
const stripInner = document.querySelector('.strip-inner');
if (stripInner) {
  stripInner.innerHTML += stripInner.innerHTML;
}

/* ── Gallery Filter ────────────────────────────────────────── */
const filterBtns   = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.g-photo');
if (filterBtns.length && galleryItems.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      galleryItems.forEach(item => {
        const itemCats = item.dataset.cat.split(/\s+/);
        if (cat === 'all' || itemCats.includes(cat)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/* ── Lightbox ──────────────────────────────────────────────── */
function initLightbox() {
  const overlay  = document.querySelector('.lightbox-overlay');
  if (!overlay) return;
  const lbImg    = overlay.querySelector('.lb-img');
  const lbClose  = overlay.querySelector('.lb-close');
  const lbPrev   = overlay.querySelector('.lb-prev');
  const lbNext   = overlay.querySelector('.lb-next');

  let images = [];
  let currentIdx = 0;

  function openLightbox(idx) {
    currentIdx = idx;
    lbImg.src = images[currentIdx];
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
  function showPrev() {
    currentIdx = (currentIdx - 1 + images.length) % images.length;
    lbImg.src = images[currentIdx];
  }
  function showNext() {
    currentIdx = (currentIdx + 1) % images.length;
    lbImg.src = images[currentIdx];
  }

  // Collect all lightbox-trigger images
  document.querySelectorAll('[data-lightbox]').forEach((el, i) => {
    images.push(el.dataset.lightbox || el.querySelector('img')?.src || el.src);
    el.addEventListener('click', () => openLightbox(i));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev)  lbPrev.addEventListener('click', showPrev);
  if (lbNext)  lbNext.addEventListener('click', showNext);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeLightbox(); });

  document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft')  showPrev();
    if (e.key === 'ArrowRight') showNext();
  });
}
initLightbox();

/* ── Contact Form ──────────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn     = contactForm.querySelector('button[type="submit"]');
    const success = document.querySelector('.form-success');
    btn.disabled  = true;
    btn.textContent = 'Sending…';

    setTimeout(() => {
      btn.disabled    = false;
      btn.textContent = 'Send Message';
      contactForm.reset();
      if (success) {
        success.style.display = 'block';
        setTimeout(() => (success.style.display = 'none'), 5000);
      }
    }, 1200);
  });
}

/* ── Booking Form ──────────────────────────────────────────── */
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  const checkIn  = bookingForm.querySelector('#checkIn');
  const checkOut = bookingForm.querySelector('#checkOut');
  if (checkIn)  checkIn.min  = today;
  if (checkOut) checkOut.min = today;
  if (checkIn && checkOut) {
    checkIn.addEventListener('change', () => {
      checkOut.min = checkIn.value;
      if (checkOut.value && checkOut.value <= checkIn.value) checkOut.value = '';
    });
  }

  bookingForm.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(bookingForm));
    // Save to localStorage
    const bookings = JSON.parse(localStorage.getItem('hgs_bookings') || '[]');
    bookings.push({ ...data, id: Date.now(), status: 'pending', submittedAt: new Date().toISOString() });
    localStorage.setItem('hgs_bookings', JSON.stringify(bookings));

    // Redirect to WhatsApp with pre-filled message
    const msg = encodeURIComponent(
      `*New Booking Request — Hotel Gomti Sagar*\n\n` +
      `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email || 'N/A'}\n` +
      `Check-in: ${data.checkIn}\nCheck-out: ${data.checkOut}\n` +
      `Room Type: ${data.roomType}\nGuests: ${data.guests}\n` +
      `Message: ${data.message || 'None'}`
    );

    const success = document.querySelector('.booking-success');
    if (success) {
      success.style.display = 'flex';
      bookingForm.reset();
      setTimeout(() => {
        window.open(`https://wa.me/919412044278?text=${msg}`, '_blank');
      }, 800);
    } else {
      window.open(`https://wa.me/919412044278?text=${msg}`, '_blank');
    }
  });
}

/* ── Counter animation ─────────────────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  let current  = 0;
  const step   = Math.ceil(target / 60);
  const timer  = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current + (el.dataset.suffix || '');
  }, 20);
}
const counters = document.querySelectorAll('[data-count]');
if (counters.length) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

/* ── Smooth page load ──────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('loaded');
});
