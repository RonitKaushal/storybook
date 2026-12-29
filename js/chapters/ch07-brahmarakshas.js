/* Chapter 7 — Realm V: The Brahmarakshas Library (Pages 115–132) */
(function () {
  window.PRETLOK_CHAPTERS.push({
    id: 'ch7', num: '07', title: 'Realm V — Brahmarakshas Library', realm: 'Brahmarakshas Library',
    start: 115, end: 132, color: '#f2c14e', summary: 'Three deadly questions, Clue #4 in the dark pillar shadow, Nancy humbles the scholar, and a torn warning page.'
  });

  const ch = 'ch7', r = 'Realm V: Brahmarakshas Library';
  const P = [
    { page: 115, title: 'Chapter 7 Splash — The Scholar’s Curse', env: 'brahma', layout: 'splash',
      scene: 'INT. GRAND READING PIT — NIGHT. Golden ink swirls like a cyclone beneath towering bookshelves.',
      panels: [{ env: 'brahma', zoom: 'wide',
        action: 'The Brahmarakshas levitates high amidst glowing taad-patra scrolls demanding answers from the five friends.',
        chars: [{ id: 'brahma', x: 200, y: 212, expr: 'angry' }],
        narr: 'CHAPTER 7: REALM V — THE BRAHMARAKSHAS LIBRARY • Once a proud scholar who hoarded knowledge until death turned his mind into a cage.'
      }]
    },
    { page: 116, title: 'Question One — For Roman', env: 'brahma', layout: '3top',
      scene: 'INT. READING PIT — NIGHT. The giant scholar points one glowing quill-finger at Roman.',
      panels: [
        { env: 'brahma', action: 'Brahmarakshas booms softly, vibrating the ink bottles.',
          chars: [{ id: 'brahma', x: 200, y: 236, expr: 'neutral' }],
          say: [{ who: 'Brahmarakshas', text: 'First question, bold boy: why does the sacred Peepal tree shelter both gods and restless spirits?', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'brahma', action: 'Roman grins — right in his wheelhouse!',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin' }],
          say: [{ who: 'Roman', text: 'Roots are Brahma, trunk is Vishnu, leaves are Shiva! Because it holds life, stillness and release all at once — travelers rest there, and so do souls seeking peace!', x: 50, y: 12, tail: 'd' }] },
        { env: 'brahma', action: 'The floating golden ring around Roman’s ankle snaps open into sparkles!',
          sfx: { text: 'DING! CORRECT!', x: 50, y: 22, color: 'yellow' },
          say: [{ who: 'Brahmarakshas', text: 'Hmph. Accurate. You listen to elders.', x: 50, y: 66, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 117, title: 'Comedy Beat — Harry Volunteers Wrong', env: 'brahma', layout: '2v',
      scene: 'INT. READING PIT — NIGHT. Harry accidentally steps half an inch forward.',
      panels: [
        { env: 'brahma', action: 'The scholar turns toward Harry. Harry panics instantly!',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'terrified', prop: 'lamp' }],
          say: [{ who: 'Harry', text: 'WAIT! I didn’t raise my hand! Also I’m allergic to pop quizzes!', x: 50, y: 14, tail: 'd', type: 'shout' }] },
        { env: 'brahma', action: 'Even the stern Brahmarakshas blinks amused.',
          chars: [{ id: 'brahma', x: 200, y: 236, expr: 'smirk' }],
          say: [{ who: 'Brahmarakshas', text: 'Fear not, boy. I require wisdom, not comic relief. Step aside.', x: 50, y: 14, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 118, title: 'Question Two — The Cold Answer', env: 'brahma', layout: '3stack',
      scene: 'INT. READING PIT — NIGHT. The scholar points into the dimmest corner beside the pillar.',
      panels: [
        { env: 'brahma', action: '“Kabir” remains strictly behind a tall walnut shadow pillar, face half-hidden.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'neutral' }],
          say: [{ who: 'Brahmarakshas', text: 'You in the emerald coat! Name the single mistake that traps a traveler between two worlds!', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'brahma', action: '“Kabir’s” voice drops eerily flat, ancient, and cold.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'smirk' }],
          say: [{ who: 'Kabir', text: '“Counting footsteps when you should have counted shadows.”', x: 50, y: 14, tail: 'd', type: 'eerie' }] },
        { env: 'brahma', action: 'Silence drops heavy like cold iron. The Brahmarakshas recoils slightly, startled!',
          chars: [{ id: 'brahma', x: 200, y: 236, expr: 'shock' }],
          say: [{ who: 'Brahmarakshas', text: 'Where... where did a mortal boy learn the Fourth Threshold Proverb?!', x: 50, y: 12, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 119, title: 'Shrugged Off Too Soon', env: 'brahma', layout: '2h',
      scene: 'INT. READING PIT — NIGHT.',
      panels: [
        { env: 'brahma', action: '“Kabir” instantly softens his tone, flashing his casual modern smile.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'grin' }],
          say: [{ who: 'Kabir', text: 'Lucky guess from a random poem! Do I pass?', x: 50, y: 14, tail: 'd' }] },
        { env: 'brahma', action: 'Nancy narrows her eyes slightly behind her glasses — writing ONE small line in her notebook.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'skeptical', prop: 'notebook' }],
          say: [{ who: 'Nancy', text: 'Wait... since when does Kabir quote ancient threshold proverbs?', x: 50, y: 12, tail: 'd', type: 'thought' }] }
      ]
    },
    { page: 120, title: 'Question Three — For Nancy', env: 'brahma', layout: '3bot',
      scene: 'INT. READING PIT — NIGHT. The final test — hardest of all!',
      panels: [
        { env: 'brahma', action: 'The scholar swoops down inches above Nancy, towering like a mountain of ink and pride.',
          chars: [{ id: 'brahma', x: 148, y: 232, expr: 'evil' }, { id: 'nancy', x: 252, y: 244, expr: 'determined' }],
          say: [{ who: 'Brahmarakshas', text: 'I have memorized ten million volumes yet remain trapped in misery. Tell me, logical girl: what is the ONLY thing a ghost and a human share?', x: 48, y: 12, tail: 'dl', type: 'ghost' }] },
        { env: 'brahma', action: 'Roman panics whispering fast guesses.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'scared' }],
          say: [{ who: 'Roman', text: 'Nightmares? Bad eyesight? Fear of salt?', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'brahma', action: 'Nancy closes her notebook softly — not looking proud, not looking clever, just deeply kind.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'sad' }],
          say: [{ who: 'Nancy', text: 'The fear of being forgotten.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 121, title: 'Tears of Glowing Ink', env: 'brahma', layout: 'splash',
      scene: 'INT. GRAND READING PIT — NIGHT. The entire library glows soft sapphire gold.',
      panels: [{ env: 'brahma', zoom: 'wide',
        action: 'A quiet, unforgettable emotional splash: the towering Brahmarakshas drops gently to one knee weeping luminous blue ink tears as golden manuscripts circle gracefully overhead.',
        chars: [{ id: 'brahma', x: 200, y: 240, expr: 'sad' }, { id: 'nancy', x: 108, y: 252, expr: 'happy' }, { id: 'rashmika', x: 292, y: 252, expr: 'happy' }],
        narr: 'He had collected every book in the afterlife... just hoping someone would remember his name.',
        say: [{ who: 'Brahmarakshas', text: '“I forgot that humility is wiser than pride. Thank you, child.”', x: 50, y: 14, tail: 'd', type: 'ghost' }]
      }]
    },
    { page: 122, title: 'The Scholar’s Blind Spot', env: 'brahma', layout: '3bot', clueId: 'clue-4',
      scene: 'INT. LIBRARY SHADOWS — NIGHT. The golden truth-glow sweeps gently across all five friends’ chests — unlocking memory-safe seals.',
      panels: [
        { env: 'brahma', action: 'Soft sapphire light gleams brightly over Roman, Nancy, Rashmika and Harry.',
          chars: [{ id: 'roman', x: 108, y: 246, expr: 'happy' }, { id: 'nancy', x: 170, y: 246, expr: 'happy' }, { id: 'rashmika', x: 232, y: 246, expr: 'happy' }, { id: 'harry', x: 294, y: 246, expr: 'happy' }],
          narr: 'CLUE #4 — The light touched four warm chests...' },
        { env: 'brahma', action: 'Close-up: “Kabir” stands rigidly tucked behind the thick pillar shadow — the truth-beam never touches him!',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'neutral' }],
          say: [{ who: 'Brahmarakshas', text: 'Strange... I heard five names when you entered, yet I sensed only four souls open to the truth-light.', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'brahma', action: 'With a soft sigh, the scholar unrolls the giant Secret Atlas across the stone desk.',
          narr: 'Exhausted by three hundred years of sorrow, he did not look behind the pillar.' }
      ]
    },
    { page: 123, title: 'The Secret Atlas', env: 'brahma', layout: '4grid',
      scene: 'INT. LIBRARY DESK — NIGHT. Studying the glowing star-chart of the Dawn Gate.',
      panels: [
        { env: 'brahma', action: 'Roman, Nancy and Rashmika lean over the luminous parchment chart.',
          chars: [{ id: 'roman', x: 120, y: 244, expr: 'grin' }, { id: 'nancy', x: 200, y: 244, expr: 'determined' }, { id: 'rashmika', x: 280, y: 244, expr: 'happy' }],
          say: [{ who: 'Nancy', text: 'Look! The Sunrise Gate sits just past the Khavis Mountains and the Betaal Citadel!', x: 50, y: 12, tail: 'd' }] },
        { env: 'brahma', action: 'Harry spots a torn parchment corner fluttering down onto his sneaker.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'shock', prop: 'lamp' }],
          say: [{ who: 'Harry', text: 'Hey, a page fell out! Can I keep it as a souvenir?', x: 50, y: 14, tail: 'd' }] },
        { env: 'brahma', action: 'Roman reads the jagged handwritten warning out loud.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'scared' }],
          say: [{ who: 'Roman', text: '“NEVER count your shadows at the Seventh Gate... if one lags behind, leave it behind.”', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'brahma', action: 'The Brahmarakshas slowly dissolves into peaceful twinkling golden ink — unlocking the giant oak sky-door!',
          chars: [{ id: 'brahma', x: 200, y: 238, expr: 'happy' }],
          say: [{ who: 'Brahmarakshas', text: 'Hurry before dawn breaks! Only two realms remain!', x: 50, y: 14, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 124, title: 'The Torn Page Mystery', env: 'brahma', layout: '2h',
      scene: 'INT. OAK SKY-DOOR — NIGHT. Climbing upward into howling mountain frost.',
      panels: [
        { env: 'brahma', action: 'Nancy tucks the torn warning page carefully inside her notebook.',
          chars: [{ id: 'nancy', x: 155, y: 244, expr: 'skeptical', prop: 'notebook' }, { id: 'roman', x: 255, y: 244, expr: 'neutral' }],
          say: [{ who: 'Nancy', text: 'That’s three separate warnings now about a hidden extra entity. Keep everyone in sight from here on.', x: 46, y: 12, tail: 'dl' }] },
        { env: 'khavis', fx: 'rain', action: 'The heavy oak door bursts open straight into a roaring blizzard of icy black obsidian cliffs!',
          sfx: { text: 'FWOOOOOOSH!!', x: 50, y: 26, color: 'cyan' } }
      ]
    },
    { page: 125, title: 'Freezing Mountain Wind', env: 'khavis', layout: '3top',
      scene: 'EXT. KHAVIS PASS — NIGHT. Lightning cracks across jagged blue-black ridges.',
      panels: [
        { env: 'khavis', zoom: 'wide', action: 'Snow and mist blast across a razor-thin ridge overlooking a bottomless sea of clouds.',
          narr: 'Realm VI hit them like a bucket of ice water. Their breath instantly turned white.' },
        { env: 'khavis', action: 'Harry hugs himself violently, teeth chattering like marbles.',
          chars: [{ id: 'harry', x: 150, y: 246, expr: 'terrified', prop: 'lamp' }, { id: 'rashmika', x: 250, y: 246, expr: 'scared' }],
          say: [{ who: 'Harry', text: 'R-R-Rashmika! Take my muffler! I’m totally warm!', x: 42, y: 12, tail: 'dl' }] },
        { env: 'khavis', action: 'Rashmika gently wraps HALF the red muffler around Harry’s own freezing ears smiling.',
          chars: [{ id: 'rashmika', x: 155, y: 244, expr: 'happy' }, { id: 'harry', x: 245, y: 246, expr: 'blush', prop: 'lamp' }],
          say: [{ who: 'Rashmika', text: 'We share it, silly. Neither of us freezes.', x: 44, y: 12, tail: 'dl' }] }
      ]
    },
    { page: 126, title: 'Disguise Gone!', env: 'khavis', layout: '3stack',
      scene: 'EXT. KHAVIS RIDGE — NIGHT. Sleet washes away all their river-mud ghost makeup!',
      panels: [
        { env: 'khavis', fx: 'rain', action: 'Freezing rain pours down their cheeks washing the blue-grey mud straight into the snow.',
          chars: [{ id: 'roman', x: 120, y: 246, expr: 'shock' }, { id: 'nancy', x: 200, y: 246, expr: 'shock' }, { id: 'rashmika', x: 280, y: 246, expr: 'shock' }],
          sfx: { text: 'SHHHRRR!!', x: 50, y: 20, color: 'cyan' } },
        { env: 'khavis', action: 'Roman stares down at his washed-clean light brown wrist.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'scared' }],
          say: [{ who: 'Roman', text: 'Aw man! There goes our ghost makeup! No more hiding!', x: 50, y: 14, tail: 'd' }] },
        { env: 'khavis', action: 'Ahead, colossal hanging brass bells clang eerily across a swinging chasm bridge.',
          sfx: { text: 'BONG... BONG...', x: 52, y: 40, color: 'yellow' },
          narr: 'And through the fog walked giants carrying their own heads under their arms.' }
      ]
    },
    { page: 127, title: 'Shadows in the Fog', env: 'khavis', layout: '2v',
      scene: 'EXT. BELL BRIDGE APPROACH — NIGHT. Massive silhouettes step out of the cliff mist.',
      panels: [
        { env: 'khavis', action: 'Two towering Khavis warriors block the cliffs — obsidian armor, tattered crimson war banners, glowing-eyed heads tucked beneath iron arms.',
          chars: [{ id: 'khavis', x: 132, y: 244, expr: 'evil' }, { id: 'khavis', x: 268, y: 244, expr: 'evil' }],
          narr: 'Western Indian folklore warned: never challenge a Khavis on a lonely ridge. They live for strength and honor.' },
        { env: 'khavis', action: 'Nancy checks the crumbling bridge planks nervously.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Nancy', text: 'Okay. No disguises, no tricks. Only way forward is straight across those bells!', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 128, title: 'Silent Bell Strategy', env: 'khavis', layout: '4grid',
      scene: 'EXT. BRIDGE HEAD — NIGHT.',
      panels: [
        { env: 'khavis', action: 'Roman points at the hanging brass bells lining the rope cable.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Roman', text: 'If a single bell rings, every Khavis on this mountain charges! Step ONLY on the outer planks!', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'khavis', action: 'Kabir calmly steps onto the swaying planks first without glancing down.',
          chars: [{ id: 'kabir', x: 200, y: 246, expr: 'neutral', pose: 'walk' }],
          say: [{ who: 'Kabir', text: 'Relax. Easy balance.', x: 50, y: 14, tail: 'd' }] },
        { env: 'khavis', action: 'Rashmika follows carefully while wind lashes her scarf.',
          chars: [{ id: 'rashmika', x: 200, y: 246, expr: 'scared', pose: 'walk' }],
          sfx: { text: 'CREEEAK...', x: 50, y: 74, color: 'white' } },
        { env: 'khavis', action: 'Harry squeezes his eyes tight clutching Vetaal’s tiny silent brass bell in one pocket.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'terrified', prop: 'lamp' }],
          say: [{ who: 'Harry', text: 'Don’t look down. Definitely don’t look down...', x: 50, y: 14, tail: 'd', type: 'thought' }] }
      ]
    },
    { page: 129, title: 'Halfway Across', env: 'khavis', layout: '3top',
      scene: 'EXT. MIDDLE OF BELL BRIDGE — NIGHT. Wind whips sideways at 60 km/h.',
      panels: [
        { env: 'khavis', fx: 'rain', action: 'The rope bridge bucks wildly sideways over the glowing blue abyss!',
          chars: [{ id: 'roman', x: 96, y: 244, expr: 'shock' }, { id: 'nancy', x: 162, y: 244, expr: 'shock' }, { id: 'rashmika', x: 232, y: 246, expr: 'terrified' }, { id: 'harry', x: 298, y: 246, expr: 'scream', prop: 'lamp' }],
          sfx: { text: 'WHOOOOSH!!', x: 50, y: 18, color: 'cyan' } },
        { env: 'khavis', action: 'A lightning flash illuminates a snapped rotten plank right under Rashmika’s sneaker!',
          sfx: { text: 'SNAP!!', x: 52, y: 40, color: 'red' },
          narr: 'The wood vanished beneath her feet!' },
        { env: 'khavis', action: 'Rashmika screams slipping sideways over the bottomless edge!',
          chars: [{ id: 'rashmika', x: 200, y: 256, expr: 'scream', pose: 'panic' }],
          say: [{ who: 'Rashmika', text: 'AAAHHHH!!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 130, title: 'The Bell Rings!', env: 'khavis', layout: '2h',
      scene: 'EXT. BELL BRIDGE — NIGHT. Chaos erupts in the blizzard.',
      panels: [
        { env: 'khavis', fx: 'speed', action: 'Her falling rope smashes three brass bells at once — sending thunderous echoes across every mountain peak!',
          sfx: { text: 'CLANG!! CLANG!! CLANG!!', x: 50, y: 34, color: 'yellow' } },
        { env: 'khavis', action: 'Far down the ridge, red war-lanterns flare open across giant obsidian cliffs!',
          chars: [{ id: 'khavis', x: 140, y: 244, expr: 'evil' }, { id: 'khavis', x: 260, y: 244, expr: 'evil' }],
          say: [{ who: 'Khavis', text: 'INTRUDERS ON THE BRIDGE!!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 131, title: 'A Half-Second Decision', env: 'khavis', layout: '3bot',
      scene: 'EXT. BELL BRIDGE — NIGHT. Everyone freezes except ONE boy.',
      panels: [
        { env: 'khavis', action: 'Roman lunges grabbing the upper guide cable — too far to reach Rashmika!',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'terrified', pose: 'reach' }],
          say: [{ who: 'Roman', text: 'RASHMIKA!! HOLD ON!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'khavis', action: 'Nancy braces both boots screaming for rope slack.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'scream', pose: 'reach' }],
          say: [{ who: 'Nancy', text: 'HER HAND IS SLIPPING!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'khavis', zoom: 'closeup', action: 'Close-up on HARRY — terrified tears streaming sideways in the wind... yet his jaw locks rock solid!',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'determined' }],
          say: [{ who: 'Harry', text: 'Not today. NOT HER.', x: 50, y: 14, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 132, title: 'Chapter 7 Finale — Enter Realm VI', env: 'khavis', layout: 'splash',
      scene: 'EXT. KHAVIS CHASM — NIGHT. Harry dives headfirst off the swinging rope bridge straight into the lightning!',
      panels: [{ env: 'khavis', fx: 'speed',
        action: 'EPIC HEROIC SPLASH: Harry — scared of lizards, wind, and thunder — launches mid-air gripping the guide rope with one hand and catching Rashmika’s falling wrist with the other as the Khavis Chieftain towers through the lightning behind them!',
        chars: [{ id: 'harry', x: 165, y: 196, expr: 'scream', pose: 'hero', prop: 'rope' }, { id: 'rashmika', x: 228, y: 248, expr: 'shock', pose: 'reach' }, { id: 'khavis', x: 326, y: 236, expr: 'evil' }],
        narr: 'END OF CHAPTER 7 • Realm VI: The Khavis Mountains. Sometimes the most frightened heart jumps farthest.',
        sfx: { text: 'GOTCHA!!', x: 50, y: 14, color: 'yellow' }
      }]
    }
  ];

  P.forEach((pg) => window.PRETLOK_PAGES.push(Object.assign({ chapter: ch, realm: r }, pg)));
})();
