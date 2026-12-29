/* =====================================================================
   PRETLOK — Dark Goth Anime Comic Page & Hinglish Script Renderer
   Seamlessly renders generated anime character images + SVG scenes!
   ===================================================================== */
(function () {
  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderBubble(b) {
    const type = b.type || 'speech';
    const cls = ['bubble'];
    if (type !== 'speech') cls.push(type);
    if (b.tail) cls.push('tail-' + b.tail);
    const left = b.x != null ? b.x : 50;
    const top = b.y != null ? b.y : 12;
    const showSpeaker = b.who && type !== 'shout' && type !== 'sfx';
    return `<div class="${cls.join(' ')}" style="left:${left}%;top:${top}%;">
      ${showSpeaker ? `<span class="speaker-tag">${esc(b.who)}</span>` : ''}
      ${esc(b.text)}
    </div>`;
  }

  function getPortraitSrc(id) {
    const map = {
      roman: 'assets/roman.jpg',
      nancy: 'assets/nancy.jpg',
      harry: 'assets/harry.jpg',
      rashmika: 'assets/rashmika.jpg',
      kabir: 'assets/kabir.jpg',
      vetaal: 'assets/vetaal.jpg',
      chudail: 'assets/chudail.jpg',
      twist: 'assets/twist.jpg',
      cover: 'assets/cover.jpg'
    };
    return map[id] || null;
  }

  function renderInfoBody(pg) {
    if (pg.type === 'info-intro') {
      return `<div class="info-page">
        <h2>${esc(pg.title)}</h2>
        ${(pg.blocks || []).map((b) => `
          <div class="info-card">
            <h3>${esc(b.heading)}</h3>
            <p style="margin:2px 0 0">${esc(b.body)}</p>
          </div>
        `).join('')}
        <div class="panel" style="flex:1;min-height:110px;">${window.PretlokSVG.renderHeroArt('map')}</div>
      </div>`;
    }

    if (pg.type === 'cast-sheet') {
      const cast = (window.PRETLOK_CAST || []).filter((c) => pg.castIds.includes(c.id));
      return `<div class="info-page">
        <h2>${esc(pg.title)}</h2>
        <div class="dossier-grid">
          ${cast.map((c) => {
            const imgSrc = getPortraitSrc(c.id);
            const fallbackSvg = encodeURIComponent(window.PretlokSVG.renderPortrait(c.id, '#120f1c'));
            return `
            <div class="dossier-row">
              <div class="portrait-wrap">
                ${imgSrc
                  ? `<img src="${imgSrc}" alt="${esc(c.name)} dark goth anime portrait" onerror="this.onerror=null;this.src='data:image/svg+xml,${fallbackSvg}'" />`
                  : window.PretlokSVG.renderPortrait(c.id, '#120f1c')}
              </div>
              <div class="dossier-meta">
                <h3>${esc(c.name)} <span style="font-size:0.74em;color:#ff8c96;">— ${esc(c.role)}</span></h3>
                <div class="trait-tags">${c.traits.map((t) => `<span class="trait-tag">${esc(t)}</span>`).join('')}</div>
                <p style="margin:3px 0">${esc(c.bio)}</p>
                <p style="margin:2px 0 0;font-style:italic;color:#ffcf66;">${esc(c.quote)}</p>
              </div>
            </div>`;
          }).join('')}
          ${pg.showMap ? `<div class="panel" style="min-height:105px;">${window.PretlokSVG.renderHeroArt('map')}</div>` : ''}
        </div>
      </div>`;
    }

    if (pg.type === 'clue-replay') {
      return `<div class="info-page">
        <h2>Paanchon Clues Mil Gaye Kya?</h2>
        <p style="margin:0;font-size:clamp(0.46rem,1.02vh,0.68rem);color:#cfc6df;">Twist toh shuru se hi saamne tha — ye pages dobara khol ke check karo!</p>
        <div class="dossier-grid">
          ${(window.PRETLOK_CLUES || []).map((c) => `
            <div class="info-card" style="border-left:4px solid #ff4757;">
              <h3>Page ${c.page}: ${esc(c.title)}</h3>
              <p style="margin:2px 0 0">${esc(c.detail)}</p>
            </div>
          `).join('')}
        </div>
      </div>`;
    }

    return '';
  }

  function renderPanelVisual(panel, uniqueKey) {
    // If panel specifies a generated anime artwork image, display it with crisp dark-goth framing + graceful SVG fallback!
    if (panel.img) {
      const alt = esc(panel.action || panel.alt || 'Dark goth anime panel');
      const pos = panel.imgPos || 'center 18%';
      const fallbackCfg = panel.img.includes('cover')
        ? { hero: 'cover' }
        : { env: panel.env || 'haveli', zoom: 'wide', chars: panel.chars || [] };
      const fallbackSvg = encodeURIComponent(window.PretlokSVG.renderPanelSVG(fallbackCfg, uniqueKey));
      return `<img src="${esc(panel.img)}" alt="${alt}" class="panel-art" style="object-position:${pos};" loading="lazy" onerror="this.onerror=null;this.src='data:image/svg+xml,${fallbackSvg}'" />`;
    }
    return window.PretlokSVG.renderPanelSVG(panel, uniqueKey);
  }

  function renderComicPage(pg, animClass) {
    const ch = (window.PRETLOK_CHAPTERS || []).find((c) => c.id === pg.chapter);
    const isBleed = Boolean(pg.fullBleed);
    const pageAccent = ch?.color || '#ff4757';

    const pageEl = document.createElement('article');
    pageEl.className = `comic-page${isBleed ? ' full-bleed' : ''}${animClass ? ' ' + animClass : ''}`;
    pageEl.style.setProperty('--page-accent', pageAccent);
    pageEl.dataset.page = String(pg.page);
    pageEl.setAttribute('aria-label', `Page ${pg.page}: ${pg.title}`);

    let inner = '';
    if (!isBleed) {
      inner += `<header class="page-header">
        <span class="chapter-pill">${ch ? `CH ${ch.num}` : 'PRETLOK'}</span>
        <span>${esc(pg.title)}</span>
      </header>`;
    }

    if (pg.type) {
      inner += renderInfoBody(pg);
    } else {
      const layout = pg.layout || 'splash';
      const panels = pg.panels || [];
      inner += `<div class="panel-grid layout-${layout}">`;
      panels.forEach((panel, idx) => {
        const key = `p${pg.page}_${idx}`;
        const visualMarkup = renderPanelVisual(panel, key);
        const bubbles = (panel.say || []).map(renderBubble).join('');
        const sfx = panel.sfx
          ? `<div class="bubble sfx-bubble ${esc(panel.sfx.color || '')}" style="left:${panel.sfx.x ?? 50}%;top:${panel.sfx.y ?? 20}%;">${esc(panel.sfx.text)}</div>`
          : '';
        const narrTone = pg.env === 'twist' ? 'blood' : ['pishach', 'yakshini'].includes(pg.env) ? 'jade' : '';
        const narr = panel.narr
          ? `<div class="caption-box ${narrTone} ${layout === 'splash' && !panel.say ? 'pos-bl' : ''}">${esc(panel.narr)}</div>`
          : '';
        const coverOverlay = panel.coverOverlay ? `
          <div class="cover-overlay">
            <div class="cover-title-lockup">
              <h1>PRETLOK</h1>
              <p>THE SEVEN REALMS OF THE DEAD</p>
            </div>
            <div class="cover-footer-tag">
              <strong>50-PAGE DARK GOTH ANIME • HINGLISH EDITION</strong>
              <span>5 DOST • 7 DUNIYA • 1 KHATARNAAK DARWAZA</span>
            </div>
          </div>` : '';
        inner += `<div class="panel${isBleed ? ' no-border' : ''}${panel.img ? ' art-vig' : ''}">
          ${visualMarkup}
          ${narr}
          <div class="bubble-layer">${bubbles}${sfx}</div>
          ${coverOverlay}
        </div>`;
      });
      inner += `</div>`;
    }

    if (!isBleed) {
      inner += `<footer class="page-footer">
        <span>${esc(pg.realm || '')}</span>
        ${pg.clueId ? `<span class="clue-star">★ Clue Mila!</span>` : ''}
        <span class="page-num-badge">${pg.page}</span>
      </footer>`;
    }

    pageEl.innerHTML = inner;
    return pageEl;
  }

  function renderScriptHTML(pages) {
    return pages.map((pg) => {
      const ch = (window.PRETLOK_CHAPTERS || []).find((c) => c.id === pg.chapter);
      let html = `<section class="script-page-block">
        <h3>Page ${pg.page} — ${esc(pg.title)}</h3>
        <div class="script-env"><strong>${ch ? `CH ${ch.num}: ${esc(ch.title)}` : ''}</strong> • ${esc(pg.scene || pg.realm || '')}</div>`;
      if (pg.type === 'cast-sheet') {
        (window.PRETLOK_CAST || []).filter((c) => pg.castIds.includes(c.id)).forEach((c) => {
          html += `<div class="script-line"><b>${esc(c.name)} (${esc(c.role)}):</b> ${esc(c.bio)} <em>${esc(c.quote)}</em></div>`;
        });
      } else if (pg.type === 'clue-replay') {
        (window.PRETLOK_CLUES || []).forEach((c) => {
          html += `<div class="script-line"><b>Page ${c.page} — ${esc(c.title)}:</b> ${esc(c.detail)}</div>`;
        });
      } else {
        (pg.panels || []).forEach((panel, i) => {
          html += `<div class="script-panel-entry">
            <strong class="panel-label">Panel ${i + 1}${panel.img ? ' (Anime Art)' : ''}</strong>
            <div>${esc(panel.action || '')}</div>
            ${panel.narr ? `<div class="script-line script-narr">NARRATION: ${esc(panel.narr)}</div>` : ''}
            ${panel.sfx ? `<div class="script-line script-sfx">SFX: ${esc(panel.sfx.text)}</div>` : ''}
            ${(panel.say || []).map((b) => `<div class="script-line"><b>${esc((b.who || 'VOICE').toUpperCase())}${b.type && b.type !== 'speech' ? ` (${esc(b.type)})` : ''}:</b> “${esc(b.text)}”</div>`).join('')}
          </div>`;
        });
      }
      html += `</section>`;
      return html;
    }).join('');
  }

  function buildFullScriptMarkdown() {
    const lines = [
      '# PRETLOK — The Seven Realms of the Dead (Hinglish Edition)',
      '*50-Page Dark Goth Anime Comic Book & Script*',
      '',
      '## Cast (Hamare 5 Dost)',
      ''
    ];
    (window.PRETLOK_CAST || []).forEach((c) => {
      lines.push(`- **${c.name}** (*${c.role}*): ${c.bio} ${c.quote}`);
    });
    lines.push('');

    (window.PRETLOK_CHAPTERS || []).forEach((ch) => {
      lines.push('---', '', `## Chapter ${ch.num}: ${ch.title} (Pages ${ch.start}–${ch.end})`, `*${ch.summary}*`, '');
      (window.PRETLOK_PAGES || []).filter((p) => p.chapter === ch.id).forEach((pg) => {
        lines.push(`### Page ${pg.page} — ${pg.title}`, `*${pg.scene || pg.realm || ''}*`, '');
        if (pg.panels) {
          pg.panels.forEach((panel, i) => {
            lines.push(`**Panel ${i + 1}:** ${panel.action || ''}`);
            if (panel.narr) lines.push(`> *NARRATION:* ${panel.narr}`);
            if (panel.sfx) lines.push(`> **SFX:** \`${panel.sfx.text}\``);
            (panel.say || []).forEach((b) => {
              lines.push(`- **${(b.who || 'VOICE').toUpperCase()}**: “${b.text}”`);
            });
            lines.push('');
          });
        } else if (pg.blocks) {
          pg.blocks.forEach((b) => lines.push(`**${b.heading}:** ${b.body}`, ''));
        }
      });
    });
    return lines.join('\n');
  }

  window.PretlokRenderer = { renderComicPage, renderScriptHTML, buildFullScriptMarkdown };
})();
