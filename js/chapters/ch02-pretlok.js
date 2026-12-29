/* Chapter 2 — "Insaan! Insaan Aa Gaya!" (Pages 25–42) */
(function () {
  window.PRETLOK_CHAPTERS.push({
    id: 'ch2', num: '02', title: '“Insaan! Insaan Aa Gaya!”', realm: 'Pretlok Bazaar & Baori',
    start: 25, end: 42, color: '#42d9c8', summary: 'A parallel spirit civilization panics at the sight of humans, Vetaal Kaka shelters them, and ghost-disguise boot camp begins!'
  });

  const ch = 'ch2', r = 'Pretlok Bazaar';
  const P = [
    { page: 25, title: 'Chapter 2 Splash — The Market of Spirits', env: 'pretlok', layout: 'splash',
      scene: 'EXT. PRETLOK BAZAAR — NIGHT. The friends stare frozen at a thriving supernatural town.',
      panels: [{ env: 'pretlok', zoom: 'wide',
        action: 'Splash panel showing the five friends surrounded by glowing stalls, floating lanterns, and oblivious ghost families.',
        chars: [
          { id: 'vendor', x: 72, y: 242, expr: 'grin', backFeet: true },
          { id: 'roman', x: 162, y: 248, expr: 'shock' },
          { id: 'nancy', x: 214, y: 248, expr: 'shock' },
          { id: 'harry', x: 266, y: 250, expr: 'terrified' },
          { id: 'headless', x: 334, y: 242, expr: 'grin' }
        ],
        narr: 'CHAPTER 2: “INSAAN! INSAAN AA GAYA!” • Pretlok wasn’t a graveyard. It was a city.'
      }]
    },
    { page: 26, title: 'Harry’s Brain Crashes', env: 'pretlok', layout: '4grid',
      scene: 'EXT. PRETLOK BAZAAR — NIGHT. Whispered panic in the middle of a crowded street.',
      panels: [
        { env: 'pretlok', action: 'Close-up on Harry’s eyes spinning in pure disbelief.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'dizzy' }],
          say: [{ who: 'Harry', text: 'Oh cool, a fancy-dress festival! Uncle, nice fake head under your arm!', x: 50, y: 12, tail: 'd' }] },
        { env: 'pretlok', action: 'The headless grandpa turns his arm-held head politely toward Harry and blinks.',
          chars: [{ id: 'headless', x: 200, y: 242, expr: 'happy' }],
          say: [{ who: 'Grandpa', text: 'Thank you, beta! Dropped it in the war of 1857.', x: 50, y: 14, tail: 'd', type: 'ghost' }] },
        { env: 'pretlok', action: 'Roman slaps a palm over Harry’s mouth before he screams.',
          chars: [{ id: 'roman', x: 155, y: 244, expr: 'terrified' }, { id: 'harry', x: 245, y: 246, expr: 'scream' }],
          say: [{ who: 'Roman', text: 'Shut up! Act dead! Smile stiffly!', x: 36, y: 12, tail: 'dl', type: 'whisper' }] },
        { env: 'pretlok', action: 'Nancy tries her hardest to keep rational while staring at the floating kid.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'shock' }],
          say: [{ who: 'Nancy', text: 'Maybe... wires? Holograms? No... there’s zero projection light...', x: 50, y: 12, tail: 'd', type: 'thought' }] }
      ]
    },
    { page: 27, title: 'The Accidental Touch', env: 'pretlok', layout: '3top',
      scene: 'EXT. PRETLOK BAZAAR — NIGHT. A playful floating ghost girl chases a glowing paper kite right into Roman!',
      panels: [
        { env: 'pretlok', action: 'The tiny floating girl zips down and accidentally grabs Roman’s bare wrist to steady herself.',
          chars: [{ id: 'kid', x: 152, y: 220, expr: 'happy' }, { id: 'roman', x: 242, y: 246, expr: 'shock' }],
          sfx: { text: 'THUMP... THUMP...', x: 48, y: 50, color: 'red' },
          narr: 'She felt warmth. She felt a pulse.' },
        { env: 'pretlok', zoom: 'closeup', action: 'Her glowing pale eyes widen in absolute terror!',
          chars: [{ id: 'kid', x: 200, y: 232, expr: 'terrified' }],
          say: [{ who: 'Ghost Girl', text: 'He’s... he’s HOT! And something is kicking inside his chest!!', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'pretlok', action: 'She points straight at Roman and shrieks at the top of her lungs!',
          chars: [{ id: 'kid', x: 200, y: 218, expr: 'scream', pose: 'panic' }],
          say: [{ who: 'Ghost Girl', text: 'INSAAN!! INSAAN AA GAYA!!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 28, title: 'Total Ghost Panic!', env: 'pretlok', layout: '3stack',
      scene: 'EXT. PRETLOK BAZAAR — NIGHT. The entire street erupts in terrified screaming — because THEY are afraid of HUMANS!',
      panels: [
        { env: 'pretlok', fx: 'speed', action: 'Shopkeepers slam shutters, the vendor drops his melons, and spirits sprint away waving their arms!',
          chars: [{ id: 'vendor', x: 100, y: 242, expr: 'scream', pose: 'panic' }, { id: 'headless', x: 205, y: 244, expr: 'scream', pose: 'run' }, { id: 'chudail', x: 310, y: 242, expr: 'terrified', pose: 'run' }],
          say: [{ who: 'Crowd', text: 'RUN! LOCK THE KIDS! IT’S REAL!!', x: 50, y: 12, tail: 'd', type: 'shout' }],
          sfx: { text: 'SLAM! CRASH!', x: 20, y: 74, color: 'yellow' } },
        { env: 'pretlok', action: 'The five friends stand totally baffled in the middle of an instantly empty marketplace.',
          chars: [{ id: 'roman', x: 112, y: 244, expr: 'shock' }, { id: 'nancy', x: 170, y: 244, expr: 'shock' }, { id: 'rashmika', x: 224, y: 244, expr: 'shock' }, { id: 'harry', x: 278, y: 244, expr: 'happy' }, { id: 'kabir', x: 332, y: 244, expr: 'skeptical' }],
          say: [{ who: 'Harry', text: 'WAIT A SECOND! They’re scared of US?! I’M TERRIFYING!!', x: 52, y: 12, tail: 'd' }] },
        { env: 'pretlok', action: 'Roman blinks, suddenly grinning like a maniac.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'laugh' }],
          say: [{ who: 'Roman', text: 'We just scared an entire ghost city by... having a heartbeat!', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 29, title: '“Quick! Into the Baori!”', env: 'baori', layout: '4grid',
      scene: 'EXT. STEPWELL ENTRANCE — NIGHT. Far bells ring an alarm. A crooked shadow beckons them down hidden stairs.',
      panels: [
        { env: 'pretlok', action: 'Distant red warning lanterns flare across rooftops as heavy footsteps pound closer.',
          narr: 'Panic lasts ten seconds. Greed wakes up right after.',
          sfx: { text: 'DONG! DONG! DONG!', x: 50, y: 18, color: 'red' } },
        { env: 'baori', action: 'A bony hand grabs Roman’s collar from behind a stone pillar — Vetaal Kaka!',
          chars: [{ id: 'vetaal', x: 140, y: 244, expr: 'grin', prop: 'staff' }, { id: 'roman', x: 245, y: 244, expr: 'shock' }],
          say: [{ who: 'Vetaal Kaka', text: 'Down the vav stairs, warm-blooded idiots! Before the hunters smell you!', x: 46, y: 12, tail: 'dl', type: 'ghost' }] },
        { env: 'baori', action: 'The friends rush down symmetrical zig-zagging stepwell stairs beneath the plaza.',
          chars: [{ id: 'nancy', x: 120, y: 246, expr: 'determined', pose: 'run' }, { id: 'rashmika', x: 195, y: 246, expr: 'scared', pose: 'run' }, { id: 'harry', x: 270, y: 248, expr: 'scream', pose: 'run' }],
          sfx: { text: 'CLATTER! CLATTER!', x: 52, y: 74, color: 'white' } },
        { env: 'baori', action: 'Vetaal Kaka closes a carved slab overhead, plunging them into calm teal lantern light.',
          chars: [{ id: 'vetaal', x: 200, y: 244, expr: 'smirk', prop: 'staff' }],
          say: [{ who: 'Vetaal Kaka', text: 'Welcome to the safest basement in Pretlok.', x: 50, y: 14, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 30, title: 'Meet Vetaal Kaka', env: 'baori', layout: '3top',
      scene: 'INT. SUBTERRANEAN BAORI — NIGHT. Ancient carved galleries shimmer over dark emerald water.',
      panels: [
        { env: 'baori', zoom: 'wide', action: 'Wide geometric shot of the subterranean stepwell shelter lit by tiny clay lamps.',
          chars: [{ id: 'vetaal', x: 105, y: 244, expr: 'grin', prop: 'staff' }, { id: 'roman', x: 190, y: 244, expr: 'happy' }, { id: 'nancy', x: 242, y: 244, expr: 'skeptical' }, { id: 'rashmika', x: 294, y: 246, expr: 'neutral' }],
          narr: 'Gujarat folklore says ancient stepwells were built overnight by spirits. Inside Pretlok, that felt uncomfortably true.' },
        { env: 'baori', action: 'Roman jumps up excitedly recognizing him.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin' }],
          say: [{ who: 'Roman', text: 'Wait — floating scarf, glowing eyes, crooked staff... you’re a BETAAL!!', x: 50, y: 12, tail: 'd' }] },
        { env: 'baori', action: 'Vetaal Kaka puffs proudly and taps his chin.',
          chars: [{ id: 'vetaal', x: 200, y: 244, expr: 'laugh', prop: 'staff' }],
          say: [{ who: 'Vetaal Kaka', text: 'Vetaal Kaka, please! Retired riddlemaker, part-time tea snob.', x: 50, y: 14, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 31, title: 'Where Humans Are the Monsters', env: 'baori', layout: '4hero',
      scene: 'INT. BAORI GALLERY — NIGHT. Vetaal Kaka paints glowing mist pictures in the air explaining Pretlok.',
      panels: [
        { env: 'pretlok', action: 'Mist vision: ghost parents tucking in little ghost kids and whispering scary stories about “warm breathing humans.”',
          narr: 'In Pretlok, human beings are fairy tales. Ghost moms warn kids: “Eat your shadow-soup or a Human will breathe on you!”' },
        { env: 'baori', action: 'Harry beams proudly, flexing his tiny bicep.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'grin' }],
          say: [{ who: 'Harry', text: 'Rashmika, did you hear that? I am basically a mythological monster here.', x: 50, y: 12, tail: 'd' }] },
        { env: 'baori', action: 'Rashmika giggles behind her hand.',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'happy' }],
          say: [{ who: 'Rashmika', text: 'A monster who screamed at an owl ten minutes ago.', x: 50, y: 14, tail: 'd' }] },
        { env: 'baori', action: 'Kabir sits on the cold stone steps crossing his arms.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'skeptical' }],
          say: [{ who: 'Kabir', text: 'Fine. Cool dream. Now how do we wake up?', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 32, title: 'The Deadly Legend', env: 'baori', layout: '2h',
      scene: 'INT. BAORI GALLERY — NIGHT. Vetaal Kaka’s playful grin vanishes completely.',
      panels: [
        { env: 'baori', zoom: 'closeup', action: 'Close-up on Vetaal Kaka’s serious, ancient glowing eyes.',
          chars: [{ id: 'vetaal', x: 200, y: 246, expr: 'angry', prop: 'staff' }],
          say: [{ who: 'Vetaal Kaka', text: 'Not a dream, boy. Listen closely: an ancient legend says any spirit who steals a living human body can walk back onto Earth.', x: 50, y: 14, tail: 'd', type: 'ghost' }] },
        { env: 'twist', action: 'Dark silhouette vision: thousands of glowing eyes opening across rooftops, all staring toward the baori.',
          narr: 'The mothers ran indoors. The hunters ran outside. Right now, half of Pretlok is looking for five warm hearts.',
          sfx: { text: 'HUNT... HUNT...', x: 50, y: 22, color: 'red' } }
      ]
    },
    { page: 33, title: 'The Seven Territories', env: 'baori', layout: 'splash',
      scene: 'INT. BAORI — NIGHT. Vetaal Kaka unfolds a glowing map across the dark water.',
      panels: [{ hero: 'map',
        action: 'Full map showing all 7 territories: Chudail Village, Pishach Grounds, Yakshini Forest, Jinn Kingdom, Brahmarakshas Library, Khavis Peaks, and Betaal Realm.',
        narr: '“Only ONE exit connects back to Earth — the Sunrise Gate beyond the Seventh Territory. It opens briefly before dawn.”'
      }]
    },
    { page: 34, title: 'Ghost Disguise 101', env: 'baori', layout: '4grid',
      scene: 'INT. BAORI — NIGHT. Time to blend in before leaving the stepwell.',
      panels: [
        { env: 'baori', action: 'Vetaal Kaka hands Roman a clay jar of cold ash and blue-slate river mud.',
          chars: [{ id: 'vetaal', x: 145, y: 244, expr: 'grin', prop: 'staff' }, { id: 'roman', x: 255, y: 244, expr: 'smirk' }],
          say: [{ who: 'Vetaal Kaka', text: 'Three rules to pass as dead: cold skin, slow breath, stiff neck.', x: 46, y: 12, tail: 'dl', type: 'ghost' }] },
        { env: 'baori', action: 'Nancy dips two fingers in cold mud and draws sharp dead-eyes circles calmly.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Nancy', text: 'Mud lowers surface temperature and masks infrared warmth. Smart.', x: 50, y: 12, tail: 'd' }] },
        { env: 'baori', action: 'Rashmika dabs a cute smudge onto Harry’s nose.',
          chars: [{ id: 'rashmika', x: 150, y: 244, expr: 'happy' }, { id: 'harry', x: 250, y: 244, expr: 'blush' }],
          say: [{ who: 'Rashmika', text: 'Hold still, Harry! You look... weirdly handsome as a ghost.', x: 42, y: 12, tail: 'dl' }] },
        { env: 'baori', action: 'Harry freezes stiff, heart racing louder than a drum.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'happy' }],
          say: [{ who: 'Harry', text: 'I’M NEVER WASHING MY FACE AGAIN!!', x: 50, y: 14, tail: 'd', type: 'thought' }] }
      ]
    },
    { page: 35, title: '“Practice Your Ghost Walk!”', env: 'baori', layout: '3stack',
      scene: 'INT. BAORI — NIGHT. Comedy training montage!',
      panels: [
        { env: 'baori', action: 'Roman glides eerily across the stone making hilarious hollow “woo-woo” faces.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'evil', pose: 'walk' }],
          say: [{ who: 'Roman', text: 'Look at me! “Ooh, I died waiting for exam results!”', x: 50, y: 12, tail: 'd' }] },
        { env: 'baori', action: 'Harry tries to glide, trips over his own shoelace, and slides across the floor face-first.',
          chars: [{ id: 'harry', x: 200, y: 252, expr: 'dizzy', pose: 'panic' }],
          sfx: { text: 'SKID! BONK!', x: 52, y: 74, color: 'yellow' },
          say: [{ who: 'Vetaal Kaka', text: 'No, no! Ghosts float — they don’t mop the floor!', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'baori', action: 'Roman whispers a sneaky prank instruction right into Harry’s ear.',
          chars: [{ id: 'roman', x: 150, y: 244, expr: 'smirk' }, { id: 'harry', x: 250, y: 244, expr: 'shock' }],
          say: [{ who: 'Roman', text: 'Psst! Put your shoes on BACKWARDS. Chudails respect fashion!', x: 46, y: 12, tail: 'dl' }, { who: 'Harry', text: 'Really?! Smart!', x: 68, y: 40, tail: 'dr' }] }
      ]
    },
    { page: 36, title: 'Heartbeat Control', env: 'baori', layout: '3bot',
      scene: 'INT. BAORI — NIGHT. Vetaal teaches them the hardest trick of all: silence inside the chest.',
      panels: [
        { env: 'baori', action: 'All five friends sit cross-legged breathing slowly together.',
          chars: [{ id: 'roman', x: 96, y: 248, expr: 'neutral' }, { id: 'nancy', x: 150, y: 248, expr: 'neutral' }, { id: 'rashmika', x: 204, y: 248, expr: 'neutral' }, { id: 'harry', x: 258, y: 248, expr: 'scared' }, { id: 'kabir', x: 312, y: 248, expr: 'neutral' }],
          say: [{ who: 'Vetaal Kaka', text: 'Inhale four seconds. Hold six. Exhale quiet like mist.', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'baori', action: 'Nancy places two fingers lightly on her own wrist, measuring steady pulse drops.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Nancy', text: 'Box breathing lowers heart rate via the vagus nerve. Biology beats magic.', x: 50, y: 14, tail: 'd' }] },
        { env: 'baori', action: 'Rashmika accidentally grazes Harry’s wrist — BOOM! Harry’s heartbeat sounds like a dhol!',
          chars: [{ id: 'rashmika', x: 150, y: 244, expr: 'neutral' }, { id: 'harry', x: 250, y: 244, expr: 'blush' }],
          sfx: { text: 'DHUM! DHUM! DHUM!', x: 50, y: 74, color: 'red' },
          say: [{ who: 'Roman', text: 'Bro, keep her ten feet away or Pishachas will hear you from Delhi!', x: 50, y: 12, tail: 'd' }] }
      ]
    },
    { page: 37, title: 'Kabir’s Quiet Moment', env: 'baori', layout: '2v',
      scene: 'INT. BAORI — NIGHT. A subtle, cool beat near the water.',
      panels: [
        { env: 'baori', action: 'Vetaal Kaka glances curiously at “Kabir”, who stands away from the warm clay lamps.',
          chars: [{ id: 'vetaal', x: 145, y: 244, expr: 'skeptical', prop: 'staff' }, { id: 'kabir', x: 255, y: 244, expr: 'neutral' }],
          say: [{ who: 'Vetaal Kaka', text: 'You haven’t even applied the cold ash yet, boy... yet you barely feel warm.', x: 46, y: 14, tail: 'dl', type: 'ghost' }] },
        { env: 'baori', action: '“Kabir” smiles effortlessly and dips a single fingertip in dust.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'smirk' }],
          say: [{ who: 'Kabir', text: 'Just calm nerves, Kaka. Fear is what heats people up.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 38, title: 'Gifts for the Road', env: 'baori', layout: '4grid',
      scene: 'INT. BAORI — NIGHT. Vetaal prepares small survival charms before dawn ticks closer.',
      panels: [
        { env: 'baori', action: 'Vetaal gives Nancy a tiny cracked brass compass pointing toward Sunrise.',
          chars: [{ id: 'vetaal', x: 145, y: 244, expr: 'neutral', prop: 'staff' }, { id: 'nancy', x: 255, y: 244, expr: 'happy' }],
          say: [{ who: 'Vetaal Kaka', text: 'Follow the needle. It ignores illusions and chases dawn.', x: 46, y: 12, tail: 'dl', type: 'ghost' }] },
        { env: 'baori', action: 'He gives Roman a small blue-glowing salt vial.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin', prop: 'salt' }],
          say: [{ who: 'Roman', text: 'Ooh! Premium Pretlok salt! I knew my masala bag had vibes!', x: 50, y: 14, tail: 'd' }] },
        { env: 'baori', action: 'He gives Harry a tiny brass bell.',
          chars: [{ id: 'harry', x: 200, y: 244, expr: 'scared' }],
          say: [{ who: 'Vetaal Kaka', text: 'Never ring it... unless you want courage loud enough to wake kings.', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'baori', action: 'He tells Rashmika the secret of all seven realms.',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Vetaal Kaka', text: 'Kindness travels further than weapons here, child.', x: 50, y: 14, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 39, title: 'Hunters at the Top!', env: 'baori', layout: '3top',
      scene: 'INT. BAORI — NIGHT. Heavy chains rattle across the stone slab overhead!',
      panels: [
        { env: 'baori', fx: 'speed', action: 'Dust rains from the ceiling as echoing shrieks sweep the plaza above.',
          sfx: { text: 'SCRAAAAAPE!!', x: 50, y: 38, color: 'red' },
          narr: 'The hunters had picked up the scent of human warmth in the upper alley!' },
        { env: 'baori', action: 'Vetaal pulls open a secret iron grate behind the waterfall ledge.',
          chars: [{ id: 'vetaal', x: 200, y: 244, expr: 'angry', prop: 'staff' }],
          say: [{ who: 'Vetaal Kaka', text: 'Through the drainage tunnel! First stop: the Chudail Village!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'baori', action: 'Roman turns back grinning gratefully.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin' }],
          say: [{ who: 'Roman', text: 'Wait—aren’t you coming with us, Kaka?', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 40, title: 'The Farewell', env: 'baori', layout: '2h',
      scene: 'INT. TUNNEL GATE — NIGHT. Vetaal smiles mysteriously in the teal glow.',
      panels: [
        { env: 'baori', action: 'Vetaal stays on the stone ledge, swirling his tattered indigo shawl around him.',
          chars: [{ id: 'vetaal', x: 200, y: 244, expr: 'smirk', prop: 'staff' }],
          say: [{ who: 'Vetaal Kaka', text: 'Don’t worry about old bones! We’ll meet again at the Seventh Gate — if you survive the first six!', x: 50, y: 14, tail: 'd', type: 'ghost' }] },
        { env: 'baori', action: 'The five friends crouch through the glowing archway as scarlet mist spills ahead.',
          chars: [{ id: 'roman', x: 108, y: 246, expr: 'determined' }, { id: 'nancy', x: 162, y: 246, expr: 'determined' }, { id: 'rashmika', x: 216, y: 246, expr: 'scared' }, { id: 'harry', x: 268, y: 248, expr: 'terrified', backFeet: true }, { id: 'kabir', x: 320, y: 246, expr: 'neutral' }],
          say: [{ who: 'Nancy', text: 'Harry... did you seriously put your shoes on backwards?', x: 56, y: 12, tail: 'd' }] }
      ]
    },
    { page: 41, title: 'Harry’s Masterpiece', env: 'chudail', layout: '3bot',
      scene: 'EXT. TUNNEL EXIT — RED LANTERN RIDGE. Crimson mist greets them.',
      panels: [
        { env: 'chudail', action: 'Harry beams down at his backwards red sneakers proudly.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'happy', backFeet: true }],
          say: [{ who: 'Harry', text: 'Roman said Chudails love backward feet! Fashion!', x: 50, y: 14, tail: 'd' }] },
        { env: 'chudail', action: 'Roman tries not to burst out laughing while Nancy facepalms.',
          chars: [{ id: 'roman', x: 148, y: 244, expr: 'laugh' }, { id: 'nancy', x: 252, y: 244, expr: 'angry' }],
          say: [{ who: 'Roman', text: 'I... I didn’t think he’d actually DO it!', x: 36, y: 12, tail: 'dl' }, { who: 'Nancy', text: 'You are grounded when we get back to Gujarat.', x: 68, y: 40, tail: 'dr' }] },
        { env: 'chudail', action: 'Crimson lanterns flicker on ahead across an arched wooden bridge draped in jasmine.',
          narr: 'The scent of wet red clay and bridal marigolds drifted over them. Realm I was waiting.' }
      ]
    },
    { page: 42, title: 'Chapter 2 Finale — Enter Realm I', env: 'chudail', layout: 'splash',
      scene: 'EXT. GATE OF THE CHUDAIL VILLAGE — NIGHT. Hundreds of crimson and blue lanterns glow softly.',
      panels: [{ env: 'chudail', zoom: 'wide',
        action: 'Dramatic wide reveal of Realm I: The Chudail Village, glowing under blood-maroon night sky with pale blue flame oil lamps.',
        chars: [{ id: 'chudail', x: 88, y: 242, expr: 'smirk', backFeet: true, prop: 'blue-lamp' }, { id: 'chudail', x: 312, y: 242, expr: 'neutral', backFeet: true }],
        narr: 'END OF CHAPTER 2 • Rule #1 of the Chudail Village: NEVER accept sweet paan. And NEVER turn around when someone calls your name from behind.',
        sfx: { text: 'TINK... TINK...', x: 50, y: 20, color: 'cyan' }
      }]
    }
  ];

  P.forEach((pg) => window.PRETLOK_PAGES.push(Object.assign({ chapter: ch, realm: r }, pg)));
})();
