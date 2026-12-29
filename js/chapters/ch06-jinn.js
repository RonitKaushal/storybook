/* Chapter 6 — Realm IV: The Jinn Kingdom (Pages 97–114) */
(function () {
  window.PRETLOK_CHAPTERS.push({
    id: 'ch6', num: '06', title: 'Realm IV — The Jinn Kingdom', realm: 'Jinn Kingdom',
    start: 97, end: 114, color: '#2ee6d6', summary: 'The Brass Palace courtroom, Clue #3 at the silver threshold, Nancy’s dazzling legal defense, and a gift of flame.'
  });

  const ch = 'ch6', r = 'Realm IV: Jinn Kingdom';
  const P = [
    { page: 97, title: 'Chapter 6 Splash — Court of Smokeless Fire', env: 'jinn', layout: 'splash',
      scene: 'INT. HALL OF BRASS DOMES — NIGHT. Enormous sandstone arches glow with cyan and amber flame.',
      panels: [{ env: 'jinn', zoom: 'wide',
        action: 'The Jinn Qazi rises atop a floating hammered-brass dais while dozens of blue-flamed oil lamps orbit silently.',
        chars: [{ id: 'jinn', x: 200, y: 208, expr: 'neutral' }, { id: 'roman', x: 100, y: 252, expr: 'shock' }, { id: 'nancy', x: 162, y: 252, expr: 'determined' }, { id: 'rashmika', x: 238, y: 252, expr: 'neutral' }, { id: 'harry', x: 300, y: 254, expr: 'scared' }],
        narr: 'CHAPTER 6: REALM IV — THE JINN KINGDOM • Created from smokeless fire. Bound by promises older than steel.'
      }]
    },
    { page: 98, title: 'The Charge: Smuggling Warmth', env: 'jinn', layout: '3top',
      scene: 'INT. COURT OF BRASS DOMES — NIGHT. The Jinn Captain reads loudly from a floating golden scroll.',
      panels: [
        { env: 'jinn', action: 'The Captain unrolls a crackling ribbon of parchment beside the throne.',
          chars: [{ id: 'jinn', x: 200, y: 236, expr: 'angry' }],
          say: [{ who: 'Captain', text: 'Your Honor! These trespassers crossed four realms smuggling living heartbeats and stolen salt!', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'jinn', action: 'Roman waves innocently holding up his tiny cloth salt pouch.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin', prop: 'salt' }],
          say: [{ who: 'Roman', text: 'Hey, technically Vetaal Kaka gifted it! Free sample!', x: 50, y: 14, tail: 'd' }] },
        { env: 'jinn', action: 'The Qazi silences the chamber with a gentle snap — flame dimming across every wall.',
          chars: [{ id: 'jinn', x: 200, y: 230, expr: 'skeptical' }],
          say: [{ who: 'Qazi', text: 'Silence. Humans are forbidden beneath the Brass Domes unless proven innocent of malice.', x: 50, y: 12, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 99, title: 'Nancy Takes the Floor', env: 'jinn', layout: '4grid',
      scene: 'INT. COURTROOM — NIGHT. Nancy steps squarely onto the mosaic floor and flips open her notebook.',
      panels: [
        { env: 'jinn', action: 'Nancy adjusts her round glasses sharply — total lawyer energy!',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined', prop: 'notebook' }],
          say: [{ who: 'Nancy', text: 'Your Honor, check the Pact of Suleiman. What separates a trespasser from a shipwrecked traveler?', x: 50, y: 12, tail: 'd' }] },
        { env: 'jinn', action: 'The Jinn Qazi raises one fiery eyebrow, genuinely intrigued.',
          chars: [{ id: 'jinn', x: 200, y: 234, expr: 'shock' }],
          say: [{ who: 'Qazi', text: 'Intent. A thief seeks treasure; a traveler seeks home.', x: 50, y: 14, tail: 'd', type: 'ghost' }] },
        { env: 'jinn', action: 'Nancy points directly at their empty dusty backpacks and Harry’s crushed Parle-G wrapper.',
          chars: [{ id: 'nancy', x: 150, y: 244, expr: 'smirk', pose: 'point' }, { id: 'harry', x: 255, y: 246, expr: 'blush' }],
          say: [{ who: 'Nancy', text: 'We refused Chudail paan, escaped without harming a Pishach, paid the Yakshini truth, and have ZERO stolen gold!', x: 48, y: 12, tail: 'dl' }] },
        { env: 'jinn', action: 'Harry lifts his biscuit packet solemnly as “Exhibit A.”',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'determined' }],
          say: [{ who: 'Harry', text: 'Also I still owe twenty rupees for the dragon samosa!', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 100, title: 'The Qazi’s Test', env: 'jinn', layout: '2h',
      scene: 'INT. COURTROOM — NIGHT. The Qazi nods thoughtfully, then points toward the inlaid silver floor ring.',
      panels: [
        { env: 'jinn', action: 'Golden calligraphy flares across the central silver circle.',
          chars: [{ id: 'jinn', x: 200, y: 232, expr: 'neutral' }],
          say: [{ who: 'Qazi', text: 'Words can be polished, mortal girl. Step across the Silver Seal of Peace — ALL five of you. No deceitful spirit can cross it unburned.', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'jinn', action: 'Roman, Nancy, Rashmika and Harry walk right onto the glowing silver floor unharmed!',
          chars: [{ id: 'roman', x: 108, y: 246, expr: 'grin' }, { id: 'nancy', x: 170, y: 246, expr: 'smirk' }, { id: 'rashmika', x: 232, y: 246, expr: 'happy' }, { id: 'harry', x: 294, y: 246, expr: 'happy' }],
          sfx: { text: 'HUMMM... PURE!', x: 50, y: 16, color: 'cyan' } }
      ]
    },
    { page: 101, title: 'The Brass Threshold', env: 'jinn', layout: '3bot', clueId: 'clue-3',
      scene: 'INT. COURTROOM — NIGHT. Now only one person hasn’t crossed the glowing silver mosaic.',
      panels: [
        { env: 'jinn', action: '“Kabir” stops ONE inch outside the glowing silver circle, suddenly crouching to tie his spotless boot!',
          chars: [{ id: 'kabir', x: 200, y: 248, expr: 'neutral' }],
          narr: 'CLUE #3 — Nobody noticed why he skirted around the edge...' },
        { env: 'jinn', zoom: 'closeup', action: 'Close-up on the polished brass floor reflecting “Kabir’s” face — his reflection blinks a FULL half-second late!',
          chars: [{ id: 'kabir', x: 200, y: 246, expr: 'smirk' }],
          say: [{ who: 'Kabir', text: 'Boot lace jammed! Don’t wait up — besides, the Qazi already saw four clean hearts!', x: 50, y: 12, tail: 'd' }] },
        { env: 'jinn', action: 'The Qazi nods, distracted by the four glowing souls already standing inside the seal — smiling warmly.',
          chars: [{ id: 'jinn', x: 200, y: 234, expr: 'happy' }],
          say: [{ who: 'Qazi', text: 'Case dismissed! Under the Law of Honor, I grant you safe passage — and ONE small lamp of fire!', x: 50, y: 12, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 102, title: 'The Lamp of Smokeless Fire', env: 'jinn', layout: '4grid',
      scene: 'INT. COURTROOM — NIGHT. A priceless artifact changes hands.',
      panels: [
        { env: 'jinn', action: 'A tiny brass oil lamp floating over blue-gold flame descends gently toward Harry’s trembling hands.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'shock', prop: 'lamp' }],
          say: [{ who: 'Qazi', text: 'For the boy who paid honestly for a samosa — carry this flame. Throw it once when darkness corners you.', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'jinn', action: 'Harry beams cradling the little lamp like a newborn puppy.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'grin', prop: 'lamp' }],
          say: [{ who: 'Harry', text: 'I’ll name him Lampu! Rashmika, look — I have magic fire!', x: 50, y: 14, tail: 'd' }] },
        { env: 'jinn', action: 'Rashmika smiles warmly touching his shoulder.',
          chars: [{ id: 'rashmika', x: 150, y: 244, expr: 'happy' }, { id: 'harry', x: 255, y: 246, expr: 'blush', prop: 'lamp' }],
          say: [{ who: 'Rashmika', text: 'Take good care of it, Harry. I have a feeling we’ll need it.', x: 44, y: 12, tail: 'dl' }] },
        { env: 'jinn', action: 'Roman bows dramatically like a Bollywood hero to the Qazi.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin' }],
          say: [{ who: 'Roman', text: 'Shukriya, Your Honor! Best courtroom in the afterlife!', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 103, title: 'A Rival Arrives!', env: 'jinn', layout: '3top',
      scene: 'INT. COURTROOM DOORS — NIGHT. BOOM! The palace doors fly open as a red-cloaked bounty hunter barges in!',
      panels: [
        { env: 'jinn', fx: 'speed', action: 'An angry rogue Ifrit (fire hunter) storms past the guards pointing straight at the friends!',
          chars: [{ id: 'jinn', x: 145, y: 234, expr: 'evil' }, { id: 'roman', x: 255, y: 244, expr: 'shock' }],
          sfx: { text: 'BOOOM!!', x: 50, y: 20, color: 'red' },
          say: [{ who: 'Ifrit', text: 'Qazi! Half of Pretlok is offering a mountain of brass for those living bodies!', x: 46, y: 12, tail: 'dl', type: 'shout' }] },
        { env: 'jinn', action: 'The Qazi rises towering twice his height — eyes blazing pure cyan fury!',
          chars: [{ id: 'jinn', x: 200, y: 224, expr: 'angry' }],
          say: [{ who: 'Qazi', text: 'They hold MY decree of hospitality! Harm them inside my city and answer to MY fire!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'jinn', action: 'Guards point swiftly to a spinning brass arch behind the throne.',
          chars: [{ id: 'nancy', x: 150, y: 244, expr: 'determined' }, { id: 'roman', x: 250, y: 244, expr: 'grin' }],
          say: [{ who: 'Captain', text: 'Quickly! Through the Brass Mirage Tunnel — straight to Realm V!', x: 50, y: 12, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 104, title: 'The Mirage Chase', env: 'jinn', layout: '2h',
      scene: 'INT. BRASS MIRAGE TUNNEL — NIGHT. Infinite golden mirrors reflect hundreds of running friends!',
      panels: [
        { env: 'jinn', fx: 'speed', action: 'Roman, Nancy, Rashmika and Harry sprint down a dazzling corridor of angled brass mirrors as blue fire blasts behind them!',
          chars: [{ id: 'roman', x: 88, y: 246, expr: 'determined', pose: 'run' }, { id: 'nancy', x: 154, y: 246, expr: 'determined', pose: 'run' }, { id: 'rashmika', x: 220, y: 246, expr: 'scared', pose: 'run' }, { id: 'harry', x: 286, y: 246, expr: 'scream', pose: 'run', prop: 'lamp' }],
          sfx: { text: 'WHOOOSH! FZZT!', x: 50, y: 18, color: 'cyan' } },
        { env: 'jinn', action: 'Nancy spots the rogue Ifrit gaining fast through the reflective haze.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'angry', pose: 'run' }],
          say: [{ who: 'Nancy', text: 'Wait — his reflection shows heat haze! Aim the flashlight straight into Mirror Four to blind him!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 105, title: 'Flashbang Geometry!', env: 'jinn', layout: '3stack',
      scene: 'INT. MIRAGE TUNNEL — NIGHT. Science bounces light around magic.',
      panels: [
        { env: 'jinn', action: 'Roman pulls his bright LED torch and aims it squarely at an angled brass plate!',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin', prop: 'torch' }],
          say: [{ who: 'Roman', text: 'Physics class finally pays off!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'jinn', fg: 'flash', fx: 'speed', action: 'BLINDING WHITE-GOLD RICOCHET bounces across six mirrors straight into the Ifrit’s face!',
          sfx: { text: 'ZAAAP!! BLINDED!!', x: 50, y: 38, color: 'yellow' } },
        { env: 'jinn', action: 'The friends crash laughing through the far wooden exit door — landing softly on mossy stone steps stacked with ancient scrolls!',
          chars: [{ id: 'roman', x: 108, y: 248, expr: 'laugh' }, { id: 'nancy', x: 175, y: 248, expr: 'happy' }, { id: 'harry', x: 242, y: 248, expr: 'dizzy', prop: 'lamp' }, { id: 'rashmika', x: 306, y: 248, expr: 'happy' }],
          sfx: { text: 'THUMP!', x: 50, y: 18, color: 'white' } }
      ]
    },
    { page: 106, title: 'Silence of Parchment', env: 'brahma', layout: '2v',
      scene: 'INT. UPPER GALLERY — NIGHT. The desert wind vanishes completely, replaced by dry paper dust and ink.',
      panels: [
        { env: 'brahma', zoom: 'wide', action: 'Tall walnut bookshelves vanish upward into shadows while palm-leaf manuscripts drift gently like fish.',
          narr: 'Realm V smelled like rainy wooden trunks, sandalwood ink, and ten thousand forgotten exams.' },
        { env: 'brahma', action: 'Harry shivers clutching Lampu tightly.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'scared', prop: 'lamp' }],
          say: [{ who: 'Harry', text: 'A library? Even in the afterlife I can’t escape homework?!', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 107, title: '“Shhh!”', env: 'brahma', layout: '3top',
      scene: 'INT. STEPWELL LIBRARY — NIGHT. Echoes snap back dangerously sharp.',
      panels: [
        { env: 'brahma', action: 'Floating scrolls freeze mid-air the instant Harry speaks too loud!',
          sfx: { text: 'SHHHHHHHH!!', x: 50, y: 38, color: 'cyan' },
          narr: 'Every shelf whispered back like angry teachers.' },
        { env: 'brahma', action: 'Roman clamps both hands over Harry’s mouth wide-eyed.',
          chars: [{ id: 'roman', x: 150, y: 244, expr: 'terrified' }, { id: 'harry', x: 250, y: 246, expr: 'shock', prop: 'lamp' }],
          say: [{ who: 'Roman', text: 'The Brahmarakshas hates noise AND hates ignorant guests! Whisper ONLY!', x: 46, y: 12, tail: 'dl', type: 'whisper' }] },
        { env: 'brahma', action: 'Nancy spots a glowing carved sign hanging above the spiral stair: “Knowledge Without Humility Is A Curse.”',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined', prop: 'notebook' }],
          say: [{ who: 'Nancy', text: 'Look at that inscription. That’s the rule of this realm.', x: 50, y: 12, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 108, title: 'A Quiet Conversation With Kabir', env: 'brahma', layout: '2h',
      scene: 'INT. LIBRARY ALCOVE — NIGHT. Resting briefly beside warm ink-glow arches.',
      panels: [
        { env: 'brahma', action: 'Roman asks Kabir softly while walking behind Nancy.',
          chars: [{ id: 'roman', x: 148, y: 244, expr: 'neutral' }, { id: 'kabir', x: 252, y: 244, expr: 'neutral' }],
          say: [{ who: 'Roman', text: 'Hey bro — after seeing the Jinn Qazi, do you finally believe in this stuff?', x: 40, y: 12, tail: 'dl', type: 'whisper' }] },
        { env: 'brahma', action: '“Kabir” smiles chillingly calm into the dark shadow between bookshelves.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'smirk' }],
          say: [{ who: 'Kabir', text: 'Oh, I always knew they existed, Roman. Humans are just slow learners.', x: 50, y: 14, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 109, title: 'Roman Pauses', env: 'brahma', layout: '3bot',
      scene: 'INT. LIBRARY ALCOVE — NIGHT. For a heartbeat, Roman feels an icy shiver he can’t explain.',
      panels: [
        { env: 'brahma', zoom: 'closeup', action: 'Roman blinks staring at the back of Kabir’s emerald shirt.',
          chars: [{ id: 'roman', x: 200, y: 246, expr: 'skeptical' }],
          say: [{ who: 'Roman', text: 'Wait... didn’t Kabir spend all evening swearing he didn’t believe?!', x: 50, y: 12, tail: 'd', type: 'thought' }] },
        { env: 'brahma', action: 'Rashmika calls softly ahead pointing at a massive glowing spiral pit.',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'shock', pose: 'point' }],
          say: [{ who: 'Rashmika', text: 'Guys... look down the center!', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'brahma', action: 'An endless circular shaft of floating palm-leaf books plunges down toward a single roaring desk lamp!',
          narr: 'The thought slipped away before Roman could catch it.' }
      ]
    },
    { page: 110, title: 'The Floating Stair', env: 'brahma', layout: '4grid',
      scene: 'INT. LIBRARY SHAFT — NIGHT. Descending glowing stone steps hovering in thin air.',
      panels: [
        { env: 'brahma', action: 'Nancy tests the first floating stone cautiously with one sneaker.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Nancy', text: 'Solid. Holds weight automatically. Step single-file.', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'brahma', action: 'A golden palm-leaf scroll glides right past Harry’s face reading “EXAM RESULTS 2027”.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'terrified', prop: 'lamp' }],
          say: [{ who: 'Harry', text: 'AHH! Scarier than a Chudail! Keep it away!!', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'brahma', action: 'Roman laughs silently swatting the scroll away like a mosquito.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'laugh' }],
          say: [{ who: 'Roman', text: 'Bro, you failed mock math even on Earth!', x: 50, y: 14, tail: 'd', type: 'whisper' }] },
        { env: 'brahma', action: 'A colossal inked shadow slowly unfolds across the far wall below them!',
          narr: 'Then a deep voice vibrated every page in the library.' }
      ]
    },
    { page: 111, title: '“WHO DISTURBS MY ARCHIVE?”', env: 'brahma', layout: '2h',
      scene: 'INT. GRAND READING PIT — NIGHT. Ink rises off the floor forming towering arms.',
      panels: [
        { env: 'brahma', fx: 'speed', action: 'A dozen thick leather-bound volumes slam shut in unison!',
          sfx: { text: 'SLAM!! SLAM!! SLAM!!', x: 50, y: 34, color: 'yellow' } },
        { env: 'brahma', action: 'The colossal Brahmarakshas rises through glowing gold threads and swirling ink manuscripts.',
          chars: [{ id: 'brahma', x: 200, y: 232, expr: 'angry' }],
          say: [{ who: 'Brahmarakshas', text: 'WHO dares track mud across three thousand years of wisdom?!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 112, title: 'Three Questions or Your Memories', env: 'brahma', layout: '3top',
      scene: 'INT. GRAND READING PIT — NIGHT. The scholar-ghost traps the friends inside glowing ink ribbons.',
      panels: [
        { env: 'brahma', action: 'Golden ink lines loop around their ankles gently holding them in place.',
          chars: [{ id: 'roman', x: 108, y: 246, expr: 'shock' }, { id: 'nancy', x: 170, y: 246, expr: 'determined' }, { id: 'rashmika', x: 232, y: 246, expr: 'scared' }, { id: 'harry', x: 292, y: 246, expr: 'terrified', prop: 'lamp' }],
          say: [{ who: 'Brahmarakshas', text: 'Three questions! One wrong answer — and I erase your dearest memory of home!', x: 50, y: 12, tail: 'd', type: 'eerie' }] },
        { env: 'brahma', action: 'Roman squares his shoulders bravely.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin' }],
          say: [{ who: 'Roman', text: 'Ask me first! I’m practically a walking folklore encyclopedia!', x: 50, y: 14, tail: 'd' }] },
        { env: 'brahma', action: 'The Brahmarakshas smiles coldly hovering down.',
          chars: [{ id: 'brahma', x: 200, y: 238, expr: 'smirk' }],
          say: [{ who: 'Brahmarakshas', text: 'Very well, proud child. Let us test your lore.', x: 50, y: 14, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 113, title: 'Preparing the Trial', env: 'brahma', layout: '2v',
      scene: 'INT. GRAND READING PIT — NIGHT. Ink-blue dust settles like snow.',
      panels: [
        { env: 'brahma', action: 'Nancy whispers sharply to Roman before Question One drops.',
          chars: [{ id: 'nancy', x: 150, y: 244, expr: 'determined' }, { id: 'roman', x: 255, y: 244, expr: 'neutral' }],
          say: [{ who: 'Nancy', text: 'Remember the sign on the door. Don’t just sound smart — stay humble!', x: 46, y: 12, tail: 'dl', type: 'whisper' }] },
        { env: 'brahma', action: 'Harry clutches Rashmika’s sleeve shaking.',
          chars: [{ id: 'harry', x: 155, y: 246, expr: 'terrified', prop: 'lamp' }, { id: 'rashmika', x: 250, y: 244, expr: 'neutral' }],
          say: [{ who: 'Harry', text: 'Please don’t ask multiplication tables. Please don’t ask multiplication tables.', x: 44, y: 12, tail: 'dl', type: 'whisper' }] }
      ]
    },
    { page: 114, title: 'Chapter 6 Finale — Enter Realm V', env: 'brahma', layout: 'splash',
      scene: 'INT. GRAND READING PIT — NIGHT. The towering Brahmarakshas unrolls a radiant scroll spanning the ceiling.',
      panels: [{ env: 'brahma', zoom: 'wide',
        action: 'Monumental splash panel of the colossal Brahmarakshas surrounded by floating golden palm-leaf manuscripts glaring down at the five tiny friends.',
        chars: [{ id: 'brahma', x: 200, y: 214, expr: 'evil' }, { id: 'roman', x: 86, y: 252, expr: 'determined' }, { id: 'nancy', x: 146, y: 252, expr: 'determined' }, { id: 'rashmika', x: 254, y: 252, expr: 'scared' }, { id: 'harry', x: 312, y: 254, expr: 'terrified', prop: 'lamp' }],
        narr: 'END OF CHAPTER 6 • Realm V: The Brahmarakshas Library. Answer with truth — or forget why you ever wanted to go home.'
      }]
    }
  ];

  P.forEach((pg) => window.PRETLOK_PAGES.push(Object.assign({ chapter: ch, realm: r }, pg)));
})();
