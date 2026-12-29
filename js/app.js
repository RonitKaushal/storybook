/* =====================================================================
   PRETLOK — Interactive 200-Page Comic Reader Controller
   ===================================================================== */
(function () {
  const pages = (window.PRETLOK_PAGES || []).sort((a, b) => a.page - b.page);
  const chapters = window.PRETLOK_CHAPTERS || [];
  const TOTAL = pages.length;

  const state = {
    page: 1,
    spread: false,
    scriptOpen: false,
    scriptMode: 'page', // 'page' | 'chapter'
    storybookOpen: false,
    sbFullBook: false,
    sbFontSize: 19,
    sbPaper: 'dark', // 'dark' | 'sepia' | 'light'
    seenClues: new Set(),
    activeGridFilter: 'all'
  };

  // Restore saved progress
  try {
    const hashMatch = location.hash.match(/page=(\d+)/);
    const saved = localStorage.getItem('pretlok_page');
    const initial = hashMatch ? Number(hashMatch[1]) : (saved ? Number(saved) : 1);
    if (initial >= 1 && initial <= TOTAL) state.page = initial;
    const savedTheme = localStorage.getItem('pretlok_theme');
    if (savedTheme) document.documentElement.dataset.theme = savedTheme;
    const savedClues = JSON.parse(localStorage.getItem('pretlok_clues') || '[]');
    savedClues.forEach((id) => state.seenClues.add(id));
  } catch {}

  const $ = (id) => document.getElementById(id);
  const viewport = $('book-viewport');
  const jumpInput = $('page-jump-input');
  const scrubber = $('page-scrubber');
  const scrubRealm = $('scrub-realm');
  const scrubPct = $('scrub-pct');
  const chapterBadge = $('current-chapter-badge');
  const scriptPanel = $('script-panel');
  const scriptBody = $('script-panel-body');
  const sbView = $('storybook-view');
  const sbPaper = $('sb-paper');
  const sbSelect = $('sb-chapter-select');
  const cluePill = $('clue-count-pill');
  const toastEl = $('toast');
  const edgePrev = $('edge-prev');
  const edgeNext = $('edge-next');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function getPageObj(num) {
    return pages.find((p) => p.page === num) || pages[0];
  }

  function getChapter(chId) {
    return chapters.find((c) => c.id === chId) || chapters[0];
  }

  function updateClueTracker(pg) {
    if (pg && pg.clueId && !state.seenClues.has(pg.clueId)) {
      state.seenClues.add(pg.clueId);
      try { localStorage.setItem('pretlok_clues', JSON.stringify([...state.seenClues])); } catch {}
      showToast('★ Clue noted in Nancy’s Notebook! (Press K)');
    }
    cluePill.textContent = String(state.seenClues.size);
  }

  function renderScript() {
    if (!state.scriptOpen) return;
    const pg = getPageObj(state.page);
    if (state.scriptMode === 'chapter') {
      const chPages = pages.filter((p) => p.chapter === pg.chapter);
      scriptBody.innerHTML = window.PretlokRenderer.renderScriptHTML(chPages);
    } else {
      const visiblePages = [pg];
      if (state.spread && state.page > 1 && state.page < TOTAL) {
        visiblePages.push(getPageObj(state.page + 1));
      }
      scriptBody.innerHTML = window.PretlokRenderer.renderScriptHTML(visiblePages);
    }
  }

  function renderCurrentView(direction) {
    const animClass = direction === 'next' ? 'turn-next' : direction === 'prev' ? 'turn-prev' : '';
    viewport.innerHTML = '';
    viewport.classList.toggle('spread-mode', state.spread && state.page > 1 && state.page < TOTAL);

    const pg1 = getPageObj(state.page);
    viewport.appendChild(window.PretlokRenderer.renderComicPage(pg1, animClass));
    updateClueTracker(pg1);

    if (state.spread && state.page > 1 && state.page < TOTAL) {
      const pg2 = getPageObj(state.page + 1);
      if (pg2) {
        viewport.appendChild(window.PretlokRenderer.renderComicPage(pg2, animClass));
        updateClueTracker(pg2);
      }
    }

    const ch = getChapter(pg1.chapter);
    chapterBadge.textContent = `${ch ? `Ch ${ch.num} • ${ch.title}` : 'PRETLOK'} — ${pg1.page}/${TOTAL}`;
    jumpInput.value = String(state.page);
    scrubber.value = String(state.page);
    scrubRealm.textContent = pg1.realm || ch?.realm || 'PRETLOK';
    scrubPct.textContent = `${Math.round((state.page / TOTAL) * 100)}%`;

    edgePrev.disabled = state.page <= 1;
    edgeNext.disabled = state.page >= TOTAL;
    $('btn-prev-top').disabled = state.page <= 1;
    $('btn-next-top').disabled = state.page >= TOTAL;

    // Highlight active chapter in drawer
    document.querySelectorAll('.chapter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ch === pg1.chapter);
    });

    try {
      localStorage.setItem('pretlok_page', String(state.page));
      history.replaceState(null, '', `#page=${state.page}`);
    } catch {}

    renderScript();
    if (state.storybookOpen) renderStoryBookView();
  }

  function goToPage(num, silentAudio) {
    const clamped = Math.max(1, Math.min(TOTAL, Number(num) || 1));
    if (clamped === state.page && viewport.children.length > 0) return;
    const dir = clamped > state.page ? 'next' : 'prev';
    state.page = clamped;
    renderCurrentView(dir);
    if (!silentAudio) window.PretlokAudio.playPageFlip();
  }

  function nextPage() {
    const step = (state.spread && state.page > 1) ? 2 : 1;
    goToPage(state.page + step);
  }

  function prevPage() {
    const step = (state.spread && state.page > 2) ? 2 : 1;
    goToPage(state.page - step);
  }

  function toggleSpread() {
    state.spread = !state.spread;
    $('btn-spread').setAttribute('aria-pressed', String(state.spread));
    renderCurrentView();
    showToast(state.spread ? 'Two-page spread ON' : 'Single-page view');
  }

  function renderStoryBookView() {
    if (!state.storybookOpen || !window.PretlokStoryBook) return;
    const currentChId = getPageObj(state.page).chapter;
    sbSelect.value = currentChId;
    sbView.dataset.paper = state.sbPaper;
    sbView.style.setProperty('--sb-font-size', `${state.sbFontSize}px`);
    window.PretlokStoryBook.renderStoryBook(sbPaper, currentChId, state.sbFullBook);
    sbPaper.scrollTop = 0;
  }

  function toggleStoryBook(force) {
    state.storybookOpen = typeof force === 'boolean' ? force : !state.storybookOpen;
    sbView.hidden = !state.storybookOpen;
    document.body.classList.toggle('storybook-open', state.storybookOpen);
    $('btn-storybook').setAttribute('aria-pressed', String(state.storybookOpen));
    if (state.storybookOpen) {
      if (state.scriptOpen) toggleScript(false);
      renderStoryBookView();
      showToast('Story Book Mode ON (Press B to switch back)');
    }
  }

  function toggleScript(force) {
    state.scriptOpen = typeof force === 'boolean' ? force : !state.scriptOpen;
    scriptPanel.hidden = !state.scriptOpen;
    document.body.classList.toggle('script-open', state.scriptOpen);
    $('btn-script').setAttribute('aria-pressed', String(state.scriptOpen));
    renderScript();
  }

  // ---------- Native Scroll-Snap Navigation Drawer ----------
  const drawer = $('chapter-drawer');
  const drawerOpen = $('drawer-open');
  const drawerClose = $('drawer-close');
  const drawerScroller = drawer.querySelector('.Drawer-scroller');
  const drawerSheet = drawer.querySelector('.Drawer-sheet');

  function openDrawer() {
    drawer.showModal();
    drawerScroller.scrollTo({ left: 0, behavior: 'auto' });
  }
  function closeDrawer() {
    drawerScroller.scrollTo({ left: drawerScroller.offsetWidth, behavior: 'auto' });
  }
  const drawerObs = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.99) {
        drawerOpen.setAttribute('aria-expanded', 'true');
      } else if (!entry.isIntersecting && drawer.open) {
        drawer.close();
        drawerOpen.setAttribute('aria-expanded', 'false');
      }
    }
  }, { root: drawerScroller, threshold: [0, 0.99] });
  drawerObs.observe(drawerSheet);
  drawerOpen.addEventListener('click', openDrawer);
  drawerClose.addEventListener('click', closeDrawer);
  drawerScroller.addEventListener('click', (e) => {
    if (e.target === drawerScroller) closeDrawer();
  });

  // Populate Chapters List
  $('chapter-list').innerHTML = chapters.map((ch) => `
    <li>
      <button type="button" class="chapter-btn" data-ch="${ch.id}" data-start="${ch.start}">
        <span>
          <span class="ch-title">${ch.num}. ${ch.title}</span>
          <span class="ch-sub">${ch.summary}</span>
        </span>
        <span class="ch-pages">p.${ch.start}–${ch.end}</span>
      </button>
    </li>
  `).join('');
  $('chapter-list').addEventListener('click', (e) => {
    const btn = e.target.closest('.chapter-btn');
    if (!btn) return;
    goToPage(Number(btn.dataset.start));
    closeDrawer();
  });

  // ---------- 200-Page Grid Modal ----------
  const gridDialog = $('grid-dialog');
  const gridFilterBar = $('grid-filter-bar');
  const pageGrid = $('page-grid');

  function renderGrid() {
    gridFilterBar.innerHTML = `<button type="button" class="pill-btn${state.activeGridFilter === 'all' ? ' primary' : ''}" data-filter="all">All ${TOTAL}</button>` +
      chapters.map((ch) => `<button type="button" class="pill-btn${state.activeGridFilter === ch.id ? ' primary' : ''}" data-filter="${ch.id}">${ch.num}: ${ch.realm}</button>`).join('');

    const list = state.activeGridFilter === 'all' ? pages : pages.filter((p) => p.chapter === state.activeGridFilter);
    pageGrid.innerHTML = list.map((pg) => {
      const pal = window.PretlokSVG.PALETTES[pg.env] || window.PretlokSVG.PALETTES.village;
      return `<button type="button" class="grid-tile${pg.page === state.page ? ' active' : ''}" data-page="${pg.page}">
        <span class="grid-tile-swatch" style="background:linear-gradient(90deg,${pal.sky2},${pal.accent})"></span>
        <strong>Page ${pg.page}${pg.clueId ? ' ★' : ''}</strong>
        <span>${pg.title}</span>
      </button>`;
    }).join('');
  }
  gridFilterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    state.activeGridFilter = btn.dataset.filter;
    renderGrid();
  });
  pageGrid.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-page]');
    if (!tile) return;
    goToPage(Number(tile.dataset.page));
    gridDialog.close();
  });

  // ---------- Clue Notebook (Spoiler-safe!) ----------
  function openClueNotebook() {
    const body = $('clue-body');
    const clues = window.PRETLOK_CLUES || [];
    const unlockedCount = state.seenClues.size;
    body.innerHTML = `<p>You have discovered <strong>${unlockedCount} of ${clues.length}</strong> hidden clues across the 200 pages. Details unlock automatically as you visit each page — zero spoilers before you read them!</p>` +
      clues.map((c) => {
        const unlocked = state.seenClues.has(c.id) || state.page >= 45;
        return `<div class="clue-item${unlocked ? '' : ' locked'}">
          <h3>${unlocked ? `★ ${c.title} (Page ${c.page})` : `🔒 Locked Clue — Page ${c.page}`}</h3>
          <p>${unlocked ? c.detail : c.hint}</p>
        </div>`;
      }).join('');
    $('clue-dialog').showModal();
  }

  // ---------- Indian Folklore Codex ----------
  function openCodex() {
    $('codex-body').innerHTML = (window.PRETLOK_FOLKLORE || []).map((f) => `
      <div class="codex-card">
        <h3>${f.name}</h3>
        <span class="origin">${f.origin}</span>
        <p>${f.real}</p>
        <p class="fiction-tag"><strong>In PRETLOK:</strong> ${f.fiction}</p>
      </div>
    `).join('');
    $('codex-dialog').showModal();
  }

  // ---------- Print / Export Dialog ----------
  function printPages(list, label) {
    const container = $('print-container');
    $('print-status').textContent = `Rendering ${label} (${list.length} pages)...`;
    container.innerHTML = '';
    list.forEach((pg) => container.appendChild(window.PretlokRenderer.renderComicPage(pg, '')));
    $('print-dialog').close();
    setTimeout(() => { window.print(); }, 180);
  }

  function downloadScriptMD() {
    const md = window.PretlokRenderer.buildFullScriptMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'PRETLOK-200-Page-Comic-Script.md';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Downloaded PRETLOK-200-Page-Comic-Script.md');
  }

  // ---------- Light-dismiss fallback for browsers without <dialog closedby> ----------
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, d) => {
      const r = d.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((d) => {
      let pressed = false;
      d.addEventListener('pointerdown', (e) => { pressed = outside(e, d); });
      d.addEventListener('pointerup', (e) => { if (pressed && outside(e, d)) d.close(); });
    });
  }

  // ---------- Wire Controls ----------
  $('btn-prev-top').addEventListener('click', prevPage);
  $('btn-next-top').addEventListener('click', nextPage);
  edgePrev.addEventListener('click', prevPage);
  edgeNext.addEventListener('click', nextPage);
  jumpInput.addEventListener('change', () => goToPage(jumpInput.value));
  scrubber.addEventListener('input', () => goToPage(scrubber.value, true));
  $('btn-spread').addEventListener('click', toggleSpread);
  $('btn-storybook').addEventListener('click', () => toggleStoryBook());
  $('sb-exit-btn').addEventListener('click', () => toggleStoryBook(false));
  $('sb-mode-btn').addEventListener('click', () => {
    state.sbFullBook = !state.sbFullBook;
    $('sb-mode-btn').textContent = state.sbFullBook ? 'Single Chapter' : 'Full Book';
    renderStoryBookView();
  });
  $('sb-font-dec').addEventListener('click', () => {
    state.sbFontSize = Math.max(14, state.sbFontSize - 2);
    sbView.style.setProperty('--sb-font-size', `${state.sbFontSize}px`);
  });
  $('sb-font-inc').addEventListener('click', () => {
    state.sbFontSize = Math.min(28, state.sbFontSize + 2);
    sbView.style.setProperty('--sb-font-size', `${state.sbFontSize}px`);
  });
  $('sb-paper-btn').addEventListener('click', () => {
    const order = ['dark', 'sepia', 'light'];
    const labels = { dark: 'Black', sepia: 'Soft', light: 'White' };
    state.sbPaper = order[(order.indexOf(state.sbPaper) + 1) % order.length];
    sbView.dataset.paper = state.sbPaper;
    $('sb-paper-btn').textContent = labels[state.sbPaper];
  });
  sbSelect.innerHTML = chapters.map((ch) => `<option value="${ch.id}">Ch ${ch.num}: ${ch.title}</option>`).join('');
  sbSelect.addEventListener('change', () => {
    const ch = getChapter(sbSelect.value);
    if (ch) goToPage(ch.start, true);
  });
  sbPaper.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sb-ch]');
    if (!btn) return;
    const ch = getChapter(btn.dataset.sbCh);
    if (ch) goToPage(ch.start, true);
  });
  $('btn-script').addEventListener('click', () => toggleScript());
  $('btn-close-script').addEventListener('click', () => toggleScript(false));
  $('btn-script-mode').addEventListener('click', () => {
    state.scriptMode = state.scriptMode === 'page' ? 'chapter' : 'page';
    $('btn-script-mode').textContent = state.scriptMode === 'page' ? 'Full Chapter' : 'Current Page';
    renderScript();
  });
  $('btn-clues').addEventListener('click', openClueNotebook);
  $('btn-grid').addEventListener('click', () => { renderGrid(); gridDialog.showModal(); });
  $('btn-codex').addEventListener('click', openCodex);
  $('btn-print').addEventListener('click', () => $('print-dialog').showModal());
  $('btn-print-current').addEventListener('click', () => printPages([getPageObj(state.page)], `Page ${state.page}`));
  $('btn-print-chapter').addEventListener('click', () => {
    const chId = getPageObj(state.page).chapter;
    printPages(pages.filter((p) => p.chapter === chId), `Chapter`);
  });
  $('btn-print-all').addEventListener('click', () => printPages(pages, `All ${TOTAL} Pages`));
  $('btn-download-script').addEventListener('click', downloadScriptMD);

  $('btn-audio').addEventListener('click', () => {
    const on = window.PretlokAudio.toggle();
    $('btn-audio').setAttribute('aria-pressed', String(on));
    showToast(on ? 'Ambient folklore sound ON' : 'Audio muted');
  });

  $('drawer-theme-btn').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('pretlok_theme', next); } catch {}
    showToast(`Theme: ${next}`);
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea') || document.querySelector('dialog[open]')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); nextPage(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prevPage(); }
    else if (e.key === 'Home') { e.preventDefault(); goToPage(1); }
    else if (e.key === 'End') { e.preventDefault(); goToPage(TOTAL); }
    else if (e.key.toLowerCase() === 'd') toggleSpread();
    else if (e.key.toLowerCase() === 'b') toggleStoryBook();
    else if (e.key.toLowerCase() === 's') toggleScript();
    else if (e.key.toLowerCase() === 'k') openClueNotebook();
    else if (e.key.toLowerCase() === 'g') { renderGrid(); gridDialog.showModal(); }
    else if (e.key.toLowerCase() === 'c') openDrawer();
    else if (e.key.toLowerCase() === 'm') $('btn-audio').click();
  });

  // Initial touch swipe support on the comic stage
  let touchX = null;
  viewport.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  viewport.addEventListener('touchend', (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 52) {
      if (dx < 0) nextPage(); else prevPage();
    }
  }, { passive: true });

  // Initial render
  renderCurrentView();
})();
