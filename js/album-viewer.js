// ================= REALISTIC 3D PHYSICAL FLIP-BOOK VIEWER =================
(function () {
  const params = new URLSearchParams(window.location.search);
  const albumId = params.get('id');

  const items = typeof PORTFOLIO_ITEMS !== 'undefined' && Array.isArray(PORTFOLIO_ITEMS)
    ? PORTFOLIO_ITEMS.filter((it) => it.mediaType === 'albums')
    : [];

  const album = items.find((it) => it.id === albumId) || items[0];

  const titleEl = document.getElementById('av-title');
  const eyebrowEl = document.getElementById('av-eyebrow');
  const specEl = document.getElementById('av-spec');
  const spreadWrap = document.getElementById('av-spread-wrap');
  const thumbsPanel = document.getElementById('av-thumbs-panel');
  const thumbsTrack = document.getElementById('av-thumbs-track');
  const statusEl = document.getElementById('av-status');
  const scrubber = document.getElementById('av-scrubber');
  const zoomLabel = document.getElementById('av-zoom-label');
  const btnAuto = document.getElementById('av-auto');
  const stage = document.getElementById('av-stage');

  const arrowPrev = document.getElementById('av-prev');
  const arrowNext = document.getElementById('av-next');
  const barPrev = document.getElementById('av-btn-prev');
  const barNext = document.getElementById('av-btn-next');

  if (!album) {
    if (titleEl) titleEl.textContent = 'Album Not Found';
    return;
  }

  // Optional ?slides=a,b,c override preserves testing flexibility while reading album.folder + album.slides by default
  const rawImages = album.folder && Array.isArray(album.slides) && album.slides.length
    ? album.slides.map((file) => album.folder + file)
    : [getItemThumbnail(album)].filter(Boolean);

  if (rawImages.length === 0) {
    if (titleEl) titleEl.textContent = album.title;
    return;
  }

  // Build physical paper leaves:
  // Image 0 = Front cover (Leaf 0 front, right side)
  // Middle images = Paired (left + right) across successive spreads
  // Final image = Back cover (Last leaf back, left side)
  // For odd middle counts (e.g. 3 or 5 total), insert one clean endpaper so no image is duplicated or skipped.
  const leaves = [];
  if (rawImages.length === 1) {
    leaves.push({ front: rawImages[0], back: null, frontIsCover: true, backIsCover: false });
  } else if (rawImages.length === 2) {
    leaves.push({ front: rawImages[0], back: rawImages[1], frontIsCover: true, backIsCover: true });
  } else {
    const frontCover = rawImages[0];
    const backCover = rawImages[rawImages.length - 1];
    const middle = rawImages.slice(1, rawImages.length - 1);
    if (middle.length % 2 === 1) {
      middle.push(null); // clean inside endpaper before back cover
    }
    const ordered = [frontCover, ...middle, backCover];
    for (let i = 0; i < ordered.length; i += 2) {
      leaves.push({
        front: ordered[i],
        back: ordered[i + 1],
        frontIsCover: i === 0,
        backIsCover: i + 2 >= ordered.length
      });
    }
  }

  const totalStates = leaves.length + 1; // State 0 = front cover, State L = back cover
  const totalPages = rawImages.length;

  document.title = `${album.title} | Album Viewer | Soulmate Cinematics`;
  if (titleEl) titleEl.textContent = album.title;
  if (eyebrowEl) eyebrowEl.textContent = (album.badgeLabel || 'Album').toUpperCase();
  if (specEl) specEl.textContent = album.spreadLabel || '18x24 Portrait Spread';

  let currentState = 0;
  let zoom = 1;
  let autoTimer = null;
  let isTurning = false;
  const FLIP_DURATION_MS = 740;

  scrubber.min = 0;
  scrubber.max = totalStates - 1;

  // Build physical 3D book DOM structure once
  const book = document.createElement('div');
  book.className = 'av-book is-front-closed';
  book.innerHTML = `
    <div class="av-book-boards" aria-hidden="true">
      <div class="av-board av-board--left"></div>
      <div class="av-board av-board--right"></div>
      <div class="av-paper-stack av-paper-stack--left"></div>
      <div class="av-paper-stack av-paper-stack--right"></div>
    </div>
    <div class="av-spine-gutter" aria-hidden="true"></div>
  `;

  function createFaceHtml(src, altText, isCover) {
    const coverCls = isCover ? ' av-leaf-face--cover' : '';
    if (!src) {
      return `
        <div class="av-endpaper"><span>Soulmate Cinematics Atelier</span></div>
        <div class="av-leaf-shade"></div>
      `;
    }
    return `
      <img class="av-page-img" src="${src}" alt="${altText}" draggable="false">
      <div class="av-corner-hint"></div>
      <div class="av-leaf-shade"></div>
    `;
  }

  const leafEls = leaves.map((leaf, idx) => {
    const el = document.createElement('div');
    el.className = 'av-leaf';
    el.dataset.leafIndex = String(idx);

    const frontFace = document.createElement('div');
    frontFace.className = `av-leaf-face av-leaf-face--front${leaf.frontIsCover ? ' av-leaf-face--cover' : ''}`;
    frontFace.innerHTML = createFaceHtml(
      leaf.front,
      `${album.title} - ${leaf.frontIsCover ? 'Front Cover' : `Page ${idx * 2}`}`,
      leaf.frontIsCover
    );

    const backFace = document.createElement('div');
    backFace.className = `av-leaf-face av-leaf-face--back${leaf.backIsCover ? ' av-leaf-face--cover' : ''}`;
    backFace.innerHTML = createFaceHtml(
      leaf.back,
      `${album.title} - ${leaf.backIsCover ? 'Back Cover' : `Page ${idx * 2 + 1}`}`,
      leaf.backIsCover
    );

    el.appendChild(frontFace);
    el.appendChild(backFace);
    book.appendChild(el);
    return el;
  });

  // Preserve image aspect ratio cleanly if a wide panoramic image sits inside a portrait page
  book.querySelectorAll('.av-page-img').forEach((img) => {
    const checkAspect = () => {
      if (img.naturalWidth && img.naturalHeight && img.naturalWidth > img.naturalHeight * 1.05) {
        img.classList.add('av-page-img--contain');
      }
    };
    if (img.complete) checkAspect();
    else img.addEventListener('load', checkAspect);
  });

  spreadWrap.innerHTML = '';
  spreadWrap.appendChild(book);

  // Build thumbnail entries for every book state (0 .. totalStates - 1)
  const statesMeta = [];
  for (let s = 0; s < totalStates; s++) {
    if (s === 0) {
      statesMeta.push({
        label: 'Cover',
        left: null,
        right: leaves[0].front
      });
    } else if (s === totalStates - 1 && leaves[leaves.length - 1].back) {
      statesMeta.push({
        label: 'Back',
        left: leaves[leaves.length - 1].back,
        right: null
      });
    } else {
      statesMeta.push({
        label: `Spread ${s}`,
        left: leaves[s - 1]?.back || null,
        right: leaves[s]?.front || null
      });
    }
  }

  thumbsTrack.innerHTML = statesMeta
    .map((st, i) => {
      const slot = (src) =>
        src
          ? `<div class="av-thumb-slot"><img src="${src}" alt="${st.label}" loading="lazy" decoding="async"></div>`
          : `<div class="av-thumb-slot"></div>`;
      return `
        <button type="button" class="av-thumb-item${i === 0 ? ' active' : ''}" data-state="${i}">
          <div class="av-thumb-pages">${slot(st.left)}${slot(st.right)}</div>
          <span>${st.label}</span>
        </button>`;
    })
    .join('');

  const thumbButtons = thumbsTrack.querySelectorAll('.av-thumb-item');

  function applyRestingZIndexes(state) {
    const L = leafEls.length;
    leafEls.forEach((el, k) => {
      if (k < state) {
        el.style.zIndex = String(k + 1);
      } else {
        el.style.zIndex = String(L - k);
      }
    });
  }

  function updateUI() {
    book.classList.toggle('is-front-closed', currentState === 0);
    book.classList.toggle('is-back-closed', currentState === totalStates - 1 && totalStates > 1);

    const atStart = currentState === 0;
    const atEnd = currentState >= totalStates - 1;
    const lockPrev = atStart || isTurning;
    const lockNext = atEnd || isTurning;

    [arrowPrev, barPrev].forEach((btn) => { if (btn) btn.disabled = lockPrev; });
    [arrowNext, barNext].forEach((btn) => { if (btn) btn.disabled = lockNext; });

    if (currentState === 0) {
      statusEl.textContent = `Front Cover · Page 1 of ${totalPages}`;
    } else if (currentState === totalStates - 1 && leaves[leaves.length - 1].back) {
      statusEl.textContent = `Back Cover · Page ${totalPages} of ${totalPages}`;
    } else {
      const p1 = currentState * 2;
      const hasRight = Boolean(leaves[currentState]?.front);
      const middleTotal = Math.max(1, totalStates - 2);
      const pageDesc = hasRight ? `Pages ${p1}–${p1 + 1}` : `Page ${p1}`;
      statusEl.textContent = `Spread ${currentState} of ${middleTotal} · ${pageDesc} of ${totalPages}`;
    }

    scrubber.value = currentState;
    thumbButtons.forEach((btn, i) => btn.classList.toggle('active', i === currentState));
    thumbButtons[currentState]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  function jumpToState(targetState) {
    const clamped = Math.max(0, Math.min(totalStates - 1, targetState));
    if (isTurning || clamped === currentState) return;

    leafEls.forEach((el, k) => {
      el.classList.add('is-instant');
      el.classList.toggle('is-flipped', k < clamped);
    });
    void book.offsetWidth;
    leafEls.forEach((el) => el.classList.remove('is-instant'));

    currentState = clamped;
    applyRestingZIndexes(currentState);
    updateUI();
  }

  function turnForward() {
    if (isTurning || currentState >= totalStates - 1) return;
    const leaf = leafEls[currentState];
    if (!leaf) return;

    isTurning = true;
    const nextState = currentState + 1;

    // Lift turning leaf cleanly above both stacks
    applyRestingZIndexes(currentState);
    leaf.style.zIndex = String(leafEls.length + 50);
    leaf.classList.add('is-turning');
    updateUI();

    // Begin physical right-to-left 180deg flip around center spine
    book.classList.remove('is-front-closed');

    void leaf.offsetWidth;
    leaf.classList.add('is-flipped');

    let finished = false;
    const finishTurn = () => {
      if (finished) return;
      finished = true;
      leaf.removeEventListener('transitionend', onEnd);
      clearTimeout(fallback);

      currentState = nextState;
      leaf.classList.remove('is-turning');
      applyRestingZIndexes(currentState);
      isTurning = false;
      updateUI();
    };

    const onEnd = (e) => {
      if (e.target === leaf && e.propertyName === 'transform') finishTurn();
    };
    leaf.addEventListener('transitionend', onEnd);
    const fallback = setTimeout(finishTurn, FLIP_DURATION_MS + 60);
  }

  function turnBackward() {
    if (isTurning || currentState <= 0) return;
    const leaf = leafEls[currentState - 1];
    if (!leaf) return;

    isTurning = true;
    const prevState = currentState - 1;

    // Lift turning leaf cleanly above both stacks
    applyRestingZIndexes(currentState);
    leaf.style.zIndex = String(leafEls.length + 50);
    leaf.classList.add('is-turning');
    updateUI();

    // Begin physical left-to-right 180deg flip around center spine (-180deg -> 0deg)
    book.classList.remove('is-back-closed');

    void leaf.offsetWidth;
    leaf.classList.remove('is-flipped');

    let finished = false;
    const finishTurn = () => {
      if (finished) return;
      finished = true;
      leaf.removeEventListener('transitionend', onEnd);
      clearTimeout(fallback);

      currentState = prevState;
      leaf.classList.remove('is-turning');
      applyRestingZIndexes(currentState);
      isTurning = false;
      updateUI();
    };

    const onEnd = (e) => {
      if (e.target === leaf && e.propertyName === 'transform') finishTurn();
    };
    leaf.addEventListener('transitionend', onEnd);
    const fallback = setTimeout(finishTurn, FLIP_DURATION_MS + 60);
  }

  function applyZoom(val) {
    zoom = Math.min(2, Math.max(0.5, val));
    spreadWrap.style.transform = `scale(${zoom})`;
    zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
  }

  function stopAuto() {
    if (!autoTimer) return;
    clearInterval(autoTimer);
    autoTimer = null;
    btnAuto.classList.remove('is-playing');
    btnAuto.innerHTML = '&#9654; Auto';
  }

  function toggleAuto() {
    if (autoTimer) {
      stopAuto();
      return;
    }

    if (currentState >= totalStates - 1) {
      jumpToState(0);
    }

    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    }

    btnAuto.classList.add('is-playing');
    btnAuto.innerHTML = '&#9646;&#9646; Pause';
    autoTimer = setInterval(() => {
      if (currentState >= totalStates - 1) {
        stopAuto();
        return;
      }
      turnForward();
    }, 3200);
  }

  // Controls
  arrowPrev.addEventListener('click', turnBackward);
  arrowNext.addEventListener('click', turnForward);
  barPrev.addEventListener('click', turnBackward);
  barNext.addEventListener('click', turnForward);
  btnAuto.addEventListener('click', toggleAuto);
  scrubber.addEventListener('input', (e) => jumpToState(Number(e.target.value)));

  // Top zoom controls
  document.getElementById('av-zoom-in').addEventListener('click', () => applyZoom(zoom + 0.25));
  document.getElementById('av-zoom-out').addEventListener('click', () => applyZoom(zoom - 0.25));
  document.getElementById('av-zoom-reset').addEventListener('click', () => applyZoom(1));

  // Thumbnails toggle (starts hidden)
  document.getElementById('av-thumbs-toggle').addEventListener('click', () => {
    thumbsPanel.hidden = !thumbsPanel.hidden;
  });
  document.getElementById('av-thumbs-close').addEventListener('click', () => {
    thumbsPanel.hidden = true;
  });

  document.getElementById('av-fullscreen').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  thumbButtons.forEach((btn) => {
    btn.addEventListener('click', () => jumpToState(Number(btn.dataset.state)));
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') turnForward();
    else if (e.key === 'ArrowLeft') turnBackward();
    else if (e.key === 'Escape') window.location.href = '../portfolio/?type=albums';
  });

  // Unified mouse/touch swipe + click left/right side of book to turn pages
  let pointerStartX = 0;
  let pointerStartY = 0;
  let isPointerDown = false;
  const SWIPE_THRESHOLD = 40;
  const CLICK_SLOP = 10;

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.av-arrow') || e.button > 0) return;
    isPointerDown = true;
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;
    stage.classList.add('is-dragging');
  });

  function endPointer(e) {
    if (!isPointerDown) return;
    isPointerDown = false;
    stage.classList.remove('is-dragging');

    const dx = e.clientX - pointerStartX;
    const dy = e.clientY - pointerStartY;

    if (Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) turnForward();
      else turnBackward();
      return;
    }

    if (Math.abs(dx) < CLICK_SLOP && Math.abs(dy) < CLICK_SLOP) {
      const rect = book.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        const midpoint = rect.left + rect.width / 2;
        if (e.clientX < midpoint) turnBackward();
        else turnForward();
      }
    }
  }

  stage.addEventListener('pointerup', endPointer);
  stage.addEventListener('pointercancel', () => {
    isPointerDown = false;
    stage.classList.remove('is-dragging');
  });
  stage.addEventListener('pointerleave', () => {
    isPointerDown = false;
    stage.classList.remove('is-dragging');
  });

  // Initial state: Front cover on right side
  applyRestingZIndexes(0);
  updateUI();
})();
