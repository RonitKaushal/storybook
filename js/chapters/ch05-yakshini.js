/* Chapter 5 — Realm III: The Yakshini Forest (Pages 79–96) */
(function () {
  window.PRETLOK_CHAPTERS.push({
    id: 'ch5', num: '05', title: 'Realm III — Yakshini Forest', realm: 'Yakshini Forest',
    start: 79, end: 96, color: '#ffe66d', summary: 'Illusions of deepest desires, Fake Superstar Harry proposing to Rashmika, Nancy’s echo test, and escaping the Singing River.'
  });

  const ch = 'ch5', r = 'Realm III: Yakshini Forest';
  const P = [
    { page: 79, title: 'Chapter 5 Splash — The Forest of Desires', env: 'yakshini', layout: 'splash',
      scene: 'EXT. YAKSHINI GROVE — NIGHT. Pink-gold mist wraps ancient flowering trees.',
      panels: [{ env: 'yakshini', zoom: 'wide',
        action: 'Gorgeous emerald-and-gold forest splash with hanging aerial roots and glittering ankle bells floating in mid-air.',
        chars: [{ id: 'yakshini', x: 112, y: 236, expr: 'happy' }, { id: 'yakshini', x: 288, y: 236, expr: 'smirk' }],
        narr: 'CHAPTER 5: REALM III — THE YAKSHINI FOREST • The easiest trap to enter is the one that feels like home.'
      }]
    },
    { page: 80, title: 'Roman vs. Fake Dadi', env: 'yakshini', layout: '3top',
      scene: 'EXT. BANYAN CLEARING — NIGHT. A glowing mirage of Dadi’s Navapur porch appears under the trees.',
      panels: [
        { env: 'home', action: 'Illusion Dadi smiles warmly offering a steaming steel cup of masala chai.',
          chars: [{ id: 'dadi', x: 150, y: 240, expr: 'happy', prop: 'chai' }, { id: 'roman', x: 255, y: 244, expr: 'shock' }],
          say: [{ who: 'Fake Dadi', text: 'Sit down, beta. You never even left Gujarat. It was all a dream.', x: 42, y: 12, tail: 'dl' }] },
        { env: 'home', action: 'Roman reaches out... then stops an inch short, eyes narrowing.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'skeptical' }],
          say: [{ who: 'Roman', text: 'Wait a second. Dadi, tell me my secret punishment from third grade.', x: 50, y: 12, tail: 'd' }] },
        { env: 'yakshini', action: 'Fake Dadi glitches into pink petals — Roman laughs triumphantly!',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'laugh' }],
          say: [{ who: 'Roman', text: 'Haha! Real Dadi ALWAYS brings up the time I put frogs in her steel dabba!', x: 50, y: 12, tail: 'd' }] }
      ]
    },
    { page: 81, title: 'Harry’s Greatest Fantasy', env: 'yakshini', layout: '4grid',
      scene: 'EXT. LOTUS POND — NIGHT. Harry wanders out of the fog straight into a glittering fantasy!',
      panels: [
        { env: 'yakshini', action: 'Golden spotlights shine on a sparkling lotus stage as imaginary cheers erupt.',
          narr: 'The forest found Harry’s deepest secret wish in half a second.' },
        { env: 'yakshini', action: 'A slick, fearless “Superstar Harry” illusion materializes wearing shades and a cool jacket holding a giant bouquet.',
          chars: [{ id: 'harry', x: 200, y: 244, expr: 'grin', pose: 'hero' }],
          say: [{ who: 'Fake Harry', text: 'Step aside, buddy. I’m here to sweep Rashmika off her feet effortlessly!', x: 50, y: 12, tail: 'd' }] },
        { env: 'yakshini', action: 'Real Harry stares horrified AND deeply jealous of his own illusion!',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'shock' }],
          say: [{ who: 'Real Harry', text: 'Hey!! That’s MY hair — wait, why do I look SO cool?!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'yakshini', action: 'Across the lotus pond, real Rashmika steps through the mist right between BOTH Harrys!',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'shock' }],
          say: [{ who: 'Rashmika', text: 'WAIT A MINUTE! Why are there TWO Harrys?!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 82, title: 'Which Harry Is Real?', env: 'yakshini', layout: '3bot',
      scene: 'EXT. LOTUS POND — NIGHT. The ultimate comedy romance test!',
      panels: [
        { env: 'yakshini', action: 'Fake Harry smoothly drops to one knee reciting perfect poetry.',
          chars: [{ id: 'harry', x: 200, y: 244, expr: 'smirk', pose: 'hero' }],
          say: [{ who: 'Fake Harry', text: '“My heart beats fearless as the stars, fair Rashmika! Come stay in this forest forever!”', x: 50, y: 12, tail: 'd' }] },
        { env: 'yakshini', action: 'Real Harry sweats buckets, stammering wildly, tripping slightly over a lotus root.',
          chars: [{ id: 'harry', x: 200, y: 250, expr: 'blush', pose: 'panic' }],
          say: [{ who: 'Real Harry', text: 'Uh—hi! Don’t listen to him! Also I think a frog just crawled on my sock—AAA!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'yakshini', action: 'Rashmika laughs sweetly and immediately grabs REAL Harry’s trembling sleeve!',
          chars: [{ id: 'rashmika', x: 148, y: 244, expr: 'laugh' }, { id: 'harry', x: 252, y: 246, expr: 'happy' }],
          say: [{ who: 'Rashmika', text: 'Easy choice! Real Harry always trips before finishing a sentence — and I like him that way!', x: 48, y: 12, tail: 'dl' }] }
      ]
    },
    { page: 83, title: '“Best Night of My Life”', env: 'yakshini', layout: '2v',
      scene: 'EXT. LOTUS POND — NIGHT. Fake Harry explodes in annoyed emerald smoke.',
      panels: [
        { env: 'yakshini', action: 'Fake Harry shrieks melting back into a confused Yakshini!',
          chars: [{ id: 'yakshini', x: 200, y: 240, expr: 'angry' }],
          say: [{ who: 'Yakshini', text: 'WHO prefers the clumsy one?! Love makes zero sense!', x: 50, y: 14, tail: 'd', type: 'shout' }] },
        { env: 'yakshini', action: 'Harry floats mentally six feet off the ground staring dreamily at Rashmika.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'blush' }],
          say: [{ who: 'Harry', text: 'She likes me clumsy... I’m gonna trip on purpose from now on.', x: 50, y: 14, tail: 'd', type: 'thought' }] }
      ]
    },
    { page: 84, title: 'Nancy’s Echo Test', env: 'yakshini', layout: '3stack',
      scene: 'EXT. CANOPY ARCH — NIGHT. Nancy reunites with Roman, Harry and Rashmika!',
      panels: [
        { env: 'yakshini', action: 'Nancy claps sharply twice inside the misty canyon — counting the echo delay!',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined' }],
          sfx: { text: 'CLAP! CLAP! ...clap!', x: 52, y: 22, color: 'white' },
          say: [{ who: 'Nancy', text: 'Aha! Real trees bounce sound back once! Yakshini mist absorbs sound completely!', x: 50, y: 66, tail: 'd' }] },
        { env: 'yakshini', action: 'Nancy shouts out a test rhythm — every fake voice collapses into silence while a true echo guides them left!',
          chars: [{ id: 'nancy', x: 135, y: 244, expr: 'grin', pose: 'point' }, { id: 'roman', x: 215, y: 244, expr: 'happy' }, { id: 'rashmika', x: 285, y: 244, expr: 'happy' }],
          say: [{ who: 'Roman', text: 'Look! Follow the echo path! Wait — where’s Kabir?!', x: 52, y: 12, tail: 'd' }] },
        { env: 'yakshini', action: 'Kabir walks calmly out of a dense silver fog bank totally untouched.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'neutral' }],
          say: [{ who: 'Kabir', text: 'Right here. Nothing tempted me.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 85, title: 'Nothing Tempted Him?', env: 'yakshini', layout: '2h',
      scene: 'EXT. BANYAN PATH — NIGHT. Subtle chill beneath the warm fireflies.',
      panels: [
        { env: 'yakshini', action: 'Rashmika tilts her head softly curious.',
          chars: [{ id: 'rashmika', x: 150, y: 244, expr: 'neutral' }, { id: 'kabir', x: 255, y: 244, expr: 'smirk' }],
          say: [{ who: 'Rashmika', text: 'Not even a memory of home? Or your Nani’s kitchen?', x: 40, y: 12, tail: 'dl' }, { who: 'Kabir', text: 'Illusions need desire to hook into. I keep my wishes quiet.', x: 66, y: 42, tail: 'dr' }] },
        { env: 'yakshini', action: 'High in the canopy, the Yakshini Queen lowers her shimmering veil, staring sharply down at Kabir.',
          chars: [{ id: 'yakshini', x: 200, y: 230, expr: 'angry' }],
          say: [{ who: 'Queen', text: 'Hold the forest! The gate does NOT open until every traveler pays a song or a secret!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 86, title: 'The Yakshini Queen', env: 'yakshini', layout: 'splash',
      scene: 'EXT. SINGING RIVER — NIGHT. A massive lotus barge floats atop glowing turquoise water.',
      panels: [{ env: 'yakshini', zoom: 'wide',
        action: 'Splash panel of the majestic Yakshini Queen crowned in golden lotuses summoning glowing silk ribbons across the river.',
        chars: [{ id: 'yakshini', x: 200, y: 214, expr: 'angry' }, { id: 'roman', x: 84, y: 252, expr: 'shock' }, { id: 'nancy', x: 140, y: 252, expr: 'determined' }, { id: 'rashmika', x: 260, y: 252, expr: 'shock' }, { id: 'harry', x: 316, y: 254, expr: 'terrified' }],
        narr: 'The Singing River carried memories downstream. Stepping into it uninvited erased who you loved.'
      }]
    },
    { page: 87, title: 'A Secret or a Song', env: 'yakshini', layout: '4grid',
      scene: 'EXT. RIVERBANK — NIGHT. The Queen demands tribute to lower the glowing silk barrier.',
      panels: [
        { env: 'yakshini', action: 'The Queen points gracefully at all five friends.',
          chars: [{ id: 'yakshini', x: 200, y: 236, expr: 'smirk' }],
          say: [{ who: 'Queen', text: 'One honest secret from the heart! Lies turn you to lotus bark!', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'yakshini', action: 'Roman shoves Harry forward instantly with a wicked grin.',
          chars: [{ id: 'roman', x: 145, y: 244, expr: 'grin' }, { id: 'harry', x: 250, y: 246, expr: 'terrified' }],
          say: [{ who: 'Roman', text: 'Harry has a VERY honest secret! Tell the nice tree lady, bro!', x: 42, y: 12, tail: 'dl' }] },
        { env: 'yakshini', action: 'Harry turns beet red, waving both arms wildly.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'blush', pose: 'panic' }],
          say: [{ who: 'Harry', text: 'FINE! I’M TERRIFIED OF EVERYTHING! Dark rooms, ghosts, lizards, thunder — ALL OF IT!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'yakshini', action: 'He looks softly at Rashmika, suddenly calm.',
          chars: [{ id: 'harry', x: 155, y: 246, expr: 'happy' }, { id: 'rashmika', x: 250, y: 244, expr: 'blush' }],
          say: [{ who: 'Harry', text: '...I just pretend to be brave because Rashmika deserves someone brave beside her.', x: 46, y: 12, tail: 'dl' }] }
      ]
    },
    { page: 88, title: 'The River Opens', env: 'yakshini', layout: '3top',
      scene: 'EXT. SINGING RIVER — NIGHT. A hush falls over the glittering grove.',
      panels: [
        { env: 'yakshini', action: 'Golden lotuses burst open across the entire river, forming glowing stepping stones!',
          sfx: { text: 'BLOOOM!!', x: 50, y: 24, color: 'yellow' },
          narr: 'Not a single lie lived inside that sentence. The magic obeyed immediately.' },
        { env: 'yakshini', action: 'The Yakshini Queen bows slightly, genuinely moved.',
          chars: [{ id: 'yakshini', x: 200, y: 234, expr: 'happy' }],
          say: [{ who: 'Queen', text: 'True courage is shaking and stepping forward anyway. Pass safely, foolish boy.', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'yakshini', action: 'Rashmika whispers sweetly bumping Harry’s shoulder.',
          chars: [{ id: 'rashmika', x: 150, y: 244, expr: 'happy' }, { id: 'harry', x: 250, y: 246, expr: 'blush' }],
          say: [{ who: 'Rashmika', text: 'You don’t need to pretend anymore, Harry. You already are brave.', x: 44, y: 12, tail: 'dl' }] }
      ]
    },
    { page: 89, title: 'Crossing the Lotus Stones', env: 'yakshini', layout: '3stack',
      scene: 'EXT. SINGING RIVER — NIGHT. Stepping lightly over giant glowing petals.',
      panels: [
        { env: 'yakshini', action: 'The friends hop gracefully from petal to petal as twinkling fish glide beneath them.',
          chars: [{ id: 'roman', x: 86, y: 246, expr: 'happy', pose: 'walk' }, { id: 'nancy', x: 152, y: 246, expr: 'happy', pose: 'walk' }, { id: 'rashmika', x: 218, y: 246, expr: 'happy', pose: 'walk' }, { id: 'harry', x: 282, y: 246, expr: 'grin', pose: 'walk' }],
          narr: 'Every step chimed gently like a brass bowl.' },
        { env: 'yakshini', action: 'As “Kabir” steps onto the last lotus, the glowing pink petal instantly wilts brown beneath his boot!',
          chars: [{ id: 'kabir', x: 200, y: 246, expr: 'neutral' }],
          sfx: { text: 'WILT...', x: 56, y: 74, color: 'red' } },
        { env: 'yakshini', action: 'Nobody notices — they are already cheering at the towering sandstone arch rising through the trees ahead!',
          narr: 'Sand swirled gently around golden arches glowing against an indigo sky.' }
      ]
    },
    { page: 90, title: 'Warmth of Sandstone', env: 'jinn', layout: '2h',
      scene: 'EXT. BORDER DUNES — NIGHT. Leaving the humid forest into crisp desert night.',
      panels: [
        { env: 'jinn', action: 'Cool brass wind brushes their cheeks as floating amber lamps light a desert road.',
          chars: [{ id: 'roman', x: 105, y: 246, expr: 'shock' }, { id: 'nancy', x: 165, y: 246, expr: 'happy' }, { id: 'rashmika', x: 225, y: 246, expr: 'happy' }, { id: 'harry', x: 280, y: 246, expr: 'happy' }],
          narr: 'Realm IV lay ahead — domes of hammered brass, minarets piercing midnight lapis, and smokeless cyan flame.' },
        { env: 'jinn', action: 'Roman glances curiously at Kabir, who suddenly stops dead staring up at the golden crescent domes.',
          chars: [{ id: 'roman', x: 145, y: 244, expr: 'neutral' }, { id: 'kabir', x: 255, y: 244, expr: 'shock' }],
          say: [{ who: 'Kabir', text: 'The... the Jinn Kingdom.', x: 66, y: 12, tail: 'dr', type: 'whisper' }] }
      ]
    },
    { page: 91, title: 'The Skeptic’s Heritage', env: 'jinn', layout: '3bot',
      scene: 'EXT. SANDSTONE RIDGE — NIGHT. A rare moment of real tension inside Kabir.',
      panels: [
        { env: 'jinn', action: 'Nancy places a gentle hand on Kabir’s arm.',
          chars: [{ id: 'nancy', x: 148, y: 244, expr: 'neutral' }, { id: 'kabir', x: 252, y: 244, expr: 'neutral' }],
          say: [{ who: 'Nancy', text: 'Hey, are you okay? You look like you recognize this place.', x: 42, y: 12, tail: 'dl' }] },
        { env: 'jinn', action: 'Kabir recovers instantly with a sharp smile.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'smirk' }],
          say: [{ who: 'Kabir', text: 'Just reminded me of my Nani’s stories. “Created from smokeless fire — free will, good and bad, law and honor.” Never thought I’d see a whole city of them.', x: 50, y: 12, tail: 'd' }] },
        { env: 'jinn', action: 'Two towering brass-armored Jinn guards swoop smoothly down from the minaret blocking their path!',
          chars: [{ id: 'jinn', x: 128, y: 236, expr: 'angry' }, { id: 'jinn', x: 272, y: 236, expr: 'angry' }],
          sfx: { text: 'WHOOOSH!!', x: 50, y: 18, color: 'cyan' } }
      ]
    },
    { page: 92, title: '“Halt, Travelers!”', env: 'jinn', layout: '4grid',
      scene: 'EXT. BRASS CITY GATE — NIGHT. Swirling blue fire hovers beneath ornate armor.',
      panels: [
        { env: 'jinn', action: 'A Jinn Captain points a gleaming brass scimitar gently downward.',
          chars: [{ id: 'jinn', x: 200, y: 236, expr: 'angry' }],
          say: [{ who: 'Jinn Captain', text: 'Halt! Our lamp sensors smell illegal LIVING warmth inside your coats!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'jinn', action: 'Harry dives behind Roman instantly forgetting his cool speech five minutes ago.',
          chars: [{ id: 'harry', x: 145, y: 248, expr: 'terrified' }, { id: 'roman', x: 245, y: 244, expr: 'laugh' }],
          say: [{ who: 'Harry', text: 'OKAY, I’M SCARED AGAIN! BIG BLUE FIRE GUY!', x: 42, y: 12, tail: 'dl', type: 'shout' }] },
        { env: 'jinn', action: 'Nancy steps forward raising both palms calmly.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Nancy', text: 'We mean zero harm! We request formal sanctuary under the Law of Hospitality!', x: 50, y: 12, tail: 'd' }] },
        { env: 'jinn', action: 'The Jinn Captain pauses — deeply impressed — and lowers his blade.',
          chars: [{ id: 'jinn', x: 200, y: 236, expr: 'neutral' }],
          say: [{ who: 'Jinn Captain', text: 'Then plead your case before the Qazi at sunrise bell!', x: 50, y: 14, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 93, title: 'Escort Through the Brass Market', env: 'jinn', layout: '2v',
      scene: 'EXT. JINN BAZAAR — NIGHT. Floating copper carpets, glowing spice jars, geometric marble alleys.',
      panels: [
        { env: 'jinn', zoom: 'wide', action: 'Wonder-filled view of towering domes and floating brass lanterns over buzzing lanes.',
          narr: 'Unlike Chudails or Pishachas, Jinn did not hate humans. They ran courts, treaties, libraries, and markets.' },
        { env: 'jinn', action: 'Harry stares drooling at a glowing street stall labeled “FLAMING SAMOSAS”.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'happy', prop: 'samosa' }],
          say: [{ who: 'Harry', text: 'Ooh!! Samosas! Can I make one teeny-tiny wish for spicy chutney?', x: 50, y: 12, tail: 'd' }] }
      ]
    },
    { page: 94, title: 'Don’t Wish With Jinn!', env: 'jinn', layout: '3top',
      scene: 'EXT. JINN BAZAAR — NIGHT. Classic comedy beat!',
      panels: [
        { env: 'jinn', action: 'Roman slaps his own forehead in total panic.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'shock' }],
          say: [{ who: 'Roman', text: 'HARRY, NEVER SAY “WISH” IN FRONT OF A JINN!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'jinn', action: 'POOF! A tiny vendor snaps blue fingers — handing Harry a sizzling smoking locust-pepper pastry!',
          chars: [{ id: 'jinn', x: 145, y: 236, expr: 'grin' }, { id: 'harry', x: 255, y: 246, expr: 'shock', prop: 'samosa' }],
          sfx: { text: 'POOF! SIZZLE!', x: 50, y: 20, color: 'cyan' } },
        { env: 'jinn', action: 'Harry takes one bite — flames shoot harmlessly out his ears as Rashmika bursts laughing!',
          chars: [{ id: 'harry', x: 155, y: 246, expr: 'scream' }, { id: 'rashmika', x: 255, y: 244, expr: 'laugh' }],
          say: [{ who: 'Harry', text: 'MY TONGUE IS NOW A DRAGON!! WATER!!', x: 42, y: 12, tail: 'dl', type: 'shout' }] }
      ]
    },
    { page: 95, title: 'The Brass Palace Gates', env: 'jinn', layout: '2h',
      scene: 'EXT. PALACE OF THE QAZI — NIGHT. Enormous inlaid arches inscribed with golden calligraphy of peace.',
      panels: [
        { env: 'jinn', action: 'The palace doors glow with warm amber geometric light as guards beckon them inside.',
          narr: 'The floor beneath the archway carried the ancient inlaid seal of peace — the Pact of Suleiman.' },
        { env: 'jinn', action: 'Roman, Nancy, Rashmika and Harry step cleanly across the glowing silver threshold.',
          chars: [{ id: 'roman', x: 110, y: 246, expr: 'determined' }, { id: 'nancy', x: 175, y: 246, expr: 'determined' }, { id: 'rashmika', x: 238, y: 246, expr: 'neutral' }, { id: 'harry', x: 298, y: 246, expr: 'scared' }] }
      ]
    },
    { page: 96, title: 'Chapter 5 Finale — Enter Realm IV', env: 'jinn', layout: 'splash',
      scene: 'EXT. PALACE THRESHOLD — NIGHT. The towering brass courtroom waits inside.',
      panels: [{ env: 'jinn', zoom: 'wide',
        action: 'Splash reveal of Realm IV: The Jinn Kingdom Courtyard & the towering Qazi seated on a floating brass throne above smokeless cyan fire.',
        chars: [{ id: 'jinn', x: 200, y: 214, expr: 'neutral' }, { id: 'jinn', x: 78, y: 242, expr: 'angry' }, { id: 'jinn', x: 322, y: 242, expr: 'angry' }],
        narr: 'END OF CHAPTER 5 • Realm IV: The Jinn Kingdom. Here, cleverness isn’t enough — only law and honor win your life.'
      }]
    }
  ];

  P.forEach((pg) => window.PRETLOK_PAGES.push(Object.assign({ chapter: ch, realm: r }, pg)));
})();
