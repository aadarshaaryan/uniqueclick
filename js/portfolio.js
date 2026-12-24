// ================= NAVBAR SCROLL EFFECT =================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ================= MOBILE HAMBURGER MENU =================
const mobileMenu = document.getElementById('mobile-menu');
const btnMenuOpen = document.getElementById('btn-menu-open');
const btnMenuClose = document.getElementById('btn-menu-close');

function openMobileMenu() {
    if (!mobileMenu || !btnMenuOpen) return;
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    btnMenuOpen.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
}

function closeMobileMenu() {
    if (!mobileMenu || !btnMenuOpen) return;
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    btnMenuOpen.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
}

if (btnMenuOpen) btnMenuOpen.addEventListener('click', openMobileMenu);
if (btnMenuClose) btnMenuClose.addEventListener('click', closeMobileMenu);

document.querySelectorAll('.mobile-nav-links a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (mobileMenu?.classList.contains('open')) closeMobileMenu();
        if (lightboxModal?.classList.contains('open')) closeLightbox();
    }
});

// ================= OPTIMIZED PORTFOLIO JSON DATA =================
const SUB_CATEGORIES = [
    { key: 'all', label: 'ALL', icon: '✦' },
    { key: 'pre-wedding', label: 'PRE-WEDDING', icon: '' },
    { key: 'wedding', label: 'WEDDING', icon: '' },
    { key: 'birthday', label: 'BIRTHDAY', icon: '' },
    { key: 'anniversary', label: 'ANNIVERSARY', icon: '' },
    { key: 'engagement', label: 'ENGAGEMENT', icon: '' }
];

const MEDIA_LABELS = {
    photos: 'Photos Stories',
    videos: 'Cinema Films',
    albums: 'Albums Designs'
};

const PORTFOLIO_ITEMS = [
    // -------- 13 CINEMA FILMS --------
    {
        id: 'vid-01',
        mediaType: 'videos',
        category: 'wedding',
        badgeLabel: 'Wedding Film',
        duration: '03:45',
        location: 'Patna, Bihar',
        couple: 'Gaurav & Pallavi',
        title: 'Gaurav & Pallavi | Best Wedding Highlights 2023 | Tu Mileya | Unique Click |',
        thumbnail: 'assets/portfolio/videos/gaurav-pallavi.jpg',
        youtubeId: 'oT6TandXgH4',
        description: '',
        sourceLabel: 'YouTube 4K'
    },
    {
        id: 'vid-02',
        mediaType: 'videos',
        category: 'wedding',
        badgeLabel: 'Wedding Film',
        duration: '03:45',
        location: 'Patna, Bihar',
        couple: 'Namita & Ravi',
        title: 'Namita & Ravi Prakash || Wedding Highlights 2026 || Unique Click',
        thumbnail: 'assets/portfolio/videos/namita-ravi.jpg',
        youtubeId: '',
        description: '',
        sourceLabel: 'YouTube 4K'
    },
    {
        id: 'vid-03',
        mediaType: 'videos',
        category: 'wedding',
        badgeLabel: 'Wedding Film',
        duration: '03:45',
        location: 'Patna, Bihar',
        couple: 'Nancy & Kartikey',
        title: 'Nancy & Kartikey | Wedding Highlights ❤️ | Beautiful Wedding Film | Unique Click',
        thumbnail: 'assets/portfolio/videos/nancy-kartikey.jpg',
        youtubeId: '',
        description: '',
        sourceLabel: 'YouTube 4K'
    },
    {
        id: 'vid-04',
        mediaType: 'videos',
        category: 'birthday',
        badgeLabel: 'Birthday Film',
        duration: '04:15',
        location: 'Patna, Bihar',
        couple: 'Shivansh (1st Birthday)',
        title: 'Shivansh 1st Birthday Film || Unique Click ||',
        thumbnail: 'assets/portfolio/videos/shivansh-birthday.jpg',
        youtubeId: '',
        description: '',
        sourceLabel: 'YouTube 4K'
    },
    {
        id: 'vid-05',
        mediaType: 'videos',
        category: 'birthday',
        badgeLabel: 'Birthday Film',
        duration: '03:45',
        location: 'Patna, Bihar',
        couple: 'Avyaan Nihit (1st Birthday)',
        title: '1st Birthday Film || Avyaan Nihit || Unique Click ||',
        thumbnail: 'assets/portfolio/videos/avyaan-birthday.jpg',
        youtubeId: '',
        description: '',
        sourceLabel: 'YouTube 4K'
    },
    {
        id: 'vid-06',
        mediaType: 'videos',
        category: 'pre-wedding',
        badgeLabel: 'Pre Wedding Film',
        duration: '04:30',
        location: 'Scenic Landscapes, Bihar',
        couple: 'Aayushi & Kumar Kaushik',
        title: 'Pre-wedding Films || Aayushi & Kumar Kaushik || Unique Click',
        thumbnail: 'assets/portfolio/videos/aayushi-kaushik.jpg',
        youtubeId: '',
        description: '',
        sourceLabel: 'YouTube 4K'
    },
    {
        id: 'vid-07',
        mediaType: 'videos',
        category: 'anniversary',
        badgeLabel: 'Anniversary Film',
        duration: '05:10',
        location: 'Patna, Bihar',
        couple: 'Anthony Gomes & Anjila Gomes',
        title: '50th Wedding Anniversary (Golden Jubilee) || Anthony Gomes & Anjila Gomes || Unique Click Presents ||',
        thumbnail: 'assets/portfolio/videos/anthony-anjila.jpg',
        youtubeId: '',
        description: '',
        sourceLabel: 'YouTube 4K'
    },
    {
        id: 'vid-08',
        mediaType: 'videos',
        category: 'anniversary',
        badgeLabel: 'Anniversary Film',
        duration: '05:30',
        location: 'Patna, Bihar',
        couple: 'Prabha Jha & Ramanand Jha',
        title: '50th Wedding Anniversary || Prabha Jha & Ramanand Jha || Unique Click Presents ||',
        thumbnail: 'assets/portfolio/videos/prabha-ramanand.jpg',
        youtubeId: '',
        description: '',
        sourceLabel: 'YouTube 4K'
    },
    {
        id: 'vid-09',
        mediaType: 'videos',
        category: 'anniversary',
        badgeLabel: 'Anniversary Film',
        duration: '04:40',
        location: 'Patna, Bihar',
        couple: 'Niraj & Rashmi',
        title: '25th Anniversary Film || Niraj & Rashmi || Production- Unique Click',
        thumbnail: 'assets/portfolio/videos/niraj-rashmi.jpg',
        youtubeId: '',
        description: '',
        sourceLabel: 'YouTube 4K'
    },
    {
        id: 'vid-10',
        mediaType: 'videos',
        category: 'engagement',
        badgeLabel: 'Engagement Film',
        duration: '03:50',
        location: 'Patna, Bihar',
        couple: 'Shivangi',
        title: 'Mehndi Ceremony Highlights || Unique Click || Shivangi ||',
        thumbnail: 'assets/portfolio/videos/shivangi-mehndi.jpg',
        youtubeId: '',
        description: '',
        sourceLabel: 'YouTube 4K'
    },
    {
        id: 'vid-11',
        mediaType: 'videos',
        category: 'wedding',
        badgeLabel: 'Wedding Film',
        duration: '04:50',
        location: 'Patna, Bihar',
        couple: 'Royal Wedding',
        title: 'Wedding Highlights 2025 || Ishq Hai || Unique Click ||',
        thumbnail: 'assets/portfolio/videos/ishq-hai.jpg',
        youtubeId: '',
        description: '',
        sourceLabel: 'YouTube 4K'
    },
    {
        id: 'vid-12',
        mediaType: 'videos',
        category: 'wedding',
        badgeLabel: 'Wedding Film',
        duration: '05:20',
        location: 'Patna, Bihar',
        couple: 'Jyoti & Satyam',
        title: 'Wedding Highlights || Jyoti & Satyam || a FILM by UNIQUE CLICK || Kiven Mukkhde',
        thumbnail: 'assets/portfolio/videos/jyoti-satyam.jpg',
        youtubeId: '',
        description: '',
        sourceLabel: 'YouTube 4K'
    },
    {
        id: 'vid-13',
        mediaType: 'videos',
        category: 'pre-wedding',
        badgeLabel: 'Pre Wedding Film',
        duration: '04:55',
        location: 'Mandarmani Beach & Dunes',
        couple: 'Atul Singh & Nitu Singh',
        title: 'Pre-Wedding Destination Film || Atul Singh & Nitu Singh || Mandarmani Beach',
        thumbnail: 'assets/portfolio/videos/atul-nitu.jpg',
        youtubeId: '',
        description: '',
        sourceLabel: 'YouTube 4K'
    },

    // -------- SAMPLE PHOTOS STORIES (Expand up to 21 items) --------
    {
        id: 'pho-01',
        mediaType: 'photos',
        category: 'wedding',
        badgeLabel: 'Wedding Story',
        location: 'Patna, Bihar',
        couple: 'Royal Wedding',
        title: 'Sacred Pheras & Royal Bridal Portraits',
        thumbnail: 'assets/portfolio/photos/photo-01.jpg',
        sourceLabel: 'Photo Gallery'
    },
    {
        id: 'pho-02',
        mediaType: 'photos',
        category: 'pre-wedding',
        badgeLabel: 'Pre-Wedding',
        location: 'Atal Path, Patna',
        couple: 'Couple Editorial',
        title: 'Golden Hour Heritage Pre-Wedding Story',
        thumbnail: 'assets/portfolio/photos/photo-02.jpg',
        sourceLabel: 'Photo Gallery'
    },
    {
        id: 'pho-03',
        mediaType: 'photos',
        category: 'birthday',
        badgeLabel: 'Birthday',
        location: 'Patna, Bihar',
        couple: 'Milestone Birthday',
        title: '1st Birthday Cake Smash & Candid Portraits',
        thumbnail: 'assets/portfolio/photos/photo-03.jpg',
        sourceLabel: 'Photo Gallery'
    },
    {
        id: 'pho-04',
        mediaType: 'photos',
        category: 'anniversary',
        badgeLabel: 'Anniversary',
        location: 'Patna, Bihar',
        couple: 'Silver Jubilee',
        title: '25th Anniversary Evening Gala Portraits',
        thumbnail: 'assets/portfolio/photos/photo-04.jpg',
        sourceLabel: 'Photo Gallery'
    },
    {
        id: 'pho-05',
        mediaType: 'photos',
        category: 'engagement',
        badgeLabel: 'Engagement',
        location: 'Patna, Bihar',
        couple: 'Ring Ceremony',
        title: 'Ring Exchange & Family Blessings',
        thumbnail: 'assets/portfolio/photos/photo-05.jpg',
        sourceLabel: 'Photo Gallery'
    },

    // -------- SAMPLE ALBUMS DESIGNS (Expand up to 11 items) --------
    {
        id: 'alb-01',
        mediaType: 'albums',
        category: 'wedding',
        badgeLabel: 'Canvera 3D Album',
        location: '12x36 Horizontal · 50 Sheets',
        couple: 'Wedding Flushmount',
        title: 'Italian Leatherette Royal Wedding Album',
        thumbnail: 'assets/portfolio/albums/album-01.jpg',
        sourceLabel: 'Album Design'
    },
    {
        id: 'alb-02',
        mediaType: 'albums',
        category: 'pre-wedding',
        badgeLabel: 'Photobook',
        location: '17x24 · 30 Sheets',
        couple: 'Pre-Wedding Book',
        title: 'Minimalist Editorial Pre-Wedding Spread',
        thumbnail: 'assets/portfolio/albums/album-02.jpg',
        sourceLabel: 'Album Design'
    }
];

// ================= HELPER: RESOLVE THUMBNAIL =================
function getItemThumbnail(item) {
    if (item.thumbnail) return item.thumbnail;
    if (item.youtubeId) return `https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`;
    return '';
}

// ================= TWO-LEVEL FILTER STATE & LOGIC =================
let activeMediaType = 'videos';
let activeSubCategory = 'all';

const primaryButtons = document.querySelectorAll('.primary-pill');
const subFiltersContainer = document.getElementById('sub-filters');
const portfolioGrid = document.getElementById('portfolio-grid');
const emptyState = document.getElementById('empty-state');
const breadcrumbCurrent = document.getElementById('breadcrumb-current');

function updatePrimaryCounts() {
    ['photos', 'videos', 'albums'].forEach((type) => {
        const count = PORTFOLIO_ITEMS.filter((item) => item.mediaType === type).length;
        const badge = document.querySelector(`[data-count-type="${type}"]`);
        if (badge) badge.textContent = count;
    });
}

function renderSubFilters() {
    if (!subFiltersContainer) return;
    const itemsInTab = PORTFOLIO_ITEMS.filter((item) => item.mediaType === activeMediaType);

    subFiltersContainer.innerHTML = SUB_CATEGORIES.map((cat) => {
        const count = cat.key === 'all'
            ? itemsInTab.length
            : itemsInTab.filter((item) => item.category === cat.key).length;
        const isActive = cat.key === activeSubCategory ? 'active' : '';
        const iconHtml = cat.icon ? `<span class="sub-icon">${cat.icon}</span>` : '';

        return `
      <button type="button" class="sub-pill ${isActive}" data-category="${cat.key}" role="tab" aria-selected="${cat.key === activeSubCategory}">
        ${iconHtml} ${cat.label} <span class="sub-count">${count}</span>
      </button>
    `;
    }).join('');

    subFiltersContainer.querySelectorAll('.sub-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
            activeSubCategory = btn.dataset.category;
            renderSubFilters();
            renderPortfolioGrid();
        });
    });
}

function renderPortfolioGrid() {
    if (!portfolioGrid || !emptyState) return;

    const filtered = PORTFOLIO_ITEMS.filter((item) => {
        const matchesMedia = item.mediaType === activeMediaType;
        const matchesCat = activeSubCategory === 'all' || item.category === activeSubCategory;
        return matchesMedia && matchesCat;
    });

    if (breadcrumbCurrent) {
        breadcrumbCurrent.textContent = MEDIA_LABELS[activeMediaType] || 'Portfolio';
    }

    if (filtered.length === 0) {
        portfolioGrid.innerHTML = '';
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;
    portfolioGrid.innerHTML = filtered.map((item) => {
        const isVideo = item.mediaType === 'videos';
        const icon = isVideo ? '🎬' : item.mediaType === 'albums' ? '📖' : '📸';
        const durationHtml = item.duration
            ? `<span class="card-duration-badge">⏱ ${item.duration}</span>`
            : '';
        const playBtnHtml = isVideo
            ? `<div class="card-play-btn" aria-hidden="true"><i class="fa-solid fa-play"></i></div>`
            : '';
        const actionText = isVideo ? '▶ Watch 4K Cinema' : 'View Story →';
        const thumbSrc = getItemThumbnail(item);

        return `
      <article class="portfolio-card" data-id="${item.id}" tabindex="0" role="button" aria-label="${item.title}">
        <img src="${thumbSrc}" alt="${item.title}" loading="lazy">
        <div class="card-overlay">
          <div class="card-top">
            <span class="card-cat-badge">${icon} ${item.badgeLabel}</span>
            ${durationHtml}
          </div>
          ${playBtnHtml}
          <div class="card-bottom">
            <p class="card-sub-meta">${item.location} · ${item.couple}</p>
            <h3 class="card-title">${item.title}</h3>
            <div class="card-action-row">
              <span>${actionText}</span>
              <span class="card-source-tag">${item.sourceLabel}</span>
            </div>
          </div>
        </div>
      </article>
    `;
    }).join('');

    portfolioGrid.querySelectorAll('.portfolio-card').forEach((card) => {
        card.addEventListener('click', () => openLightbox(card.dataset.id));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(card.dataset.id);
            }
        });
    });
}

primaryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        activeMediaType = btn.dataset.type;
        // Keep the active sub-filter persistent across all 3 top tabs (filter-in-filter)
        primaryButtons.forEach((b) => {
            const active = b.dataset.type === activeMediaType;
            b.classList.toggle('active', active);
            b.setAttribute('aria-selected', active);
        });
        renderSubFilters();
        renderPortfolioGrid();
    });
});

// ================= LIGHTBOX MODAL (YouTube Cinema Frame) =================
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxBackdrop = document.getElementById('lightbox-backdrop');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxMedia = document.getElementById('lightbox-media');
const lightboxEyebrow = document.getElementById('lightbox-eyebrow');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxYtLink = document.getElementById('lightbox-yt-link');
const lightboxLocation = document.getElementById('lightbox-location');
const lightboxDuration = document.getElementById('lightbox-duration');
const lightboxDesc = document.getElementById('lightbox-desc');

function openLightbox(itemId) {
    const item = PORTFOLIO_ITEMS.find((entry) => entry.id === itemId);
    if (!item || !lightboxModal) return;

    if (lightboxEyebrow) lightboxEyebrow.textContent = item.badgeLabel.toUpperCase();
    if (lightboxTitle) lightboxTitle.textContent = item.title;

    if (lightboxLocation) {
        lightboxLocation.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${item.location}`;
    }

    if (lightboxDuration) {
        lightboxDuration.innerHTML = item.duration
            ? `<i class="fa-regular fa-clock"></i> ${item.duration}`
            : '';
        lightboxDuration.style.display = item.duration ? 'inline-flex' : 'none';
    }

    if (lightboxDesc) {
        lightboxDesc.textContent =
            item.description ||
            'Captured in 4K cinema grade by Unique Click By Sonam Singh. Reserve your celebration dates for bespoke coverage.';
    }

    if (item.mediaType === 'videos' && item.youtubeId) {
        lightboxMedia.innerHTML = `<iframe
    src="https://www.youtube.com/embed/${item.youtubeId.trim()}?autoplay=1&rel=0"
    title="${item.title}"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen></iframe>`; 
    if (lightboxYtLink) {
      lightboxYtLink.href = `https://www.youtube.com/watch?v=${item.youtubeId}`;
        lightboxYtLink.style.display = 'inline-flex';
    }
} else {
    lightboxMedia.innerHTML = `<img src="${getItemThumbnail(item)}" alt="${item.title}">`;
    if (lightboxYtLink) {
        if (item.youtubeId) {
            lightboxYtLink.href = `https://www.youtube.com/watch?v=${item.youtubeId}`;
            lightboxYtLink.style.display = 'inline-flex';
        } else {
            lightboxYtLink.style.display = 'none';
        }
    }
}

lightboxModal.classList.add('open');
lightboxModal.setAttribute('aria-hidden', 'false');
document.body.classList.add('modal-open');
}

function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    if (lightboxMedia) lightboxMedia.innerHTML = ''; // stops YouTube playback
    document.body.classList.remove('modal-open');
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

// Initial render
updatePrimaryCounts();
renderSubFilters();
renderPortfolioGrid();

// ================= FOOTER GOOGLE REVIEW SLIDER (SMOOTH OPACITY) =================
const footerReviewItems = document.querySelectorAll('.footer-review-item');
let currentFooterReview = 1; // matches initial .active review (Apoorva & Prince)
let footerReviewTimer;

function showFooterReview(index) {
    footerReviewItems.forEach((item, i) => {
        item.classList.toggle('active', i === index);
    });
    currentFooterReview = index;
}

function nextFooterReview() {
    if (!footerReviewItems.length) return;
    showFooterReview((currentFooterReview + 1) % footerReviewItems.length);
    resetFooterReviewTimer();
}

function prevFooterReview() {
    if (!footerReviewItems.length) return;
    showFooterReview((currentFooterReview - 1 + footerReviewItems.length) % footerReviewItems.length);
    resetFooterReviewTimer();
}

function resetFooterReviewTimer() {
    clearInterval(footerReviewTimer);
    footerReviewTimer = setInterval(() => {
        showFooterReview((currentFooterReview + 1) % footerReviewItems.length);
    }, 5000);
}

if (footerReviewItems.length > 0) {
    resetFooterReviewTimer();
}