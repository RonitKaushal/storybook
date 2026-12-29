/* Chapter 3 — Realm I: The Chudail Village (Pages 43–60) */
(function () {
  window.PRETLOK_CHAPTERS.push({
    id: 'ch3', num: '03', title: 'Realm I — The Chudail Village', realm: 'Chudail Village',
    start: 43, end: 60, color: '#ff3b6b', summary: 'Backward-footed hospitality, Harry’s reverse-shoe disaster, Nancy’s mirror bridge logic, and Clue #2.'
  });

  const ch = 'ch3', r = 'Realm I: Chudail Village';
  const P = [
    { page: 43, title: 'Crimson Lanterns', env: 'chudail', layout: 'splash',
      scene: 'EXT. CHUDAIL VILLAGE MAIN STREET — NIGHT. Blood-red drapes flutter beside pale blue oil lamps.',
      panels: [{ env: 'chudail', zoom: 'wide',
        action: 'Splash panel of the ornate Chudail village where women in deep red sarees drift smoothly carrying glowing blue lanterns.',
        chars: [{ id: 'chudail', x: 76, y: 244, expr: 'neutral', backFeet: true, prop: 'blue-lamp' }, { id: 'roman', x: 162, y: 248, expr: 'whisper' }, { id: 'nancy', x: 214, y: 248, expr: 'determined' }, { id: 'rashmika', x: 266, y: 248, expr: 'scared' }, { id: 'chudail', x: 334, y: 244, expr: 'smirk', backFeet: true }],
        narr: 'CHAPTER 3: REALM I — THE CHUDAIL VILLAGE • Everything here smelled of jasmine, wet clay, and old wedding trunks.'
      }]
    },
    { page: 44, title: 'The Rules of the Village', env: 'chudail', layout: '3top',
      scene: 'EXT. ARCHWAY ALLEY — NIGHT. Roman briefs the crew in hushed whispers.',
      panels: [
        { env: 'chudail', action: 'Roman crouches behind a stone lion explaining Chudail folklore fast.',
          chars: [{ id: 'roman', x: 145, y: 244, expr: 'determined' }, { id: 'nancy', x: 210, y: 244, expr: 'neutral' }, { id: 'kabir', x: 275, y: 244, expr: 'skeptical' }],
          say: [{ who: 'Roman', text: 'Chudails are fiercely proud hosts. Rule one: NEVER eat their paan. Rule two: NEVER turn around if someone calls from behind.', x: 46, y: 12, tail: 'dl' }] },
        { env: 'chudail', action: 'Kabir quietly checks his sleeves.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'skeptical' }],
          say: [{ who: 'Kabir', text: 'Okay, so basically an intense family dinner.', x: 50, y: 14, tail: 'd' }] },
        { env: 'chudail', action: 'Harry lifts both feet proudly — backward sneakers gleaming.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'grin', backFeet: true }],
          say: [{ who: 'Harry', text: 'Rule three: walk backward to assert dominance! Watch this!', x: 50, y: 12, tail: 'd' }] }
      ]
    },
    { page: 45, title: 'The Marigold Cart Disaster', env: 'chudail', layout: '4grid',
      scene: 'EXT. VILLAGE LANE — NIGHT. Harry tries to walk backward like a pro.',
      panels: [
        { env: 'chudail', action: 'Harry stiffly struts past a flower stall with his chin tilted high at Rashmika.',
          chars: [{ id: 'harry', x: 185, y: 246, expr: 'smirk', backFeet: true, pose: 'walk' }],
          say: [{ who: 'Harry', text: 'Pretty smooth, right, Rashmika? Totally blending in—', x: 50, y: 12, tail: 'd' }] },
        { env: 'chudail', fx: 'speed', action: 'CRACK! His backward heel clips a cobblestone and he launches sideways!',
          chars: [{ id: 'harry', x: 200, y: 252, expr: 'scream', pose: 'panic', backFeet: true }],
          sfx: { text: 'WHOOPS! CRASH!', x: 50, y: 20, color: 'yellow' } },
        { env: 'chudail', action: 'Orange marigolds explode everywhere right in front of an annoyed Chudail auntie.',
          chars: [{ id: 'chudail', x: 150, y: 242, expr: 'angry', backFeet: true }, { id: 'harry', x: 250, y: 252, expr: 'dizzy' }],
          say: [{ who: 'Chudail Auntie', text: 'HEY! My bridal garlands! Who wears fake backward heels like a fool?!', x: 46, y: 12, tail: 'dl', type: 'shout' }] },
        { env: 'chudail', action: 'Rashmika jumps in smoothly, bows politely, and arranges the scattered garlands neatly.',
          chars: [{ id: 'rashmika', x: 155, y: 244, expr: 'happy' }, { id: 'chudail', x: 255, y: 242, expr: 'shock', backFeet: true }],
          say: [{ who: 'Rashmika', text: 'So sorry, Auntie! My brother’s ankles are shy—he’s newly dead!', x: 46, y: 12, tail: 'dl' }] }
      ]
    },
    { page: 46, title: '“Newly Dead” Excuse', env: 'chudail', layout: '2h',
      scene: 'EXT. FLOWER STALL — NIGHT. The Chudail auntie stares suspiciously at Rashmika’s rosy cheeks.',
      panels: [
        { env: 'chudail', zoom: 'closeup', action: 'Auntie squints right at Harry’s blushing ears.',
          chars: [{ id: 'chudail', x: 200, y: 244, expr: 'skeptical', backFeet: true }],
          say: [{ who: 'Chudail Auntie', text: 'Hmm... newly dead? Then why do you smell like... mango soap and panic?', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'chudail', action: 'Roman slides between them instantly with a dramatic fake sob!',
          chars: [{ id: 'roman', x: 135, y: 244, expr: 'sad' }, { id: 'harry', x: 215, y: 246, expr: 'scared' }, { id: 'chudail', x: 300, y: 242, expr: 'shock', backFeet: true }],
          say: [{ who: 'Roman', text: 'He died slipping on a ripe mango in Surat! Tragic! Don’t stare, Auntie—he’s sensitive!', x: 48, y: 12, tail: 'dl' }] }
      ]
    },
    { page: 47, title: 'The Sweet Paan Trap', env: 'chudail', layout: '3stack',
      scene: 'EXT. CHUDAIL CHOWK — NIGHT. A glowing wooden gazebo where smiling hosts hold silver trays of red-gold paan.',
      panels: [
        { env: 'chudail', action: 'Two graceful Chudails glide toward Nancy offering fragrant folded betel leaves.',
          chars: [{ id: 'chudail', x: 140, y: 244, expr: 'grin', backFeet: true }, { id: 'nancy', x: 255, y: 244, expr: 'neutral' }],
          say: [{ who: 'Host', text: 'Rest, travelers! Take warm paan — one bite makes you stay forever!', x: 42, y: 12, tail: 'dl', type: 'ghost' }] },
        { env: 'chudail', action: 'Harry licks his lips automatically, reaching straight out for the silver tray.',
          chars: [{ id: 'harry', x: 170, y: 246, expr: 'happy', pose: 'reach' }, { id: 'roman', x: 255, y: 244, expr: 'angry', pose: 'point' }],
          say: [{ who: 'Harry', text: 'Ooh, free paan! Sweet or—', x: 36, y: 12, tail: 'dl' }, { who: 'Roman', text: 'NO!!', x: 68, y: 40, tail: 'dr', type: 'shout' }] },
        { env: 'chudail', action: 'Nancy politely declines with flawless logic and a sharp smile.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'smirk' }],
          say: [{ who: 'Nancy', text: 'So kind, Didi — but we’re fasting until sunrise for our ancestors! Wouldn’t dare break a vow!', x: 50, y: 12, tail: 'd' }] }
      ]
    },
    { page: 48, title: 'Vows Carry Power', env: 'chudail', layout: '3bot',
      scene: 'EXT. CHUDAIL CHOWK — NIGHT. The hosts recoil slightly in sincere respect.',
      panels: [
        { env: 'chudail', action: 'The Chudail hosts bow gracefully, folding the trays away.',
          chars: [{ id: 'chudail', x: 150, y: 244, expr: 'neutral', backFeet: true }, { id: 'chudail', x: 250, y: 244, expr: 'neutral', backFeet: true }],
          say: [{ who: 'Host', text: 'Ah! A sunrise vow is sacred. Pass peacefully, honored guests.', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'chudail', action: 'Roman stares at Nancy in stunned admiration as they walk past.',
          chars: [{ id: 'roman', x: 145, y: 244, expr: 'grin' }, { id: 'nancy', x: 255, y: 244, expr: 'smirk' }],
          say: [{ who: 'Roman', text: 'Wait — you don’t know ghost lore AND you out-talked a Chudail?!', x: 40, y: 12, tail: 'dl' }, { who: 'Nancy', text: 'Hospitality traps only work if refusing looks rude. A bigger vow cancels it.', x: 66, y: 42, tail: 'dr' }] },
        { env: 'chudail', action: 'Behind them, a tiny blue lantern flickers out one by one down the dark lane.',
          narr: 'That worked once. Unfortunately, the village also had the Bridal Well.' }
      ]
    },
    { page: 49, title: 'Don’t Look Back', env: 'chudail', layout: '4grid',
      scene: 'EXT. LANE OF WILLOWS — NIGHT. A familiar crying voice floats directly behind their heels.',
      panels: [
        { env: 'chudail', action: 'The five friends hurry briskly down a fog-covered alley lit by blue oil lamps.',
          narr: 'Halfway to the eastern gate, the air suddenly grew freezing.',
          sfx: { text: 'SIGH... SOB...', x: 52, y: 20, color: 'cyan' } },
        { env: 'chudail', action: 'A sweet, heartbreaking voice calls out right behind Harry’s left ear!',
          say: [{ who: 'Whisper', text: '“Harry... wait up! I dropped my rose clip!”', x: 50, y: 34, tail: 'd', type: 'eerie' }] },
        { env: 'chudail', action: 'Harry freezes, neck creaking halfway around — Rashmika is RIGHT beside him holding her rose clip!',
          chars: [{ id: 'harry', x: 150, y: 246, expr: 'shock' }, { id: 'rashmika', x: 250, y: 244, expr: 'scared' }],
          say: [{ who: 'Rashmika', text: 'Don’t turn! I’m right here!!', x: 64, y: 12, tail: 'dr', type: 'shout' }] },
        { env: 'chudail', action: 'Nancy grabs Harry’s collar and pulls him straight forward — never turning her head an inch!',
          chars: [{ id: 'nancy', x: 145, y: 244, expr: 'angry' }, { id: 'harry', x: 245, y: 246, expr: 'terrified' }],
          say: [{ who: 'Nancy', text: 'Eyes forward! Walk in a straight line — NOW!', x: 46, y: 12, tail: 'dl', type: 'shout' }] }
      ]
    },
    { page: 50, title: 'Shadow on the Cobblestones', env: 'chudail', layout: '2v',
      scene: 'EXT. LANE OF WILLOWS — NIGHT. Long crimson shadows stretch across the ground beside them.',
      panels: [
        { env: 'chudail', action: 'A tall, hair-swept silhouette paces just two feet behind Roman’s heels — waiting for someone to glance back.',
          chars: [{ id: 'chudail', x: 200, y: 242, expr: 'evil', backFeet: true }],
          say: [{ who: 'Voice', text: '“Just one look... polite guests always look back...”', x: 50, y: 12, tail: 'd', type: 'eerie' }] },
        { env: 'chudail', action: 'Kabir calmly checks his darkened phone screen like a mirror without turning his head!',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'neutral', prop: 'phone' }],
          say: [{ who: 'Kabir', text: 'She’s ten feet behind. Wait — her feet stopped at the lamp line.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 51, title: 'The Mirror Bridge', env: 'chudail', layout: '3top',
      scene: 'EXT. CANAL OF STILL SILVER — NIGHT. Two identical wooden bridges cross a mirror-smooth black river.',
      panels: [
        { env: 'chudail', zoom: 'wide', action: 'Two identical bridges shimmer under crimson lanterns — one glowing gently red, one dark and plain.',
          narr: 'The Chudail gatekeeper’s riddle: one bridge leads to the Pishach border. One drops straight into the Bridal Well.' },
        { env: 'chudail', action: 'Roman scratches his head peering between both bridges.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'skeptical', prop: 'torch' }],
          say: [{ who: 'Roman', text: 'Wait — folklore says Chudails leave backward tracks. But both bridges are spotless!', x: 50, y: 12, tail: 'd' }] },
        { env: 'chudail', action: 'Nancy kneels by the dark water edge, studying the reflections calmly.',
          chars: [{ id: 'nancy', x: 200, y: 246, expr: 'determined' }],
          say: [{ who: 'Nancy', text: 'Water never fakes symmetry. Look closely at the lantern reflections.', x: 50, y: 12, tail: 'd' }] }
      ]
    },
    { page: 52, title: 'Nancy Breaks the Illusion', env: 'chudail', layout: '3stack',
      scene: 'EXT. CANAL EDGE — NIGHT. Pure observation defeats ancient magic.',
      panels: [
        { env: 'chudail', action: 'Close-up of Nancy pointing sharply at the left bridge’s reflection in the water.',
          chars: [{ id: 'nancy', x: 185, y: 244, expr: 'grin', pose: 'point' }],
          say: [{ who: 'Nancy', text: 'The right bridge’s red lantern sways left in the wind — its reflection sways RIGHT! That’s an illusion spell.', x: 50, y: 12, tail: 'd' }] },
        { env: 'chudail', action: 'The friends bolt onto the left bridge just as the right bridge dissolves into swirling black moths!',
          fx: 'speed',
          chars: [{ id: 'roman', x: 110, y: 246, expr: 'grin', pose: 'run' }, { id: 'rashmika', x: 195, y: 246, expr: 'shock', pose: 'run' }, { id: 'harry', x: 275, y: 248, expr: 'scream', pose: 'run' }],
          sfx: { text: 'FLUTTER! POOF!', x: 50, y: 18, color: 'cyan' } },
        { env: 'chudail', action: 'Harry hugs Nancy’s backpack praising her.',
          chars: [{ id: 'harry', x: 155, y: 246, expr: 'happy' }, { id: 'nancy', x: 255, y: 244, expr: 'smirk' }],
          say: [{ who: 'Harry', text: 'Nancy, you’re a genius! Marry me — wait, no, Rashmika don’t listen!', x: 46, y: 12, tail: 'dl' }] }
      ]
    },
    { page: 53, title: 'The Bridal Well', env: 'chudail', layout: '4grid',
      scene: 'EXT. OLD BRIDAL WELL — NIGHT. Beyond the bridge sits a stone well glowing faint blue.',
      panels: [
        { env: 'chudail', action: 'Stone steps wrap around a circular well draped with hundreds of red glass bangles.',
          narr: 'Tradition says every bangle holds an unfinished story — a bride forgotten before her time.' },
        { env: 'chudail', action: 'Rashmika stops softly near the edge, sensing deep sadness rather than anger.',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'sad' }],
          say: [{ who: 'Rashmika', text: 'Wait... she isn’t angry. She’s just lonely.', x: 50, y: 14, tail: 'd' }] },
        { env: 'chudail', action: 'A young, pale Chudail rises silently from beside the well wall, clutching a single blue lamp.',
          chars: [{ id: 'chudail', x: 200, y: 242, expr: 'sad', backFeet: true, prop: 'blue-lamp' }],
          say: [{ who: 'Meera-bai', text: 'You’re the first traveler in three hundred years who noticed.', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'chudail', action: 'Harry hides behind Roman trembling while Roman raises a cautious hand.',
          chars: [{ id: 'harry', x: 135, y: 248, expr: 'terrified' }, { id: 'roman', x: 225, y: 244, expr: 'neutral' }],
          say: [{ who: 'Roman', text: 'Easy, guys. She doesn’t have hunter eyes.', x: 52, y: 12, tail: 'd' }] }
      ]
    },
    { page: 54, title: 'A Kind Spirit', env: 'chudail', layout: '2h',
      scene: 'EXT. BRIDAL WELL — NIGHT. Rashmika steps forward gently despite the others holding their breath.',
      panels: [
        { env: 'chudail', action: 'Rashmika unties her spare pink hair ribbon and gently places it beside the glowing red bangles.',
          chars: [{ id: 'rashmika', x: 155, y: 244, expr: 'happy' }, { id: 'chudail', x: 255, y: 242, expr: 'shock', backFeet: true, prop: 'blue-lamp' }],
          say: [{ who: 'Rashmika', text: 'Every woman here deserves to be remembered warmly. What’s your name?', x: 40, y: 12, tail: 'dl' }] },
        { env: 'chudail', action: 'Meera-bai’s lantern turns from cold icy blue to soft warm pearl.',
          chars: [{ id: 'chudail', x: 200, y: 242, expr: 'happy', backFeet: true, prop: 'lamp' }],
          say: [{ who: 'Meera-bai', text: 'Meera. And right now, you five are in terrible danger.', x: 50, y: 14, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 55, title: 'A Hunter in the Village', env: 'chudail', layout: '3top',
      scene: 'EXT. BRIDAL WELL — NIGHT. Meera-bai glances nervously back toward the lantern roofs.',
      panels: [
        { env: 'chudail', action: 'Meera-bai warns them in a trembling whisper.',
          chars: [{ id: 'chudail', x: 200, y: 242, expr: 'scared', backFeet: true, prop: 'lamp' }],
          say: [{ who: 'Meera-bai', text: 'An ancient body-thief — a Pret-Swaroop — already crossed into your group’s trail tonight. The village elders are panicking!', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { env: 'chudail', action: 'Roman grips his salt pouch tightly.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'determined', prop: 'salt' }],
          say: [{ who: 'Roman', text: 'What does a Pret-Swaroop look like?', x: 50, y: 14, tail: 'd' }] },
        { env: 'chudail', action: 'Meera-bai shivers, glancing darkly into the mist.',
          chars: [{ id: 'chudail', x: 200, y: 242, expr: 'terrified', backFeet: true }],
          say: [{ who: 'Meera-bai', text: 'Whatever face you trust most.', x: 50, y: 14, tail: 'd', type: 'eerie' }] }
      ]
    },
    { page: 56, title: 'Alarm Drums!', env: 'chudail', layout: '4hero',
      scene: 'EXT. VILLAGE WATCHTOWER — NIGHT. Red flares shoot into the plum sky!',
      panels: [
        { env: 'chudail', fx: 'speed', action: 'Crimson smoke bells explode above the village rooftops as shadows swarm the lane.',
          sfx: { text: 'BOOM!! CLANG!!', x: 50, y: 20, color: 'red' },
          narr: 'Someone on the watchtower smelled the faint sweat of Harry’s panic!' },
        { env: 'chudail', action: 'Meera-bai pushes open a hidden bamboo gate behind the well!',
          chars: [{ id: 'chudail', x: 150, y: 242, expr: 'determined', backFeet: true, prop: 'lamp' }, { id: 'rashmika', x: 255, y: 244, expr: 'scared' }],
          say: [{ who: 'Meera-bai', text: 'Run through the marigold grove! It drops straight to the Pishach border!', x: 46, y: 12, tail: 'dl', type: 'shout' }] },
        { env: 'chudail', action: 'Harry sprints past slipping slightly on one backward shoe.',
          chars: [{ id: 'harry', x: 200, y: 248, expr: 'scream', pose: 'run', backFeet: true }],
          say: [{ who: 'Harry', text: 'FIXING MY SHOES AT THE NEXT REALM!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'chudail', action: 'Roman flashes Meera-bai a grateful salute before sprinting out.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin', pose: 'run' }],
          say: [{ who: 'Roman', text: 'Thanks, Meera-bai! You’re the coolest Chudail ever!', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 57, title: 'Outrunning the Lanterns', env: 'chudail', layout: '2h',
      scene: 'EXT. MARIGOLD GROVE — NIGHT. Glowing crimson lanterns bob fiercely behind them through swirling petals.',
      panels: [
        { env: 'chudail', fx: 'speed', action: 'All five friends tear down the curving hill surrounded by flying orange marigold petals.',
          chars: [{ id: 'roman', x: 76, y: 246, expr: 'determined', pose: 'run' }, { id: 'nancy', x: 140, y: 246, expr: 'determined', pose: 'run' }, { id: 'rashmika', x: 204, y: 246, expr: 'scared', pose: 'run' }, { id: 'harry', x: 268, y: 248, expr: 'scream', pose: 'run' }, { id: 'kabir', x: 328, y: 246, expr: 'neutral', pose: 'run' }],
          sfx: { text: 'RUSH! WHOOOSH!', x: 50, y: 16, color: 'yellow' } },
        { env: 'chudail', action: 'The village wall rises suddenly ahead — an iron border archway glowing sickly emerald green!',
          narr: 'The air instantly dropped warm... to soot and green ash.' }
      ]
    },
    { page: 58, title: 'Four Warm Heartbeats', env: 'chudail', layout: '3bot', clueId: 'clue-2',
      scene: 'EXT. BORDER ARCH — NIGHT. Back at the well edge, Meera-bai watches them disappear into the green ash.',
      panels: [
        { env: 'chudail', action: 'Meera-bai presses a pale hand to her forehead, frowning deeply.',
          chars: [{ id: 'chudail', x: 200, y: 242, expr: 'shock', backFeet: true }],
          narr: 'CLUE #2 — What Meera-bai noticed too late...' },
        { env: 'chudail', zoom: 'closeup', action: 'Close-up on Meera-bai whispering to herself as the wind snaps her lamp out.',
          chars: [{ id: 'chudail', x: 200, y: 246, expr: 'terrified', backFeet: true }],
          say: [{ who: 'Meera-bai', text: 'Wait... the elders screamed FIVE humans entered Pretlok. I stood two feet from all five...', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'pishach', action: 'Across the border gate, green embers crackle around five dusty silhouettes.',
          say: [{ who: 'Meera-bai', text: '“I only felt the warmth of FOUR.”', x: 50, y: 22, tail: 'd', type: 'eerie' }] }
      ]
    },
    { page: 59, title: 'Shoes Back On Properly!', env: 'pishach', layout: '3stack',
      scene: 'EXT. ASH BORDER — NIGHT. Catching their breath on the grey slope.',
      panels: [
        { env: 'pishach', action: 'Harry rips off his sneakers and swaps them back to normal, sobbing with joy.',
          chars: [{ id: 'harry', x: 200, y: 248, expr: 'happy' }],
          say: [{ who: 'Harry', text: 'OH sweet toes! Facing forward again! Freedom!', x: 50, y: 14, tail: 'd' }] },
        { env: 'pishach', action: 'Nancy checks Vetaal Kaka’s sunrise compass — the needle trembles slightly toward the black hills.',
          chars: [{ id: 'nancy', x: 155, y: 244, expr: 'determined' }, { id: 'roman', x: 255, y: 244, expr: 'neutral' }],
          say: [{ who: 'Nancy', text: 'Six realms left. Compass points straight across those glowing green pyres.', x: 46, y: 12, tail: 'dl' }] },
        { env: 'pishach', action: 'Roman turns pale for the very first time in the whole book.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'scared' }],
          say: [{ who: 'Roman', text: 'Oh no... Realm II. Hold your breath, everyone. Literally.', x: 50, y: 12, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 60, title: 'Chapter 3 Finale — Enter Realm II', env: 'pishach', layout: 'splash',
      scene: 'EXT. THE PISHACH CREMATION GROUNDS — NIGHT. Endless ash terraces dotted with emerald-green pyres and clacking bone chimes.',
      panels: [{ env: 'pishach', zoom: 'wide',
        action: 'Splash reveal of Realm II: two glowing emerald Pishach silhouettes crouch near bone-chime poles sniffing the ash wind.',
        chars: [{ id: 'pishach', x: 112, y: 244, expr: 'evil' }, { id: 'pishach', x: 294, y: 244, expr: 'evil' }],
        narr: 'END OF CHAPTER 3 • Realm II: The Pishach Cremation Grounds. They can’t see disguises — only HEAT and NOISE.',
        sfx: { text: 'CLACK... CLACK...', x: 50, y: 20, color: 'green' }
      }]
    }
  ];

  P.forEach((pg) => window.PRETLOK_PAGES.push(Object.assign({ chapter: ch, realm: r }, pg)));
})();
