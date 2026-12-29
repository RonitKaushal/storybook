/* =====================================================================
   PRETLOK — Continuous Scroll iPhone-First Story Book Reader
   No Next/Prev buttons. Saves reading scroll position automatically.
   ===================================================================== */
(function () {
  const pages = (window.PRETLOK_NOVEL || []).sort((a, b) => a.page - b.page);
  const chapters = window.PRETLOK_BOOK_CHAPTERS || [];
  const wrap = document.getElementById('story-wrap');
  const progressFill = document.getElementById('progress-fill');
  const tocList = document.getElementById('toc-list');

  const state = {
    theme: 'dark',
    size: 21
  };

  try {
    state.theme = localStorage.getItem('pretlok_cont_theme') || 'dark';
    state.size = Number(localStorage.getItem('pretlok_cont_size') || (window.innerWidth >= 768 ? '22' : '21'));
  } catch {}

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function applyPrefs() {
    document.documentElement.dataset.theme = state.theme;
    document.documentElement.style.setProperty('--book-size', `${state.size}px`);
    document.getElementById('size-val').textContent = `${state.size}px`;
    document.querySelectorAll('[data-theme-set]').forEach((b) => {
      b.classList.toggle('active', b.dataset.themeSet === state.theme);
    });
    try {
      localStorage.setItem('pretlok_cont_theme', state.theme);
      localStorage.setItem('pretlok_cont_size', String(state.size));
    } catch {}
  }

  // Render entire 200-page story continuously in one smooth scroll!
  const chunks = [];
  pages.forEach((pg) => {
    if (pg.kind === 'cover') {
      chunks.push(`<section class="sb-cover" id="ch-intro">
        <p class="sb-cover-kicker">A Hinglish Horror-Comedy Story Book</p>
        <h1>PRETLOK</h1>
        <p class="sb-cover-sub">The Seven Realms of the Dead</p>
        <img src="assets/roman.jpg" alt="Pretlok" class="sb-cover-art" onerror="this.style.display='none'" />
        <p class="sb-cover-desc">Paanch dost. Saat ghost-world ilake. Ek smart plan… aur Harry. Simple Hinglish mein horror, comedy aur dosti.</p>
      </section>`);
      return;
    }

    const ch = chapters.find((c) => c.id === pg.chapter);
    if (pg.chapterStart && ch) {
      chunks.push(`<div class="sb-ch-head" id="ch-${ch.id}">
        <span>Chapter ${ch.num} • ${esc(ch.realm)}</span>
        <h2>${esc(ch.title)}</h2>
      </div>`);
    } else if (pg.page > 2) {
      chunks.push(`<div class="sb-pg-mark" id="p-${pg.page}">· ${pg.page} ·</div>`);
    }

    if (pg.heading) {
      chunks.push(`<h3 class="sb-heading">${esc(pg.heading)}</h3>`);
    }

    if (pg.portraits && pg.portraits.length) {
      chunks.push(`<div class="sb-portraits">` + pg.portraits.map((p) => `
        <div class="sb-portrait">
          <img src="${esc(p.src)}" alt="${esc(p.name)}" onerror="this.parentElement.style.display='none'" />
          <span>${esc(p.name)}</span>
        </div>`).join('') + `</div>`);
    }

    let firstP = Boolean(pg.chapterStart);
    (pg.blocks || []).forEach((b) => {
      if (b.p) {
        chunks.push(`<p class="sb-p${firstP ? ' dropcap' : ''}">${esc(b.p)}</p>`);
        firstP = false;
      } else if (b.d) {
        const tone = b.tone ? ` <em>(${esc(b.tone)})</em>` : '';
        chunks.push(`<p class="sb-d"><span class="sb-who">${esc(b.who)}${tone}</span>“${esc(b.d)}”</p>`);
      } else if (b.sfx) {
        chunks.push(`<p class="sb-sfx">— ${esc(b.sfx)} —</p>`);
      } else if (b.note) {
        chunks.push(`<div class="sb-note"><strong>${esc(b.title || 'NOTE')}:</strong> ${esc(b.note)}</div>`);
      }
    });

    if (pg.clueId) {
      const clue = (window.PRETLOK_NOVEL_CLUES || []).find((c) => c.id === pg.clueId);
      if (clue) {
        chunks.push(`<div class="sb-note"><strong>★ ${esc(clue.title)}:</strong> ${esc(clue.detail)}</div>`);
      }
    }
  });

  wrap.innerHTML = chunks.join('');

  // Populate Chapters Drawer
  tocList.innerHTML = chapters.map((ch) => `
    <li><button type="button" data-jump="ch-${ch.id}">
      <span>${ch.num === '00' ? '' : `${ch.num}. `}${esc(ch.title)}</span>
      <span>Ch ${ch.num}</span>
    </button></li>`).join('');

  const chDlg = document.getElementById('chapter-drawer');
  const aaDlg = document.getElementById('aa-sheet');

  document.getElementById('btn-toc').addEventListener('click', () => chDlg.showModal());
  document.getElementById('btn-aa').addEventListener('click', () => aaDlg.showModal());

  tocList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-jump]');
    if (!btn) return;
    chDlg.close();
    const target = document.getElementById(btn.dataset.jump);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.querySelectorAll('[data-theme-set]').forEach((b) => {
    b.addEventListener('click', () => { state.theme = b.dataset.themeSet; applyPrefs(); });
  });
  document.getElementById('font-dec').addEventListener('click', () => {
    state.size = Math.max(17, state.size - 1);
    applyPrefs();
  });
  document.getElementById('font-inc').addEventListener('click', () => {
    state.size = Math.min(30, state.size + 1);
    applyPrefs();
  });

  // Fallback light-dismiss for Safari
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const out = (e, d) => {
      const r = d.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    [chDlg, aaDlg].forEach((d) => {
      let down = false;
      d.addEventListener('pointerdown', (e) => { down = out(e, d); });
      d.addEventListener('pointerup', (e) => { if (down && out(e, d)) d.close(); });
    });
  }

  // Smooth reading progress bar + save scroll position for iPhone resume
  let saveTimer = null;
  function updateProgress() {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    progressFill.style.width = `${pct.toFixed(1)}%`;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem('pretlok_cont_scroll', String(window.scrollY)); } catch {}
    }, 250);
  }
  window.addEventListener('scroll', updateProgress, { passive: true });

  // Restore last scroll position on reopen
  applyPrefs();
  try {
    const savedY = Number(localStorage.getItem('pretlok_cont_scroll') || '0');
    if (savedY > 100) {
      requestAnimationFrame(() => window.scrollTo({ top: savedY, behavior: 'auto' }));
    }
  } catch {}
  updateProgress();
})();
