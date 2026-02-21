// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
let currentImages = [];
let currentIndex = 0;

function openLightbox(images, index) {
  currentImages = images;
  currentIndex = index;
  lightboxImg.src = currentImages[currentIndex];
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function lightboxNav(dir) {
  currentIndex = (currentIndex + dir + currentImages.length) % currentImages.length;
  lightboxImg.src = currentImages[currentIndex];
}

document.querySelectorAll('.screenshot-thumb').forEach(thumb => {
  const card = thumb.closest('.project-card');
  const allThumbs = [...card.querySelectorAll('.screenshot-thumb img')].map(i => i.src);
  const idx = [...card.querySelectorAll('.screenshot-thumb')].indexOf(thumb);
  thumb.addEventListener('click', () => openLightbox(allThumbs, idx));
});

document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
document.getElementById('lightbox-prev').addEventListener('click', () => lightboxNav(-1));
document.getElementById('lightbox-next').addEventListener('click', () => lightboxNav(1));

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lightboxNav(-1);
  if (e.key === 'ArrowRight') lightboxNav(1);
});
