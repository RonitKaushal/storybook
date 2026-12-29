/* Front Matter — Pages 1 to 4 */
window.PRETLOK_CHAPTERS.push({
  id: 'front', num: '00', title: 'Cover & Cast', realm: 'Navapur, Gujarat',
  start: 1, end: 4, color: '#f5a623', summary: 'Title cover, folklore disclaimer, and meet the five friends.'
});

window.PRETLOK_PAGES.push(
  // Page 1 — Full-bleed Cover
  {
    page: 1, chapter: 'front', title: 'Cover — PRETLOK', realm: 'Navapur, Gujarat',
    env: 'haveli', layout: 'splash', fullBleed: true,
    scene: 'EXT. ABANDONED HAVELI GATE — AMAVASYA MIDNIGHT, 2027. Five friends stand before the glowing stone portal beneath an ancient Peepal tree.',
    panels: [{
      hero: 'cover',
      action: 'Full-page painted vector cover featuring Roman (with torch), Nancy (with notebook), Harry (panicking), Rashmika (awed), and Kabir (skeptical) standing beneath the Amavasya eclipse and ancient Peepal tree.'
    }]
  },
  // Page 2 — Credits & Folklore Disclaimer
  {
    page: 2, chapter: 'front', title: 'Folklore Note & Contents', realm: 'Navapur, Gujarat',
    env: 'home', type: 'info-intro',
    scene: 'Editorial frontispiece introducing the real Indian folklore inspiration behind PRETLOK.',
    blocks: [
      {
        heading: 'PRETLOK — The Seven Realms of the Dead',
        body: 'An original 200-page illustrated graphic novel & detailed script. Summer 2027. Navapur, Gujarat. Five college friends cross a forbidden threshold beneath a Peepal tree — and discover a parallel civilization where humans are the monsters.'
      },
      {
        heading: 'Folklore Inspiration vs. Fiction',
        body: 'PRETLOK draws from traditional South Asian beliefs people still tell around evening fires: tree-dwelling spirits in Peepal trees, backward-footed Chudails, Pishachas of cremation grounds, Yakshini forest guardians, Jinn made of smokeless fire (nar al-samum), learned Brahmarakshas, giant Khavis/Kabandha warriors, and riddle-loving Betaals. All seven realms, characters and story events are original fiction — not a verified paranormal report.'
      },
      {
        heading: 'How to Read This Edition',
        body: 'Flip with Arrow Keys (←/→), press D for Two-Page Spread, press S to open the full Detailed Comic Script side panel, press K for Nancy’s Spoiler-Safe Clue Notebook, and press M for ambient synthesized folklore soundscape.'
      }
    ],
    mapHero: true
  },
  // Page 3 — Cast Dossier Part 1 (Roman, Nancy, Harry)
  {
    page: 3, chapter: 'front', title: 'Meet the Friends (1/2)', realm: 'Navapur, Gujarat',
    env: 'home', type: 'cast-sheet', castIds: ['roman', 'nancy', 'harry'],
    scene: 'Character sheet introducing Roman (light brown skin, fearless ghost-lore nerd), Nancy (his logical sister), and Harry (the terrified hopeless romantic).'
  },
  // Page 4 — Cast Dossier Part 2 (Rashmika, Kabir + Map)
  {
    page: 4, chapter: 'front', title: 'Meet the Friends (2/2)', realm: 'Navapur, Gujarat',
    env: 'home', type: 'cast-sheet', castIds: ['rashmika', 'kabir'], showMap: true,
    scene: 'Character sheet introducing Rashmika (Nancy’s best friend, Harry’s crush), Kabir (the skeptical Muslim rationalist), and the Seven Realms map.'
  }
);
