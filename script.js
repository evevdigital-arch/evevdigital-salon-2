// ===== EvevDigital Console Watermark =====
console.log(
  "%c✨ Designed & Developed by evevdigital ✨",
  "color: #D4AF37; font-size: 16px; font-weight: bold; background: #0a0a0a; padding: 10px 20px; border-radius: 8px;"
);
console.log("https://github.com/evevdigital-arch");

// ===== AOS Initialization =====
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 50,
  });
}

// ===== Sticky navbar: transparent -> solid =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== Mobile menu toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  })
);

// ===== Testimonial slider =====
const slides = document.getElementById('slides');
const slideCount = slides ? slides.children.length : 0;
const dotsWrap = document.getElementById('dots');
let current = 0;

function goToSlide(i) {
  current = (i + slideCount) % slideCount;
  slides.style.transform = `translateX(-${current * 100}%)`;
  [...dotsWrap.children].forEach((d, idx) =>
    d.classList.toggle('active', idx === current)
  );
}

if (slideCount) {
  for (let i = 0; i < slideCount; i++) {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  }
  document.getElementById('nextBtn').addEventListener('click', () => goToSlide(current + 1));
  document.getElementById('prevBtn').addEventListener('click', () => goToSlide(current - 1));
  setInterval(() => goToSlide(current + 1), 6000);
}

// ===== Gallery lightbox =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
document.querySelectorAll('.gallery-item').forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

// ===== Booking form -> WhatsApp =====
const WHATSAPP_NUMBER = '6281234567890';
const form = document.getElementById('bookingForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const data = new FormData(form);
  const msg =
    `Halo EvevDigital, saya ingin booking janji temu.%0A%0A` +
    `Nama: ${encodeURIComponent(data.get('name'))}%0A` +
    `Email: ${encodeURIComponent(data.get('email'))}%0A` +
    `Telepon: ${encodeURIComponent(data.get('phone'))}%0A` +
    `Layanan: ${encodeURIComponent(data.get('service'))}%0A` +
    `Tanggal: ${encodeURIComponent(data.get('date'))}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
});
