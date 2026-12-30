// ================= LIGHTBOX ESCAPE HANDLER =================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal?.classList.contains('open')) {
        closeLightbox();
    }
});

// ================= PORTFOLIO DATA =================
const SUB_CATEGORIES_BY_TYPE = {
    photos: [
        { key: 'all', label: 'ALL', icon: '✦' },
        { key: 'pre-wedding', label: 'PRE-WEDDING', icon: '' },
        { key: 'wedding', label: 'WEDDING', icon: '' },
        { key: 'maternity', label: 'MATERNITY', icon: '' },
        { key: 'birthday', label: 'BIRTHDAY', icon: '' },
        { key: 'anniversary', label: 'ANNIVERSARY', icon: '' },
        { key: 'engagement', label: 'ENGAGEMENT', icon: '' },
        { key: 'couples', label: 'COUPLES', icon: '' }
    ],
    videos: [
        { key: 'all', label: 'ALL', icon: '✦' },
        { key: 'pre-wedding', label: 'PRE-WEDDING', icon: '' },
        { key: 'wedding', label: 'WEDDING', icon: '' },
        { key: 'birthday', label: 'BIRTHDAY', icon: '' },
        { key: 'anniversary', label: 'ANNIVERSARY', icon: '' },
        { key: 'engagement', label: 'ENGAGEMENT', icon: '' }
    ],
    albums: [
        { key: 'all', label: 'ALL', icon: '✦' },
        { key: 'pre-wedding', label: 'PRE-WEDDING', icon: '' },
        { key: 'wedding', label: 'WEDDING', icon: '' },
        { key: 'anniversary', label: 'ANNIVERSARY', icon: '' },
        { key: 'engagement', label: 'ENGAGEMENT', icon: '' }
    ]
};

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
        thumbnail: '../assets/portfolio/videos/gaurav-pallavi.jpg',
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
        thumbnail: '../assets/portfolio/videos/namita-ravi.jpg',
        youtubeId: 'PuYy-Z5ZJ0g',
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
        thumbnail: '../assets/portfolio/videos/nancy-kartikey.jpg',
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
        thumbnail: '../assets/portfolio/videos/shivansh-birthday.jpg',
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
        thumbnail: '../assets/portfolio/videos/avyaan-birthday.jpg',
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
        thumbnail: '../assets/portfolio/videos/aayushi-kaushik.jpg',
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
        thumbnail: '../assets/portfolio/videos/anthony-anjila.jpg',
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
        thumbnail: '../assets/portfolio/videos/prabha-ramanand.jpg',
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
        thumbnail: '../assets/portfolio/videos/niraj-rashmi.jpg',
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
        thumbnail: '../assets/portfolio/videos/shivangi-mehndi.jpg',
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
        thumbnail: '../assets/portfolio/videos/ishq-hai.jpg',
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
        thumbnail: '../assets/portfolio/videos/jyoti-satyam.jpg',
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
        thumbnail: '../assets/portfolio/videos/atul-nitu.jpg',
        youtubeId: '',
        description: '',
        sourceLabel: 'YouTube 4K'
    },

    // -------- SAMPLE PHOTOS STORIES (Add more paths to `images` for real counts) --------
    {
        id: 'pho-01',
        mediaType: 'photos',
        category: 'wedding',
        badgeLabel: 'Wedding',
        location: 'Patna, Bihar',
        couple: 'Royal Wedding',
        title: 'Sacred Pheras & Royal Bridal Portraits',
        thumbnail: '../assets/portfolio/photos/photo-01.jpg',
        images: ['../assets/portfolio/photos/photo-01.jpg'],
        sourceLabel: 'Curated Album'
    },
    {
        id: 'pho-02',
        mediaType: 'photos',
        category: 'pre-wedding',
        badgeLabel: 'Pre Wedding',
        location: 'Patna, Bihar',
        couple: 'Pre-Wedding Collection',
        title: 'Golden Hour Heritage Pre-Wedding Story',
        thumbnail: '../assets/portfolio/photos/photo-02.jpg',
        images: ['../assets/portfolio/photos/photo-02.jpg'],
        sourceLabel: 'Curated Album'
    },
    {
        id: 'pho-03',
        mediaType: 'photos',
        category: 'birthday',
        badgeLabel: 'Birthday',
        location: 'Patna, Bihar',
        couple: 'Milestone Birthday',
        title: '1st Birthday Cake Smash & Candid Portraits',
        thumbnail: '../assets/portfolio/photos/photo-03.jpg',
        images: ['../assets/portfolio/photos/photo-03.jpg'],
        sourceLabel: 'Curated Album'
    },
    {
        id: 'pho-04',
        mediaType: 'photos',
        category: 'anniversary',
        badgeLabel: 'Anniversary',
        location: 'Patna, Bihar',
        couple: 'Silver Jubilee',
        title: '25th Anniversary Evening Gala Portraits',
        thumbnail: '../assets/portfolio/photos/photo-04.jpg',
        images: ['../assets/portfolio/photos/photo-04.jpg'],
        sourceLabel: 'Curated Album'
    },
    {
        id: 'pho-05',
        mediaType: 'photos',
        category: 'engagement',
        badgeLabel: 'Engagement',
        location: 'Patna, Bihar',
        couple: 'Ring Ceremony',
        title: 'Ring Exchange & Family Blessings',
        thumbnail: '../assets/portfolio/photos/photo-05.jpg',
        images: ['../assets/portfolio/photos/photo-05.jpg'],
        sourceLabel: 'Curated Album'
    },

    // -------- SAMPLE ALBUMS DESIGNS (Expand up to 11 items) --------
    {
        id: 'alb-01',
        mediaType: 'albums',
        category: 'wedding',
        badgeLabel: 'Canvera 3D Album',
        spreadLabel: '18x24 Portrait Spread',
        location: 'Arrah, Patna, Bihar',
        couple: 'Chhavi & Rakesh',
        title: 'Chhavi & Rakesh',
        thumbnail: '../assets/portfolio/albums/album-01.jpg',
        sourceLabel: 'Album Design'
    },
    {
        id: 'alb-02',
        mediaType: 'albums',
        category: 'pre-wedding',
        badgeLabel: 'Photobook',
        spreadLabel: '18x24 Portrait Spread',
        location: 'Patna, Bihar',
        couple: 'Pre-Wedding Book',
        title: 'Minimalist Editorial Pre-Wedding Spread',
        thumbnail: '../assets/portfolio/albums/album-02.jpg',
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
    const categories = SUB_CATEGORIES_BY_TYPE[activeMediaType] || SUB_CATEGORIES_BY_TYPE.videos;

    if (!categories.some((cat) => cat.key === activeSubCategory)) {
        activeSubCategory = 'all';
    }

    subFiltersContainer.innerHTML = categories.map((cat) => {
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

function renderCardMarkup(item) {
    const thumbSrc = getItemThumbnail(item);

    if (item.mediaType === 'photos') {
        const realCount = Array.isArray(item.images)
            ? item.images.length
            : (item.thumbnail ? 1 : 0);
        const countBadge = realCount > 0
            ? `<span class="card-count-badge"><i class="fa-regular fa-image"></i> ${realCount} ${realCount === 1 ? 'Photo' : 'Photos'}</span>`
            : '';

        return `
      <article class="portfolio-card portfolio-card--photo" data-id="${item.id}" tabindex="0" role="button" aria-label="${item.title}">
        <img src="${thumbSrc}" alt="${item.title}" loading="lazy" decoding="async">
        <div class="card-overlay">
          <div class="card-top">
            <span class="card-cat-badge">${item.badgeLabel}</span>
            ${countBadge}
          </div>
          <div class="card-bottom">
            <p class="card-sub-meta">${item.location} · ${item.couple}</p>
            <h3 class="card-title">${item.title}</h3>
            <div class="card-action-row">
              <span>View Photo Story &rarr;</span>
              <span class="card-source-tag">${item.sourceLabel || 'Curated Album'}</span>
            </div>
          </div>
        </div>
      </article>
    `;
    }

    if (item.mediaType === 'albums') {
        const spreadText = item.spreadLabel || '18x24 Portrait Spread';

        return `
      <article class="portfolio-card portfolio-card--album" data-id="${item.id}" tabindex="0" role="button" aria-label="${item.title}">
        <div class="album-stage">
          <div class="album-book">
            <img src="${thumbSrc}" alt="${item.title}" loading="lazy" decoding="async">
          </div>
        </div>
        <div class="album-info">
          <div class="album-meta-row">
            <span class="album-location"><i class="fa-solid fa-location-dot"></i> ${item.location}</span>
            <span class="album-couple">${item.couple}</span>
          </div>
          <h3 class="album-title">${item.title}</h3>
          <span class="album-spec-pill"><i class="fa-solid fa-ruler-combined"></i> ${spreadText}</span>
          <button type="button" class="album-preview-btn">Preview Album &rarr;</button>
        </div>
      </article>
    `;
    }

    // Default: Cinema Films (videos)
    const durationHtml = item.duration
        ? `<span class="card-duration-badge"><i class="fa-regular fa-clock"></i> ${item.duration}</span>`
        : '';

    return `
      <article class="portfolio-card portfolio-card--video" data-id="${item.id}" tabindex="0" role="button" aria-label="${item.title}">
        <img src="${thumbSrc}" alt="${item.title}" loading="lazy" decoding="async">
        <div class="card-overlay">
          <div class="card-top">
            <span class="card-cat-badge"><i class="fa-solid fa-film"></i> ${item.badgeLabel}</span>
            ${durationHtml}
          </div>
          <div class="card-play-btn" aria-hidden="true"><i class="fa-solid fa-play"></i></div>
          <div class="card-bottom">
            <p class="card-sub-meta">${item.location} · ${item.couple}</p>
            <h3 class="card-title">${item.title}</h3>
            <div class="card-action-row">
              <span>&#9654; Watch 4K Cinema</span>
              <span class="card-source-tag">${item.sourceLabel || 'YouTube 4K'}</span>
            </div>
          </div>
        </div>
      </article>
    `;
}

function renderPortfolioGrid() {
    if (!portfolioGrid || !emptyState) return;

    const filtered = PORTFOLIO_ITEMS.filter((item) => {
        const matchesMedia = item.mediaType === activeMediaType;
        const matchesCat = activeSubCategory === 'all' || item.category === activeSubCategory;
        return matchesMedia && matchesCat;
    });

    portfolioGrid.dataset.mediaType = activeMediaType;

    if (breadcrumbCurrent) {
        breadcrumbCurrent.textContent = MEDIA_LABELS[activeMediaType] || 'Portfolio';
    }

    if (filtered.length === 0) {
        portfolioGrid.innerHTML = '';
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;
    portfolioGrid.innerHTML = filtered.map(renderCardMarkup).join('');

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

    const ytId = (item.youtubeId || '').trim();
    if (item.mediaType === 'videos' && ytId) {
        lightboxMedia.innerHTML = `<iframe
    src="https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0"
    title="${item.title}"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen></iframe>`;
        if (lightboxYtLink) {
            lightboxYtLink.href = `https://www.youtube.com/watch?v=${ytId}`;
            lightboxYtLink.style.display = 'inline-flex';
        }
    } else {
        lightboxMedia.innerHTML = `<img src="${getItemThumbnail(item)}" alt="${item.title}">`;
        if (lightboxYtLink) {
            if (ytId) {
                lightboxYtLink.href = `https://www.youtube.com/watch?v=${ytId}`;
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

// Apply URL query filters if provided (e.g. ?type=photos&category=engagement)
const urlParams = new URLSearchParams(window.location.search);
const paramType = urlParams.get('type');
const paramCategory = urlParams.get('category');

if (paramType && SUB_CATEGORIES_BY_TYPE[paramType]) {
    activeMediaType = paramType;
    primaryButtons.forEach((b) => {
        const active = b.dataset.type === activeMediaType;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active);
    });
}
if (paramCategory) {
    activeSubCategory = paramCategory;
}

// Initial render
updatePrimaryCounts();
renderSubFilters();
renderPortfolioGrid();