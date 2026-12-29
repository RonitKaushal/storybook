/* Chapter 9 — Realm VII: The Betaal Realm & The Dawn Gate (Pages 151–170) */
(function () {
  window.PRETLOK_CHAPTERS.push({
    id: 'ch9', num: '09', title: 'Realm VII — Betaal & Dawn Gate', realm: 'Betaal Realm',
    start: 151, end: 170, color: '#ffd166', summary: 'The Betaal riddle trial, holding back the swarm, reaching the Sunrise Gateway, and reading the horrifying price.'
  });

  const ch = 'ch9', r = 'Realm VII: Betaal Realm';
  const P = [
    { page: 151, title: 'Chapter 9 Splash — Upside-Down Citadel', env: 'betaal', layout: 'splash',
      scene: 'EXT. BETAAL CITADEL — 5:48 AM (PRE-DAWN). Golden sunrise rays pierce violet mist around hanging banyan roots.',
      panels: [{ env: 'betaal', zoom: 'wide',
        action: 'Epic splash of the upside-down citadel crowned with glowing coral sky while the massive Dawn Gateway stands on the floating bridge ahead.',
        chars: [{ id: 'betaal', x: 200, y: 128, expr: 'grin', pose: 'upside-down' }, { id: 'vetaal', x: 112, y: 248, expr: 'angry', prop: 'staff' }, { id: 'roman', x: 288, y: 248, expr: 'determined' }],
        narr: 'CHAPTER 9: REALM VII — THE BETAAL REALM • The veil is thinnest right before the sun splits the dark.'
      }]
    },
    { page: 152, title: 'The Guardian of the Seventh Gate', env: 'betaal', layout: '3top',
      scene: 'EXT. BRIDGE TO THE GATE — PRE-DAWN. A giant shimmering Betaal drops gracefully upside-down blocking the final arch.',
      panels: [
        { env: 'betaal', action: 'The Elder Betaal folds his indigo shawl smiling wickedly upside-down.',
          chars: [{ id: 'betaal', x: 200, y: 148, expr: 'smirk', pose: 'upside-down' }],
          say: [{ who: 'Gate Betaal', text: 'Hold, mortals! You passed the six realms — now honor the ancient law of Vikram and Betaal!', x: 50, y: 66, tail: 'd', type: 'ghost' }] },
        { env: 'betaal', action: 'Roman grins breathlessly recognizing the classic legend.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin' }],
          say: [{ who: 'Roman', text: 'A moral riddle! If we know the answer and stay silent, our heads burst — right?', x: 50, y: 12, tail: 'd' }] },
        { env: 'betaal', action: 'The Betaal laughs merrily swinging on a root.',
          chars: [{ id: 'betaal', x: 200, y: 148, expr: 'laugh', pose: 'upside-down' }],
          say: [{ who: 'Gate Betaal', text: 'No bursting today — just the gate slamming shut forever!', x: 50, y: 66, tail: 'd', type: 'ghost' }] }
      ]
    },
    { page: 153, title: 'The Siege Intensifies', env: 'betaal', layout: '2h',
      scene: 'EXT. CITADEL RAMP — PRE-DAWN. CRACK! Vetaal Kaka’s golden shield shudders under hundreds of claws!',
      panels: [
        { env: 'betaal', fx: 'speed', action: 'Dark spirit hands slam violently against the ringing golden dome!',
          chars: [{ id: 'pishach', x: 96, y: 244, expr: 'evil' }, { id: 'pishach', x: 200, y: 240, expr: 'evil' }, { id: 'jinn', x: 304, y: 236, expr: 'evil' }],
          sfx: { text: 'CRACK!! BOOM!!', x: 50, y: 24, color: 'red' } },
        { env: 'betaal', action: 'Vetaal Kaka groans holding his brass staff firmly with both bony hands.',
          chars: [{ id: 'vetaal', x: 200, y: 244, expr: 'angry', prop: 'staff' }],
          say: [{ who: 'Vetaal Kaka', text: 'Answer fast, kids! My old knees weren’t built for a thousand hunters!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 154, title: 'The Riddle of the Ferryman', env: 'betaal', layout: '3stack',
      scene: 'EXT. DAWN GATE BRIDGE — PRE-DAWN.',
      panels: [
        { env: 'betaal', action: 'The Gate Betaal speaks calmly amidst howling wind.',
          chars: [{ id: 'betaal', x: 200, y: 148, expr: 'neutral', pose: 'upside-down' }],
          say: [{ who: 'Gate Betaal', text: '“Five friends reach a bridge to Earth. Four carry warmth, one carries a secret. Who deserves the blame if the world breaks — the thief who lied, or the friends who opened the door?”', x: 50, y: 62, tail: 'd', type: 'ghost' }] },
        { env: 'betaal', action: 'Harry squeaks looking wildly back and forth.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'terrified', prop: 'lamp' }],
          say: [{ who: 'Harry', text: 'Uh... wait — which one of us has a secret?!', x: 50, y: 12, tail: 'd' }] },
        { env: 'betaal', action: 'Nancy locks eyes straight with Roman — silently signaling “We solve the riddle FIRST.”',
          chars: [{ id: 'nancy', x: 148, y: 244, expr: 'determined' }, { id: 'roman', x: 252, y: 244, expr: 'determined' }],
          say: [{ who: 'Nancy', text: 'Speak honestly, Gatekeeper — blame depends on knowledge.', x: 42, y: 12, tail: 'dl' }] }
      ]
    },
    { page: 155, title: 'The Answer of Justice', env: 'betaal', layout: '3bot',
      scene: 'EXT. DAWN GATE BRIDGE — PRE-DAWN.',
      panels: [
        { env: 'betaal', action: 'Nancy steps forward boldly pointing to the glowing archway.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Nancy', text: 'A friend who walks in darkness out of love is innocent until warned! Once warned — the duty belongs to whoever STILL chooses to open the door!', x: 50, y: 12, tail: 'd' }] },
        { env: 'betaal', action: 'Roman backs her up firmly smiling tight.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Roman', text: 'And if we’re given a choice to protect Earth... we won’t hand a single monster through that gate!', x: 50, y: 12, tail: 'd' }] },
        { env: 'dawn', action: 'BOOM! The Elder Betaal bursts into happy golden sparks and vanishes upward, swinging the giant stone portal wide open!',
          sfx: { text: 'CLAAANG... OPEN!!', x: 50, y: 20, color: 'yellow' } }
      ]
    },
    { page: 156, title: '“STOP! READ THE ARCH!”', env: 'dawn', layout: '4grid',
      scene: 'EXT. SUNRISE GATEWAY — 5:54 AM. Brilliant golden light floods the stone bridge.',
      panels: [
        { env: 'dawn', action: 'Harry cheers leaping toward the shimmering golden doorway!',
          chars: [{ id: 'harry', x: 200, y: 244, expr: 'happy', pose: 'hero', prop: 'lamp' }],
          say: [{ who: 'Harry', text: 'HOME!! I CAN SMELL DADI’S DHOKLA!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'dawn', action: 'Roman grabs Harry’s backpack strap instantly halting him two feet short!',
          chars: [{ id: 'roman', x: 145, y: 244, expr: 'shock' }, { id: 'harry', x: 255, y: 246, expr: 'shock', prop: 'lamp' }],
          say: [{ who: 'Roman', text: 'WAIT!! Don’t cross yet! Look at the carved words on the stone arch!!', x: 46, y: 12, tail: 'dl', type: 'shout' }] },
        { env: 'dawn', action: 'Close-up of glowing red-gold ancient carving etched deep across the stone doorway!',
          narr: 'The letters burned hotter with every tick of sunrise.' },
        { env: 'dawn', action: 'Rashmika covers her mouth turning pale as Roman translates slowly.',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'terrified' }],
          say: [{ who: 'Rashmika', text: 'What... what does it say?', x: 50, y: 14, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 157, title: 'The Horrifying Law', env: 'dawn', layout: 'splash',
      scene: 'EXT. SUNRISE GATEWAY — 5:55 AM. Sunlight pours across five frozen shadows.',
      panels: [{ env: 'dawn', zoom: 'wide',
        action: 'Chilling splash of the massive glowing Sunrise Gate with its crimson inscription burning brightly across the top arch.',
        chars: [{ id: 'roman', x: 100, y: 252, expr: 'terrified' }, { id: 'nancy', x: 158, y: 252, expr: 'terrified' }, { id: 'rashmika', x: 214, y: 252, expr: 'sad' }, { id: 'harry', x: 270, y: 252, expr: 'scared', prop: 'lamp' }, { id: 'kabir', x: 326, y: 252, expr: 'smirk' }],
        narr: '“FOR EVERY LIVING HUMAN WHO LEAVES PRETLOK... ONE SPIRIT MUST ENTER EARTH IN THEIR PLACE.”'
      }]
    },
    { page: 158, title: 'The Impossible Price', env: 'dawn', layout: '3top',
      scene: 'EXT. DAWN GATE — 5:55 AM. Every ounce of joy drains from their faces.',
      panels: [
        { env: 'dawn', action: 'Roman stares at his hands shaking quietly for the first time.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'sad' }],
          say: [{ who: 'Roman', text: 'If five of us leave... five spirits cross straight into Navapur. Into Dadi’s village.', x: 50, y: 12, tail: 'd' }] },
        { env: 'dawn', action: 'Rashmika whispers terrified.',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'terrified' }],
          say: [{ who: 'Rashmika', text: 'No... people would get hurt!', x: 50, y: 14, tail: 'd' }] },
        { env: 'dawn', action: 'Harry squeaks clutching Lampu nervously.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'scared', prop: 'lamp' }],
          say: [{ who: 'Harry', text: 'Wait — can’t we send five NICE ghosts? Like Meera-bai or the Khavis guy?', x: 50, y: 12, tail: 'd' }] }
      ]
    },
    { page: 159, title: 'Nancy’s Desperate Math', env: 'dawn', layout: '2v',
      scene: 'EXT. DAWN GATE — 5:56 AM. Time is melting away.',
      panels: [
        { env: 'dawn', action: 'Behind them, Vetaal’s barrier cracks wide — a roaring tidal wave of hunters sprints across the bridge!',
          chars: [{ id: 'vetaal', x: 145, y: 244, expr: 'scream', prop: 'staff' }, { id: 'pishach', x: 255, y: 244, expr: 'evil', pose: 'run' }],
          sfx: { text: 'SHATTER!!', x: 50, y: 18, color: 'red' } },
        { env: 'dawn', action: 'Nancy flips frantically through her notebook reading every law they learned across seven realms.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined', prop: 'notebook' }],
          say: [{ who: 'Nancy', text: 'No! The swarm would flood straight through behind us! We need a loophole — FAST!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 160, title: '“Let’s Go! Don’t Look Back!”', env: 'dawn', layout: '3bot',
      scene: 'EXT. DAWN GATE — 5:56 AM. One voice argues dangerously smooth.',
      panels: [
        { env: 'dawn', action: '“Kabir” steps forward urgently gesturing at the glowing light.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'neutral', pose: 'point' }],
          say: [{ who: 'Kabir', text: 'Forget the inscription! It’s just superstition! Grab hands and step through — all five of us!', x: 50, y: 12, tail: 'd' }] },
        { env: 'dawn', action: 'Roman whirls around glaring sharply.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'angry' }],
          say: [{ who: 'Roman', text: 'No way! That’s NOT superstition — we’ve watched magic obey rules all night!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'dawn', action: 'The glowing gate archway begins slowly shrinking downward inch by inch!',
          sfx: { text: 'RUMMMBLE...', x: 50, y: 20, color: 'yellow' },
          narr: 'Four minutes until sunrise closed the doorway for another year.' }
      ]
    },
    { page: 161, title: 'The Gatekeeper’s Choice', env: 'dawn', layout: '2h',
      scene: 'EXT. DAWN GATE BRIDGE — 5:57 AM. Vetaal Kaka skids across the stones beside them holding back three Pishachas.',
      panels: [
        { env: 'dawn', action: 'Vetaal Kaka yells panting hard with glowing amber sweat.',
          chars: [{ id: 'vetaal', x: 200, y: 244, expr: 'scared', prop: 'staff' }],
          say: [{ who: 'Vetaal Kaka', text: 'The Exchange Law is absolute! Unless... unless someone trades honestly, or the counts don’t match!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'dawn', action: 'Nancy freezes wide-eyed repeating Vetaal’s exact words!',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'shock' }],
          say: [{ who: 'Nancy', text: '“Unless the counts don’t match”...?!', x: 50, y: 12, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 162, title: 'Read the Torn Page Again!', env: 'dawn', layout: '3top',
      scene: 'EXT. DAWN GATE — 5:57 AM. Everything crashes together.',
      panels: [
        { env: 'dawn', action: 'Nancy yanks out the Brahmarakshas’s torn page, hands trembling.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'determined', prop: 'notebook' }],
          say: [{ who: 'Nancy', text: '“NEVER COUNT YOUR SHADOWS AT THE SEVENTH GATE!” Everyone! Line up in the sunlight RIGHT NOW!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'dawn', action: 'Roman, Nancy, Rashmika and Harry immediately step squarely into the blazing golden beam.',
          chars: [{ id: 'roman', x: 96, y: 246, expr: 'determined' }, { id: 'nancy', x: 162, y: 246, expr: 'determined' }, { id: 'rashmika', x: 228, y: 246, expr: 'scared' }, { id: 'harry', x: 294, y: 246, expr: 'scared', prop: 'lamp' }],
          narr: 'Golden dawn struck the stones — throwing long sharp silhouettes behind them.' },
        { env: 'dawn', action: 'Four crisp dark human shadows stretch cleanly across the stone bridge.',
          narr: 'One. Two. Three. Four.' }
      ]
    },
    { page: 163, title: 'Where Is the Fifth Shadow?', env: 'dawn', layout: '2v',
      scene: 'EXT. DAWN GATE — 5:58 AM. Every breath stops.',
      panels: [
        { env: 'dawn', action: 'Rashmika turns slowly staring straight at “Kabir” standing right inside the golden sunlight.',
          chars: [{ id: 'rashmika', x: 145, y: 244, expr: 'terrified' }, { id: 'kabir', x: 255, y: 244, expr: 'neutral' }],
          say: [{ who: 'Rashmika', text: 'Kabir... why don’t you have a shadow?!', x: 42, y: 12, tail: 'dl', type: 'whisper' }] },
        { env: 'dawn', action: 'Harry backs away hugging Lampu tight.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'terrified', prop: 'lamp' }],
          say: [{ who: 'Harry', text: 'Bro... please tell me that’s just bad lighting...', x: 50, y: 14, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 164, title: 'The Swarm Freezes', env: 'dawn', layout: '3stack',
      scene: 'EXT. DAWN GATE — 5:58 AM. Even the howling Pretlok hunters stop running.',
      panels: [
        { env: 'dawn', action: 'The charging Pishachas and spirits screech to a stunned halt — kneeling back slightly in sudden dread!',
          chars: [{ id: 'pishach', x: 120, y: 244, expr: 'scared' }, { id: 'jinn', x: 200, y: 238, expr: 'shock' }, { id: 'pishach', x: 280, y: 244, expr: 'scared' }],
          narr: 'Even the dead knew better than to stand between a Pret-Swaroop and its prey.' },
        { env: 'dawn', action: 'Vetaal Kaka’s amber eyes widen in horror!',
          chars: [{ id: 'vetaal', x: 200, y: 244, expr: 'terrified', prop: 'staff' }],
          say: [{ who: 'Vetaal Kaka', text: 'No... no, impossible! How did you bring THAT thing all the way across seven realms?!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'twist', action: 'Complete eerie silence swallows the bridge as “Kabir” slowly drops his head... and begins to giggle.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'laugh' }],
          sfx: { text: 'HEH... HEH... HEH...', x: 50, y: 20, color: 'red' } }
      ]
    },
    { page: 165, title: 'Roman Steps Front', env: 'twist', layout: '2h',
      scene: 'EXT. DAWN GATE — 5:58 AM. The golden sky seems to fracture violet around “Kabir.”',
      panels: [
        { env: 'twist', action: 'Roman shoves Nancy, Rashmika and Harry softly behind his back — fists clenched tight.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'angry' }],
          say: [{ who: 'Roman', text: 'Who ARE you?! What did you do to our friend Kabir?!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'twist', action: '“Kabir’s” laughter climbs louder, deeper, cracking like dry Peepal bark in a storm!',
          chars: [{ id: 'kabir-evil', x: 200, y: 244, expr: 'laugh' }],
          sfx: { text: 'KAA-HAAA-HAAA!!', x: 50, y: 18, color: 'red' } }
      ]
    },
    { page: 166, title: 'The Skeptic’s Mask Breaks', env: 'twist', layout: '3bot',
      scene: 'EXT. DAWN GATE — 5:58 AM. Every joke, every calm nod, every refusal finally makes horrifying sense.',
      panels: [
        { env: 'twist', zoom: 'closeup', action: 'Close-up on “Kabir’s” eyes flickering pitch-black with glowing crimson centers!',
          chars: [{ id: 'kabir-evil', x: 200, y: 246, expr: 'evil' }],
          say: [{ who: '???', text: '“‘I don’t believe in ghosts.’ Ha! Best disguise I ever wore.”', x: 50, y: 12, tail: 'd', type: 'eerie' }] },
        { env: 'twist', action: 'Rashmika whispers tearing up with grief and shock.',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'terrified' }],
          say: [{ who: 'Rashmika', text: 'Wait... if you’re not Kabir... then where IS Kabir?!', x: 50, y: 12, tail: 'd' }] },
        { env: 'twist', action: 'The entity tilts its neck slowly with an unnatural wooden crack!',
          chars: [{ id: 'kabir-evil', x: 200, y: 244, expr: 'evil' }],
          sfx: { text: 'CRAAACK!', x: 50, y: 20, color: 'white' } }
      ]
    },
    { page: 167, title: 'Look Down!', env: 'twist', layout: '2v',
      scene: 'EXT. DAWN GATE — 5:58 AM. The oldest rule in Indian folklore hits home!',
      panels: [
        { env: 'twist', action: 'Nancy points down trembling straight beneath the emerald overshirt.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'terrified', pose: 'point' }],
          say: [{ who: 'Nancy', text: 'EVERYONE... LOOK AT HIS FEET!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'twist', action: 'Slow agonizing shadow begins spiraling beneath “Kabir’s” boots — laces snapping loose!',
          sfx: { text: 'RIP... SNAP...', x: 50, y: 50, color: 'red' },
          narr: 'Just like the Chudails. Just like the legends.' }
      ]
    },
    { page: 168, title: '180 Degrees', env: 'twist', layout: 'splash',
      scene: 'EXT. DAWN GATE — 5:59 AM. THE ULTIMATE REVEAL!',
      panels: [{ hero: 'twist-feet',
        action: 'FULL-PAGE HORROR SPLASH: “Kabir’s” bare feet slowly, sickeningly twist completely backward 180 degrees — heels pointing straight at his terrified friends, toes pointing toward the darkness!',
        narr: 'The air went dead cold. Every clock stopped again.'
      }]
    },
    { page: 169, title: '“Sirf Chaar Aaye The.”', env: 'twist', layout: 'splash',
      scene: 'EXT. DAWN GATE — 5:59 AM. THE ICONIC TWIST LINE!',
      panels: [{ env: 'twist', zoom: 'closeup',
        action: 'Dramatic full-page close-up of the impostor Kabir grinning impossibly wide with glowing crimson eyes and swirling shadow cracks around his face.',
        chars: [{ id: 'kabir-evil', x: 200, y: 244, expr: 'evil', backFeet: true }],
        say: [{ who: 'Impostor Kabir', text: '“Tum paanch log kabhi Pretlok aaye hi nahi the. Sirf chaar aaye the.”', x: 50, y: 74, tail: 'd', type: 'eerie' }],
        narr: '“You five never came to Pretlok. Only four of you did.”'
      }]
    },
    { page: 170, title: 'Chapter 9 Finale — Two Minutes to Sunrise', env: 'twist', layout: '2h',
      scene: 'EXT. DAWN GATE — 5:59 AM. Pure shock as the golden arch shrinks faster.',
      panels: [
        { env: 'twist', action: 'All four real friends stagger backward side-by-side staring at the thing wearing their best friend’s face.',
          chars: [{ id: 'roman', x: 100, y: 246, expr: 'terrified' }, { id: 'nancy', x: 162, y: 246, expr: 'terrified' }, { id: 'rashmika', x: 228, y: 246, expr: 'scream' }, { id: 'harry', x: 294, y: 246, expr: 'terrified', prop: 'lamp' }],
          narr: 'END OF CHAPTER 9 • Something had been walking beside them since the very first minute inside the haveli.' },
        { env: 'dawn', action: 'The Sunrise Gate shrinks down to half-height!',
          sfx: { text: 'HUMMM... CLOSING!!', x: 50, y: 28, color: 'yellow' } }
      ]
    }
  ];

  P.forEach((pg) => window.PRETLOK_PAGES.push(Object.assign({ chapter: ch, realm: r }, pg)));
})();
