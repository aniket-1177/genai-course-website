// slides.js - Enhanced version (2025 style)

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

// Elements
const currentEl   = document.getElementById('current-slide');
const totalEl     = document.getElementById('total-slides');
const prevBtn     = document.getElementById('prev-btn');
const nextBtn     = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar'); // ← add <div id="progress-bar"></div> in HTML if you want

// Optional: progress bar container (add to HTML if desired)
// <div class="progress-container"><div id="progress-bar"></div></div>

if (totalEl) totalEl.textContent = totalSlides;

// Main slide switch function
function showSlide(n, animate = true) {
    // Remove active from old slide
    slides[currentSlide].classList.remove('active');

    // Normalize index
    currentSlide = (n + totalSlides) % totalSlides;
    if (currentSlide < 0) currentSlide += totalSlides;

    // Add active class
    const nextSlide = slides[currentSlide];
    nextSlide.classList.add('active');

    // Update UI
    if (currentEl) currentEl.textContent = currentSlide + 1;
    if (prevBtn) prevBtn.disabled = currentSlide === 0;
    if (nextBtn) nextBtn.disabled = currentSlide === totalSlides - 1;

    // Progress bar (optional)
    if (progressBar) {
        const percent = ((currentSlide + 1) / totalSlides) * 100;
        progressBar.style.width = `${percent}%`;
    }

    // Update URL hash (shareable / bookmarkable)
    history.replaceState(null, null, `#${currentSlide + 1}`);

    // Optional: trigger reflow for animation restart
    if (animate) {
        nextSlide.style.animation = 'none';
        void nextSlide.offsetWidth; // trigger reflow
        nextSlide.style.animation = null; // re-apply CSS animation
    }
}

// Direction change (used by buttons & keys)
function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

// Keyboard navigation
document.addEventListener('keydown', e => {
    // Ignore if user is typing in input/textarea
    if (e.target.matches('input, textarea, [contenteditable]')) return;

    switch (e.key) {
        case 'ArrowRight':
        case ' ':
        case 'Enter':
        case 'PageDown':
            e.preventDefault();
            changeSlide(1);
            break;

        case 'ArrowLeft':
        case 'PageUp':
            e.preventDefault();
            changeSlide(-1);
            break;

        case 'Home':
            e.preventDefault();
            showSlide(0);
            break;

        case 'End':
            e.preventDefault();
            showSlide(totalSlides - 1);
            break;
    }
});

// Click anywhere to advance (except interactive elements)
document.querySelector('.presentation-container')?.addEventListener('click', e => {
    // Skip if clicked on button, link, code block, etc.
    if (e.target.closest('.nav-button, a, button, input, textarea, pre, code, .code-block')) {
        return;
    }
    // Only advance on left/middle click
    if (e.button === 0) {
        changeSlide(1);
    }
});

// Touch swipe support (mobile)
let touchStartX = 0;
let touchEndX = 0;

document.querySelector('.presentation-container')?.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.querySelector('.presentation-container')?.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const diff = touchStartX - touchEndX;
    const minSwipe = 60; // pixels

    if (Math.abs(diff) > minSwipe) {
        if (diff > 0) {
            // swipe left → next
            changeSlide(1);
        } else {
            // swipe right → previous
            changeSlide(-1);
        }
    }
}

// Prevent scrolling body when viewing presentation
document.body.style.overflow = 'hidden';

// Initialize
function init() {
    // Read URL hash if present
    const hash = window.location.hash;
    if (hash) {
        const slideNum = parseInt(hash.replace('#', ''), 10);
        if (slideNum >= 1 && slideNum <= totalSlides) {
            currentSlide = slideNum - 1;
        }
    }

    showSlide(currentSlide, false); // no animation on load
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}