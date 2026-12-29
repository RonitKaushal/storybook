/* Chapter 4 — Realm II: The Pishach Cremation Grounds (Pages 61–78) */
(function () {
  window.PRETLOK_CHAPTERS.push({
    id: 'ch4', num: '04', title: 'Realm II — Pishach Grounds', realm: 'Pishach Grounds',
    start: 61, end: 78, color: '#5cff8d', summary: 'Ash storms, emerald pyres, thermal decoys, Kabir’s science shaken, and Harry freezing dead-still beside Rashmika.'
  });

  const ch = 'ch4', r = 'Realm II: Pishach Grounds';
  const P = [
    { page: 61, title: 'Chapter 4 Splash — City of Ash', env: 'pishach', layout: 'splash',
      scene: 'EXT. PISHACH CREMATION GROUNDS — NIGHT. Green flame pyres hiss across black ash dunes.',
      panels: [{ env: 'pishach', zoom: 'wide',
        action: 'The five friends slip low behind a crumbling ash wall as green smoke drifts sideways.',
        chars: [{ id: 'roman', x: 96, y: 248, expr: 'determined', prop: 'salt' }, { id: 'nancy', x: 150, y: 248, expr: 'determined' }, { id: 'rashmika', x: 204, y: 248, expr: 'scared' }, { id: 'harry', x: 258, y: 250, expr: 'terrified' }, { id: 'kabir', x: 312, y: 248, expr: 'neutral' }],
        narr: 'CHAPTER 4: REALM II — THE PISHACH CREMATION GROUNDS • Quiet as grave dust. Hot as ember stone.'
      }]
    },
    { page: 62, title: 'The Salt Circle Rule', env: 'pishach', layout: '3top',
      scene: 'EXT. ASH WALL — NIGHT. Roman pours a thin glowing line of Vetaal’s salt beside their boots.',
      panels: [
        { env: 'pishach', action: 'Roman taps his temple whispering strictly to everyone.',
          chars: [{ id: 'roman', x: 155, y: 244, expr: 'determined', prop: 'salt' }, { id: 'harry', x: 250, y: 246, expr: 'terrified' }],
          say: [{ who: 'Roman', text: 'Pishachas hunt heat and sound. Salt + wet ash breaks their line. Zero coughing. Zero sneezing.', x: 46, y: 12, tail: 'dl' }] },
        { env: 'pishach', action: 'Harry suddenly feels a massive tickle in his nose.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'shock' }],
          say: [{ who: 'Harry', text: 'Ah... ah... (pinching nostrils desperately) ...NOPE.', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'pishach', action: 'Kabir waves a hand skeptically toward the flickering green fires.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'skeptical' }],
          say: [{ who: 'Kabir', text: 'Green flame is just burning copper or phosphorus gas. Classic science.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 63, title: 'Science Meets a Floating Lantern', env: 'pishach', layout: '4grid',
      scene: 'EXT. PYRE RIDGE — NIGHT. Kabir’s cool confidence gets tested.',
      panels: [
        { env: 'pishach', action: 'Kabir picks up an abandoned rusted oil lantern to inspect the wick.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'skeptical', prop: 'lamp' }],
          say: [{ who: 'Kabir', text: 'Look — totally normal metal. Just kerosene and bad lighting—', x: 50, y: 12, tail: 'd' }] },
        { env: 'pishach', action: 'ZAP! The flame turns bright neon emerald and the lantern hovers six inches above Kabir’s open hand!',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'shock' }],
          sfx: { text: 'FZZZT!!', x: 52, y: 20, color: 'green' } },
        { env: 'pishach', action: 'All four friends stare silently at Kabir waiting for a scientific explanation.',
          chars: [{ id: 'roman', x: 110, y: 244, expr: 'smirk' }, { id: 'nancy', x: 175, y: 244, expr: 'skeptical' }, { id: 'rashmika', x: 240, y: 244, expr: 'shock' }, { id: 'harry', x: 305, y: 244, expr: 'happy' }],
          say: [{ who: 'Roman', text: 'Magnets? Static? Or very polite phosphorus?', x: 50, y: 12, tail: 'd' }] },
        { env: 'pishach', action: 'Kabir coughs dryly and quickly sets the lantern back down.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'neutral' }],
          say: [{ who: 'Kabir', text: '...Okay. Weird wind updraft. Moving on.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 64, title: 'The Bone Chimes', env: 'pishach', layout: '2v',
      scene: 'EXT. ASH PATH — NIGHT. Tall poles strung with dry clicking chimes sway in the dark.',
      panels: [
        { env: 'pishach', action: 'Close-up of a bone chime trembling violently as a hunched green-eyed shadow passes right beneath it.',
          chars: [{ id: 'pishach', x: 200, y: 244, expr: 'evil' }],
          sfx: { text: 'SNIFF... SNIFF...', x: 50, y: 16, color: 'green' } },
        { env: 'pishach', action: 'Roman shoves everyone gently down behind giant stacked hollow funeral drums.',
          chars: [{ id: 'roman', x: 130, y: 248, expr: 'scared' }, { id: 'nancy', x: 200, y: 248, expr: 'determined' }, { id: 'rashmika', x: 270, y: 248, expr: 'terrified' }],
          say: [{ who: 'Roman', text: 'Inside the drums! NOW!', x: 50, y: 12, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 65, title: 'Hiding Together', env: 'pishach', layout: '3bot',
      scene: 'INT. GIANT HOLLOW DRUM — NIGHT. Pitch dark. Tight quarters.',
      panels: [
        { env: 'pishach', action: 'Inside the wooden drum shell: Harry and Rashmika squeezed shoulder-to-shoulder.',
          chars: [{ id: 'harry', x: 155, y: 246, expr: 'terrified' }, { id: 'rashmika', x: 245, y: 246, expr: 'scared' }],
          narr: 'The drum smelled like old cedar wood and camphor smoke.' },
        { env: 'pishach', action: 'Rashmika reaches out softly in the dark and squeezes Harry’s shaking hand.',
          chars: [{ id: 'rashmika', x: 155, y: 246, expr: 'happy' }, { id: 'harry', x: 245, y: 246, expr: 'blush' }],
          say: [{ who: 'Rashmika', text: 'Hey... stay still. I’m glad you ran in after me.', x: 42, y: 12, tail: 'dl', type: 'whisper' }] },
        { env: 'pishach', action: 'Harry’s eyes go wide — stuck between total romance euphoria and mortal terror!',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'happy' }],
          say: [{ who: 'Harry', text: 'If I die right now, please tell everyone I died handsome AND holding her hand!', x: 50, y: 14, tail: 'd', type: 'thought' }] }
      ]
    },
    { page: 66, title: 'Inches Away', env: 'pishach', layout: '3stack',
      scene: 'EXT. HOLLOW DRUMS — NIGHT. A towering Pishach stalks past, emerald eyes burning brighter.',
      panels: [
        { env: 'pishach', action: 'Clawed dark fingers slowly drag along the wooden drum lid!',
          sfx: { text: 'SCRRRRITCH...', x: 50, y: 40, color: 'green' },
          narr: 'Nobody breathed. Not even a blink.' },
        { env: 'pishach', zoom: 'closeup', action: 'The Pishach sniffs fiercely directly outside the knot-hole.',
          chars: [{ id: 'pishach', x: 200, y: 246, expr: 'evil' }],
          say: [{ who: 'Pishach', text: 'Warm... butter... fear... someone is sweating!', x: 50, y: 12, tail: 'd', type: 'eerie' }] },
        { env: 'pishach', action: 'In the next drum, Nancy quietly eyes a pile of cooling ember stones and a wet cloth rag.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined', prop: 'notebook' }],
          say: [{ who: 'Nancy', text: 'Got it. Thermal decoy.', x: 50, y: 14, tail: 'd', type: 'thought' }] }
      ]
    },
    { page: 67, title: 'Nancy’s Thermal Decoy', env: 'pishach', layout: '4grid',
      scene: 'EXT. ASH TERRACE — NIGHT. Science fights hunger.',
      panels: [
        { env: 'pishach', action: 'Nancy wraps three hot coals inside Rashmika’s spare damp handkerchief.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Nancy', text: 'Human skin temperature — 37 degrees Celsius. Damp steam mimics breath.', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'pishach', action: 'She nods at Roman. Roman winds up like a cricket bowler!',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin', pose: 'hero' }],
          say: [{ who: 'Roman', text: 'Time for a Pretlok yorker!', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'pishach', fx: 'speed', action: 'WHOOSH! The steaming bundle sails far across the ash pit and lands beside a copper bell pole!',
          sfx: { text: 'CLANG!! HISSS!!', x: 56, y: 34, color: 'yellow' } },
        { env: 'pishach', action: 'ALL three Pishachas snap their heads instantly and bolt toward the steaming decoy!',
          chars: [{ id: 'pishach', x: 145, y: 244, expr: 'evil', pose: 'run' }, { id: 'pishach', x: 255, y: 244, expr: 'evil', pose: 'run' }],
          say: [{ who: 'Pishach', text: 'FRESH!! THERE!!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 68, title: 'Silent Sprint', env: 'pishach', layout: '2h',
      scene: 'EXT. ASH CANYON — NIGHT. Moving swiftly over wet black sand.',
      panels: [
        { env: 'pishach', action: 'The friends creep swiftly along the far canyon rim while the Pishachas tear apart the steaming handkerchief far below.',
          chars: [{ id: 'roman', x: 96, y: 246, expr: 'grin', pose: 'walk' }, { id: 'nancy', x: 158, y: 246, expr: 'determined', pose: 'walk' }, { id: 'rashmika', x: 218, y: 246, expr: 'neutral', pose: 'walk' }, { id: 'harry', x: 274, y: 246, expr: 'happy', pose: 'walk' }, { id: 'kabir', x: 328, y: 246, expr: 'neutral', pose: 'walk' }],
          narr: 'For a hundred yards, everything went right.' },
        { env: 'pishach', action: 'Then Harry accidentally kicks an empty brass lota pot down a slope!',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'scream' }],
          sfx: { text: 'TONK-TONK-KLAAAANG!!', x: 50, y: 74, color: 'red' } }
      ]
    },
    { page: 69, title: '“RUN!!”', env: 'pishach', layout: '3top',
      scene: 'EXT. ASH CANYON — NIGHT. Every green head snaps backward at once.',
      panels: [
        { env: 'pishach', fx: 'speed', action: 'A pack of five Pishachas sprints straight up the ash ridge kicking clouds of emerald sparks!',
          chars: [{ id: 'pishach', x: 120, y: 244, expr: 'evil', pose: 'run' }, { id: 'pishach', x: 205, y: 242, expr: 'evil', pose: 'run' }, { id: 'pishach', x: 290, y: 244, expr: 'evil', pose: 'run' }],
          sfx: { text: 'SKREEEEE!!', x: 50, y: 18, color: 'green' } },
        { env: 'pishach', action: 'Harry apologizes while sprinting at Olympic speed.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'scream', pose: 'run' }],
          say: [{ who: 'Harry', text: 'SORRY!! MY LEFT FOOT BETRAYED ME!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'pishach', action: 'Roman flings open Vetaal’s salt pouch while dashing backward!',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'angry', pose: 'run', prop: 'salt' }],
          say: [{ who: 'Roman', text: 'Keep running to the stone culvert! I’m drawing a wall!!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 70, title: 'Line of Fire & Salt', env: 'pishach', layout: '4hero',
      scene: 'EXT. STONE CULVERT — NIGHT. Roman skids across the doorway scattering a gleaming arc of white salt.',
      panels: [
        { env: 'pishach', fx: 'speed', action: 'WHITE-BLUE FLASH! The lead Pishach slams into the invisible salt barrier and recoils spitting green ash!',
          chars: [{ id: 'pishach', x: 150, y: 244, expr: 'scream', pose: 'panic' }, { id: 'roman', x: 260, y: 244, expr: 'grin', prop: 'salt' }],
          sfx: { text: 'KZZZAAAK!!', x: 48, y: 24, color: 'cyan' } },
        { env: 'pishach', action: 'The friends catch their breath behind the narrow stone arch.',
          chars: [{ id: 'rashmika', x: 150, y: 246, expr: 'shock' }, { id: 'nancy', x: 250, y: 244, expr: 'happy' }],
          say: [{ who: 'Nancy', text: 'Roman! That worked?!', x: 66, y: 12, tail: 'dr' }] },
        { env: 'pishach', action: 'Roman wipes ash from his brow beaming.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'laugh' }],
          say: [{ who: 'Roman', text: 'Never doubt Dadi’s kitchen remedies! Wait — who’s guarding the BACK exit?', x: 50, y: 12, tail: 'd' }] },
        { env: 'pishach', action: 'A giant pale Pishach elder crouches calmly on the far side blocking the tunnel.',
          chars: [{ id: 'pishach', x: 200, y: 242, expr: 'smirk' }],
          say: [{ who: 'Elder', text: 'Clever little snacks. One rule buys your passage: answer why you don’t belong here.', x: 50, y: 12, tail: 'd', type: 'eerie' }] }
      ]
    },
    { page: 71, title: 'The Ash Storm', env: 'pishach', layout: '3stack',
      scene: 'EXT. CULVERT OVERLOOK — NIGHT. Swirling wind lifts thick clouds of soot everywhere.',
      panels: [
        { env: 'pishach', action: 'Nancy steps forward calmly holding her ground.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Nancy', text: 'Because we still have unfinished promises on Earth. And people waiting for sunrise.', x: 50, y: 14, tail: 'd' }] },
        { env: 'pishach', action: 'Kabir speaks up surprisingly sharp.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'neutral' }],
          say: [{ who: 'Kabir', text: 'Besides, we leave behind more warmth than you can eat. Let us pass and the noise leaves too.', x: 50, y: 12, tail: 'd' }] },
        { env: 'pishach', action: 'The Elder snorts green smoke, eyeing Kabir closely for half a beat... then steps aside.',
          chars: [{ id: 'pishach', x: 200, y: 244, expr: 'skeptical' }],
          say: [{ who: 'Elder', text: 'One of you already speaks like dust. Go — before the ash-wind forgets its manners.', x: 50, y: 12, tail: 'd', type: 'eerie' }] }
      ]
    },
    { page: 72, title: 'Wait — What Did It Mean?', env: 'pishach', layout: '2h',
      scene: 'EXT. BORDER STAIRS — NIGHT. Climbing upward away from the green smoke.',
      panels: [
        { env: 'pishach', action: 'Roman blinks glancing sideways at Kabir.',
          chars: [{ id: 'roman', x: 150, y: 244, expr: 'skeptical' }, { id: 'kabir', x: 255, y: 244, expr: 'neutral' }],
          say: [{ who: 'Roman', text: 'Huh. “Speaks like dust”? Weird compliment.', x: 36, y: 12, tail: 'dl' }, { who: 'Kabir', text: 'Pishachas love dramatic poetry, bro. Forget it.', x: 68, y: 40, tail: 'dr' }] },
        { env: 'pishach', action: 'Far ahead, lush silver mist begins creeping across rocky stairs.',
          narr: 'The scent of ash vanished completely — replaced by blooming night-lotus and distant silver bells.' }
      ]
    },
    { page: 73, title: 'Funny Break — Cold Chai Jokes', env: 'pishach', layout: '3bot',
      scene: 'EXT. RIDGE ROCK — NIGHT. Taking a two-minute breather on the stone steps.',
      panels: [
        { env: 'pishach', action: 'Harry pulls out a squished packet of Parle-G biscuits from his vest.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'grin' }],
          say: [{ who: 'Harry', text: 'Good news! The emergency biscuits survived! Bad news: they’re shaped like powder.', x: 50, y: 12, tail: 'd' }] },
        { env: 'pishach', action: 'Roman dumps the biscuit dust dramatically like salt and laughs.',
          chars: [{ id: 'roman', x: 150, y: 244, expr: 'laugh' }, { id: 'rashmika', x: 250, y: 244, expr: 'happy' }],
          say: [{ who: 'Roman', text: 'Eat carefully! If a ghost eats Parle-G, do they get a sugar rush?', x: 40, y: 12, tail: 'dl' }] },
        { env: 'pishach', action: 'Even Nancy cracks a real smile, snapping her notebook shut.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'happy', prop: 'notebook' }],
          say: [{ who: 'Nancy', text: 'Two realms down. Five left. We make a pretty unstoppable team.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 74, title: 'A Warning About Desire', env: 'yakshini', layout: '4grid',
      scene: 'EXT. FOREST GATE — NIGHT. Massive banyan roots arch overhead draped with glowing lotus vines.',
      panels: [
        { env: 'yakshini', action: 'The five friends stand beneath glowing fireflies swarming a forest canopy.',
          narr: 'The air suddenly felt warm, sweet, and dangerously comfortable.' },
        { env: 'yakshini', action: 'Roman lowers his voice sharply.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Roman', text: 'Realm III: the Yakshini Forest. Listen carefully — they don’t chase you with claws.', x: 50, y: 12, tail: 'd' }] },
        { env: 'yakshini', action: 'He points at every friend in turn.',
          chars: [{ id: 'roman', x: 150, y: 244, expr: 'angry', pose: 'point' }, { id: 'harry', x: 250, y: 246, expr: 'scared' }],
          say: [{ who: 'Roman', text: 'They show you whatever you WANT most — home, treasure, fame, love. Stare too long and you never leave.', x: 46, y: 12, tail: 'dl' }] },
        { env: 'yakshini', action: 'Harry gulps nervously glancing at Rashmika.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'blush' }],
          say: [{ who: 'Harry', text: 'Oh no... I’m in BIG trouble.', x: 50, y: 14, tail: 'd', type: 'thought' }] }
      ]
    },
    { page: 75, title: 'First Ankle Bell', env: 'yakshini', layout: '2v',
      scene: 'EXT. FOREST PATH — NIGHT. Delicate metallic ghungroo chimes ring out inside the silver mist.',
      panels: [
        { env: 'yakshini', action: 'Shimmering golden ripples drift across the moss beside giant banyan trunks.',
          sfx: { text: 'CHHAN... CHHAN...', x: 50, y: 38, color: 'yellow' },
          narr: 'The chimes sounded like laughter remembered from childhood.' },
        { env: 'yakshini', action: 'Nancy frowns sharply, cupping one hand behind her ear.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Nancy', text: 'Wait... why don’t those bells echo between the trees?', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 76, title: 'Hold Hands', env: 'yakshini', layout: '3top',
      scene: 'EXT. SILVER MIST — NIGHT. Visibility drops to ten feet.',
      panels: [
        { env: 'yakshini', action: 'Rashmika links elbows firmly with Nancy and reaches back for Harry.',
          chars: [{ id: 'nancy', x: 130, y: 244, expr: 'determined' }, { id: 'rashmika', x: 200, y: 244, expr: 'determined' }, { id: 'harry', x: 270, y: 246, expr: 'blush' }],
          say: [{ who: 'Rashmika', text: 'Nobody walks alone in this fog. Stay together!', x: 50, y: 12, tail: 'd' }] },
        { env: 'yakshini', action: 'Kabir stays half a step behind, coolly watching the glowing canopy.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'neutral' }],
          say: [{ who: 'Kabir', text: 'Relax. I’ve got the rear.', x: 50, y: 14, tail: 'd' }] },
        { env: 'yakshini', action: 'Far ahead, golden fireflies swirl into a smiling lotus silhouette.',
          chars: [{ id: 'yakshini', x: 200, y: 240, expr: 'smirk' }],
          say: [{ who: 'Yakshini', text: 'Come in, tired children... leave your fear with the trees.', x: 50, y: 12, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 77, title: 'The Split', env: 'yakshini', layout: '2h',
      scene: 'EXT. BANYAN CLEARING — NIGHT. Sudden blinding lotus light fractures the group!',
      panels: [
        { env: 'yakshini', fx: 'speed', action: 'PINK-GOLD FLASH! Thick mist curtains instantly rise between the trees like silk walls.',
          sfx: { text: 'SHIMMER!!', x: 50, y: 26, color: 'yellow' } },
        { env: 'yakshini', action: 'Roman blinks alone in the clearing — and hears Dadi’s warm voice laughing right behind the banyan!',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'shock' }],
          say: [{ who: 'Fake Dadi', text: '“Roman beta! Come have hot dhokla — you’re finally home!”', x: 50, y: 12, tail: 'd', type: 'eerie' }] }
      ]
    },
    { page: 78, title: 'Chapter 4 Finale — Enter Realm III', env: 'yakshini', layout: 'splash',
      scene: 'EXT. YAKSHINI FOREST — NIGHT. A luminous, breathtaking emerald grove glowing with illusions.',
      panels: [{ env: 'yakshini', zoom: 'wide',
        action: 'Splash reveal of Realm III: towering banyan roots, glowing fireflies, lotus river, and a regal smiling Yakshini floating above the water.',
        chars: [{ id: 'yakshini', x: 200, y: 214, expr: 'smirk' }],
        narr: 'END OF CHAPTER 4 • Realm III: The Yakshini Forest. Every illusion wears the face of someone you miss.'
      }]
    }
  ];

  P.forEach((pg) => window.PRETLOK_PAGES.push(Object.assign({ chapter: ch, realm: r }, pg)));
})();
