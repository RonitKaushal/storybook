/* =====================================================================
   PRETLOK — Story Book Mode Renderer (Pure Novel Style — No Comic Panels)
   Formats the full Hinglish story into clean paragraphs & dialogues.
   ===================================================================== */
(function () {
  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatChapter(ch, pages) {
    const chPages = pages.filter((p) => p.chapter === ch.id);
    if (ch.id === 'front') {
      const cast = window.PRETLOK_CAST || [];
      return `<section class="sb-chapter" id="sb-${ch.id}">
        <div class="sb-chapter-head">
          <span class="sb-ch-num">Intro • Pages ${ch.start}–${ch.end}</span>
          <h2>PRETLOK — The Seven Realms of the Dead</h2>
          <p class="sb-ch-sub">Easy Hinglish Story Book Edition • 5 Dost, 7 Duniya, 1 Khatarnaak Darwaza</p>
        </div>
        <p class="sb-para sb-first">2027 ki garmi ki chhuttiyan thi. Paanch bachpan ke dost — Roman, Nancy, Harry, Rashmika aur Kabir — Gujarat ke ek purane gaon Navapur ghoomne aaye the. Kisi ne nahi socha tha ki Dadi ki ek purani kahani aur Amavasya ki ek kaali raat unki poori zindagi badal degi.</p>
        <p class="sb-para">Ye kahani asli Indian folklore beliefs se inspired hai — Peepal ke ped, Chudail ke ulte pair, Pishach, Yakshini, Jinn, Brahmarakshas, Khavis aur Betaal. Par isme koi hard words nahi — bilkul aasaan rozmarra ki Hinglish hai.</p>
        <div class="sb-scene-break">✦ ✦ ✦</div>
        ${cast.map((c) => `
          <p class="sb-para"><strong>${esc(c.name)}</strong> (${esc(c.role)}) — ${esc(c.bio)}</p>
          <p class="sb-dialogue"><span class="sb-speaker">${esc(c.name)}:</span>${esc(c.quote.replace(/^[“"]|[”"]$/g, ''))}</p>
        `).join('')}
      </section>`;
    }

    let firstParaUsed = false;
    let html = `<section class="sb-chapter" id="sb-${ch.id}">
      <div class="sb-chapter-head">
        <span class="sb-ch-num">Chapter ${ch.num} • ${esc(ch.realm)}</span>
        <h2>${esc(ch.title)}</h2>
        <p class="sb-ch-sub">${esc(ch.summary)}</p>
      </div>`;

    chPages.forEach((pg, pIdx) => {
      if (pIdx > 0 && pg.env !== chPages[pIdx - 1].env) {
        html += `<div class="sb-scene-break">• • •</div>`;
      }

      if (pg.type === 'clue-replay') {
        html += `<p class="sb-para">Sab kuch khatam hone ke baad jab chaaron doston ne peeche mud kar dekha, tab unhe ehsaas hua ki sach toh poore safar mein unki aankhon ke saamne hi tha:</p>`;
        (window.PRETLOK_CLUES || []).forEach((c) => {
          html += `<div class="sb-clue-note"><strong>Page ${c.page} — ${esc(c.title)}:</strong> ${esc(c.detail)}</div>`;
        });
        return;
      }

      (pg.panels || []).forEach((panel) => {
        if (panel.narr) {
          html += `<p class="sb-para${!firstParaUsed ? ' sb-first' : ''}">${esc(panel.narr)}</p>`;
          firstParaUsed = true;
        } else if (panel.action && !panel.action.startsWith('Full-bleed') && !panel.action.startsWith('Dark goth anime cover')) {
          // Clean story narration from panel action (strip technical "Splash:" / "Close-up of" words)
          const clean = panel.action
            .replace(/^(Splash view of |Splash:|Close-up of |Close-up: |Flashback:\s*)/i, '')
            .replace(/\s*\(no text.*?\)/gi, '')
            .trim();
          if (clean.length > 10) {
            html += `<p class="sb-para${!firstParaUsed ? ' sb-first' : ''}">${esc(clean)}</p>`;
            firstParaUsed = true;
          }
        }

        if (panel.sfx && panel.sfx.text) {
          html += `<p class="sb-sound">* ${esc(panel.sfx.text)} *</p>`;
        }

        (panel.say || []).forEach((b) => {
          const line = String(b.text || '').replace(/^[“"]|[”"]$/g, '');
          const tone = b.type === 'thought' ? ' <em>(mann mein)</em>' : b.type === 'whisper' ? ' <em>(dheere se)</em>' : b.type === 'shout' ? ' <em>(chillate hue)</em>' : '';
          html += `<p class="sb-dialogue"><span class="sb-speaker">${esc(b.who || 'Awaaz')}${tone}:</span>“${esc(line)}”</p>`;
        });
      });

      if (pg.clueId) {
        const clue = (window.PRETLOK_CLUES || []).find((c) => c.id === pg.clueId);
        if (clue) {
          html += `<div class="sb-clue-note"><strong>★ Mystery Clue (${esc(clue.title)}):</strong> ${esc(clue.detail)}</div>`;
        }
      }
    });

    html += `</section>`;
    return html;
  }

  function renderStoryBook(container, chapterId, fullBook) {
    const chapters = window.PRETLOK_CHAPTERS || [];
    const pages = window.PRETLOK_PAGES || [];
    if (fullBook) {
      container.innerHTML = chapters.map((ch) => formatChapter(ch, pages)).join('');
      return;
    }
    const idx = Math.max(0, chapters.findIndex((c) => c.id === chapterId));
    const ch = chapters[idx];
    const prev = chapters[idx - 1];
    const next = chapters[idx + 1];
    container.innerHTML = formatChapter(ch, pages) + `
      <div class="sb-nav-footer">
        ${prev ? `<button type="button" class="pill-btn" data-sb-ch="${prev.id}">← Ch ${prev.num}: ${esc(prev.title)}</button>` : `<span></span>`}
        ${next ? `<button type="button" class="pill-btn primary" data-sb-ch="${next.id}">Ch ${next.num}: ${esc(next.title)} →</button>` : `<span></span>`}
      </div>`;
  }

  window.PretlokStoryBook = { renderStoryBook };
})();
