const STUDIO_COPY = {
    category: "BEHIND THE LENS",
    title: "The Art of Capturing Moments",
    desc: "Every photograph tells a story. Through our lens, we turn fleeting moments into timeless memories, capturing emotions, beauty, and stories that deserve to be remembered."
};

// ================= 8 HOMEPAGE CINEMA VIDEOS =================
const videos = Array.from(
    { length: 8 },
    (_, index) => `assets/home_page/web/video${index + 1}.mp4`
);

// DOM Elements
const body = document.body;
const videoEl = document.getElementById('bg-video');
const videoFade = document.getElementById('video-fade');
const introScreen = document.getElementById('intro-screen');
const mainUI = document.getElementById('main-ui');
const catEl = document.getElementById('detail-category');
const titleEl = document.getElementById('detail-title');
const descEl = document.getElementById('detail-desc');
const counterEl = document.getElementById('video-counter');
const btnMute = document.getElementById('btn-mute');
const btnFullscreen = document.getElementById('btn-fullscreen');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const mobileMenu = document.getElementById('mobile-menu');
const btnMenuOpen = document.getElementById('btn-menu-open');
const btnMenuClose = document.getElementById('btn-menu-close');

if (catEl) catEl.textContent = STUDIO_COPY.category;
if (titleEl) titleEl.textContent = STUDIO_COPY.title;
if (descEl) descEl.textContent = STUDIO_COPY.desc;

// Pick a RANDOM video on initial load
let currentIndex = Math.floor(Math.random() * videos.length);
let isTransitioning = false;
const FADE_DURATION_MS = 380;

function formatCounter(index) {
    const num = String(index + 1).padStart(2, '0');
    const total = String(videos.length).padStart(2, '0');
    return `${num}/${total}`;
}

function applyVideoData(index, keepAudioState = true) {
    const wasMuted = videoEl.muted;

    counterEl.textContent = formatCounter(index);

    videoEl.src = videos[index];
    videoEl.load();
    if (keepAudioState) videoEl.muted = wasMuted;
    videoEl.play().catch(() => {
        // Fallback if browser blocks autoplay
    });
}

function loadVideo(index, keepAudioState = true, animate = true) {
    if (!animate) {
        applyVideoData(index, keepAudioState);
        return;
    }

    if (isTransitioning) return;
    isTransitioning = true;

    // Fade video smoothly to black while keeping the studio copy anchored
    videoFade.classList.add('active');

    setTimeout(() => {
        let revealed = false;

        const revealVideo = () => {
            if (revealed) return;
            revealed = true;
            videoEl.removeEventListener('loadeddata', revealVideo);
            clearTimeout(fallbackTimer);

            videoFade.classList.remove('active');

            setTimeout(() => {
                isTransitioning = false;
            }, FADE_DURATION_MS);
        };

        videoEl.addEventListener('loadeddata', revealVideo);
        const fallbackTimer = setTimeout(revealVideo, 450);

        applyVideoData(index, keepAudioState);
    }, FADE_DURATION_MS);
}

function goToNextVideo() {
    if (isTransitioning) return;
    currentIndex = (currentIndex + 1) % videos.length;
    loadVideo(currentIndex);
}

function goToPrevVideo() {
    if (isTransitioning) return;
    currentIndex = (currentIndex - 1 + videos.length) % videos.length;
    loadVideo(currentIndex);
}

// Initialize first random video (muted behind intro, no flash)
loadVideo(currentIndex, false, false);

// ================= FULLSCREEN & INTRO LOGIC =================
function enterFullscreen() {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
        return elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
        return elem.webkitRequestFullscreen();
    }
    return Promise.resolve();
}

function exitFullscreen() {
    if (document.exitFullscreen) {
        return document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
        return document.webkitExitFullscreen();
    }
    return Promise.resolve();
}

// Clicking anywhere on Intro Screen -> Enter fullscreen with audio & show Image 2 UI
introScreen.addEventListener('click', () => {
    body.classList.remove('intro-active');
    introScreen.classList.add('hidden');
    mainUI.classList.add('visible');

    videoEl.muted = false;
    videoEl.play().catch(() => { });
    updateMuteIcon();

    enterFullscreen().catch(() => {
        // Fullscreen may fail in restricted iframes, UI still opens smoothly
    });
});

// ================= RIGHT-SIDE CONTROLS =================
function updateMuteIcon() {
    btnMute.innerHTML = videoEl.muted
        ? '<i class="fa-solid fa-volume-xmark"></i>'
        : '<i class="fa-solid fa-volume-high"></i>';
}

function updateFullscreenIcon() {
    const isFS = !!(document.fullscreenElement || document.webkitFullscreenElement);
    btnFullscreen.innerHTML = isFS
        ? '<i class="fa-solid fa-compress"></i>'
        : '<i class="fa-solid fa-expand"></i>';
}

btnMute.addEventListener('click', () => {
    videoEl.muted = !videoEl.muted;
    updateMuteIcon();
});

btnFullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        enterFullscreen();
    } else {
        exitFullscreen();
    }
});

// Pressing Esc exits fullscreen natively; keep the icon synced
document.addEventListener('fullscreenchange', updateFullscreenIcon);
document.addEventListener('webkitfullscreenchange', updateFullscreenIcon);

btnNext.addEventListener('click', goToNextVideo);
btnPrev.addEventListener('click', goToPrevVideo);

// ================= MOBILE FULL-SCREEN MENU =================
function openMobileMenu() {
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    btnMenuOpen.setAttribute('aria-expanded', 'true');
}

function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    btnMenuOpen.setAttribute('aria-expanded', 'false');
}

if (btnMenuOpen && btnMenuClose && mobileMenu) {
    btnMenuOpen.addEventListener('click', openMobileMenu);
    btnMenuClose.addEventListener('click', closeMobileMenu);

    mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
            closeMobileMenu();
        }
    });
}

// ================= SCROLL WHEEL & TRACKPAD TO SWITCH VIDEOS =================
let lastWheelTrigger = 0;
const WHEEL_THRESHOLD = 25;
const WHEEL_COOLDOWN_MS = 900;

window.addEventListener('wheel', (e) => {
    if (
        body.classList.contains('intro-active') ||
        (mobileMenu && mobileMenu.classList.contains('open'))
    ) {
        return;
    }

    e.preventDefault();

    const now = Date.now();
    if (isTransitioning || now - lastWheelTrigger < WHEEL_COOLDOWN_MS) return;
    if (Math.abs(e.deltaY) < WHEEL_THRESHOLD) return;

    lastWheelTrigger = now;
    if (e.deltaY > 0) goToNextVideo();
    else goToPrevVideo();
}, { passive: false });

// ================= SWIPE GESTURES (UP/DOWN & LEFT/RIGHT) =================
let touchStartX = 0;
let touchStartY = 0;
let trackingSwipe = false;
const SWIPE_THRESHOLD = 45;

mainUI.addEventListener('touchstart', (e) => {
    if (
        body.classList.contains('intro-active') ||
        (mobileMenu && mobileMenu.classList.contains('open')) ||
        e.touches.length !== 1 ||
        e.target.closest('button, a, .controls-panel')
    ) {
        trackingSwipe = false;
        return;
    }

    trackingSwipe = true;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
}, { passive: true });

mainUI.addEventListener('touchend', (e) => {
    if (!trackingSwipe || e.changedTouches.length !== 1) return;
    trackingSwipe = false;

    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;

    if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_THRESHOLD) return;

    if (Math.abs(dy) >= Math.abs(dx)) {
        // Vertical swipe: up -> next, down -> previous
        if (dy < 0) goToNextVideo();
        else goToPrevVideo();
    } else {
        // Horizontal swipe: left -> next, right -> previous
        if (dx < 0) goToNextVideo();
        else goToPrevVideo();
    }
}, { passive: true });