// ================= JOURNAL ARTICLE DATA & RENDERER =================
const JOURNAL_POSTS = [
  {
    slug: 'drone-cinematography-weddings',
    category: 'Cinematography',
    title: 'Drone Cinematography at Weddings: Flying Rules, Safe Angles & Royal Aerials',
    date: 'Dec 2026',
    readTime: '5 min read',
    author: 'Sonam Singh',
    cover: '../assets/journal-1.jpg',
    lead: 'From sweeping establishing frames over grand heritage venues to night-sky cold-pyro send-offs, thoughtful aerial cinematography adds architectural scale to a royal Indian wedding film.',
    sections: [
      {
        heading: 'Framing Heritage Venues With Purpose',
        paragraphs: [
          'An establishing aerial frame sets the mood before a single vow is spoken. Instead of fast, distracting maneuvers, our pilots fly slow golden-hour reveals matched in 10-bit color depth to our ground-level Sony FX3 cameras.',
          'Pairing elevated architectural perspective with intimate eye-level portraiture lets the film move seamlessly between grandeur and raw emotion.'
        ]
      },
      {
        callout: {
          title: 'Pro-Tip: Aerial Baraat Safety',
          text: 'Never fly low directly over dense crowds, horses, or vintage cars. Parallel tracking paths with telephoto lenses keep guests safe while still capturing energetic procession details.'
        }
      },
      {
        heading: 'Airspace Rules & Mandap Etiquette',
        paragraphs: [
          'Before any celebration, our crew checks DGCA airspace restrictions, trees, power lines, and safe landing zones. Around the sacred mandap, propeller noise and downdraft are kept well clear of rituals and the holy fire.'
        ],
        protocol: {
          title: 'Aerial Safety Protocol',
          items: [
            'Pre-flight venue survey conducted prior to event day.',
            'Safe lateral buffer maintained around the mandap and holy fire.',
            'Low-noise propellers used to protect acoustic music and Vedic chants.',
            'Redundant return-to-home safeguards and obstacle sensors enabled.'
          ]
        }
      },
      {
        heading: 'Midnight Send-Offs & Print Heirlooms',
        paragraphs: [
          'Manual exposure control lets us preserve shimmering cold-pyro corridors and starry night architecture without losing shadow detail. Selected panoramic aerials also become unforgettable double-page spreads inside Canvera flushmount albums.'
        ],
        quote: 'A great aerial shot does more than reveal the venue — it preserves the feeling of watching two families unite from above.'
      }
    ]
  },
  {
    slug: 'complete-pre-wedding-guide-patna',
    category: 'Pre-Wedding',
    title: 'The Complete Pre-Wedding Shoot Guide: Patna & Heritage Locations',
    date: 'Nov 2026',
    readTime: '7 min read',
    author: 'Sonam Singh',
    cover: '../assets/journal-2.jpg',
    lead: 'Planning a cinematic pre-wedding session in Patna starts with golden-hour timing, uncluttered backdrops, and outfits that move naturally in open light.',
    sections: [
      {
        heading: 'Timing Your Shoot Around Light',
        paragraphs: [
          'The hour after sunrise and the hour before sunset deliver soft amber skin tones and dramatic depth without harsh midday shadows. Starting early also keeps popular riverfronts and heritage paths calm and private.'
        ]
      },
      {
        callout: {
          title: 'Best Lighting Window',
          text: 'Arrive 30 minutes before golden hour so hair, makeup, and the first outfit are camera-ready the moment the light softens.'
        }
      },
      {
        heading: 'Locations & Story Flow',
        paragraphs: [
          'Pair one architectural or riverside location with a lush garden or minimalist studio set for visual variety. Two to three coordinated looks are usually enough to tell a complete story without rushing the experience.'
        ]
      }
    ]
  },
  {
    slug: 'maternity-photography-fine-art-lighting',
    category: 'Maternity',
    title: 'Maternity Photography: Celebrating Motherhood with Grace & Fine-Art Lighting',
    date: 'Nov 2026',
    readTime: '4 min read',
    author: 'Sonam Singh',
    cover: '../assets/journal-3.jpg',
    lead: 'Soft directional light, calm pacing, and timeless silhouettes turn maternity portraits into serene heirlooms you will cherish for decades.',
    sections: [
      {
        heading: 'When to Schedule Your Session',
        paragraphs: [
          'Most mothers feel most comfortable between weeks 28 and 34, when the bump is beautifully defined and movement stays relaxed during outfit changes.'
        ]
      },
      {
        heading: 'Styling & Soft Fabrics',
        paragraphs: [
          'Flowing chiffon, pastel linen, and neutral tones catch gentle rim light effortlessly. Keeping accessories understated ensures emotion and connection stay at the heart of every frame.'
        ]
      }
    ]
  },
  {
    slug: 'milestone-birthday-pre-birthday-shoots',
    category: 'Birthday & Events',
    title: 'Milestone Birthday & Pre-Birthday Shoots: Cake Smash, Bespoke Set Designs & Pure Childhood Wonder',
    date: 'Oct 2026',
    readTime: '4 min read',
    author: 'Sonam Singh',
    cover: '../assets/journal-4.jpg',
    lead: 'First birthdays and milestone celebrations move quickly — clean themes, natural pacing, and fast shutter discipline keep genuine laughter sharp.',
    sections: [
      {
        heading: 'Designing a Playful Set',
        paragraphs: [
          'Choose a cohesive two- or three-color palette so props support your little one rather than competing for attention. Scheduling around nap time keeps energy happy and spontaneous.'
        ]
      },
      {
        heading: 'Capturing Candid Family Moments',
        paragraphs: [
          'Beyond cake-smash portraits, some of the most meaningful photographs are quiet interactions with parents and grandparents during the evening celebration.'
        ]
      }
    ]
  },
  {
    slug: 'master-styling-guide-pre-wedding',
    category: 'Styling Guide',
    title: 'The Master Styling Guide for Cinematic Pre-Wedding Photography: Fabrics, Color Wheels & Location Choreography',
    date: 'Oct 2026',
    readTime: '6 min read',
    author: 'Sonam Singh',
    cover: '../assets/journal-5.jpg',
    lead: 'Wardrobe choices shape how light behaves on camera — flowing textures, complementary tones, and comfortable fits elevate every movement.',
    sections: [
      {
        heading: 'Coordinating Without Matching',
        paragraphs: [
          'Instead of wearing identical colors, build a complementary palette that harmonizes with your location. Warm ivory, terracotta, sage, and midnight tones photograph beautifully across seasons.'
        ]
      },
      {
        heading: 'Fabrics That Move on Cinema',
        paragraphs: [
          'Lightweight silk, organza, and georgette catch gentle breezes for effortless motion in both slow-motion film clips and editorial stills.'
        ]
      }
    ]
  },
  {
    slug: 'brides-master-timeline-wedding-photography',
    category: 'Wedding Tips',
    title: "The Bride's Master Timeline: A Guide to Timeless Wedding Photography",
    date: 'Sep 2026',
    readTime: '8 min read',
    author: 'Sonam Singh',
    cover: '../assets/journal-6.jpg',
    lead: 'A realistic buffer-friendly timeline is the secret to calm bridal portraits, crisp ritual documentation, and enjoying your wedding day without rushing.',
    sections: [
      {
        heading: 'Building Breathing Room Into Getting Ready',
        paragraphs: [
          'Set aside 25–30 minutes after hair and makeup finish for detail flats, jewelry close-ups, and natural window-light bridal portraits before family arrivals begin.'
        ]
      },
      {
        callout: {
          title: 'Timeline Tip',
          text: 'Keep the final dressing space uncluttered and near a large window so natural light flatters both skin tones and intricate embroidery.'
        }
      }
    ]
  },
  {
    slug: 'top-10-royal-wedding-venues-bihar-2025',
    category: 'Venues',
    title: 'Top 10 Royal Wedding Venues in Bihar for 2025: The Ultimate Editorial Guide',
    date: 'Aug 2026',
    readTime: '6 min read',
    author: 'Sonam Singh',
    cover: '../assets/journal-7.jpg',
    lead: 'From expansive heritage lawns to grand ballrooms in Patna and beyond, selecting the right venue shapes lighting, guest comfort, and visual scale.',
    sections: [
      {
        heading: 'What Makes a Venue Camera-Friendly',
        paragraphs: [
          'Look for open skies for evening mandap lighting, spacious getting-ready suites with natural windows, and uncluttered lawn sightlines that let both prime lenses and aerial rigs work seamlessly.'
        ]
      },
      {
        heading: 'Planning Logistics Early',
        paragraphs: [
          'Confirm power backup for warm stage lighting, parking access for baraat processions, and venue permissions ahead of time if you plan to include drone coverage.'
        ]
      }
    ]
  }
];

function renderArticleBody(sections) {
  return sections
    .map((sec) => {
      const parts = [];
      if (sec.heading) parts.push(`<h2>${sec.heading}</h2>`);
      if (Array.isArray(sec.paragraphs)) {
        sec.paragraphs.forEach((p) => parts.push(`<p>${p}</p>`));
      }
      if (sec.callout) {
        parts.push(`
          <div class="bp-callout">
            <h3>${sec.callout.title}</h3>
            <p>${sec.callout.text}</p>
          </div>`);
      }
      if (sec.protocol) {
        const items = sec.protocol.items
          .map((item) => `<li><span>✦</span><span>${item}</span></li>`)
          .join('');
        parts.push(`
          <div class="bp-protocol-box">
            <h3>${sec.protocol.title}</h3>
            <ul>${items}</ul>
          </div>`);
      }
      if (sec.quote) {
        parts.push(`<blockquote class="bp-quote">&ldquo;${sec.quote}&rdquo;</blockquote>`);
      }
      return parts.join('\n');
    })
    .join('\n');
}

function buildToc(articleEl, tocEl) {
  if (!articleEl || !tocEl) return;
  const headings = articleEl.querySelectorAll('h2, h3');
  if (!headings.length) {
    document.getElementById('bp-toc-card')?.remove();
    return;
  }

  tocEl.innerHTML = '';
  headings.forEach((h, i) => {
    const id = `section-${i + 1}`;
    h.id = id;
    const link = document.createElement('a');
    link.href = `#${id}`;
    link.textContent = h.textContent;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      h.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    tocEl.appendChild(link);
  });
}

function setupReadingProgress() {
  const bar = document.getElementById('bp-progress');
  if (!bar) return;
  window.addEventListener(
    'scroll',
    () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
      bar.style.width = `${pct}%`;
    },
    { passive: true }
  );
}

function renderBlogPost() {
  const root = document.getElementById('blog-post-root');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('post');
  const post = JOURNAL_POSTS.find((p) => p.slug === slug) || JOURNAL_POSTS[0];
  const trending = JOURNAL_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  document.title = `${post.title} | Unique Click Journal`;

  const currentUrl = encodeURIComponent(window.location.href);
  const waShare = `https://api.whatsapp.com/send?text=${encodeURIComponent(post.title + ' - ' + window.location.href)}`;
  const fbShare = `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`;
  const waInquiry = `https://wa.me/918709000182?text=${encodeURIComponent('Hi Sonam Singh, I read your article on ' + post.title + ' and would like to check wedding availability.')}`;

  // Sync mini-gallery thumbnails from PORTFOLIO_ITEMS if loaded
  const allPortfolio = typeof PORTFOLIO_ITEMS !== 'undefined' && Array.isArray(PORTFOLIO_ITEMS)
    ? PORTFOLIO_ITEMS
    : [];
  const photoStories = allPortfolio.filter((item) => item.mediaType === 'photos').slice(0, 6);
  const miniGalleryHtml = photoStories
    .map(
      (item) => `
      <a href="../portfolio/?type=photos&category=${item.category}" aria-label="${item.title}">
        <img src="${item.thumbnail}" alt="${item.title}" loading="lazy" decoding="async">
      </a>`
    )
    .join('');

  const trendingHtml = trending
    .map(
      (item) => `
      <a href="../blog-post/?post=${item.slug}" class="bp-trending-item">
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

  root.innerHTML = `
    <section class="bp-hero">
      <img src="${post.cover}" alt="${post.title}" class="bp-hero-bg">
      <div class="bp-hero-overlay"></div>
      <div class="bp-hero-inner">
        <span class="bp-category-pill">✦ ${post.category}</span>
        <h1>${post.title}</h1>
        <div class="bp-meta-row">
          <span class="bp-meta-item"><span class="bp-meta-dot"></span>By ${post.author}</span>
          <span>·</span>
          <span>${post.date}</span>
          <span>·</span>
          <span class="bp-meta-gold"><i class="fa-regular fa-clock"></i> ${post.readTime}</span>
        </div>
        <div class="hero-breadcrumb">
          <a href="../">Home</a>
          <span class="crumb-sep">/</span>
          <a href="../journal/">Journal</a>
          <span class="crumb-sep">/</span>
          <span class="crumb-current">${post.title}</span>
        </div>
      </div>
    </section>

    <section class="bp-section">
      <div class="bp-container bp-layout">
        <!-- Left Sidebar -->
        <aside class="bp-sidebar bp-sidebar-left">
          <div class="bp-card" id="bp-toc-card">
            <div class="bp-card-head">
              <span class="bp-card-label"><i class="fa-solid fa-list-ul"></i> Story Outline</span>
              <span class="bp-card-hint">Quick Jump</span>
            </div>
            <nav class="bp-toc" id="bp-toc" aria-label="Article Outline"></nav>
          </div>

          <div class="bp-card bp-author-card">
            <div class="bp-author-avatar">
              <img src="../assets/team-showcase.webp" alt="Sonam Singh" loading="lazy" decoding="async">
            </div>
            <h4>Sonam Singh</h4>
            <div class="bp-author-role">Lead Visual Director &amp; Founder</div>
            <p>Crafting luxury wedding photography &amp; Sony FX3 4K cinema across Patna and Bihar since 2016.</p>
            <a href="${waInquiry}" target="_blank" rel="noopener" class="bp-btn bp-btn--dark">
              <i class="fa-brands fa-whatsapp"></i> Chat with Sonam
            </a>
          </div>

          <div class="bp-card bp-card--dark">
            <div class="bp-card-head">
              <span class="bp-card-label">Handcrafted Albums</span>
              <span class="bp-card-hint">3D Flipbook</span>
            </div>
            <div class="bp-album-thumb">
              <img src="../assets/team-showcase.webp" alt="Canvera 3D Album" loading="lazy" decoding="async">
              <span class="bp-album-icon"><i class="fa-solid fa-book-open"></i></span>
            </div>
            <div class="bp-album-title">Canvera Flushmount Albums</div>
            <p class="bp-album-desc">Museum-grade prints bound in Italian leather and archival matte paper.</p>
            <a href="../portfolio/?type=albums" class="bp-btn bp-btn--glass">Explore 3D Albums &rarr;</a>
          </div>

          <div class="bp-card">
            <div class="bp-card-head">
              <span class="bp-card-label">Share This Story</span>
            </div>
            <div class="bp-share-grid">
              <a href="${waShare}" target="_blank" rel="noopener" class="bp-share-btn bp-share-btn--wa">WhatsApp</a>
              <a href="${fbShare}" target="_blank" rel="noopener" class="bp-share-btn bp-share-btn--fb">Facebook</a>
              <button type="button" id="bp-copy-btn" class="bp-share-btn bp-share-btn--copy">Copy Link</button>
            </div>
          </div>
        </aside>

        <!-- Center Article -->
        <main class="bp-main">
          <div class="bp-cover">
            <img src="${post.cover}" alt="${post.title}">
          </div>

          <article class="bp-prose" id="bp-article">
            <p class="bp-lead">${post.lead}</p>
            ${renderArticleBody(post.sections)}
          </article>

          <div class="bp-signoff">
            <div class="bp-seal">SS</div>
            <div>
              <div class="bp-signoff-eyebrow">Atelier Sign-Off</div>
              <h4>Sonam Singh</h4>
              <p>Preserving timeless emotions with cinema-grade optics and candid storytelling. Thank you for reading the Unique Click Journal.</p>
            </div>
          </div>

          <div class="bp-bottom-nav">
            <a href="../journal/" class="bp-btn bp-btn--outline">&larr; Back to All Stories</a>
            <a href="../contact/#booking-form" class="bp-btn bp-btn--dark">Reserve Your Wedding Date &rarr;</a>
          </div>
        </main>

        <!-- Right Sidebar -->
        <aside class="bp-sidebar bp-sidebar-right">
          <div class="bp-card bp-card--dark">
            <div class="bp-card-head">
              <span class="bp-card-label"><span class="bp-live-dot"></span> Dates Open</span>
              <span class="bp-card-hint">Patna Studio</span>
            </div>
            <h4>Reserve Your Wedding Dates</h4>
            <p>We accept limited luxury commissions per season to give every story dedicated directorial focus.</p>
            <div class="bp-stack">
              <a href="${waInquiry}" target="_blank" rel="noopener" class="bp-btn bp-btn--wa">
                <i class="fa-brands fa-whatsapp"></i> Instant WhatsApp
              </a>
              <a href="tel:+918709000182" class="bp-btn bp-btn--glass">
                <i class="fa-solid fa-phone"></i> Call +91 87090 00182
              </a>
            </div>
          </div>

          <div class="bp-card">
            <div class="bp-card-head">
              <span class="bp-card-label">Studio Masterframes</span>
              <a href="../portfolio/?type=photos" class="bp-head-link">View All &rarr;</a>
            </div>
            <div class="bp-mini-grid">${miniGalleryHtml}</div>
            <p class="bp-mini-caption">Authentic captures from Patna, Bodh Gaya &amp; Rajgir.</p>
          </div>

          <div class="bp-card">
            <div class="bp-card-head">
              <span class="bp-card-label">Studio Packages</span>
            </div>
            <div class="bp-stack">
              <a href="../services/pre-wedding/" class="bp-pkg-link"><strong>Pre-Wedding Photography</strong><span>Details &rarr;</span></a>
              <a href="../services/wedding-photography/" class="bp-pkg-link"><strong>Wedding Cinema</strong><span>Details &rarr;</span></a>
              <a href="../services/maternity-session/" class="bp-pkg-link"><strong>Maternity Photography</strong><span>Details &rarr;</span></a>
              <a href="../services/engagement-session/" class="bp-pkg-link"><strong>Engagement Ceremony</strong><span>Details &rarr;</span></a>
            </div>
          </div>

          <div class="bp-card">
            <div class="bp-card-head">
              <span class="bp-card-label">Trending Stories</span>
            </div>
            <div class="bp-trending-list">${trendingHtml}</div>
          </div>
        </aside>
      </div>
    </section>
  `;

  buildToc(document.getElementById('bp-article'), document.getElementById('bp-toc'));
  setupReadingProgress();

  const copyBtn = document.getElementById('bp-copy-btn');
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
}

renderBlogPost();
