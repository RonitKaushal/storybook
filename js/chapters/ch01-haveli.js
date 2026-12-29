/* Chapter 1 — The Haveli Beyond the Shamshan (Pages 5–24) */
(function () {
  window.PRETLOK_CHAPTERS.push({
    id: 'ch1', num: '01', title: 'The Haveli Beyond the Shamshan', realm: 'Navapur, Gujarat',
    start: 5, end: 24, color: '#e06b3d', summary: 'Summer 2027, Dadi’s Amavasya warning, a dare in the shamshan, and a voice from beyond the stone door.'
  });

  const ch = 'ch1', r = 'Navapur, Gujarat';
  const P = [
    { page: 5, title: 'Chapter 1 Splash — Summer 2027', env: 'village', layout: 'splash',
      scene: 'EXT. NAVAPUR VILLAGE, GUJARAT — DUSK. Oil lamps flicker across flat rooftops as summer wind carries temple bells.',
      panels: [{ env: 'village', zoom: 'wide',
        action: 'Establishing splash of Navapur village at dusk under a glowing string of brass lanterns.',
        chars: [
          { id: 'roman', x: 110, y: 246, expr: 'grin', pose: 'walk' },
          { id: 'nancy', x: 162, y: 246, expr: 'happy', prop: 'notebook' },
          { id: 'rashmika', x: 214, y: 248, expr: 'happy' },
          { id: 'harry', x: 266, y: 250, expr: 'blush', pose: 'walk' },
          { id: 'kabir', x: 318, y: 246, expr: 'skeptical' }
        ],
        narr: 'CHAPTER 1: THE HAVELI BEYOND THE SHAMSHAN • Summer 2027. Navapur, Gujarat. Five college friends thought this would be a boring holiday.',
        sfx: { text: 'DING... DONG...', x: 78, y: 28, color: 'white' }
      }]
    },
    { page: 6, title: 'Masala Chai & Big Mouths', env: 'home', layout: '3top',
      scene: 'INT. DADI’S COURTYARD — NIGHT. Warm lanterns sway above low wooden tables stacked with steaming chai and dhokla.',
      panels: [
        { env: 'home', action: 'All five friends gather around Dadi’s brass tea tray as evening breeze ruffles the archway curtains.',
          chars: [{ id: 'dadi', x: 96, y: 238, expr: 'neutral', prop: 'chai' }, { id: 'roman', x: 205, y: 242, expr: 'grin' }, { id: 'nancy', x: 285, y: 242, expr: 'happy' }],
          narr: 'The scent of cardamom chai drifted through Roman and Nancy’s ancestral home.',
          say: [{ who: 'Roman', text: 'Dadi, honestly, tell my friends Navapur is more exciting than Wi-Fi!', x: 54, y: 14, tail: 'dl' }] },
        { env: 'home', action: 'Harry puffs his chest trying to look cool next to Rashmika while secretly flinching at a tiny house lizard on the wall.',
          chars: [{ id: 'harry', x: 150, y: 242, expr: 'scared' }, { id: 'rashmika', x: 255, y: 242, expr: 'happy' }],
          say: [{ who: 'Harry', text: 'Oh totally! I love adventure. Nothing scares me!', x: 36, y: 12, tail: 'dl' }, { who: 'Rashmika', text: 'Aww, brave Harry! Wait—why are you sitting on your hands?', x: 68, y: 42, tail: 'dr' }] },
        { env: 'home', action: 'Kabir calmly sips chai with a cool raised eyebrow, laughing off superstition.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'skeptical', prop: 'chai' }],
          say: [{ who: 'Kabir', text: 'Relax, guys. Only mosquitoes haunt Gujarat after nine PM.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 7, title: 'Dadi’s Warning', env: 'home', layout: '4grid',
      scene: 'INT. DADI’S COURTYARD — NIGHT. Dadi’s expression turns dead serious. Outside the window, the wind suddenly drops silent.',
      panels: [
        { env: 'home', zoom: 'closeup', action: 'Close-up on Dadi’s weathered eyes reflecting the brass lamp flame.',
          chars: [{ id: 'dadi', x: 200, y: 248, expr: 'angry' }],
          say: [{ who: 'Dadi', text: 'Laugh all you want, Kabir beta. Tonight is Amavasya.', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'shamshan', action: 'Visualized legend: the abandoned haveli standing starkly behind smoking pyres of the village shamshan.',
          narr: 'Beyond the cremation ground sits the Old Desai Haveli. No door opens inward — only downward.',
          sfx: { text: 'WHOOOOSH', x: 52, y: 74, color: 'cyan' } },
        { env: 'home', action: 'Roman leans forward excitedly while Nancy adjusts her glasses curiously.',
          chars: [{ id: 'roman', x: 145, y: 244, expr: 'grin' }, { id: 'nancy', x: 255, y: 244, expr: 'skeptical' }],
          say: [{ who: 'Roman', text: 'Wait—the one with the Peepal tree breaking the roof?!', x: 36, y: 12, tail: 'dl' }, { who: 'Nancy', text: 'Abandoned masonry attracts bats and owls, Dadi. Not ghosts.', x: 68, y: 40, tail: 'dr' }] },
        { env: 'home', action: 'Harry swallows hard, his scarf trembling, as Rashmika leans in fascinated.',
          chars: [{ id: 'harry', x: 145, y: 246, expr: 'terrified' }, { id: 'rashmika', x: 255, y: 244, expr: 'shock' }],
          say: [{ who: 'Harry', text: 'P-p-peepal tree?! Nobody sleeps under a Peepal at night!', x: 34, y: 12, tail: 'dl', type: 'thought' }, { who: 'Dadi', text: 'Never cross that gate after midnight. Not once.', x: 68, y: 40, tail: 'dr', type: 'whisper' }] }
      ]
    },
    { page: 8, title: 'The Skeptic vs. The Lore Nerd', env: 'home', layout: '3bot',
      scene: 'INT. DADI’S COURTYARD — NIGHT. Dadi leaves for bed. Immediately, the debate explodes.',
      panels: [
        { env: 'home', action: 'Kabir leans back casually, tapping his smartwatch.',
          chars: [{ id: 'kabir', x: 200, y: 242, expr: 'smirk' }],
          say: [{ who: 'Kabir', text: 'Bro, old tales kept kids inside away from snakes and open wells. My Nani talked about Jinn too, sure, as faith—not movie bhoot!', x: 50, y: 12, tail: 'd' }] },
        { env: 'home', action: 'Roman grins wide and taps his own forehead.',
          chars: [{ id: 'roman', x: 200, y: 242, expr: 'grin' }],
          say: [{ who: 'Roman', text: 'Then prove it, Einstein! Ten minutes inside the haveli. Winner gets free fafda-jalebi all week!', x: 50, y: 14, tail: 'd' }] },
        { env: 'home', action: 'Wide shot: Roman points dramatically toward Harry while Rashmika smiles. Harry is doomed.',
          chars: [{ id: 'roman', x: 110, y: 244, expr: 'smirk', pose: 'point' }, { id: 'harry', x: 205, y: 246, expr: 'shock' }, { id: 'rashmika', x: 300, y: 244, expr: 'happy' }],
          say: [{ who: 'Roman', text: 'And Rashmika thinks anyone who skips midnight dares is... totally chicken.', x: 34, y: 12, tail: 'dl' }, { who: 'Harry', text: 'I’M IN! I’LL LEAD THE FRONT! (God help me...)', x: 66, y: 40, tail: 'dr', type: 'shout' }] }
      ]
    },
    { page: 9, title: 'Midnight Plan', env: 'home', layout: '4hero',
      scene: 'INT. GUEST ROOM — 11:42 PM. Five backpacks packed with flashlights, salt, snacks, and questionable confidence.',
      panels: [
        { env: 'home', action: 'Roman checks his weird kit: rock salt pouch, copper wire, red chili, and a giant torch.',
          chars: [{ id: 'roman', x: 150, y: 246, expr: 'grin', prop: 'salt' }, { id: 'nancy', x: 265, y: 246, expr: 'skeptical', prop: 'notebook' }],
          narr: '11:42 PM. Dadi’s snoring echoed calmly from down the hall.',
          say: [{ who: 'Nancy', text: 'Why are you packing kitchen masala?', x: 66, y: 12, tail: 'dr' }, { who: 'Roman', text: 'Salt stops Pishachas. It’s also great on mango. Win-win.', x: 34, y: 38, tail: 'dl' }] },
        { env: 'home', action: 'Rashmika quietly ties her hair scarf and smiles at Nancy.',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'happy', prop: 'phone' }],
          say: [{ who: 'Rashmika', text: 'Just twenty minutes, okay? I promised Mom I’d call before sleep.', x: 50, y: 16, tail: 'd' }] },
        { env: 'home', action: 'Harry puts on three sweaters “for protection” and straps a frying pan into his bag.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'scared' }],
          say: [{ who: 'Harry', text: 'Is a steel spoon good against ghosts?', x: 50, y: 14, tail: 'd' }] },
        { env: 'home', action: 'Kabir rolls his eyes, slipping a powerbank into his green overshirt.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'skeptical' }],
          say: [{ who: 'Kabir', text: 'Only if the ghost is a plate of biryani.', x: 50, y: 16, tail: 'd' }] }
      ]
    },
    { page: 10, title: 'Out Into Amavasya', env: 'village', layout: '2h',
      scene: 'EXT. NAVAPUR LANE — 11:55 PM. No moon in the sky. Only sleeping dogs and empty streets.',
      panels: [
        { env: 'village', action: 'The five friends sneak past shuttered wooden houses as the last lane lamp flickers.',
          chars: [{ id: 'roman', x: 100, y: 246, expr: 'smirk', prop: 'torch' }, { id: 'nancy', x: 155, y: 246, expr: 'determined' }, { id: 'rashmika', x: 210, y: 248, expr: 'neutral' }, { id: 'harry', x: 262, y: 250, expr: 'scared' }, { id: 'kabir', x: 318, y: 246, expr: 'skeptical' }],
          narr: 'On Amavasya night, even the stray dogs refused to cross the outer lane.',
          sfx: { text: 'CRICK... CRICK...', x: 80, y: 24, color: 'cyan' } },
        { env: 'village', action: 'Harry freezes at the sound of a distant owl and jumps straight into Roman’s back.',
          chars: [{ id: 'harry', x: 175, y: 240, expr: 'scream', pose: 'panic' }, { id: 'roman', x: 230, y: 248, expr: 'laugh' }],
          say: [{ who: 'Harry', text: 'WHOO! WHOO! IT’S CALLING MY NAME!', x: 36, y: 14, tail: 'dl', type: 'shout' }, { who: 'Roman', text: 'Bro, that’s an owl. Unless your middle name is “Hoo”.', x: 68, y: 42, tail: 'dr' }] }
      ]
    },
    { page: 11, title: 'The Edge of the Shamshan', env: 'shamshan', layout: '3stack',
      scene: 'EXT. VILLAGE CREMATION GROUND — 12:04 AM. Dying orange embers glow across flat ash mounds.',
      panels: [
        { env: 'shamshan', action: 'Wide haunting panorama of the burning embers and twisted babul trees under the dark eclipse sky.',
          narr: '12:04 AM. They reached the shamshan — the boundary villagers called “the quiet edge of life.”',
          sfx: { text: 'CRACKLE...', x: 76, y: 70, color: 'red' } },
        { env: 'shamshan', action: 'Nancy checks her compass app on her phone — the red needle slowly spins in circles.',
          chars: [{ id: 'nancy', x: 170, y: 244, expr: 'shock', prop: 'phone' }, { id: 'kabir', x: 260, y: 244, expr: 'skeptical' }],
          say: [{ who: 'Nancy', text: 'Weird. My compass just died. Magnetic interference maybe?', x: 36, y: 14, tail: 'dl' }, { who: 'Kabir', text: 'Cheap phone battery in cold air. Keep walking.', x: 68, y: 42, tail: 'dr' }] },
        { env: 'shamshan', action: 'Harry whispers nervously to Roman while Rashmika shivers behind them.',
          chars: [{ id: 'harry', x: 140, y: 246, expr: 'scared' }, { id: 'roman', x: 225, y: 246, expr: 'grin', prop: 'torch' }, { id: 'rashmika', x: 300, y: 246, expr: 'scared' }],
          say: [{ who: 'Roman', text: 'Quick tip, Harry: if you sneeze near a pyre, three ghosts owe you blessings. Or eat you.', x: 46, y: 12, tail: 'd' }, { who: 'Harry', text: 'I’M HOLDING MY NOSE TILL TUESDAY!!', x: 36, y: 44, tail: 'dl', type: 'whisper' }] }
      ]
    },
    { page: 12, title: 'The Old Desai Haveli', env: 'haveli', layout: 'splash',
      scene: 'EXT. ABANDONED HAVELI — 12:12 AM. Towering carved sandstone looms behind rusted iron bars — pierced by a colossal Peepal tree.',
      panels: [{ env: 'haveli', zoom: 'wide',
        action: 'Full-page reveal of the massive haunted haveli and its giant ancient Peepal tree surging through the courtyard roof.',
        chars: [{ id: 'roman', x: 120, y: 252, expr: 'grin', prop: 'torch' }, { id: 'nancy', x: 170, y: 252, expr: 'shock' }, { id: 'rashmika', x: 220, y: 252, expr: 'scared' }, { id: 'harry', x: 268, y: 254, expr: 'terrified' }, { id: 'kabir', x: 318, y: 252, expr: 'skeptical' }],
        narr: 'The roots held the mansion together like giant black fingers. Not a single bird sat in its branches.',
        say: [{ who: 'Roman', text: 'Whoa... Okay. Even my goosebumps just got goosebumps.', x: 50, y: 80, tail: 'd' }],
        sfx: { text: 'CREEEAAAK...', x: 52, y: 16, color: 'cyan' }
      }]
    },
    { page: 13, title: 'No Wind, Yet Every Leaf Shakes', env: 'haveli', layout: '4grid',
      scene: 'EXT. HAVELI COURTYARD — 12:15 AM. The rusted iron gate swings ajar by itself.',
      panels: [
        { env: 'haveli', action: 'Close-up of Roman pushing the heavy carved gate gently; the air inside feels ten degrees colder.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'determined', prop: 'torch' }],
          sfx: { text: 'SKRRRRRT!', x: 52, y: 20, color: 'white' },
          say: [{ who: 'Roman', text: 'Ladies first—kidding, brave idiots first!', x: 50, y: 66, tail: 'd' }] },
        { env: 'haveli', action: 'High canopy of the Peepal tree rustling violently despite zero breeze on the ground.',
          narr: 'The dry grass at their feet stayed completely still. Yet every heart-shaped leaf overhead hissed like whispers.' },
        { env: 'haveli', action: 'Nancy spots fresh chalk-like ash markings along the stone rim.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined', prop: 'notebook' }],
          say: [{ who: 'Nancy', text: 'Wait. Look at the floor. Someone swept a circle around the trunk.', x: 50, y: 12, tail: 'd' }] },
        { env: 'haveli', action: 'Kabir waves it off while Rashmika steps cautiously beside the glowing stones.',
          chars: [{ id: 'kabir', x: 145, y: 244, expr: 'smirk' }, { id: 'rashmika', x: 255, y: 244, expr: 'neutral' }],
          say: [{ who: 'Kabir', text: 'Probably local pranksters trying to scare tourists.', x: 35, y: 12, tail: 'dl' }, { who: 'Rashmika', text: 'Guys... do you hear someone humming?', x: 68, y: 40, tail: 'dr', type: 'whisper' }] }
      ]
    },
    { page: 14, title: 'The Underground Archway', env: 'haveli', layout: '3top',
      scene: 'INT. HAVELI COURTYARD — 12:18 AM. Beneath the twisted Peepal roots sits a carved stone doorway sloping underground.',
      panels: [
        { env: 'haveli', action: 'Roman sweeps his torch beam downward, revealing mossy stairs descending beneath the tree into faint teal mist.',
          chars: [{ id: 'roman', x: 132, y: 242, expr: 'shock', prop: 'torch' }, { id: 'nancy', x: 202, y: 244, expr: 'shock' }, { id: 'kabir', x: 274, y: 244, expr: 'neutral' }],
          narr: 'A stone doorway older than the village itself breathed a rush of cool jasmine-and-ash air.' },
        { env: 'haveli', action: 'Harry peeks behind Kabir’s shoulder, shaking like a leaf.',
          chars: [{ id: 'harry', x: 155, y: 246, expr: 'terrified' }, { id: 'kabir', x: 250, y: 244, expr: 'skeptical' }],
          say: [{ who: 'Harry', text: 'We saw it! We took a photo! Let’s go eat Maggi!', x: 36, y: 12, tail: 'dl' }, { who: 'Kabir', text: 'It’s probably an old stepwell cellar. Five minutes, Harry.', x: 68, y: 40, tail: 'dr' }] },
        { env: 'haveli', action: 'Rashmika stares directly into the dark arch. Her eyes widen in disbelief.',
          chars: [{ id: 'rashmika', x: 200, y: 246, expr: 'shock' }],
          say: [{ who: 'Rashmika', text: 'Wait... stop talking, everyone.', x: 50, y: 12, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 15, title: 'A Voice Hundreds of Miles Away', env: 'portal', layout: '3stack',
      scene: 'INT. PEELPAL DOORWAY — 12:19 AM. From deep within the swirling dark, a warm, familiar woman’s voice echoes upward.',
      panels: [
        { env: 'portal', action: 'Eerie violet-and-cyan rings ripple gently outward from the dark arch.',
          say: [{ who: 'Voice', text: '“Rashmika... beta? Come inside, it’s cold out there.”', x: 50, y: 34, tail: 'd', type: 'eerie' }],
          sfx: { text: 'ECHO... ECHO...', x: 22, y: 74, color: 'cyan' } },
        { env: 'haveli', zoom: 'closeup', action: 'Rashmika’s face turns pale — tears instantly pooling as she recognizes the exact voice.',
          chars: [{ id: 'rashmika', x: 200, y: 248, expr: 'terrified' }],
          say: [{ who: 'Rashmika', text: 'That’s... that’s my Mom’s voice.', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'haveli', action: 'Nancy grabs her phone showing Rashmika’s Mom’s location pin in Mumbai — 520 km away!',
          chars: [{ id: 'nancy', x: 160, y: 244, expr: 'angry', prop: 'phone' }, { id: 'roman', x: 255, y: 244, expr: 'shock' }],
          say: [{ who: 'Nancy', text: 'Impossible! Your Mom is in Mumbai—over five hundred kilometres away!', x: 38, y: 12, tail: 'dl' }, { who: 'Roman', text: 'DO NOT answer a voice from a Peepal tree!!', x: 68, y: 42, tail: 'dr', type: 'shout' }] }
      ]
    },
    { page: 16, title: '“Rashmika, Don’t!”', env: 'portal', layout: '4grid',
      scene: 'INT. PEELPAL DOORWAY — 12:20 AM. The voice cries out softly in pain, pulling Rashmika forward.',
      panels: [
        { env: 'portal', action: 'The voice grows frantic and painfully realistic.',
          say: [{ who: 'Voice', text: '“Rashmika! I twisted my ankle on the stairs—please help me, beta!”', x: 50, y: 30, tail: 'd', type: 'eerie' }] },
        { env: 'haveli', action: 'Rashmika breaks free from Nancy’s sleeve and dashes straight toward the stone steps.',
          chars: [{ id: 'rashmika', x: 245, y: 244, expr: 'scream', pose: 'run' }, { id: 'nancy', x: 140, y: 246, expr: 'shock', pose: 'reach' }],
          say: [{ who: 'Rashmika', text: 'MOM!! I’m coming!!', x: 66, y: 14, tail: 'dr', type: 'shout' }] },
        { env: 'haveli', action: 'Harry’s eyes go huge — terrified to his bones, yet moving faster than anyone!',
          chars: [{ id: 'harry', x: 200, y: 244, expr: 'determined', pose: 'run' }],
          say: [{ who: 'Harry', text: 'WAIT FOR ME, RASHMIKA!! (Why am I running INTO the horror movie?!)', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'portal', fx: 'speed', action: 'Roman and Nancy lunge forward right behind Harry as cyan light erupts!',
          chars: [{ id: 'roman', x: 148, y: 244, expr: 'angry', pose: 'run', prop: 'torch' }, { id: 'nancy', x: 252, y: 244, expr: 'angry', pose: 'run' }],
          sfx: { text: 'FWOOM!!', x: 50, y: 18, color: 'cyan' } }
      ]
    },
    { page: 17, title: 'Falling Between Worlds', env: 'portal', layout: '2v',
      scene: 'INT. THE VORTEX — 12:20 AM. Gravity flips upside down inside a tunnel of roots and violet lightning.',
      panels: [
        { env: 'portal', fx: 'speed', action: 'Rashmika and Harry tumble down a spinning tunnel of floating Peepal leaves and stone glyphs.',
          chars: [{ id: 'rashmika', x: 150, y: 180, expr: 'scream', pose: 'panic' }, { id: 'harry', x: 250, y: 225, expr: 'scream', pose: 'panic' }],
          sfx: { text: 'WHOOOSH!!', x: 50, y: 16, color: 'white' } },
        { env: 'portal', fx: 'speed', action: 'Roman grabs Nancy’s wrist mid-air as their sneakers lift completely off the stairs.',
          chars: [{ id: 'roman', x: 155, y: 200, expr: 'shock', pose: 'reach', prop: 'torch' }, { id: 'nancy', x: 245, y: 215, expr: 'shock', pose: 'reach' }],
          say: [{ who: 'Roman', text: 'HOLD ON! THAT WASN’T A STEPWELL!!', x: 50, y: 16, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 18, title: 'Wait — Where’s Kabir?', env: 'haveli', layout: '3bot',
      scene: 'EXT. HAVELI THRESHOLD — 12:20 AM. Back up top, Kabir stands alone outside the spinning arch.',
      panels: [
        { env: 'haveli', action: 'Kabir frowns, stepping closer to the arch with his flashlight aimed downward.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'shock', prop: 'phone' }],
          say: [{ who: 'Kabir', text: 'Hey! Roman! Stop messing around—where did you guys jump?!', x: 50, y: 14, tail: 'd' }] },
        { env: 'portal', action: 'A cold shadow-hand gently brushes Kabir’s shoulder from behind the Peepal bark.',
          chars: [{ id: 'kabir', x: 210, y: 246, expr: 'terrified' }],
          sfx: { text: 'TAP...', x: 28, y: 38, color: 'red' } },
        { env: 'haveli', action: 'WIDE EERIE PANEL: Kabir vanishes into a swirl of dry black leaves — leaving his phone trembling on the threshold stone.',
          narr: 'No one downstairs saw what happened in that final half-second.',
          sfx: { text: 'SILENCE...', x: 52, y: 24, color: 'white' } }
      ]
    },
    { page: 19, title: 'Hard Landing', env: 'pretlok', layout: '4grid',
      scene: 'EXT. DARK ALLEYWAY — UNKNOWN TIME. The four friends crash onto warm cobbled stone under a plum-violet sky.',
      panels: [
        { env: 'pretlok', fx: 'speed', action: 'BOOM! Roman, Nancy, Harry and Rashmika pile onto each other in a dusty alley.',
          chars: [{ id: 'harry', x: 140, y: 252, expr: 'dizzy' }, { id: 'roman', x: 210, y: 246, expr: 'shock' }, { id: 'rashmika', x: 278, y: 250, expr: 'sad' }],
          sfx: { text: 'THUD! OOF!', x: 50, y: 16, color: 'yellow' } },
        { env: 'pretlok', action: 'Harry sits up smiling blissfully despite bruises.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'blush' }],
          say: [{ who: 'Harry', text: 'Did I save you, Rashmika? I feel very heroic.', x: 50, y: 14, tail: 'd' }] },
        { env: 'pretlok', action: 'Nancy wipes her glasses and spins around — the stone doorway behind them is completely gone!',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'shock' }],
          say: [{ who: 'Nancy', text: 'Where’s the stairs?! It’s just... a solid brick wall!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'pretlok', action: 'Rashmika realizes nobody’s mother is here and hugs her knees.',
          chars: [{ id: 'rashmika', x: 200, y: 246, expr: 'sad' }],
          say: [{ who: 'Rashmika', text: 'I’m so sorry... I heard her so clearly...', x: 50, y: 12, tail: 'd' }] }
      ]
    },
    { page: 20, title: 'No Signal, No Moon', env: 'pretlok', layout: '3top',
      scene: 'EXT. ALLEYWAY — NIGHT. Every phone shows zero bars and a frozen clock: 12:20 AM.',
      panels: [
        { env: 'pretlok', action: 'Nancy stares at her screen showing 12:20 AM with a cracked lavender sky behind her.',
          chars: [{ id: 'nancy', x: 145, y: 244, expr: 'shock', prop: 'phone' }, { id: 'roman', x: 255, y: 244, expr: 'skeptical' }],
          say: [{ who: 'Nancy', text: 'No signal. No GPS. And all our clocks stopped at 12:20.', x: 36, y: 12, tail: 'dl' }, { who: 'Roman', text: 'Wait... count heads. One, two, three, four. Where’s Kabir?!', x: 68, y: 40, tail: 'dr', type: 'shout' }] },
        { env: 'pretlok', action: 'Suddenly, footsteps echo from the alley mouth.',
          sfx: { text: 'TAP... TAP... TAP...', x: 50, y: 44, color: 'cyan' },
          narr: 'Every hair on Roman’s arms stood straight up.' },
        { env: 'pretlok', action: 'A calm silhouette steps out under the alley lantern — it looks exactly like Kabir!',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'smirk' }],
          say: [{ who: 'Kabir', text: 'Relax, nerds. I fell behind you.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 21, title: 'Relief — Too Fast', env: 'pretlok', layout: '3stack',
      scene: 'EXT. ALLEYWAY — NIGHT. The friends hug “Kabir” in huge relief.',
      panels: [
        { env: 'pretlok', action: 'Roman slaps “Kabir” on the back laughing.',
          chars: [{ id: 'roman', x: 150, y: 244, expr: 'laugh' }, { id: 'kabir', x: 250, y: 244, expr: 'neutral' }],
          say: [{ who: 'Roman', text: 'Bro! Don’t scare us like that! Wait—why is your jacket ice-cold?', x: 42, y: 12, tail: 'dl' }, { who: 'Kabir', text: 'It’s chilly underground, genius.', x: 68, y: 42, tail: 'dr' }] },
        { env: 'pretlok', action: 'Harry wipes tears and puts a shaky arm around Kabir.',
          chars: [{ id: 'harry', x: 155, y: 246, expr: 'happy' }, { id: 'kabir', x: 245, y: 244, expr: 'smirk' }],
          say: [{ who: 'Harry', text: 'Still don’t believe in ghosts, Kabir?', x: 36, y: 12, tail: 'dl' }, { who: 'Kabir', text: 'Never did. Never will.', x: 68, y: 40, tail: 'dr' }] },
        { env: 'pretlok', action: 'Nancy peers past the alley arch toward warm golden lantern light and buzzing chatter.',
          chars: [{ id: 'nancy', x: 185, y: 244, expr: 'happy', pose: 'point' }, { id: 'rashmika', x: 265, y: 244, expr: 'happy' }],
          say: [{ who: 'Nancy', text: 'Look! A whole village! Shops are open—we’re saved! Let’s ask for directions!', x: 50, y: 12, tail: 'd' }] }
      ]
    },
    { page: 22, title: 'The Delayed Shadow', env: 'pretlok', layout: '3bot', clueId: 'clue-1',
      scene: 'EXT. ALLEY EXIT — NIGHT. As the five friends walk toward the bustling village lights, one tiny detail is wrong.',
      panels: [
        { env: 'pretlok', action: 'Rashmika, Roman, Nancy and Harry step briskly ahead toward the warm market glow.',
          chars: [{ id: 'rashmika', x: 96, y: 246, expr: 'happy', pose: 'walk' }, { id: 'harry', x: 162, y: 246, expr: 'happy', pose: 'walk' }, { id: 'nancy', x: 228, y: 246, expr: 'neutral', pose: 'walk' }, { id: 'roman', x: 294, y: 246, expr: 'neutral', pose: 'walk' }],
          narr: 'CLUE #1 — Remember how everyone walked through the dark wall...' },
        { env: 'pretlok', action: 'Close-up on the wall edge behind them: “Kabir’s” shadow on the brick stays standing upright for a full second AFTER he walks forward!',
          chars: [{ id: 'kabir', x: 228, y: 244, expr: 'neutral', pose: 'walk' }],
          narr: 'His shadow hesitated... then slowly smiled.' },
        { env: 'pretlok', action: 'The glowing arch opens onto a surprisingly lively night marketplace.',
          say: [{ who: 'Roman', text: 'Wait... why does this village smell like camphor and jasmine?', x: 50, y: 12, tail: 'd' }],
          sfx: { text: 'CHATTER... BUZZ...', x: 52, y: 74, color: 'white' } }
      ]
    },
    { page: 23, title: 'Normal... Too Normal', env: 'pretlok', layout: '4grid',
      scene: 'EXT. PRETLOK BAZAAR — NIGHT. Families eating dinner, music drifting, glowing stalls.',
      panels: [
        { env: 'pretlok', zoom: 'wide', action: 'Overhead view of colorful lanes lined with tea stalls, marigold garlands, and lantern carts.',
          narr: 'Everything looked ordinary. Almost cheerful. Except the lanterns burned purple and gold without smoke.' },
        { env: 'pretlok', action: 'A cheerful vegetable seller smiles warmly while weighing glowing blue gourds.',
          chars: [{ id: 'vendor', x: 200, y: 242, expr: 'grin' }],
          say: [{ who: 'Vendor', text: 'Fresh night-melons! Pick two, take a whisper free!', x: 50, y: 14, tail: 'd' }] },
        { env: 'pretlok', action: 'Rashmika waves happily at the market — Harry relaxes completely.',
          chars: [{ id: 'rashmika', x: 150, y: 244, expr: 'happy' }, { id: 'harry', x: 250, y: 244, expr: 'grin' }],
          say: [{ who: 'Harry', text: 'See? Just a cute tourist town! Let’s grab samosas!', x: 50, y: 12, tail: 'd' }] },
        { env: 'pretlok', action: 'Nancy stops dead in her tracks, eyes locked downward beneath the wooden vegetable cart.',
          chars: [{ id: 'nancy', x: 200, y: 246, expr: 'shock' }],
          say: [{ who: 'Nancy', text: 'Roman... look at the vendor’s feet.', x: 50, y: 12, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 24, title: 'Chapter 1 Cliffhanger — Backward Feet', env: 'pretlok', layout: 'splash',
      scene: 'EXT. PRETLOK BAZAAR — NIGHT. The truth slams into all of them in a single silent heartbeat.',
      panels: [{ env: 'pretlok',
        action: 'Dramatic cliffhanger splash: the friendly vegetable seller stands with clearly backward feet, a little girl floats two feet above the cobblestones, and an old grandfather strolls calmly carrying his own smiling head under his arm!',
        chars: [
          { id: 'vendor', x: 96, y: 244, expr: 'grin', backFeet: true },
          { id: 'kid', x: 204, y: 204, expr: 'happy' },
          { id: 'headless', x: 306, y: 242, expr: 'grin' }
        ],
        narr: 'END OF CHAPTER 1 • They hadn’t escaped into another Gujarat town. They had fallen straight into the world of the dead.',
        sfx: { text: 'GASP!!', x: 50, y: 18, color: 'red' }
      }]
    }
  ];

  P.forEach((pg) => window.PRETLOK_PAGES.push(Object.assign({ chapter: ch, realm: r }, pg)));
})();
