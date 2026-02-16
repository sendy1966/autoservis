// Mobile menu
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  navMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Clock + year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const clockEl = document.getElementById('clock');
function tickClock(){
  if (!clockEl) return;
  const d = new Date();
  const hh = String(d.getHours()).padStart(2,'0');
  const mm = String(d.getMinutes()).padStart(2,'0');
  clockEl.textContent = `${hh}:${mm}`;
}
tickClock();
setInterval(tickClock, 10000);

// Hero carousel
const carousel = document.getElementById('heroCarousel');
const pauseBtn = document.getElementById('pauseCarousel');

let carouselTimer = null;
let carouselPaused = false;
let idx = 0;

function setActive(i){
  if (!carousel) return;
  const imgs = Array.from(carousel.querySelectorAll('img'));
  imgs.forEach((img, k) => img.classList.toggle('is-active', k === i));
}

function nextSlide(){
  if (!carousel) return;
  const imgs = carousel.querySelectorAll('img');
  if (!imgs.length) return;
  idx = (idx + 1) % imgs.length;
  setActive(idx);
}

function startCarousel(){
  if (carouselTimer) clearInterval(carouselTimer);
  carouselTimer = setInterval(() => {
    if (!carouselPaused) nextSlide();
  }, 3500);
}

if (carousel) {
  setActive(0);
  startCarousel();
}
if (pauseBtn) {
  pauseBtn.addEventListener('click', () => {
    carouselPaused = !carouselPaused;
    pauseBtn.firstChild && (pauseBtn.lastChild.textContent = carouselPaused ? ' Start' : ' Pause');
  });
}

// Gallery lightbox
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

function openLightbox(src){
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLightbox(){
  if (!lightbox) return;
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lightboxImg) lightboxImg.src = '';
}

if (gallery) {
  gallery.addEventListener('click', (e) => {
    const btn = e.target.closest('.gitem');
    if (!btn) return;
    const src = btn.getAttribute('data-full');
    if (src) openLightbox(src);
  });
}

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    const close = e.target.getAttribute('data-close');
    if (close) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });
}

// Offer form (placeholder): trenutno samo otvara mailto.
// Kad budeš hteo, mogu da povežem na WhatsApp, Formspree, Netlify Forms ili backend.
const offerForm = document.getElementById('offerForm');
if (offerForm) {
  offerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(offerForm);
    const ime = data.get('ime') || '';
    const telefon = data.get('telefon') || '';
    const opis = data.get('opis') || '';

    const to = 'sendy@example.com'; // PROMENI
    const subject = encodeURIComponent('Upit - Sendy Autoservis');
    const body = encodeURIComponent(
      `Ime: ${ime}\nTelefon: ${telefon}\n\nOpis posla:\n${opis}\n\nDodaj i fotografije u prilogu (ako šalješ direktno emailom).`
    );

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}
