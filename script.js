// ---------- WhatsApp booking ----------
document.querySelectorAll('.book-btn').forEach(button => {
    button.addEventListener('click', function () {
        const phoneNumber = '919890597871';
        const packageName = this.getAttribute('data-package');
        const textMessage = `Hello Vighnahartta Photography! I would like to book the *${packageName}* seen on your portfolio website. Please let me know the availability and next steps. Thank you!`;
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(textMessage)}`;
        window.open(whatsappUrl, '_blank', 'noopener');
    });
});

// ---------- Header: solid background after scrolling ----------
const siteHeader = document.getElementById('site-header');

function updateHeader() {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

// ---------- Mobile menu ----------
const navToggle = document.getElementById('nav-toggle');
const navList = document.getElementById('nav-list');

function setMenu(open) {
    navList.classList.toggle('active', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

navToggle.addEventListener('click', () => {
    setMenu(!navList.classList.contains('active'));
});

// Close the menu after tapping a link
navList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});

// Close the menu when tapping outside it
document.addEventListener('click', (e) => {
    if (!siteHeader.contains(e.target)) setMenu(false);
});

// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Lightbox ----------
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCount = document.getElementById('lb-count');
const lbClose = document.getElementById('lb-close');
const lbPrev = document.getElementById('lb-prev');
const lbNext = document.getElementById('lb-next');
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

let currentIndex = 0;
let lastFocused = null;

function showPhoto(index) {
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const img = galleryItems[currentIndex].querySelector('img');
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCount.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
}

function openLightbox(index) {
    lastFocused = document.activeElement;
    showPhoto(index);
    lightbox.hidden = false;
    document.body.classList.add('lb-open');
    lbClose.focus();
}

function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove('lb-open');
    lbImg.src = '';
    if (lastFocused) lastFocused.focus();
}

galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
});

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', () => showPhoto(currentIndex - 1));
lbNext.addEventListener('click', () => showPhoto(currentIndex + 1));

// Close when tapping the dark area around the photo
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

// Keyboard: Esc closes, arrows move between photos
document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) {
        if (e.key === 'Escape') setMenu(false);
        return;
    }
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPhoto(currentIndex - 1);
    if (e.key === 'ArrowRight') showPhoto(currentIndex + 1);
});

// Swipe left or right on phones
let touchStartX = 0;

lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
}, { passive: true });

lightbox.addEventListener('touchend', (e) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 50) {
        showPhoto(currentIndex + (deltaX < 0 ? 1 : -1));
    }
}, { passive: true });
