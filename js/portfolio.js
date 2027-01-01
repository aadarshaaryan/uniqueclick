// ================= KEYBOARD NAVIGATION HANDLER =================
document.addEventListener("keydown", (e) => {
  if (
    typeof photoViewer !== "undefined" &&
    photoViewer?.classList.contains("open")
  ) {
    if (e.key === "Escape") {
      if (psGridOverlay && !psGridOverlay.hidden) {
        togglePhotoGrid(false);
      } else {
        closePhotoStoryViewer();
      }
      return;
    }
    if (psGridOverlay && psGridOverlay.hidden) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepPhotoStory(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepPhotoStory(1);
        return;
      }
      if (e.key === " ") {
        e.preventDefault();
        toggleSlideshow();
        return;
      }
    }
    if (e.key === "g" || e.key === "G") {
      e.preventDefault();
      togglePhotoGrid();
      return;
    }
  }

  if (e.key === "Escape" && lightboxModal?.classList.contains("open")) {
    closeLightbox();
  }
});

// ================= PORTFOLIO DATA =================
const CATEGORY_META = {
  all: { label: "ALL", icon: "✦" },
  "pre-wedding": {
    label: "PRE-WEDDING",
    badge: "Pre Wedding",
    videoBadge: "Pre Wedding Film",
  },
  wedding: { label: "WEDDING", badge: "Wedding", videoBadge: "Wedding Film" },
  maternity: {
    label: "MATERNITY",
    badge: "Maternity",
    videoBadge: "Maternity Film",
  },
  birthday: {
    label: "BIRTHDAY",
    badge: "Birthday",
    videoBadge: "Birthday Film",
  },
  anniversary: {
    label: "ANNIVERSARY",
    badge: "Anniversary",
    videoBadge: "Anniversary Film",
  },
  engagement: {
    label: "ENGAGEMENT",
    badge: "Engagement",
    videoBadge: "Engagement Film",
  },
  couples: { label: "COUPLES", badge: "Couples", videoBadge: "Couple Film" },
};

const makeCategories = (keys) =>
  keys.map((key) => ({
    key,
    label: CATEGORY_META[key].label,
    icon: CATEGORY_META[key].icon || "",
  }));

const SUB_CATEGORIES_BY_TYPE = {
  photos: makeCategories([
    "all",
    "pre-wedding",
    "wedding",
    "maternity",
    "birthday",
    "anniversary",
    "engagement",
    "couples",
  ]),
  videos: makeCategories([
    "all",
    "pre-wedding",
    "wedding",
    "birthday",
    "anniversary",
    "engagement",
  ]),
  albums: makeCategories([
    "all",
    "pre-wedding",
    "wedding",
    "anniversary",
    "engagement",
  ]),
};

const MEDIA_LABELS = {
  photos: "Photos Stories",
  videos: "Cinema Films",
  albums: "Albums Designs",
};

// -------- 13 CINEMA FILMS ([id, category, duration, couple, title, youtubeId, location?]) --------
const VIDEO_SPECS = [
  [
    "vid-01",
    "wedding",
    "03:21",
    "Gaurav & Pallavi",
    "Gaurav & Pallavi | Best Wedding Highlights 2023 | Tu Mileya | Soulmate Cinematics |",
    "oT6TandXgH4",
  ],
  [
    "vid-02",
    "wedding",
    "03:20",
    "Namita & Ravi",
    "Namita & Ravi Prakash || Wedding Highlights 2026 || Soulmate Cinematics",
    "PuYy-Z5ZJ0g",
  ],
  [
    "vid-03",
    "wedding",
    "05:15",
    "Nancy & Kartikey",
    "Nancy & Kartikey | Wedding Highlights ❤️ | Beautiful Wedding Film | Soulmate Cinematics",
    "iyRa3iwvdVY",
  ],
  [
    "vid-04",
    "birthday",
    "37:24",
    "Shivansh (1st Birthday)",
    "Shivansh 1st Birthday Film || Soulmate Cinematics ||",
    "zOtDvKo7riI",
  ],
  [
    "vid-05",
    "birthday",
    "04:02",
    "Avyaan Nihit (1st Birthday)",
    "1st Birthday Film || Avyaan Nihit || Soulmate Cinematics ||",
    "1lpFhdm-wMA",
  ],
  [
    "vid-06",
    "pre-wedding",
    "03:33",
    "Aayushi & Kumar Kaushik",
    "Pre-wedding Films || Aayushi & Kumar Kaushik || Soulmate Cinematics",
    "yXI0R7ZfQHk",
    "Scenic Landscapes, Bihar",
  ],
  [
    "vid-07",
    "anniversary",
    "06:56",
    "Anthony Gomes & Anjila Gomes",
    "50th Wedding Anniversary (Golden Jubilee) || Anthony Gomes & Anjila Gomes || Soulmate Cinematics Presents ||",
    "HJqA_L-km4w",
  ],
  [
    "vid-08",
    "anniversary",
    "07:39",
    "Prabha Jha & Ramanand Jha",
    "50th Wedding Anniversary || Prabha Jha & Ramanand Jha || Soulmate Cinematics Presents ||",
    "frNBL8AgJXk",
  ],
  [
    "vid-09",
    "anniversary",
    "16:41",
    "Niraj & Rashmi",
    "25th Anniversary Film || Niraj & Rashmi || Production- Soulmate Cinematics",
    "IecMDiOt-co",
  ],
  [
    "vid-10",
    "engagement",
    "04:34",
    "Shivangi",
    "Mehndi Ceremony Highlights || Soulmate Cinematics || Shivangi ||",
    "7jrcjqTn-1s",
  ],
  [
    "vid-11",
    "wedding",
    "05:15",
    "Royal Wedding",
    "Wedding Highlights 2025 || Ishq Hai || Soulmate Cinematics ||",
    "hG_123j-RxE",
  ],
  [
    "vid-12",
    "wedding",
    "02:24",
    "Jyoti & Satyam",
    "Wedding Highlights || Jyoti & Satyam || a FILM by SOULMATE CINEMATICS || Kiven Mukkhde",
    "0dVKSyjsafg",
  ],
  [
    "vid-13",
    "pre-wedding",
    "03:06",
    "Atul Singh & Nitu Singh",
    "Pre-Wedding Destination Film || Atul Singh & Nitu Singh || Mandarmani Beach",
    "Icik3QIabZ4",
    "Mandarmani Beach & Dunes",
  ],
];

const VIDEO_ITEMS = VIDEO_SPECS.map(
  ([
    id,
    category,
    duration,
    couple,
    title,
    youtubeId,
    location = "Patna, Bihar",
  ]) => ({
    id,
    mediaType: "videos",
    category,
    badgeLabel: CATEGORY_META[category]?.videoBadge || "Cinema Film",
    duration,
    location,
    couple,
    title,
    youtubeId,
    description: "",
    sourceLabel: "YouTube 4K",
  }),
);

// -------- 21 PHOTOS STORIES ([folderNum, photoCount, category, couple, title, location?]) --------
const PHOTO_STORY_SPECS = [
  [1, 36, "engagement", "Juhi & Gyan", "Juhi & Gyan"],
  [2, 17, "pre-wedding", "Pre-Wedding Collection", "Randeep & Chandani"],
  [3, 10, "pre-wedding", "Pre-Wedding Collection", "Apoorva & Ankit"],
  [4, 9, "pre-wedding", "Pre-Wedding Collection", "Pre-Wedding - Akshita"],
  [
    5,
    29,
    "wedding",
    "Dr. Anamika & Dr. Rahul",
    "Wedding - Dr. Anamika & Dr. Rahul",
  ],
  [6, 19, "wedding", "Muskan & Prabhat", "Wedding - Muskan & Prabhat"],
  [7, 10, "wedding", "Royal Wedding", "Sacred Pheras & Sindoor Daan"],
  [8, 16, "maternity", "Prince Family", "Maternity Grace & Fine-Art Portraits"],
  [
    9,
    10,
    "birthday",
    "Milestone Birthday",
    "Milestone 1st Birthday Celebration",
  ],
  [
    10,
    51,
    "birthday",
    "Pre-Birthday Set",
    "Whimsical Cake Smash & Balloon Studio",
  ],
  [
    11,
    11,
    "birthday",
    "Family Celebration",
    "Golden Hour Birthday Gala Portraits",
  ],
  [12, 10, "anniversary", "Silver Jubilee", "25th Anniversary Evening Gala"],
  [13, 8, "anniversary", "Golden Jubilee", "50th Anniversary Vow Renewal"],
  [
    14,
    6,
    "engagement",
    "Dr. Neha & Er. Arvind",
    "Engagement - Dr. Neha & Er. Arvind",
  ],
  [15, 8, "engagement", "Rakesh & Chhavi", "Engagement - Rakesh & Chhavi"],
  [16, 6, "engagement", "Ankita & Piyush", "Engagement - Ankita & Piyush"],
  [17, 12, "engagement", "Aayush & Komal", "Engagement - Aayush & Komal"],
  [18, 6, "wedding", "Bridal Portraits", "Banarasi Bridal & Alta Traditions"],
  [19, 1, "Editorial Pair", "Golden Hour Couple Silhouette"],
  [20, 4, "couples", "Heritage Walk", "Twilight Courtyard Couple Session"],
  [
    21,
    8,
    "couples",
    "Festive Elegance",
    "Silk & Velvet Couple Portrait Series",
  ],
];

const PHOTO_ITEMS = PHOTO_STORY_SPECS.map(
  ([folderNum, count, category, couple, title, location = "Patna, Bihar"]) => {
    const pad2 = (n) => String(n).padStart(2, "0");
    const albumNumber = pad2(folderNum);
    return {
      id: `pho-${albumNumber}`,
      mediaType: "photos",
      category,
      badgeLabel: CATEGORY_META[category]?.badge || "Story",
      location,
      couple,
      title,
      images: Array.from(
        { length: count },
        (_, index) =>
          `../assets/portfolio/photos/photo-${albumNumber}/photo-${albumNumber}-${pad2(index + 1)}.webp`,
      ),
      sourceLabel: "Curated Album",
    };
  },
);

// -------- SAMPLE ALBUMS DESIGNS (Drop spread images into each folder under assets/albums/) --------
const ALBUM_SPECS = [
  {
    id: "alb-01",
    category: "wedding",
    badgeLabel: "Engagement",
    location: "Arrah, Patna, Bihar",
    couple: "Chhavi & Rakesh",
    title: "Chhavi & Rakesh",
    folder: "../assets/albums/chhavi-rakesh/",
    slides: ["cover.webp", "spread-1.webp", "spread-2.webp"],
  },
  {
    id: "alb-02",
    category: "wedding",
    badgeLabel: "Wedding Album",
    location: "Hajipur, Patna, Bihar",
    couple: "Dr. Anamika & Dr. Rahul",
    title: "Dr. Anamika & Dr. Rahul",
    folder: "../assets/albums/anamika-rahul/",
    slides: ["cover.webp", "spread-1.webp", "spread-2.webp"],
  },
  {
    id: "alb-03",
    category: "wedding",
    badgeLabel: "Wedding Album",
    location: "Patna, Bihar",
    couple: "Krishula & Ollie",
    title: "Krishula & Ollie (Part-A)",
    folder: "../assets/albums/krishula-ollie/",
    slides: ["cover.webp", "spread-1.webp", "spread-2.webp"],
  },
  {
    id: "alb-04",
    category: "wedding",
    badgeLabel: "Wedding Album",
    location: "Patna, Bihar",
    couple: "Kartikey & Nansi",
    title: "Kartikey & Nansi (Part-B)",
    folder: "../assets/albums/kartikey-nansi-part-b/",
    slides: ["cover.webp", "spread-1.webp", "spread-2.webp"],
  },
  {
    id: "alb-05",
    category: "wedding",
    badgeLabel: "Wedding Album",
    location: "Varanasi, UP",
    couple: "Kartikey & Nansi",
    title: "Kartikey & Nansi (Part-A)",
    folder: "../assets/albums/kartikey-nansi-part-a/",
    slides: ["cover.webp", "spread-1.webp", "spread-2.webp"],
  },
  {
    id: "alb-06",
    category: "wedding",
    badgeLabel: "Wedding Album",
    location: "Siwan, Bihar",
    couple: "Prince & Apurva",
    title: "Prince & Apurva",
    folder: "../assets/albums/prince-apurva/",
    slides: ["cover.webp", "spread-1.webp", "spread-2.webp"],
  },
  {
    id: "alb-07",
    category: "wedding",
    badgeLabel: "Wedding Album",
    location: "Patna, Bihar",
    couple: "Jyoti & Satyam",
    title: "Jyoti & Satyam",
    folder: "../assets/albums/jyoti-satyam/",
    slides: ["cover.webp", "spread-1.webp", "spread-2.webp"],
  },
  {
    id: "alb-08",
    category: "wedding",
    badgeLabel: "Wedding Album",
    location: "Patna, Bihar",
    couple: "Juhi & Gyan",
    title: "Juhi & Gyan",
    folder: "../assets/albums/juhi-gyan/",
    slides: ["cover.webp", "spread-1.webp", "spread-2.webp"],
  },
  {
    id: "alb-09",
    category: "wedding",
    badgeLabel: "Wedding Album",
    location: "Patna, Bihar",
    couple: "Rashmi & Niraj",
    title: "Rashmi & Niraj",
    folder: "../assets/albums/rashmi-niraj/",
    slides: ["cover.webp", "spread-1.webp", "spread-2.webp"],
  },
  {
    id: "alb-10",
    category: "wedding",
    badgeLabel: "Wedding Album",
    location: "Patna, Bihar",
    couple: "Prittam & Archana",
    title: "Prittam & Archana",
    folder: "../assets/albums/prittam-archana/",
    slides: ["cover.webp", "spread-1.webp", "spread-2.webp"],
  },
  {
    id: "alb-11",
    category: "wedding",
    badgeLabel: "Wedding Album",
    location: "Patna, Bihar",
    couple: "Apoorva & Ankit",
    title: "Apoorva & Ankit",
    folder: "../assets/albums/apoorva-ankit/",
    slides: ["cover.webp", "spread-1.webp", "spread-2.webp"],
  },
];

const ALBUM_ITEMS = ALBUM_SPECS.map((spec) => ({
  ...spec,
  mediaType: "albums",
  spreadLabel: "18x24 Portrait Spread",
  sourceLabel: "Album Design",
}));

const PORTFOLIO_ITEMS = [...VIDEO_ITEMS, ...PHOTO_ITEMS, ...ALBUM_ITEMS];

// ================= HELPER: RESOLVE THUMBNAIL =================
function getItemThumbnail(item) {
  const ytId = (item.youtubeId || "").trim();
  if (item.mediaType === "videos" && ytId) {
    return `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
  }
  if (item.folder && Array.isArray(item.slides) && item.slides.length > 0) {
    return item.folder + item.slides[0];
  }
  if (Array.isArray(item.images) && item.images.length > 0) {
    return item.images[0];
  }
  if (item.thumbnail) return item.thumbnail;
  if (ytId) return `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
  return "";
}

// ================= TWO-LEVEL FILTER STATE & LOGIC =================
let activeMediaType = "videos";
let activeSubCategory = "all";

const primaryButtons = document.querySelectorAll(".primary-pill");
const subFiltersContainer = document.getElementById("sub-filters");
const portfolioGrid = document.getElementById("portfolio-grid");
const emptyState = document.getElementById("empty-state");
const breadcrumbCurrent = document.getElementById("breadcrumb-current");

function updatePrimaryCounts() {
  ["photos", "videos", "albums"].forEach((type) => {
    const count = PORTFOLIO_ITEMS.filter(
      (item) => item.mediaType === type,
    ).length;
    const badge = document.querySelector(`[data-count-type="${type}"]`);
    if (badge) badge.textContent = count;
  });
}

function renderSubFilters() {
  if (!subFiltersContainer) return;
  const itemsInTab = PORTFOLIO_ITEMS.filter(
    (item) => item.mediaType === activeMediaType,
  );
  const categories =
    SUB_CATEGORIES_BY_TYPE[activeMediaType] || SUB_CATEGORIES_BY_TYPE.videos;

  if (!categories.some((cat) => cat.key === activeSubCategory)) {
    activeSubCategory = "all";
  }

  subFiltersContainer.innerHTML = categories
    .map((cat) => {
      const count =
        cat.key === "all"
          ? itemsInTab.length
          : itemsInTab.filter((item) => item.category === cat.key).length;
      const isActive = cat.key === activeSubCategory ? "active" : "";
      const iconHtml = cat.icon
        ? `<span class="sub-icon">${cat.icon}</span>`
        : "";

      return `
      <button type="button" class="sub-pill ${isActive}" data-category="${cat.key}" role="tab" aria-selected="${cat.key === activeSubCategory}">
        ${iconHtml} ${cat.label} <span class="sub-count">${count}</span>
      </button>
    `;
    })
    .join("");

  subFiltersContainer.querySelectorAll(".sub-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSubCategory = btn.dataset.category;
      renderSubFilters();
      renderPortfolioGrid();
    });
  });
}

function renderCardMarkup(item) {
  const thumbSrc = getItemThumbnail(item);

  if (item.mediaType === "photos") {
    const realCount = Array.isArray(item.images)
      ? item.images.length
      : item.thumbnail
        ? 1
        : 0;
    const countBadge =
      realCount > 0
        ? `<span class="card-count-badge"><i class="fa-regular fa-image"></i> ${realCount} ${realCount === 1 ? "Photo" : "Photos"}</span>`
        : "";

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
              <span class="card-source-tag">${item.sourceLabel || "Curated Album"}</span>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  if (item.mediaType === "albums") {
    const spreadText = item.spreadLabel || "18x24 Portrait Spread";

    return `
      <article class="portfolio-card portfolio-card--album" data-id="${item.id}" data-type="albums" tabindex="0" role="button" aria-label="${item.title}">
        <div class="album-stage">
          <div class="album-book">
            <img src="${thumbSrc}" alt="${item.title}" loading="lazy" decoding="async">
            <span class="album-hover-badge"><i class="fa-solid fa-book-open"></i> Preview</span>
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
    : "";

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
              <span class="card-source-tag">${item.sourceLabel || "YouTube 4K"}</span>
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
    const matchesCat =
      activeSubCategory === "all" || item.category === activeSubCategory;
    return matchesMedia && matchesCat;
  });

  portfolioGrid.dataset.mediaType = activeMediaType;

  if (breadcrumbCurrent) {
    breadcrumbCurrent.textContent =
      MEDIA_LABELS[activeMediaType] || "Portfolio";
  }

  if (filtered.length === 0) {
    portfolioGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  portfolioGrid.innerHTML = filtered.map(renderCardMarkup).join("");

  portfolioGrid.querySelectorAll(".portfolio-card").forEach((card) => {
    const handleActivate = () => {
      if (card.dataset.type === "albums") {
        window.location.href = `../album-viewer/?id=${encodeURIComponent(card.dataset.id)}`;
        return;
      }
      if (card.classList.contains("portfolio-card--photo")) {
        openPhotoStoryViewer(card.dataset.id);
        return;
      }
      openLightbox(card.dataset.id);
    };
    card.addEventListener("click", handleActivate);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleActivate();
      }
    });
  });
}

primaryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeMediaType = btn.dataset.type;
    // Keep the active sub-filter persistent across all 3 top tabs (filter-in-filter)
    primaryButtons.forEach((b) => {
      const active = b.dataset.type === activeMediaType;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active);
    });
    renderSubFilters();
    renderPortfolioGrid();
  });
});

// ================= LIGHTBOX MODAL (YouTube Cinema Frame) =================
const lightboxModal = document.getElementById("lightbox-modal");
const lightboxBackdrop = document.getElementById("lightbox-backdrop");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxMedia = document.getElementById("lightbox-media");
const lightboxEyebrow = document.getElementById("lightbox-eyebrow");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxYtLink = document.getElementById("lightbox-yt-link");
const lightboxLocation = document.getElementById("lightbox-location");
const lightboxDuration = document.getElementById("lightbox-duration");
const lightboxDesc = document.getElementById("lightbox-desc");

function openLightbox(itemId) {
  const item = PORTFOLIO_ITEMS.find((entry) => entry.id === itemId);
  if (!item || !lightboxModal) return;

  if (lightboxEyebrow)
    lightboxEyebrow.textContent = item.badgeLabel.toUpperCase();
  if (lightboxTitle) lightboxTitle.textContent = item.title;

  if (lightboxLocation) {
    lightboxLocation.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${item.location}`;
  }

  if (lightboxDuration) {
    lightboxDuration.innerHTML = item.duration
      ? `<i class="fa-regular fa-clock"></i> ${item.duration}`
      : "";
    lightboxDuration.style.display = item.duration ? "inline-flex" : "none";
  }

  if (lightboxDesc) {
    lightboxDesc.textContent =
      item.description ||
      "Captured in 4K cinema grade by Soulmate Cinematics By Sonam Singh. Reserve your celebration dates for bespoke coverage.";
  }

  const ytId = (item.youtubeId || "").trim();
  if (item.mediaType === "videos" && ytId) {
    lightboxMedia.innerHTML = `<iframe
    src="https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0"
    title="${item.title}"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen></iframe>`;
    if (lightboxYtLink) {
      lightboxYtLink.href = `https://www.youtube.com/watch?v=${ytId}`;
      lightboxYtLink.style.display = "inline-flex";
    }
  } else {
    lightboxMedia.innerHTML = `<img src="${getItemThumbnail(item)}" alt="${item.title}">`;
    if (lightboxYtLink) {
      if (ytId) {
        lightboxYtLink.href = `https://www.youtube.com/watch?v=${ytId}`;
        lightboxYtLink.style.display = "inline-flex";
      } else {
        lightboxYtLink.style.display = "none";
      }
    }
  }

  lightboxModal.classList.add("open");
  lightboxModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeLightbox() {
  if (!lightboxModal) return;
  lightboxModal.classList.remove("open");
  lightboxModal.setAttribute("aria-hidden", "true");
  if (lightboxMedia) lightboxMedia.innerHTML = ""; // stops YouTube playback
  document.body.classList.remove("modal-open");
}

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

// ================= PHOTO STORY VIEWER CONTROLLER =================
const photoViewer = document.getElementById("photo-story-viewer");
const psAmbientImg = document.getElementById("ps-ambient-img");
const psBackBtn = document.getElementById("ps-back-btn");
const psBackLabel = document.getElementById("ps-back-label");
const psLocation = document.getElementById("ps-location");
const psTitle = document.getElementById("ps-title");
const psSubtitle = document.getElementById("ps-subtitle");
const psGridBtn = document.getElementById("ps-grid-btn");
const psPlayBtn = document.getElementById("ps-play-btn");
const psFullscreenBtn = document.getElementById("ps-fullscreen-btn");
const psCounter = document.getElementById("ps-counter");
const psStage = document.getElementById("ps-stage");
const psMediaFrame = document.getElementById("ps-media-frame");
const psMainImg = document.getElementById("ps-main-img");
const psPrevBtn = document.getElementById("ps-prev");
const psNextBtn = document.getElementById("ps-next");
const psGridOverlay = document.getElementById("ps-grid-overlay");
const psGridInner = document.getElementById("ps-grid-inner");

let psImages = [];
let psCurrentTitle = "";
let psIndex = 0;
let psTimer = null;
let psFadeTimer = null;

const escAttr = (str) =>
  typeof escapeHtml === "function"
    ? escapeHtml(str)
    : String(str || "").replace(
        /[&<>"]/g,
        (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch],
      );

function formatCounter(index, total) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(index + 1)} / ${pad(total)}`;
}

function syncPhotoGridSelection() {
  if (!psGridInner) return;
  psGridInner.querySelectorAll(".ps-grid-item").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === psIndex);
  });
}

function renderPhotoSlide(animate = true) {
  if (!psMainImg || !psImages.length) return;
  const src = psImages[psIndex];
  const total = psImages.length;

  if (psFadeTimer) {
    window.clearTimeout(psFadeTimer);
    psFadeTimer = null;
  }

  const applySlide = () => {
    psMainImg.src = src;
    psMainImg.alt = `${psCurrentTitle} — Photo ${psIndex + 1} of ${total}`;
    if (psAmbientImg) psAmbientImg.src = src;
    if (psCounter) psCounter.textContent = formatCounter(psIndex, total);
    if (psPrevBtn) psPrevBtn.disabled = total <= 1;
    if (psNextBtn) psNextBtn.disabled = total <= 1;
    syncPhotoGridSelection();
  };

  if (!animate || !psMediaFrame) {
    psMediaFrame?.classList.remove("is-fading");
    applySlide();
    return;
  }

  psMediaFrame.classList.add("is-fading");
  psFadeTimer = window.setTimeout(() => {
    applySlide();
    psMediaFrame.classList.remove("is-fading");
    psFadeTimer = null;
  }, 130);
}

function stepPhotoStory(delta) {
  if (psImages.length <= 1) return;
  psIndex = (psIndex + delta + psImages.length) % psImages.length;
  renderPhotoSlide(true);
}

function stopSlideshow() {
  if (psTimer) {
    window.clearInterval(psTimer);
    psTimer = null;
  }
  if (psPlayBtn) {
    psPlayBtn.classList.remove("is-playing", "active");
    psPlayBtn.setAttribute("aria-pressed", "false");
  }
}

function toggleSlideshow(forceState) {
  if (psImages.length <= 1) {
    stopSlideshow();
    return;
  }
  const shouldPlay = typeof forceState === "boolean" ? forceState : !psTimer;
  stopSlideshow();
  if (!shouldPlay) return;

  if (psGridOverlay && !psGridOverlay.hidden) {
    togglePhotoGrid(false);
  }
  psTimer = window.setInterval(() => stepPhotoStory(1), 3500);
  if (psPlayBtn) {
    psPlayBtn.classList.add("is-playing", "active");
    psPlayBtn.setAttribute("aria-pressed", "true");
  }
}

function togglePhotoGrid(forceOpen) {
  if (!psGridOverlay || !psGridBtn) return;
  const open =
    typeof forceOpen === "boolean" ? forceOpen : psGridOverlay.hidden;
  psGridOverlay.hidden = !open;
  psGridBtn.classList.toggle("active", open);
  psGridBtn.setAttribute("aria-pressed", String(open));
  if (open) stopSlideshow();
}

function renderPhotoGridThumbnails() {
  if (!psGridInner) return;
  const safeTitle = escAttr(psCurrentTitle);
  psGridInner.innerHTML = psImages
    .map(
      (src, idx) => `
            <button type="button" class="ps-grid-item ${idx === psIndex ? "active" : ""}" data-slide-index="${idx}" aria-label="View photo ${idx + 1}">
                <img src="${escAttr(src)}" alt="${safeTitle} (${idx + 1})" loading="lazy" decoding="async">
                <span class="ps-grid-num">${String(idx + 1).padStart(2, "0")}</span>
            </button>
        `,
    )
    .join("");

  psGridInner.querySelectorAll(".ps-grid-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      psIndex = Number(btn.dataset.slideIndex) || 0;
      renderPhotoSlide(false);
      togglePhotoGrid(false);
    });
  });
}

function toggleViewerFullscreen() {
  if (!photoViewer) return;
  if (!document.fullscreenElement) {
    const req =
      photoViewer.requestFullscreen ||
      document.documentElement.requestFullscreen;
    req?.call(photoViewer)?.catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

document.addEventListener("fullscreenchange", () => {
  const isFs = Boolean(document.fullscreenElement);
  if (psFullscreenBtn) {
    psFullscreenBtn.classList.toggle("is-fullscreen", isFs);
    psFullscreenBtn.setAttribute("aria-pressed", String(isFs));
  }
});

function openPhotoStoryViewer(itemId) {
  const item = PORTFOLIO_ITEMS.find(
    (entry) => entry.id === itemId && entry.mediaType === "photos",
  );
  if (!item || !photoViewer) return;

  const list =
    Array.isArray(item.images) && item.images.length
      ? item.images
      : [getItemThumbnail(item)].filter(Boolean);
  if (!list.length) return;

  psImages = list;
  psCurrentTitle = item.title || "Photo Story";
  psIndex = 0;

  if (psBackLabel) {
    psBackLabel.textContent = `BACK TO ${(item.badgeLabel || item.category || "GALLERY").toUpperCase()}`;
  }
  if (psLocation) {
    psLocation.textContent = (item.location || "PATNA, BIHAR").toUpperCase();
  }
  if (psTitle) psTitle.textContent = psCurrentTitle;
  if (psSubtitle)
    psSubtitle.textContent = (
      item.couple ||
      item.badgeLabel ||
      "SOULMATE CINEMATICS"
    ).toUpperCase();

  stopSlideshow();
  togglePhotoGrid(false);
  renderPhotoSlide(false);
  renderPhotoGridThumbnails();

  photoViewer.classList.add("open");
  photoViewer.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closePhotoStoryViewer() {
  if (!photoViewer) return;
  stopSlideshow();
  togglePhotoGrid(false);
  if (document.fullscreenElement) {
    document.exitFullscreen?.().catch(() => {});
  }
  photoViewer.classList.remove("open");
  photoViewer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

if (psBackBtn) psBackBtn.addEventListener("click", closePhotoStoryViewer);
if (psPrevBtn)
  psPrevBtn.addEventListener("click", () => {
    stopSlideshow();
    stepPhotoStory(-1);
  });
if (psNextBtn)
  psNextBtn.addEventListener("click", () => {
    stopSlideshow();
    stepPhotoStory(1);
  });
if (psGridBtn) psGridBtn.addEventListener("click", () => togglePhotoGrid());
if (psPlayBtn) psPlayBtn.addEventListener("click", () => toggleSlideshow());
if (psFullscreenBtn)
  psFullscreenBtn.addEventListener("click", toggleViewerFullscreen);

// Touch swipe navigation on photo stage
if (psStage) {
  let touchStartX = 0;
  let touchStartY = 0;
  psStage.addEventListener(
    "touchstart",
    (e) => {
      if (!e.touches?.length) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true },
  );
  psStage.addEventListener(
    "touchend",
    (e) => {
      if (!e.changedTouches?.length || (psGridOverlay && !psGridOverlay.hidden))
        return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        stopSlideshow();
        stepPhotoStory(dx < 0 ? 1 : -1);
      }
    },
    { passive: true },
  );
}

// Apply URL query filters if provided (e.g. ?type=photos&category=engagement&story=pho-01)
const urlParams = new URLSearchParams(window.location.search);
const paramType = urlParams.get("type");
const paramCategory = urlParams.get("category");
const paramStory = urlParams.get("story");

if (paramType && SUB_CATEGORIES_BY_TYPE[paramType]) {
  activeMediaType = paramType;
}
if (paramStory) {
  activeMediaType = "photos";
}
primaryButtons.forEach((b) => {
  const active = b.dataset.type === activeMediaType;
  b.classList.toggle("active", active);
  b.setAttribute("aria-selected", active);
});
if (paramCategory) {
  activeSubCategory = paramCategory;
}

// Initial render
updatePrimaryCounts();
renderSubFilters();
renderPortfolioGrid();

if (paramStory) {
  openPhotoStoryViewer(paramStory);
}
