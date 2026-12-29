/* Chapter 8 — Realm VI: The Khavis Mountains (Pages 133–150) */
(function () {
  window.PRETLOK_CHAPTERS.push({
    id: 'ch8', num: '08', title: 'Realm VI — Khavis Mountains', realm: 'Khavis Mountains',
    start: 133, end: 150, color: '#9cd6ff', summary: 'Harry saves Rashmika in front of the Khavis Chieftain, wins warrior respect, and Clue #5 exposes zero frost breath.'
  });

  const ch = 'ch8', r = 'Realm VI: Khavis Mountains';
  const P = [
    { page: 133, title: 'Chapter 8 Splash — Hanging Over Nothing', env: 'khavis', layout: 'splash',
      scene: 'EXT. KHAVIS CHASM — NIGHT. Snowflakes whip sideways around the swinging rope.',
      panels: [{ env: 'khavis', fx: 'rain',
        action: 'Splash panel: Harry’s knuckles burn white against the braided rope while holding Rashmika securely above the howling void!',
        chars: [{ id: 'harry', x: 170, y: 196, expr: 'determined', pose: 'hero' }, { id: 'rashmika', x: 228, y: 252, expr: 'shock' }],
        narr: 'CHAPTER 8: REALM VI — THE KHAVIS MOUNTAINS • “Hold on, Rashmika! My arms weigh like soggy noodles, so let’s make this fast!”'
      }]
    },
    { page: 134, title: 'The Haul Up', env: 'khavis', layout: '3top',
      scene: 'EXT. BELL BRIDGE — NIGHT. Teamwork saves both of them.',
      panels: [
        { env: 'khavis', action: 'Roman and Nancy scramble across the wooden planks grabbing Harry’s jacket collar together!',
          chars: [{ id: 'roman', x: 120, y: 244, expr: 'determined', pose: 'reach' }, { id: 'nancy', x: 200, y: 244, expr: 'determined', pose: 'reach' }, { id: 'harry', x: 280, y: 246, expr: 'scream' }],
          say: [{ who: 'Roman', text: 'ONE! TWO! HEAVE!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'khavis', action: 'WHOOSH — both Harry and Rashmika crash safely back onto the icy ledge!',
          chars: [{ id: 'harry', x: 155, y: 250, expr: 'dizzy' }, { id: 'rashmika', x: 250, y: 248, expr: 'sad' }],
          sfx: { text: 'THUD! PHEW!', x: 50, y: 20, color: 'white' } },
        { env: 'khavis', action: 'Rashmika throws her arms around Harry’s neck crying happy tears while Harry turns bright tomato red!',
          chars: [{ id: 'rashmika', x: 165, y: 246, expr: 'happy' }, { id: 'harry', x: 235, y: 246, expr: 'blush' }],
          say: [{ who: 'Rashmika', text: 'You jumped off a cliff for me, Harry!! You idiot — thank you!!', x: 50, y: 12, tail: 'd' }] }
      ]
    },
    { page: 135, title: 'Surrounded!', env: 'khavis', layout: '2h',
      scene: 'EXT. FAR CLIFF LEDGE — NIGHT. Thunder rumbles as steel boots hit frost stone.',
      panels: [
        { env: 'khavis', action: 'Six towering Khavis warriors encircle the five friends with lowered spears.',
          chars: [{ id: 'khavis', x: 82, y: 244, expr: 'evil' }, { id: 'khavis', x: 200, y: 240, expr: 'evil' }, { id: 'khavis', x: 318, y: 244, expr: 'evil' }],
          narr: 'The cheers lasted two seconds. The Chieftain stepped forward.' },
        { env: 'khavis', action: 'The colossal Khavis Chieftain lowers his grinning carved head toward Harry.',
          chars: [{ id: 'khavis', x: 145, y: 236, expr: 'angry' }, { id: 'harry', x: 255, y: 246, expr: 'terrified' }],
          say: [{ who: 'Chieftain', text: 'Speak, trembling twig! Why did a creature shaking like grass dive off my chasm?', x: 46, y: 12, tail: 'dl', type: 'shout' }] }
      ]
    },
    { page: 136, title: 'Harry’s Clumsy Speech', env: 'khavis', layout: '3bot',
      scene: 'EXT. CLIFF LEDGE — NIGHT. Wind suddenly drops around the warrior circle.',
      panels: [
        { env: 'khavis', action: 'Harry gulps hard standing weakly in front of Rashmika.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'scared' }],
          say: [{ who: 'Harry', text: 'B-because... bravery isn’t not being scared! Being scared and jumping ANYWAY because someone matters — that’s what I did!', x: 50, y: 12, tail: 'd' }] },
        { env: 'khavis', action: 'Vetaal’s tiny brass bell inside Harry’s pocket chimes softly ONCE on its own!',
          sfx: { text: 'TING...', x: 50, y: 40, color: 'yellow' },
          narr: 'A clear warm note cut straight through the howling blizzard.' },
        { env: 'khavis', action: 'The giant Khavis Chieftain bursts into a booming laugh — slamming his fist across his chest in warrior salute!',
          chars: [{ id: 'khavis', x: 200, y: 238, expr: 'laugh' }],
          say: [{ who: 'Chieftain', text: 'HA! My own soldiers fled quieter than that! You have a LION hidden inside a mouse, boy!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 137, title: 'Warrior’s Salute', env: 'khavis', layout: '4grid',
      scene: 'EXT. KHAVIS CAMP — NIGHT. Instant turnaround from deadly ambush to roaring respect!',
      panels: [
        { env: 'khavis', action: 'Every Khavis warrior snaps their spear upright clearing a golden torch-lit path upward.',
          chars: [{ id: 'khavis', x: 112, y: 244, expr: 'neutral' }, { id: 'khavis', x: 288, y: 244, expr: 'neutral' }],
          say: [{ who: 'Chieftain', text: 'Take the Dawn Pass! No hunter shall step across our ridge while I breathe smoke!', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'khavis', action: 'Roman beams slapping Harry’s shoulders so hard he nearly topples.',
          chars: [{ id: 'roman', x: 150, y: 244, expr: 'laugh' }, { id: 'harry', x: 250, y: 246, expr: 'happy' }],
          say: [{ who: 'Roman', text: 'HARRY! LEGEND! Next time I’m calling you Captain Noodle-Arms!', x: 42, y: 12, tail: 'dl' }] },
        { env: 'khavis', action: 'Nancy laughs wiping frost off her glasses.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'happy' }],
          say: [{ who: 'Nancy', text: 'Okay, I officially apologize for calling you clueless. That was amazing.', x: 50, y: 14, tail: 'd' }] },
        { env: 'khavis', action: 'Rashmika wipes a tear grinning brightly beside Harry.',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'blush' }],
          say: [{ who: 'Rashmika', text: 'Best hero ever. Even with chattering teeth.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 138, title: 'Funny Break — Khavis Wrestling Offer', env: 'khavis', layout: '2v',
      scene: 'EXT. RIDGE CAMP — NIGHT. A giant warrior playfully taps Roman’s bicep.',
      panels: [
        { env: 'khavis', action: 'A grinning Khavis flexes offering a friendly arm-wrestle.',
          chars: [{ id: 'khavis', x: 145, y: 240, expr: 'grin' }, { id: 'roman', x: 255, y: 244, expr: 'shock' }],
          say: [{ who: 'Warrior', text: 'Strong friends! One quick match before sunrise?!', x: 44, y: 12, tail: 'dl', type: 'ghost' }] },
        { env: 'khavis', action: 'Roman instantly points behind himself toward Harry!',
          chars: [{ id: 'roman', x: 145, y: 244, expr: 'smirk', pose: 'point' }, { id: 'harry', x: 255, y: 246, expr: 'terrified' }],
          say: [{ who: 'Roman', text: 'Harry’s the boss! Wait — actually we left the stove on in Gujarat! Gotta sprint!!', x: 46, y: 12, tail: 'dl' }] }
      ]
    },
    { page: 139, title: 'The Summit Climb', env: 'khavis', layout: '3stack',
      scene: 'EXT. DAWN PASS STAIRS — NIGHT. High above the storm clouds.',
      panels: [
        { env: 'khavis', zoom: 'wide', action: 'A breathtaking view of five tiny figures trudging along a snowy obsidian staircase toward the violet horizon.',
          narr: 'Above the clouds, the sky began turning from pitch black to bruised plum. Dawn was less than an hour away.' },
        { env: 'khavis', action: 'Nancy checks her pocket compass — the brass needle spins straight toward an upside-down silhouette floating in the stars!',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'shock' }],
          say: [{ who: 'Nancy', text: 'Look up!! Is that... a city hanging UPSIDE DOWN?!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'betaal', action: 'Far overhead floats the majestic Betaal Citadel anchored by colossal inverted banyan roots!',
          narr: 'Realm VII. The end of the road.' }
      ]
    },
    { page: 140, title: 'Checking the Time', env: 'khavis', layout: '2h',
      scene: 'EXT. SUMMIT RIDGE — NIGHT. Subtle purple sunrise glow edges the far clouds.',
      panels: [
        { env: 'khavis', action: 'Roman claps both hands together blowing warm air.',
          chars: [{ id: 'roman', x: 148, y: 244, expr: 'grin' }, { id: 'rashmika', x: 252, y: 244, expr: 'happy' }],
          say: [{ who: 'Roman', text: 'We actually survived six realms! One more and it’s hot masala chai at Dadi’s!', x: 42, y: 12, tail: 'dl' }] },
        { env: 'khavis', action: 'Rashmika smiles warmly thinking of her mother.',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'happy' }],
          say: [{ who: 'Rashmika', text: 'I’m calling Mom the second we hit cell signal. I’ll tell her she wasn’t crazy—I just visited a ghost bazaar.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 141, title: 'Nancy Notices Something Weird', env: 'khavis', layout: '3top',
      scene: 'EXT. FROST STAIRS — NIGHT. Nancy stops to tie her shawl and glances downward.',
      panels: [
        { env: 'khavis', action: 'Wind sprays fresh powder snow across the steep stairs.',
          narr: 'Temperature: minus four degrees.' },
        { env: 'khavis', action: 'Thick white breath plumes curl past Roman, Nancy, Harry and Rashmika’s lips!',
          chars: [{ id: 'roman', x: 108, y: 246, expr: 'neutral' }, { id: 'nancy', x: 170, y: 246, expr: 'neutral' }, { id: 'rashmika', x: 232, y: 246, expr: 'neutral' }, { id: 'harry', x: 294, y: 246, expr: 'happy' }],
          narr: 'Four warm clouds drifting cleanly into the night.' },
        { env: 'khavis', action: 'Nancy slowly turns her head back toward “Kabir.”',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'shock' }],
          say: [{ who: 'Nancy', text: 'Wait... why isn’t he shivering?', x: 50, y: 14, tail: 'd', type: 'thought' }] }
      ]
    },
    { page: 142, title: 'The Coldest Question', env: 'khavis', layout: '2v',
      scene: 'EXT. FROST STAIRS — NIGHT.',
      panels: [
        { env: 'khavis', action: 'Nancy steps slightly closer watching his green overshirt closely.',
          chars: [{ id: 'nancy', x: 148, y: 244, expr: 'skeptical' }, { id: 'kabir', x: 252, y: 244, expr: 'neutral' }],
          say: [{ who: 'Nancy', text: 'Kabir... aren’t you freezing? You don’t even have a jacket on.', x: 40, y: 12, tail: 'dl' }] },
        { env: 'khavis', action: '“Kabir” smiles effortlessly — ZERO fog leaving his lips.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'smirk' }],
          say: [{ who: 'Kabir', text: 'Fast metabolism, Nancy. Keep climbing — dawn won’t wait.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 143, title: 'Connecting the Dots', env: 'khavis', layout: '3bot',
      scene: 'EXT. FROST STAIRS — NIGHT. Nancy’s sharp logical mind finally clicks into full detective alarm mode!',
      panels: [
        { env: 'khavis', action: 'Nancy whispers hurriedly pulling Roman’s sleeve back.',
          chars: [{ id: 'nancy', x: 148, y: 244, expr: 'scared' }, { id: 'roman', x: 252, y: 244, expr: 'shock' }],
          say: [{ who: 'Nancy', text: 'Roman. Don’t look back yet. Check his clues with me right now.', x: 42, y: 12, tail: 'dl', type: 'whisper' }] },
        { env: 'khavis', action: 'Quick memory list flashing through Nancy’s notebook pages: Chudail warning, Jinn silver floor, Brahmarakshas pillar!',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'terrified', prop: 'notebook' }],
          say: [{ who: 'Nancy', text: 'Skipped the Silver Seal. Knew an ancient proverb. Never blinked in the storm...', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'khavis', action: 'Roman turns pale whispering back.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'scared' }],
          say: [{ who: 'Roman', text: 'Nancy... look at the snow right behind him.', x: 50, y: 12, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 144, title: 'Zero Frost, Zero Breath', env: 'khavis', layout: 'splash', clueId: 'clue-5',
      scene: 'EXT. SUMMIT SNOW — NIGHT. The final chilling clue before the storm breaks.',
      panels: [{ env: 'khavis', zoom: 'wide',
        action: 'Chilling splash: Four sets of deep frost-vapor footprints march cleanly uphill across the fresh white snow — while behind “Kabir’s” boots, the snow lies almost untouched, with zero breath fog in the freezing air.',
        chars: [{ id: 'kabir', x: 200, y: 242, expr: 'smirk', pose: 'walk' }],
        narr: 'CLUE #5 — Minus four degrees. Four clouds of warm human breath. Four deep tracks. And one figure leaving almost nothing behind.',
        sfx: { text: 'SILENT... COLD...', x: 50, y: 18, color: 'cyan' }
      }]
    },
    { page: 145, title: 'Act Normal!', env: 'khavis', layout: '2h',
      scene: 'EXT. SKY-CHAIN GATE — NIGHT. Only yards from the Seventh Territory.',
      panels: [
        { env: 'khavis', action: 'Roman squeezes Nancy’s hand tightly whispering fast.',
          chars: [{ id: 'roman', x: 148, y: 244, expr: 'angry' }, { id: 'nancy', x: 252, y: 244, expr: 'determined' }],
          say: [{ who: 'Roman', text: 'Don’t confront him on a mountain cliff! Wait till we reach Vetaal Kaka at the Gate!', x: 44, y: 12, tail: 'dl', type: 'whisper' }] },
        { env: 'betaal', action: 'A glowing chain-elevator descends quietly from the floating inverted banyan roots!',
          sfx: { text: 'RATTLE... CLINK...', x: 50, y: 38, color: 'yellow' },
          narr: 'The chariot to Realm VII had arrived.' }
      ]
    },
    { page: 146, title: 'Ascending to the Seventh Realm', env: 'betaal', layout: '3top',
      scene: 'EXT. FLOATING CHAIN PLATFORM — PRE-DAWN. Rising high above the clouds into violet-and-coral twilight.',
      panels: [
        { env: 'betaal', zoom: 'wide', action: 'The five friends stand tightly together on a drifting sandstone slab pulled by luminous banyan roots.',
          chars: [{ id: 'roman', x: 96, y: 246, expr: 'determined' }, { id: 'nancy', x: 150, y: 246, expr: 'determined' }, { id: 'rashmika', x: 204, y: 246, expr: 'shock' }, { id: 'harry', x: 258, y: 246, expr: 'happy', prop: 'lamp' }, { id: 'kabir', x: 312, y: 246, expr: 'smirk' }],
          narr: 'Below them lay all six realms shrinking beneath indigo clouds.' },
        { env: 'betaal', action: 'Harry gently points to the faint peach glow creeping along the horizon.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'happy', prop: 'lamp' }],
          say: [{ who: 'Harry', text: 'Look! Sunrise is coming! We’re almost home!!', x: 50, y: 12, tail: 'd' }] },
        { env: 'betaal', action: '“Kabir” smiles softly staring NOT at the sunrise — but down toward a glowing crack in the banyan shadows.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'smirk' }],
          say: [{ who: 'Kabir', text: 'Almost home indeed.', x: 50, y: 14, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 147, title: 'Vetaal Kaka’s Grand Welcome', env: 'betaal', layout: '4grid',
      scene: 'EXT. BETAAL CITADEL — PRE-DAWN. Stepping onto gleaming obsidian plazas lit by coral dawn.',
      panels: [
        { env: 'betaal', action: 'Vetaal Kaka drops down upside-down grinning wildly from a giant hanging root!',
          chars: [{ id: 'betaal', x: 200, y: 148, expr: 'grin', pose: 'upside-down' }],
          say: [{ who: 'Vetaal Kaka', text: 'WELL, WELL! You actually survived all six territories! I owe my cousin five gold shadows!', x: 50, y: 66, tail: 'd', type: 'ghost' }] },
        { env: 'betaal', action: 'Roman laughs running up to greet him.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin' }],
          say: [{ who: 'Roman', text: 'Kaka! You never told us you were the Gatekeeper of Realm VII!', x: 50, y: 14, tail: 'd' }] },
        { env: 'betaal', action: 'Vetaal Kaka flips upright tapping his glowing brass staff.',
          chars: [{ id: 'vetaal', x: 200, y: 244, expr: 'smirk', prop: 'staff' }],
          say: [{ who: 'Vetaal Kaka', text: 'Secrets keep a riddle juicy! Hurry — the Dawn Gate opens in twelve minutes!', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'betaal', action: 'Far down the sky-chains, hundreds of furious glowing eyes begin climbing upward like a tidal wave!',
          sfx: { text: 'ROOOAAAR!!', x: 50, y: 20, color: 'red' },
          narr: 'The hunters had caught their trail at last.' }
      ]
    },
    { page: 148, title: 'The Swarm Rises', env: 'betaal', layout: '2h',
      scene: 'EXT. CITADEL RAMP — PRE-DAWN. Thousands of Pretlok spirits race up the giant floating roots!',
      panels: [
        { env: 'betaal', fx: 'speed', action: 'Dark silhouettes spill up the horizon — Pishachas, rogue Ifrits, shadow hunters screaming for warm bodies!',
          chars: [{ id: 'pishach', x: 96, y: 244, expr: 'evil' }, { id: 'jinn', x: 200, y: 236, expr: 'evil' }, { id: 'pishach', x: 304, y: 244, expr: 'evil' }],
          say: [{ who: 'Swarm', text: 'STOP THE HUMANS! ONE BODY FOR EARTH!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'betaal', action: 'Vetaal Kaka slams his staff — raising a ringing golden force-wall across the lower roots!',
          chars: [{ id: 'vetaal', x: 200, y: 244, expr: 'angry', prop: 'staff' }],
          sfx: { text: 'BOOM!! KZZT!!', x: 50, y: 24, color: 'yellow' } }
      ]
    },
    { page: 149, title: 'The Final Riddle Before the Gate', env: 'betaal', layout: '3bot',
      scene: 'EXT. DAWN GATE BRIDGE — PRE-DAWN. Towering stone arches glow golden-coral ahead.',
      panels: [
        { env: 'betaal', action: 'The friends rush onto the bridge as Vetaal holds the golden barrier straining.',
          chars: [{ id: 'vetaal', x: 145, y: 244, expr: 'determined', prop: 'staff' }, { id: 'roman', x: 255, y: 244, expr: 'shock' }],
          say: [{ who: 'Vetaal Kaka', text: 'The barrier holds ten minutes! Run straight to the Dawn Arch — read the inscription BEFORE you step!', x: 48, y: 12, tail: 'dl', type: 'shout' }] },
        { env: 'dawn', action: 'Golden dawn rays slice gently through the towering carved stone archway ahead.',
          narr: 'Home felt so close they could almost smell hot chai and Gujarat earth.' },
        { env: 'betaal', action: 'Behind them, Nancy glances once at “Kabir” — heart pounding faster than ever before.',
          chars: [{ id: 'nancy', x: 155, y: 244, expr: 'terrified' }, { id: 'kabir', x: 255, y: 244, expr: 'smirk' }],
          say: [{ who: 'Nancy', text: 'He didn’t even try to fight the swarm...', x: 42, y: 12, tail: 'dl', type: 'thought' }] }
      ]
    },
    { page: 150, title: 'Chapter 8 Finale — Enter Realm VII', env: 'betaal', layout: 'splash',
      scene: 'EXT. THE BETAAL REALM & DAWN GATE — PRE-DAWN. A breathtaking celestial clash of sunrise and midnight.',
      panels: [{ env: 'dawn', zoom: 'wide',
        action: 'Monumental splash: the golden Sunrise Gateway blazing open above violet clouds while thousands of spirits claw at the trembling root-barrier below.',
        chars: [{ id: 'roman', x: 100, y: 250, expr: 'determined' }, { id: 'nancy', x: 156, y: 250, expr: 'determined' }, { id: 'rashmika', x: 210, y: 250, expr: 'shock' }, { id: 'harry', x: 262, y: 250, expr: 'determined', prop: 'lamp' }, { id: 'kabir', x: 314, y: 250, expr: 'smirk' }],
        narr: 'END OF CHAPTER 8 • Realm VII: The Betaal Realm. Sunrise is here. Now comes the worst truth of all.'
      }]
    }
  ];

  P.forEach((pg) => window.PRETLOK_PAGES.push(Object.assign({ chapter: ch, realm: r }, pg)));
})();
