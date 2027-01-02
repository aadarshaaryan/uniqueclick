// ================= JOURNAL ARTICLE PAGE ENHANCER =================
const TRENDING_ARTICLES = [
  ['drone-cinematography-weddings', 'Cinematography', 'Drone Cinematography at Weddings: Flying Rules, Safe Angles & Royal Aerials', '5 min read', 'journal-1.webp'],
  ['complete-pre-wedding-guide-patna', 'Pre-Wedding', 'The Complete Pre-Wedding Shoot Guide: Patna & Heritage Locations', '5 min read', 'journal-2.webp'],
  ['maternity-photography-fine-art-lighting', 'Maternity & Baby', 'Maternity Photography: Celebrating Motherhood with Grace & Fine-Art Lighting', '5 min read', 'journal-3.webp'],
  ['milestone-birthday-pre-birthday-shoots', 'Birthday & Pre-Birthday', 'Milestone Birthday & Pre-Birthday Shoots: Cake Smash, Bespoke Set Designs & Pure Childhood Wonder', '6 min read', 'journal-4.webp'],
  ['master-styling-guide-pre-wedding', 'Pre-Wedding', 'The Master Styling Guide for Cinematic Pre-Wedding Photography: Fabrics, Color Wheels & Location Choreography', '5 min read', 'journal-2.webp'],
  ['brides-master-timeline-wedding-photography', 'Bridal Guide', "The Bride's Master Timeline: A Guide to Timeless Wedding Photography", '3 min read', 'journal-6.webp'],
  ['top-10-royal-wedding-venues-bihar-2026', 'Royal Venues', 'Top 10 Royal Wedding Venues in Bihar for 2026: The Ultimate Editorial Guide', '7 min read', 'journal-7.webp']
].map(([slug, category, title, readTime, file]) => ({
  slug,
  category,
  title,
  readTime,
  cover: `../../assets/journal/${file}`
}));

const resolveAsset = (src) =>
  typeof resolveSubpageAsset === 'function' ? resolveSubpageAsset(src) : src;

const safeText = (value) =>
  typeof escapeHtml === 'function'
    ? escapeHtml(value)
    : String(value || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

(function initArticlePage() {
  const articleEl = document.getElementById('bp-article');
  const tocEl = document.getElementById('bp-toc');
  const progressBar = document.getElementById('bp-progress');
  const currentSlug = document.body.dataset.post || '';
  const articleTitle = document.querySelector('.bp-hero h1')?.textContent.trim() || document.title;

  // 1. Reading progress bar
  if (progressBar) {
    const updateProgress = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // 2. Dynamic Table of Contents from this page's own headings
  if (articleEl && tocEl) {
    const headings = articleEl.querySelectorAll('h2, h3');
    if (!headings.length) {
      document.getElementById('bp-toc-card')?.remove();
    } else {
      tocEl.innerHTML = '';
      headings.forEach((h, i) => {
        if (!h.id) h.id = `section-${i + 1}`;
        const link = document.createElement('a');
        link.href = `#${h.id}`;
        link.textContent = h.textContent;
        if (h.tagName === 'H3') link.classList.add('is-sub');
        link.addEventListener('click', (e) => {
          e.preventDefault();
          h.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        tocEl.appendChild(link);
      });
    }
  }

  // 3. Populate share & inquiry links with the current page's live URL & title
  const waShareBtn = document.getElementById('bp-share-wa');
  const fbShareBtn = document.getElementById('bp-share-fb');
  const copyBtn = document.getElementById('bp-copy-btn');
  const chatAuthorBtn = document.getElementById('bp-wa-author');
  const chatCardBtn = document.getElementById('bp-wa-card');

  if (waShareBtn) {
    waShareBtn.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(articleTitle + ' - ' + window.location.href)}`;
  }
  if (fbShareBtn) {
    fbShareBtn.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
  }
  const waInquiryUrl = `https://wa.me/918409457513?text=${encodeURIComponent('Hi Soulmate Cinematics, I read "' + articleTitle + '" and would like to check availability.')}`;
  if (chatAuthorBtn) chatAuthorBtn.href = waInquiryUrl;
  if (chatCardBtn) chatCardBtn.href = waInquiryUrl;

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText(window.location.href).then(() => {
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = 'Copy Link';
        }, 2200);
      });
    });
  }

  // 4. Populate Studio Masterframes mini-gallery from PORTFOLIO_ITEMS
  const miniGrid = document.getElementById('bp-mini-grid');
  if (miniGrid && typeof PORTFOLIO_ITEMS !== 'undefined' && Array.isArray(PORTFOLIO_ITEMS)) {
    const allPhotos = PORTFOLIO_ITEMS.filter((item) => item.mediaType === 'photos');
    const photos = allPhotos.slice(0, 6);
    const photosHeadLink = miniGrid.closest('.bp-card')?.querySelector('.bp-head-link');
    if (photosHeadLink) {
      photosHeadLink.textContent = `View All (${allPhotos.length}) →`;
    }
    miniGrid.innerHTML = photos
      .map((item) => {
        const raw = typeof getItemThumbnail === 'function' ? getItemThumbnail(item) : (item.images?.[0] || '');
        const titleAttr = safeText(item.title);
        return `
          <a href="../../portfolio/?type=photos&category=${encodeURIComponent(item.category || 'all')}" aria-label="${titleAttr}">
            <img src="${resolveAsset(raw)}" alt="${titleAttr}" loading="lazy" decoding="async" onerror="this.src='../../assets/team-showcase.webp';this.onerror=null;">
            <span class="bp-mini-hover" aria-hidden="true"><i class="fa-solid fa-eye"></i></span>
          </a>`;
      })
      .join('');
  }

  // 5. Populate 4K Cinema Spotlight from PORTFOLIO_ITEMS
  const spotlightBody = document.getElementById('bp-spotlight-body');
  if (spotlightBody && typeof PORTFOLIO_ITEMS !== 'undefined' && Array.isArray(PORTFOLIO_ITEMS)) {
    const videos = PORTFOLIO_ITEMS.filter(
      (item) => item.mediaType === 'videos' || item.mediaType === 'video' || Boolean(item.youtubeId)
    );
    const featured =
      videos.find((item) => item.id === 'vid-03' && item.youtubeId && String(item.youtubeId).trim() !== '') ||
      videos.find((item) => item.youtubeId && String(item.youtubeId).trim() !== '') ||
      videos[0];
    if (featured) {
      const rawThumb =
        typeof getItemThumbnail === 'function'
          ? getItemThumbnail(featured)
          : featured.youtubeId
            ? `https://img.youtube.com/vi/${featured.youtubeId}/hqdefault.jpg`
            : '';
      const thumbSrc = rawThumb
        ? /^https?:\/\//i.test(rawThumb)
          ? rawThumb
          : resolveAsset(rawThumb)
        : '../../assets/team-showcase.webp';
      const title = safeText(featured.title || 'Royal Wedding Film');
      const subtitle = safeText(featured.description || 'Shot on Sony FX3 Cinema Line in 10-Bit S-Cinetone.');

      spotlightBody.innerHTML = `
        <a href="../../portfolio/?type=videos" class="bp-spotlight-link">
          <div class="bp-spotlight-media">
            <img src="${thumbSrc}" alt="${title}" loading="lazy" decoding="async" onerror="this.src='../../assets/team-showcase.webp';this.onerror=null;">
            <div class="bp-spotlight-play" aria-hidden="true"><span><i class="fa-solid fa-play"></i></span></div>
          </div>
          <h5 class="bp-spotlight-title">${title}</h5>
          <p class="bp-spotlight-sub">${subtitle}</p>
        </a>`;
    }
  }

  // 5. Populate Trending Stories (excluding the current article)
  const trendingEl = document.getElementById('bp-trending-list');
  if (trendingEl) {
    const others = TRENDING_ARTICLES.filter((p) => p.slug !== currentSlug).slice(0, 3);
    trendingEl.innerHTML = others
      .map(
        (item) => `
        <a href="../${item.slug}/" class="bp-trending-item">
          <div class="bp-trending-thumb">
            <img src="${item.cover}" alt="${item.title}" loading="lazy" decoding="async">
          </div>
          <div>
            <span class="bp-trending-cat">${item.category}</span>
            <h5>${item.title}</h5>
            <span class="bp-trending-time">${item.readTime}</span>
          </div>
        </a>`
      )
      .join('');
  }
})();
