/* Epilogue & Folklore Appendices — Pages 195 to 200 */
window.PRETLOK_CHAPTERS.push({
  id: 'epilogue', num: '11', title: 'Epilogue & Folklore Guide', realm: 'Appendices',
  start: 195, end: 200, color: '#c44dff', summary: 'Clue Replay “Did You Spot It?”, real Indian folklore field guide, glossary, and Book Two back cover.'
});

window.PRETLOK_PAGES.push(
  // Page 195 — Epilogue Morning After Note
  {
    page: 195, chapter: 'epilogue', title: 'After Sunrise — Epilogue', realm: 'Navapur, Gujarat',
    env: 'home', layout: '2h',
    scene: 'INT. DADI’S COURTYARD — ONE WEEK LATER. Preparations for rescuing the real Kabir.',
    panels: [
      { env: 'home', action: 'Roman, Nancy, Harry and Rashmika spread Nancy’s giant annotated Seven Realms map across the breakfast mat alongside brass compasses and salt jars.',
        chars: [{ id: 'roman', x: 100, y: 244, expr: 'grin' }, { id: 'nancy', x: 162, y: 244, expr: 'determined', prop: 'notebook' }, { id: 'rashmika', x: 224, y: 244, expr: 'determined' }, { id: 'harry', x: 286, y: 244, expr: 'happy', prop: 'samosa' }],
        narr: 'EPILOGUE • One week after sunrise, nobody talked about going back to college.' },
      { env: 'home', action: 'Dadi calmly sets a fresh carved iron key beside Nancy’s compass.',
        chars: [{ id: 'dadi', x: 200, y: 242, expr: 'determined' }],
        say: [{ who: 'Dadi', text: 'If you’re stubborn enough to walk into Pretlok twice... this time, I’m coming with you.', x: 50, y: 12, tail: 'd' }] }
    ]
  },
  // Page 196 — Did You Spot It? (Clue Replay!)
  {
    page: 196, chapter: 'epilogue', title: 'Did You Spot All 5 Clues?', realm: 'Clue Replay',
    env: 'twist', type: 'clue-replay',
    scene: 'A reader’s rewind summarizing all five subtle foreshadowing clues hidden across pages 22–144 before the Chapter 10 reveal.'
  },
  // Page 197 — Folklore Field Guide (1/2)
  {
    page: 197, chapter: 'epilogue', title: 'Folklore Field Guide (1/2)', realm: 'Real Folklore',
    env: 'brahma', type: 'folklore-sheet', folkloreSlice: [0, 5],
    scene: 'Cultural reference guide separating authentic Indian folktale beliefs from PRETLOK’s original fiction (Peepal, Amavasya, Chudail, Pishach, Yakshini).'
  },
  // Page 198 — Folklore Field Guide (2/2)
  {
    page: 198, chapter: 'epilogue', title: 'Folklore Field Guide (2/2)', realm: 'Real Folklore',
    env: 'brahma', type: 'folklore-sheet', folkloreSlice: [5, 9],
    scene: 'Cultural reference guide covering Islamic/South Asian Jinn, Brahmarakshas, Khavis & Kabandha, and Betaal.'
  },
  // Page 199 — Glossary & Script Notes
  {
    page: 199, chapter: 'epilogue', title: 'Glossary & Creator Notes', realm: 'Appendices',
    env: 'village', type: 'glossary-sheet',
    scene: 'Translation glossary of Hindi/Gujarati phrases and technical notes for this 200-page SVG comic edition.'
  },
  // Page 200 — Full-Bleed Back Cover
  {
    page: 200, chapter: 'epilogue', title: 'Back Cover — Book Two Tease', realm: 'Book Two',
    env: 'twist', layout: 'splash', fullBleed: true,
    scene: 'Back cover teasing Book Two: PRETLOK — The Second Doorway.',
    panels: [{
      hero: 'back-cover',
      action: 'Full-page back cover with glowing Peepal-leaf crest, tagline “Four friends came home at sunrise. The real Kabir is still inside the tree.” and Book Two title.'
    }]
  }
);
