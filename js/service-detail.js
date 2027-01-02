// ================= SERVICE DETAIL DATA & TEMPLATE RENDERER =================
const SERVICE_DETAILS = {
  'pre-wedding': {
    title: 'Pre-Wedding Photography',
    shortLabel: 'Pre-Wedding',
    eyebrow: '✦ Pre-Wedding Collection',
    subtitle: 'Destination Shoots & 4K Drone Aerials',
    heroImage: '../../assets/service-prewedding.webp',
    portfolioCategory: 'pre-wedding',
    visionP1: 'Cinematic story-driven pre-wedding shoots designed around your chemistry, wardrobe, and the golden light of iconic locations across Patna, Bihar, and India.',
    visionP2: 'Every frame is directed with a fine-art editorial eye — blending sweeping 4K drone aerials, unscripted romance, and cinema-grade color grading.',
    stats: [
      { value: '4K Drone', label: 'Aerial Coverage' },
      { value: '2 Outfits', label: 'Styled Changes' },
      { value: '100+', label: 'Retouched Stills' }
    ],
    tiers: [
      {
        name: 'Diamond Pre-Wedding',
        eyebrow: 'Destination · Drone · Cinema',
        price: '₹65,000/- onwards',
        desc: 'Full-day cinematic pre-wedding film & editorial portrait story across multiple scenic backdrops.',
        featured: true,
        features: [
          '2–3 Scenic Locations (Local or Outstation)',
          '3–4 Outfit Changes with Styling Guidance',
          'Sony FX3 Cinematographer + Candid Photographer',
          '4K Drone Aerial Sequences',
          '3–5 Min Cinematic Pre-Wedding Film + Teaser',
          '150+ Fine-Art Retouched Portraits',
          '1 Custom Editorial Photobook'
        ]
      },
      {
        name: 'Pearl Pre-Wedding',
        eyebrow: 'Golden Hour · Editorial',
        price: '₹40,000/- onwards',
        desc: 'Curated half-to-full-day golden hour session with teaser film and aerial coverage.',
        featured: false,
        features: [
          '2 Locations in Patna / Heritage Spots',
          '2–3 Outfit Changes',
          '1 Candid Photographer & 1 Cinematographer',
          '4K Teaser Video + 1 Social Reel',
          '100+ Color-Graded Photos',
          'Digital Gallery Delivery'
        ]
      },
      {
        name: 'Emerald Pre-Wedding',
        eyebrow: 'Essential · Intimate',
        price: '₹25,000/- onwards',
        desc: 'Intimate sunset portrait session tailored for effortless couple storytelling.',
        featured: false,
        features: [
          '1 Golden Hour Location',
          '2 Outfit Changes',
          '1 Master Photographer',
          '60+ Retouched High-Res Photos',
          '1 Social Media Reel',
          'Online Cloud Gallery'
        ]
      }
    ]
  },

  'wedding-photography': {
    title: 'Wedding Photography & Cinematography',
    shortLabel: 'Wedding',
    eyebrow: '✦ Royal Indian Weddings',
    subtitle: '2 Days Full Royal Ceremony Coverage',
    heroImage: '../../assets/service-wedding.webp',
    portfolioCategory: 'wedding',
    visionP1: 'Comprehensive multi-day wedding coverage capturing sacred rituals, unguarded tears, joyful laughter, and the grandeur of every celebration.',
    visionP2: 'Shot with dual-body Sony FX3 cinema rigs, G-Master prime optics, 4K drones, and museum-grade Canvera flushmount albums.',
    stats: [
      { value: 'Sony FX3', label: 'Dual-Body Cinema' },
      { value: 'Canvera', label: 'Flushmount Album' },
      { value: '4K Film', label: 'Full Highlight Edit' }
    ],
    tiers: [
      {
        name: 'Diamond Royal Wedding',
        eyebrow: 'Full Crew · Drone · 4K Cinema',
        price: '₹1,75,000/- onwards',
        desc: 'Flagship multi-day coverage for grand royal and destination weddings with full cinema crew.',
        featured: true,
        features: [
          '2 Candid + 2 Traditional Photographers',
          '2 Cinematographers (Sony FX3) + 1 Drone Pilot',
          'Full 4K Cinematic Highlight Film + Teaser',
          'Complete Ceremony Coverage (Haldi to Reception)',
          '2 Canvera Flushmount Keepsake Albums',
          'Live Streaming & LED Wall Integration Ready',
          'Same-Day Social Preview Reels'
        ]
      },
      {
        name: 'Pearl Classic Wedding',
        eyebrow: 'Candid · Traditional · Film',
        price: '₹1,15,000/- onwards',
        desc: 'Balanced photography & cinematography team covering every major wedding ritual.',
        featured: false,
        features: [
          '1 Candid + 1 Traditional Photographer',
          '1 Cinematographer + 1 Traditional Videographer',
          'Cinematic Wedding Highlight Film + Full Edit',
          '1 Premium Canvera 3D Album (50 Sheets)',
          '400+ Color-Graded High-Res Stills',
          'Online Cloud Gallery Access'
        ]
      },
      {
        name: 'Emerald Intimate Wedding',
        eyebrow: 'Essential · Heritage',
        price: '₹75,000/- onwards',
        desc: 'Thoughtful coverage designed for intimate ceremonies and close-knit family weddings.',
        featured: false,
        features: [
          '1 Candid Photographer & 1 Cinematographer',
          'Full Wedding Day Ritual Coverage',
          'Highlight Film + Ceremony Teaser',
          '250+ Retouched Photos',
          '1 Keepsake Photobook Album'
        ]
      }
    ]
  },

  'maternity-session': {
    title: 'Maternity Photography',
    shortLabel: 'Maternity',
    eyebrow: '✦ Grace & Motherhood',
    subtitle: 'Studio Lighting & Scenic Landscapes',
    heroImage: '../../assets/service-maternity.webp',
    portfolioCategory: 'maternity',
    visionP1: 'Celebrating the quiet strength and radiance of motherhood with calm direction, soft natural light, and timeless editorial styling.',
    visionP2: 'Whether in our studio with flowing designer gowns or outdoors at golden hour, every portrait is crafted as a warm family heirloom.',
    stats: [
      { value: 'Gowns', label: 'Designer Styling' },
      { value: 'Fine-Art', label: 'Soft Lighting' },
      { value: '30 Prints', label: 'Retouched Art' }
    ],
    tiers: [
      {
        name: 'Diamond Maternity',
        eyebrow: 'Studio + Outdoor · Film',
        price: '₹35,000/- onwards',
        desc: 'Complete luxury maternity experience with wardrobe styling, outdoor shoot, and portrait film.',
        featured: true,
        features: [
          'Indoor Studio + Outdoor Golden Hour Setup',
          '3 Designer Maternity Gowns & Draping',
          'Partner & Family Portrait Inclusion',
          'Short 4K Cinematic Maternity Film + 2 Reels',
          '60+ Fine-Art Retouched Portraits',
          '1 Framed Canvas Print + Mini Album'
        ]
      },
      {
        name: 'Pearl Maternity',
        eyebrow: 'Studio or Outdoor',
        price: '₹24,000/- onwards',
        desc: 'Relaxed two-hour maternity session with curated lighting and family portraits.',
        featured: false,
        features: [
          'Choice of Studio or Scenic Outdoor Location',
          '2 Designer Outfit Changes',
          'Partner Inclusion',
          '40 Retouched High-Res Photos',
          '1 Social Media Reel'
        ]
      },
      {
        name: 'Emerald Maternity',
        eyebrow: 'Essential · Minimalist',
        price: '₹18,000/- onwards',
        desc: 'Clean, timeless studio maternity session focused on pure fine-art portraiture.',
        featured: false,
        features: [
          '1.5 Hour Studio Session',
          '1–2 Styled Looks',
          '30 Retouched Art Prints / Digital Gallery',
          'Soft Natural Fine-Art Color Grading'
        ]
      }
    ]
  },

  'birthday-and-pre-birthday': {
    title: 'Birthday & Pre-Birthday Shoot',
    shortLabel: 'Birthday',
    eyebrow: '✦ Childhood Wonder',
    subtitle: 'Themed Cake Smash & Evening Galas',
    heroImage: '../../assets/service-birthday.webp',
    portfolioCategory: 'birthday',
    visionP1: 'Vibrant milestone birthday stories and whimsical pre-birthday concepts capturing genuine giggles, cake smashes, and pure family joy.',
    visionP2: 'From bespoke studio themes to lively evening birthday galas, we preserve every fleeting chapter of childhood in crisp cinema quality.',
    stats: [
      { value: 'Themes', label: 'Bespoke Setups' },
      { value: 'Cake Smash', label: 'Candid Capture' },
      { value: '4K Reels', label: 'Fast Delivery' }
    ],
    tiers: [
      {
        name: 'Diamond Birthday',
        eyebrow: 'Pre-B’day + Party Gala',
        price: '₹38,000/- onwards',
        desc: 'Combined themed pre-birthday shoot plus full evening celebration photography & film.',
        featured: true,
        features: [
          'Custom Themed Pre-Birthday + Cake Smash',
          'Full Birthday Evening Party Coverage',
          '1 Candid Photographer & 1 Cinematographer',
          '4K Birthday Highlight Film + 2 Reels',
          '200+ Retouched High-Res Photos',
          '1 Keepsake Family Album'
        ]
      },
      {
        name: 'Pearl Birthday',
        eyebrow: 'Party Coverage · Film',
        price: '₹22,000/- onwards',
        desc: 'Complete party photography and highlight film for milestone birthdays.',
        featured: false,
        features: [
          '4 Hour Birthday Gala Coverage',
          'Candid Kids & Family Portraits',
          '1 Photographer & 1 Videographer',
          'Short Highlight Video + 1 Reel',
          '120+ Color-Graded Photos'
        ]
      },
      {
        name: 'Emerald Birthday',
        eyebrow: 'Pre-B’day · Cake Smash',
        price: '₹12,000/- onwards',
        desc: 'Adorable studio or outdoor pre-birthday shoot designed around one playful theme.',
        featured: false,
        features: [
          '2 Hour Pre-Birthday Session',
          '1 Custom Theme & Cake Smash Capture',
          '50+ Retouched Digital Photos',
          '1 Social Media Reel'
        ]
      }
    ]
  },

  'anniversary-shoot': {
    title: 'Anniversary & Vow Renewal',
    shortLabel: 'Anniversary',
    eyebrow: '✦ Milestones of Love',
    subtitle: 'Timeless Romance & Legacy Stories',
    heroImage: '../../assets/service-anniversary.webp',
    portfolioCategory: 'anniversary',
    visionP1: 'Honoring decades of companionship, silver and golden jubilees, and intimate vow renewals with warmth, grace, and editorial artistry.',
    visionP2: 'Every family toast, nostalgic glance, and sunset portrait is framed thoughtfully so generations can revisit the story together.',
    stats: [
      { value: 'Jubilee', label: 'Family Legacy' },
      { value: '4K Film', label: 'Story Highlights' },
      { value: 'Canvas', label: 'Framed Print' }
    ],
    tiers: [
      {
        name: 'Diamond Anniversary',
        eyebrow: 'Golden Jubilee · Cinema',
        price: '₹48,000/- onwards',
        desc: 'Complete celebration coverage with couple portraits, family interviews, and cinematic film.',
        featured: true,
        features: [
          'Sunset Couple Portrait Session',
          'Full Evening Jubilee & Stage Coverage',
          '1 Candid Photographer & 1 Cinematographer',
          '4K Cinematic Legacy Film + Teaser',
          '180+ Fine-Art Retouched Photos',
          '1 Premium Keepsake Album + Framed Canvas'
        ]
      },
      {
        name: 'Pearl Anniversary',
        eyebrow: 'Celebration · Film',
        price: '₹30,000/- onwards',
        desc: 'Balanced photo & video coverage for silver anniversaries and family gatherings.',
        featured: false,
        features: [
          '4 Hour Event Coverage + Family Portraits',
          '1 Photographer & 1 Cinematographer',
          'Short Highlight Film + 1 Reel',
          '100+ Color-Graded Stills',
          'Framed Portrait Print'
        ]
      },
      {
        name: 'Emerald Anniversary',
        eyebrow: 'Intimate · Portrait',
        price: '₹20,000/- onwards',
        desc: 'Intimate golden-hour couple session celebrating another year together.',
        featured: false,
        features: [
          '2 Hour Golden Hour Portrait Shoot',
          'Short Cinematic Portrait Film',
          '50+ Retouched High-Res Photos',
          'Digital Gallery & Framed Canvas'
        ]
      }
    ]
  },

  'engagement-session': {
    title: 'Engagement & Ring Ceremony',
    shortLabel: 'Engagement',
    eyebrow: '✦ Engagement Collection',
    subtitle: 'Stage Elegance & Ritual Cinema',
    heroImage: '../../assets/service-engagement.webp',
    portfolioCategory: 'engagement',
    visionP1: 'Ring ceremonies mark the official start of wedding celebrations. We capture candid exchanges, emotional blessings, and family celebrations with crisp perfection.',
    visionP2: 'Every frame is directed with a fine-art aesthetic — blending natural golden light, unscripted emotional candid moments, and Hollywood-grade 4K color grading tailored to the sacred rituals and cultural elegance of Indian celebrations.',
    stats: [
      { value: 'Macro 4K', label: 'Ring Exchange Video' },
      { value: 'Canvera', label: 'Flushmount Album' },
      { value: '24 Hours', label: 'Social Reel Drop' }
    ],
    tiers: [
      {
        name: 'Diamond Engagement',
        eyebrow: '2 Candid + Drone + Reels',
        price: '₹50,000/- onwards',
        desc: 'Comprehensive multi-angle coverage of ring exchange and evening celebrations.',
        featured: true,
        features: [
          '2 Senior Candid Photographers + 1 Cinematographer (Sony FX3)',
          '4K Cinematic Highlight Film (3–5 mins)',
          '2 Instagram Reels & Ring Exchange Macro Shots',
          '300+ Retouched Stills',
          '1 Canvera Flushmount Keepsake Album',
          'Full Ceremony Edited Video'
        ]
      },
      {
        name: 'Pearl Engagement',
        eyebrow: 'Candid + Traditional',
        price: '₹35,000/- onwards',
        desc: '1 Candid Photographer & 1 Cinematographer covering stage rituals.',
        featured: false,
        features: [
          '1 Candid Photographer & 1 Cinematographer',
          'Full Stage & Ring Exchange Video',
          '200+ Color Corrected Photos',
          '1 Premium Keepsake Album',
          '1 Social Media Teaser'
        ]
      },
      {
        name: 'Emerald Engagement',
        eyebrow: 'Essential Coverage',
        price: '₹25,000/- onwards',
        desc: '1 Master Photographer & 1 Videographer for intimate ceremony rituals.',
        featured: false,
        features: [
          '1 Master Photographer & 1 Videographer',
          'Stage Portraits & Ritual Coverage',
          'Full Edited Event Video',
          '100+ Retouched Photos'
        ]
      }
    ]
  },

  'couple-sessions': {
    title: 'Couple Portrait Sessions',
    shortLabel: 'Couple Sessions',
    eyebrow: '✦ Couple Sessions Collection',
    subtitle: 'Casual Chic & Editorial Stories',
    heroImage: '../../assets/service-couple.webp',
    portfolioCategory: 'couples',
    visionP1: 'Whether it is a casual weekend date shoot, post-wedding session, or holiday portraiture, our couple sessions deliver warm, Pinterest-worthy aesthetics.',
    visionP2: 'Every frame is directed with a fine-art aesthetic — blending natural golden light, unscripted emotional candid moments, and Hollywood-grade 4K color grading tailored to your authentic bond.',
    stats: [
      { value: '2 Locations', label: 'Urban & Golden Hour' },
      { value: '4K Reels', label: 'Instagram Optimized' },
      { value: 'Editorial', label: 'Vogue Style Grading' }
    ],
    tiers: [
      {
        name: 'Diamond Couple Session',
        eyebrow: '2 Locations + Cinema Reel',
        price: '₹45,000/- onwards',
        desc: '2 scenic locations (urban chic & sunset nature) with 4K cinema reels.',
        featured: true,
        features: [
          '2 Scenic Locations (Urban & Nature)',
          '3 Outfit Changes',
          '1 Candid Photographer & 1 Cinematographer',
          '4K Cinematic Reel & Teaser Film',
          '100+ Fine-Art Retouched Stills',
          '1 Custom Photobook'
        ]
      },
      {
        name: 'Pearl Couple Session',
        eyebrow: 'Curated Outdoor Session',
        price: '₹30,000/- onwards',
        desc: '1 golden-hour location session with cinema highlights.',
        featured: false,
        features: [
          '1 Golden-Hour Location',
          '2 Outfit Changes',
          '1 Master Photographer & Cinematographer',
          'Short Cinematic Video & 1 Reel',
          '60+ Retouched Photos',
          '1 Photobook'
        ]
      },
      {
        name: 'Emerald Couple Session',
        eyebrow: 'Essential Couple Stills',
        price: '₹18,000/- onwards',
        desc: '1 hour sunset session for spontaneous couple portraits.',
        featured: false,
        features: [
          '1 Hour Sunset Session (1 Outfit)',
          '40 High-Res Retouched Digital Portraits',
          'Digital Gallery Link'
        ]
      }
    ]
  }
};

function renderServiceDetail() {
  const slug = document.body.dataset.service;
  const root = document.getElementById('service-detail-root');
  const data = SERVICE_DETAILS[slug];
  if (!root || !data) return;

  const portfolioUrl = `../../portfolio/?type=photos&category=${data.portfolioCategory}`;
  const bookingUrl = '../../contact/#booking-form';
  const waUrl = 'https://wa.me/918409457513';

  // Pull real matching photo stories from PORTFOLIO_ITEMS (loaded from portfolio.js)
  const allItems = typeof PORTFOLIO_ITEMS !== 'undefined' && Array.isArray(PORTFOLIO_ITEMS)
    ? PORTFOLIO_ITEMS
    : [];
  const matchingStories = allItems.filter(
    (item) => item.mediaType === 'photos' && item.category === data.portfolioCategory
  );

  const statsHtml = data.stats
    .map(
      (st) => `
      <div class="sd-stat-box">
        <strong>${st.value}</strong>
        <span>${st.label}</span>
      </div>`
    )
    .join('');

  const tiersHtml = data.tiers
    .map((tier) => {
      const cardCls = tier.featured ? 'tier-card tier-card--featured' : 'tier-card';
      const badgeHtml = tier.featured ? '<span class="tier-badge">★ Popular</span>' : '';
      const btnCls = tier.featured ? 'sd-btn sd-btn--gold' : 'sd-btn sd-btn--dark';
      const featuresHtml = tier.features
        .map((feat) => `<li><i class="fa-solid fa-check"></i><span>${feat}</span></li>`)
        .join('');

      return `
      <article class="${cardCls}">
        <div class="tier-top">
          <span class="tier-eyebrow">${tier.eyebrow}</span>
          ${badgeHtml}
        </div>
        <h3 class="tier-title">${tier.name}</h3>
        <div class="tier-price">${tier.price}</div>
        <p class="tier-desc">${tier.desc}</p>
        <span class="tier-inclusions-label">Package Inclusions:</span>
        <ul class="tier-features">${featuresHtml}</ul>
        <a href="${bookingUrl}" class="${btnCls}">Book This Collection &rarr;</a>
      </article>`;
    })
    .join('');

  const storiesHtml =
    matchingStories.length > 0
      ? matchingStories
          .map((story) => {
            const rawThumb = typeof getItemThumbnail === 'function'
              ? getItemThumbnail(story)
              : (story.images?.[0] || story.thumbnail || '');
            const thumb = resolveSubpageAsset(rawThumb);
            return `
            <a href="${portfolioUrl}" class="sd-story-card">
              <img src="${thumb}" alt="${story.title}" loading="lazy" decoding="async">
              <div class="sd-story-overlay">
                <span class="sd-story-badge">${story.badgeLabel || data.shortLabel}</span>
                <h3 class="sd-story-title">${story.couple || story.title}</h3>
              </div>
            </a>`;
          })
          .join('')
      : `<div class="sd-stories-empty">
           <p>New ${data.shortLabel.toLowerCase()} photo stories are being added to the portfolio soon.</p>
         </div>`;

  root.innerHTML = `
    <!-- Hero -->
    <section class="hero sd-hero">
      <img src="${data.heroImage}" alt="${data.title}" class="hero-img">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="hero-eyebrow">${data.eyebrow}</span>
        <h1>${data.title}</h1>
        <p>${data.subtitle}</p>
        <div class="hero-breadcrumb">
          <a href="../../">Home</a>
          <span class="crumb-sep">/</span>
          <a href="../../services/">Services</a>
          <span class="crumb-sep">/</span>
          <span class="crumb-current">${data.title}</span>
        </div>
        <div class="sd-hero-actions">
          <a href="#packages" class="sd-btn sd-btn--gold">View Packages &amp; Pricing &darr;</a>
          <a href="${portfolioUrl}" class="sd-btn sd-btn--glass">View ${data.shortLabel} Portfolio &nearr;</a>
        </div>
      </div>
    </section>

    <!-- Artistry & Vision -->
    <section class="sd-vision">
      <div class="container sd-vision-grid">
        <a href="${portfolioUrl}" class="sd-feature-card">
          <img src="${data.heroImage}" alt="${data.title}" loading="lazy" decoding="async">
          <div class="sd-feature-overlay">
            <span class="sd-feature-eyebrow">Soulmate Cinematics Atelier</span>
            <h2 class="sd-feature-title">${data.title}</h2>
            <span class="sd-feature-link">Browse ${data.shortLabel} Real Gallery &nearr;</span>
          </div>
        </a>

        <div class="sd-vision-body">
          <span class="sub-tag">The Artistry &amp; Vision</span>
          <h2>Preserving the Soul of Your Celebration</h2>
          <p>${data.visionP1}</p>
          <p>${data.visionP2}</p>
          <div class="sd-stats-row">${statsHtml}</div>
          <div class="sd-vision-actions">
            <a href="#packages" class="sd-btn sd-btn--dark">View Investment Packages &darr;</a>
            <a href="${portfolioUrl}" class="sd-btn sd-btn--outline-dark">View ${data.shortLabel} Portfolio &nearr;</a>
            <a href="${waUrl}" target="_blank" rel="noopener" class="sd-btn sd-btn--wa"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Curated Collections & Pricing -->
    <section class="sd-pricing" id="packages">
      <div class="container">
        <div class="section-header">
          <span class="sub-tag">✦ Transparent Investment Tiers</span>
          <h2>Curated Collections &amp; Pricing</h2>
          <p class="header-desc">Choose the collection that perfectly matches your event scale. All packages include master color grading and archival storage.</p>
        </div>
        <div class="sd-tiers-grid">${tiersHtml}</div>
      </div>
    </section>

    <!-- Real Stories Gallery (Synced with Portfolio) -->
    <section class="sd-stories">
      <div class="container">
        <div class="sd-stories-head">
          <div>
            <span class="sub-tag">✦ Real Celebrations</span>
            <h2>Real ${data.title} Stories</h2>
          </div>
          <a href="${portfolioUrl}" class="sd-btn sd-btn--outline-dark">View Full ${data.shortLabel} Portfolio &nearr;</a>
        </div>
        <div class="sd-stories-grid">${storiesHtml}</div>
        <div class="sd-stories-footer">
          <a href="${portfolioUrl}" class="sd-btn sd-btn--dark">Browse All Real ${data.shortLabel} Photo Stories in Portfolio &nearr;</a>
        </div>
      </div>
    </section>

    <!-- Bottom Dark CTA Band -->
    <section class="sd-cta-band">
      <div class="container">
        <span class="sub-tag">Dates For The Upcoming Season Are Filling Fast</span>
        <h2>Ready to Plan Your ${data.title}?</h2>
        <p>Soulmate Cinematics accepts a limited number of commissions each season to ensure unparalleled artistic focus on every film and album. Contact us directly to reserve your dates.</p>
        <div class="sd-cta-actions">
          <a href="${bookingUrl}" class="sd-btn sd-btn--gold">Check Date Availability &amp; Quote &rarr;</a>
          <a href="${portfolioUrl}" class="sd-btn sd-btn--glass">View Portfolio Gallery &nearr;</a>
          <a href="${waUrl}" target="_blank" rel="noopener" class="sd-btn sd-btn--wa"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
        </div>
        <div class="sd-cta-meta">
          <span>✦ Motihari Branch: Society Complex, Railway Gumti, Near Chandmari, Chandmari, Motihari, Bihar 845401</span>
          <span>✦ Patna Branch: Patna, Bihar</span>
          <span>✦ Direct Line: +91 8409457513</span>
          <span>✦ Pan-India Destination Travel</span>
        </div>
      </div>
    </section>
  `;
}

renderServiceDetail();
