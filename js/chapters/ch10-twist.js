/* Chapter 10 — Four, Not Five (Pages 171–194) */
(function () {
  window.PRETLOK_CHAPTERS.push({
    id: 'ch10', num: '10', title: 'Four, Not Five', realm: 'The Dawn Threshold',
    start: 171, end: 194, color: '#ff385c', summary: 'Every clue unlocked, the real Kabir’s fate inside the haveli, the sunrise battle, and the haunting escape.'
  });

  const ch = 'ch10', r = 'The Dawn Threshold';
  const P = [
    { page: 171, title: 'Chapter 10 Splash — Flashback of the Truth', env: 'twist', layout: 'splash',
      scene: 'FLASHBACK — HAVELI PEELPAL DOORWAY, 12:20 AM. What truly happened in that single lost heartbeat!',
      panels: [{ env: 'portal',
        action: 'Splash flashback: while the four friends fall down the glowing portal tunnel, a dark smiling shadow-entity grabs the real Kabir’s collar outside the haveli arch, sealing him inside the bark of the ancient Peepal tree while stepping down wearing his exact face!',
        chars: [{ id: 'kabir', x: 148, y: 246, expr: 'terrified' }, { id: 'kabir-evil', x: 256, y: 242, expr: 'evil', backFeet: true }],
        narr: 'CHAPTER 10: FOUR, NOT FIVE • The real Kabir never crossed into Pretlok. He was left behind in the gap between worlds.'
      }]
    },
    { page: 172, title: 'Every Clue Was Right There', env: 'twist', layout: '4grid',
      scene: 'MONTAGE FLASHBACK — Recalling all five warnings across the entire journey!',
      panels: [
        { env: 'pretlok', action: 'Flashback #1: Page 22 — “Kabir’s” shadow lingering on the alley brick a second too late.',
          narr: 'Page 22: Delayed shadow at the alley exit.' },
        { env: 'chudail', action: 'Flashback #2: Page 58 — Meera-bai whispering “I only felt the warmth of FOUR.”',
          chars: [{ id: 'chudail', x: 200, y: 244, expr: 'terrified', backFeet: true }],
          narr: 'Page 58: Four warm heartbeats, not five.' },
        { env: 'jinn', action: 'Flashback #3: Page 101 — Stepping around the Jinn Silver Seal of Peace!',
          chars: [{ id: 'kabir', x: 200, y: 246, expr: 'smirk' }],
          narr: 'Page 101: Refused to cross the Silver Seal.' },
        { env: 'khavis', action: 'Flashback #5: Page 144 — Zero breath fog and faint tracks in the freezing snow!',
          chars: [{ id: 'kabir', x: 200, y: 246, expr: 'smirk' }],
          narr: 'Page 144: Zero warmth in minus-four wind.' }
      ]
    },
    { page: 173, title: 'Why Did It Come With Us?', env: 'twist', layout: '3top',
      scene: 'EXT. DAWN GATE — 5:59 AM. Confronting the Pret-Swaroop.',
      panels: [
        { env: 'twist', action: 'Roman steps forward fists tight, anger replacing shock.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'angry' }],
          say: [{ who: 'Roman', text: 'If you wanted to cross to Earth, why didn’t you steal one of our bodies back in Realm I?!', x: 50, y: 12, tail: 'd' }] },
        { env: 'twist', action: 'The Impostor laughs softly folding its arms.',
          chars: [{ id: 'kabir-evil', x: 200, y: 244, expr: 'smirk', backFeet: true }],
          say: [{ who: 'Impostor', text: 'Because only FOUR living humans unlock the Seventh Seal — and I needed YOUR smart sister to solve the six locks!', x: 50, y: 12, tail: 'd', type: 'eerie' }] },
        { env: 'twist', action: 'Nancy’s face turns ice-cold fury.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'angry' }],
          say: [{ who: 'Nancy', text: 'You used us as keys.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 174, title: '“And Now, Thank You!”', env: 'twist', layout: '2h',
      scene: 'EXT. DAWN GATE — 5:59 AM. The entity lunges forward stretching into monstrous dark smoke!',
      panels: [
        { env: 'twist', fx: 'speed', action: 'Black tendrils whip sideways shattering bridge stones as the Impostor dives straight for the shrinking golden gate!',
          chars: [{ id: 'kabir-evil', x: 200, y: 244, expr: 'evil', pose: 'run', backFeet: true }],
          sfx: { text: 'SHRRAAAKK!!', x: 50, y: 20, color: 'red' } },
        { env: 'dawn', action: 'Vetaal Kaka swings his brass staff blocking the first blow — sparks exploding everywhere!',
          chars: [{ id: 'vetaal', x: 145, y: 244, expr: 'angry', prop: 'staff' }, { id: 'kabir-evil', x: 255, y: 244, expr: 'evil', backFeet: true }],
          say: [{ who: 'Vetaal Kaka', text: 'NOT while I breathe smoke, shadow-rat!!', x: 42, y: 12, tail: 'dl', type: 'shout' }] }
      ]
    },
    { page: 175, title: 'Nancy Sees the Real Loophole!', env: 'dawn', layout: '3bot',
      scene: 'EXT. DAWN GATE — 5:59 AM. Her brilliant brain refuses to lose!',
      panels: [
        { env: 'dawn', action: 'Nancy points furiously up at the blazing inscription!',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'grin', pose: 'point' }],
          say: [{ who: 'Nancy', text: 'ROMAN!! WAIT!! Read the inscription BACKWARD! “One spirit must enter in place of each human” — it’s a SWAP, not a gift!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'dawn', action: 'Roman’s eyes flare wide catching her logic immediately!',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin' }],
          say: [{ who: 'Roman', text: 'Wait — if WE push salt-seals across the gate FIRST... and keep HIM sealed on THIS side—', x: 50, y: 12, tail: 'd' }] },
        { env: 'dawn', action: 'Vetaal Kaka laughs wildly fighting off dark claws.',
          chars: [{ id: 'vetaal', x: 200, y: 244, expr: 'laugh', prop: 'staff' }],
          say: [{ who: 'Vetaal Kaka', text: 'No! Better! If FOUR living souls cross, the gate ONLY demands an exchange IF there is balance! Lock the shadow inside the Peepal crack and Earth stays clean!!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 176, title: '“HARRY! LAMPU!!”', env: 'twist', layout: '3top',
      scene: 'EXT. DAWN GATE — 5:59 AM. Vetaal gets hurled backward crashing against the archway pillar!',
      panels: [
        { env: 'twist', fx: 'speed', action: 'Dark shadow waves knock Vetaal’s brass staff tumbling far across the stones!',
          chars: [{ id: 'vetaal', x: 155, y: 252, expr: 'shock' }, { id: 'kabir-evil', x: 250, y: 240, expr: 'evil', backFeet: true }],
          sfx: { text: 'CRAAASH!!', x: 50, y: 22, color: 'red' } },
        { env: 'twist', action: 'The Impostor towers right over Roman and Rashmika grinning wide.',
          chars: [{ id: 'kabir-evil', x: 200, y: 236, expr: 'evil', backFeet: true }],
          say: [{ who: 'Impostor', text: 'No salt. No staff. Nothing left to stop me.', x: 50, y: 12, tail: 'd', type: 'eerie' }] },
        { env: 'dawn', action: 'Harry steps squarely into the gap clutching the Jinn Qazi’s tiny brass oil lamp!',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'determined', prop: 'lamp' }],
          say: [{ who: 'Harry', text: 'EXCEPT ONE MAGIC SAMOSA LAMP!!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 177, title: 'Smokeless Fire!', env: 'dawn', layout: 'splash',
      scene: 'EXT. DAWN GATE — 5:59 AM. Harry’s shining moment!',
      panels: [{ env: 'dawn', fx: 'speed',
        action: 'EPIC ACTION SPLASH: Harry hurls the Jinn Qazi’s brass lamp straight through the air! It explodes in dazzling cyan-gold smokeless fire — blasting the Impostor Kabir backward off the stone bridge in screaming violet smoke!',
        chars: [{ id: 'harry', x: 96, y: 248, expr: 'determined', pose: 'hero' }, { id: 'kabir-evil', x: 294, y: 238, expr: 'scream', backFeet: true }],
        narr: 'The Jinn Qazi had said: “Throw it once when darkness corners you.”',
        sfx: { text: 'KAAA-BOOOOM!!', x: 56, y: 18, color: 'cyan' }
      }]
    },
    { page: 178, title: 'The Salt Seal Ring', env: 'dawn', layout: '4grid',
      scene: 'EXT. DAWN GATE — 5:59 AM. Three seconds of golden fire!',
      panels: [
        { env: 'dawn', action: 'Roman dumps the very last pinch of Vetaal’s glowing blue salt across the front lip of the gate!',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'determined', prop: 'salt' }],
          say: [{ who: 'Roman', text: 'SEAL THE ARCH!! Nothing dark follows us through!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'dawn', action: 'Rashmika turns back crying out loudly toward the shimmering Peepal crack inside the golden light!',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'scream' }],
          say: [{ who: 'Rashmika', text: 'KABIR!! IF YOU CAN HEAR US — DON’T LET GO!! WE’RE COMING BACK FOR YOU!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'portal', action: 'Deep inside the mirror-bark between worlds, the REAL Kabir’s palm bangs sharply once against glowing amber glass!',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'determined' }],
          sfx: { text: 'THUD... “WAIT!”', x: 50, y: 24, color: 'cyan' } },
        { env: 'dawn', action: 'Vetaal Kaka waves frantically as blue fire dies!',
          chars: [{ id: 'vetaal', x: 200, y: 244, expr: 'determined', prop: 'staff' }],
          say: [{ who: 'Vetaal Kaka', text: 'JUMP, CHILDREN!! THE SUN IS RISING!!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 179, title: 'The Impostor Smiles One Last Time', env: 'twist', layout: '2v',
      scene: 'EXT. SHATTERED BRIDGE EDGE — 6:00 AM. The blue smoke clears — revealing NOT defeat, but chilling calm.',
      panels: [
        { env: 'twist', action: 'Standing untouched beside a swirling indigo tear in the inverted banyan roots, the Impostor grins softly waving backward.',
          chars: [{ id: 'kabir-evil', x: 200, y: 244, expr: 'smirk', backFeet: true }],
          say: [{ who: 'Impostor', text: '“Cute trick, kids. Keep your Sunrise Gate.”', x: 50, y: 12, tail: 'd', type: 'eerie' }] },
        { env: 'twist', zoom: 'closeup', action: 'Stepping smoothly BACKWARD into the swirling dark crack — totally separate from the Dawn Arch!',
          chars: [{ id: 'kabir-evil', x: 200, y: 246, expr: 'evil', backFeet: true }],
          say: [{ who: 'Impostor', text: '“I never needed your gate. I know another way into your world.”', x: 50, y: 12, tail: 'd', type: 'eerie' }] }
      ]
    },
    { page: 180, title: 'The Leap Through Dawn', env: 'dawn', layout: 'splash',
      scene: 'EXT. SUNRISE GATEWAY — 6:00:00 AM. Radiant gold splits the sky wide open!',
      panels: [{ env: 'dawn', fx: 'speed',
        action: 'Blindingly heroic splash: Roman, Nancy, Rashmika and Harry clasp hands tightly and leap together squarely into the exploding golden beam of sunrise just as the ancient stone gateway collapses shut behind them!',
        chars: [{ id: 'roman', x: 100, y: 246, expr: 'determined', pose: 'hero' }, { id: 'nancy', x: 162, y: 246, expr: 'determined', pose: 'hero' }, { id: 'rashmika', x: 228, y: 246, expr: 'determined', pose: 'hero' }, { id: 'harry', x: 294, y: 246, expr: 'determined', pose: 'hero' }],
        sfx: { text: 'FWOOOOOOM!!', x: 50, y: 18, color: 'yellow' },
        narr: 'The stone vanished. The silence returned. And sunrise broke over Gujarat.'
      }]
    },
    { page: 181, title: 'Silence Under the Peepal', env: 'morning', layout: '3top',
      scene: 'EXT. DESAI HAVELI COURTYARD, NAVAPUR — 6:04 AM. Soft warm morning light filters through quiet green Peepal leaves.',
      panels: [
        { env: 'morning', zoom: 'wide', action: 'All four friends lie sprawled peacefully across dusty morning bricks inside the sunlit courtyard — birds chirping happily!',
          chars: [{ id: 'roman', x: 102, y: 254, expr: 'dizzy' }, { id: 'nancy', x: 168, y: 254, expr: 'dizzy' }, { id: 'rashmika', x: 234, y: 254, expr: 'dizzy' }, { id: 'harry', x: 298, y: 254, expr: 'dizzy' }],
          sfx: { text: 'CHIRP... CHIRP...', x: 50, y: 18, color: 'white' } },
        { env: 'morning', action: 'Harry sits up blinking at blue sky and warm sunlight.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'happy' }],
          say: [{ who: 'Harry', text: 'Birds! Real sunlight! No backward feet! I love normal dirt!!', x: 50, y: 12, tail: 'd' }] },
        { env: 'morning', action: 'Roman turns slowly checking the stone arch beneath the Peepal trunk — completely solid earth.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'sad' }],
          say: [{ who: 'Roman', text: 'Wait... it’s gone. The underground stairs are sealed shut.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 182, title: 'What Lies on the Stone', env: 'morning', layout: '2h',
      scene: 'EXT. HAVELI COURTYARD — 6:05 AM.',
      panels: [
        { env: 'morning', action: 'Nancy kneels slowly picking up a cracked glowing emerald phone lying half-buried in Peepal roots.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'shock', prop: 'phone' }],
          narr: 'The phone hadn’t fallen into Pretlok.' },
        { env: 'morning', action: 'The lock screen lights up with a photo of Kabir smiling beside his green overshirt — time stamped 12:20 AM.',
          chars: [{ id: 'rashmika', x: 148, y: 244, expr: 'sad' }, { id: 'roman', x: 252, y: 244, expr: 'determined' }],
          say: [{ who: 'Rashmika', text: 'It’s Kabir’s phone... he never even made it past the courtyard.', x: 46, y: 12, tail: 'dl' }] }
      ]
    },
    { page: 183, title: 'A Promise Before Walking Out', env: 'morning', layout: '3bot',
      scene: 'EXT. HAVELI COURTYARD — 6:08 AM. Quiet resolve.',
      panels: [
        { env: 'morning', action: 'Roman gently touches the thick Peepal bark whispering upward.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'determined' }],
          say: [{ who: 'Roman', text: 'Hey, Kabir. If you’re trapped between worlds... hang on. We’re finding a way back.', x: 50, y: 12, tail: 'd' }] },
        { env: 'morning', action: 'Nancy puts a reassuring hand on her brother’s shoulder.',
          chars: [{ id: 'nancy', x: 148, y: 244, expr: 'determined' }, { id: 'roman', x: 252, y: 244, expr: 'neutral' }],
          say: [{ who: 'Nancy', text: 'Every door that locked once can be opened again. This time, we bring science AND lore.', x: 44, y: 12, tail: 'dl' }] },
        { env: 'morning', action: 'All four limp tiredly out past the iron gate toward the peaceful sunlit lane.',
          chars: [{ id: 'roman', x: 100, y: 246, expr: 'sad', pose: 'walk' }, { id: 'nancy', x: 162, y: 246, expr: 'determined', pose: 'walk' }, { id: 'rashmika', x: 224, y: 246, expr: 'sad', pose: 'walk' }, { id: 'harry', x: 286, y: 246, expr: 'sad', pose: 'walk' }] }
      ]
    },
    { page: 184, title: 'The Road Back to Navapur', env: 'morning', layout: '2v',
      scene: 'EXT. VILLAGE LANE — 6:18 AM. Cows strolling, milk bicycles ringing bells, smoke rising from breakfast stoves.',
      panels: [
        { env: 'morning', action: 'The dusty village looks impossibly ordinary in bright morning sun.',
          sfx: { text: 'TRING... TRING...', x: 50, y: 20, color: 'white' },
          narr: 'Everything looked normal. Too normal.' },
        { env: 'morning', action: 'Harry squeezes Rashmika’s dusty hand gently as they walk.',
          chars: [{ id: 'harry', x: 148, y: 246, expr: 'happy' }, { id: 'rashmika', x: 252, y: 246, expr: 'happy' }],
          say: [{ who: 'Rashmika', text: 'Hey... thanks for jumping off that bridge for me.', x: 44, y: 12, tail: 'dl' }] }
      ]
    },
    { page: 185, title: 'Dadi Is Waiting', env: 'morning', layout: '3top',
      scene: 'EXT. DADI’S PORCH — 6:26 AM. Steam rises gently from steel cups of masala chai.',
      panels: [
        { env: 'morning', action: 'Dadi stands quietly at the wooden porch steps holding a steaming brass tray — NOT angry, just deeply solemn.',
          chars: [{ id: 'dadi', x: 200, y: 240, expr: 'sad', prop: 'chai' }],
          narr: 'She already knew they had ignored her warning.' },
        { env: 'morning', action: 'Roman tries to smile awkwardly covered in ash and marigold dust.',
          chars: [{ id: 'roman', x: 148, y: 244, expr: 'scared' }, { id: 'nancy', x: 252, y: 244, expr: 'sad' }],
          say: [{ who: 'Roman', text: 'Morning, Dadi! Funny story—we took a really wild midnight walk...', x: 42, y: 12, tail: 'dl' }] },
        { env: 'morning', zoom: 'closeup', action: 'Close-up on Dadi’s wise eyes scanning all four dusty faces — slowly stopping on the empty space beside them.',
          chars: [{ id: 'dadi', x: 200, y: 246, expr: 'angry' }],
          say: [{ who: 'Dadi', text: 'Four cups aren’t enough for five children. Sit down... and tell me where the fifth child is.', x: 50, y: 12, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 186, title: 'The Truth at Breakfast', env: 'home', layout: '2h',
      scene: 'INT. DADI’S COURTYARD — 6:45 AM. Bright morning rays stream across wooden pillars.',
      panels: [
        { env: 'home', action: 'All four tell Dadi everything — the Peepal doorway, Pretlok Bazaar, Vetaal Kaka, all seven realms, and the backward-footed impostor.',
          chars: [{ id: 'roman', x: 96, y: 244, expr: 'sad' }, { id: 'nancy', x: 158, y: 244, expr: 'determined' }, { id: 'dadi', x: 224, y: 242, expr: 'shock' }, { id: 'rashmika', x: 294, y: 244, expr: 'sad' }],
          narr: 'Nobody laughed once. Not even when Harry told the dragon samosa part.' },
        { env: 'home', action: 'Dadi sets her tea cup gently down — whispering a quiet prayer.',
          chars: [{ id: 'dadi', x: 200, y: 242, expr: 'sad', prop: 'chai' }],
          say: [{ who: 'Dadi', text: 'If the Pret-Swaroop left through a dark crack... it means the Second Doorway exists.', x: 50, y: 14, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 187, title: '“What Is the Second Doorway?”', env: 'home', layout: '3stack',
      scene: 'INT. DADI’S COURTYARD — MORNING.',
      panels: [
        { env: 'home', action: 'Roman leans forward sharply.',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'shock' }],
          say: [{ who: 'Roman', text: 'Wait — Dadi! You NEVER told us there were TWO doorways!!', x: 50, y: 12, tail: 'd' }] },
        { env: 'home', action: 'Dadi gazes quietly toward the open window where the distant Peepal canopy glitters.',
          chars: [{ id: 'dadi', x: 200, y: 242, expr: 'scared' }],
          say: [{ who: 'Dadi', text: 'The Sunrise Gate opens only once a year... for humans. The Second Doorway opens whenever something invites it inside.', x: 50, y: 12, tail: 'd', type: 'whisper' }] },
        { env: 'home', action: 'Cold silence washes over the sunny table.',
          narr: 'Even in broad daylight, the chai went suddenly cold.' }
      ]
    },
    { page: 188, title: 'Rashmika Calls Home', env: 'home', layout: '2v',
      scene: 'INT. COURTYARD — MORNING. Full cell signal snaps back to five bars!',
      panels: [
        { env: 'home', action: 'Rashmika hugs her phone crying happily hearing her real mother laugh from Mumbai.',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'happy', prop: 'phone' }],
          say: [{ who: 'Rashmika', text: 'Mom! I’m totally okay! Just missing you SO much — see you soon!', x: 50, y: 12, tail: 'd' }] },
        { env: 'home', action: 'Harry breathes out a soft relieved grin wiping dust from his muffler.',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'happy' }],
          say: [{ who: 'Harry', text: 'Wait... if we’re safe, does this mean we survived a real horror movie?!', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 189, title: 'The Missing Fifth Chair', env: 'home', layout: '3bot',
      scene: 'INT. COURTYARD — MORNING.',
      panels: [
        { env: 'home', action: 'Five steel breakfast plates sit neatly across the wooden mat. Four eaten. One untouched.',
          narr: 'Beside the empty fifth chair rested Kabir’s silent green phone.' },
        { env: 'home', action: 'Suddenly — BUZZ! BUZZ! — the screen flashes bright white across the table!',
          sfx: { text: 'BZZZT! BZZZT!', x: 50, y: 24, color: 'cyan' } },
        { env: 'home', action: 'All four freeze staring wide-eyed at the Caller ID.',
          chars: [{ id: 'roman', x: 108, y: 244, expr: 'shock' }, { id: 'nancy', x: 170, y: 244, expr: 'shock' }, { id: 'rashmika', x: 232, y: 244, expr: 'terrified' }, { id: 'harry', x: 294, y: 246, expr: 'terrified' }] }
      ]
    },
    { page: 190, title: 'One Missed Call', env: 'twist', layout: 'splash',
      scene: 'INT. DADI’S COURTYARD — MORNING. Sunlight dims weirdly around the vibrating phone.',
      panels: [{ env: 'haveli',
        action: 'Chilling splash framing the cracked screen of Kabir’s phone glowing on the wooden table: “1 MISSED CALL — FROM: KABIR (06:48 AM)” and an attached grainy photo showing the giant Peepal courtyard photographed from INSIDE the underground doorway looking UP at the sunrise!',
        say: [{ who: 'Voice Message', text: '“Roman... Nancy... guys? I woke up inside the roots. DON’T TRUST—” *STATIC*', x: 50, y: 74, tail: 'd', type: 'eerie' }],
        sfx: { text: 'KZZZT... BEEP!', x: 50, y: 18, color: 'red' }
      }]
    },
    { page: 191, title: 'The Real Kabir Is Alive!', env: 'home', layout: '2h',
      scene: 'INT. COURTYARD — 6:49 AM. Hope blazes back hotter than sunrise!',
      panels: [
        { env: 'home', action: 'Nancy snatches the phone furiously zooming into the bright edge of the photo.',
          chars: [{ id: 'nancy', x: 200, y: 244, expr: 'grin', prop: 'phone' }],
          say: [{ who: 'Nancy', text: 'HE’S ALIVE! And look at the timestamp — signal bled right through the roots at 6:48!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'home', action: 'Roman jumps up slamming his fist in his palm, classic fearless grin blazing wide!',
          chars: [{ id: 'roman', x: 200, y: 244, expr: 'grin' }],
          say: [{ who: 'Roman', text: 'Pack extra salt, pack a bigger torch, and pack two packets of Parle-G!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 192, title: 'Wait... One More Thing!', env: 'home', layout: '3top',
      scene: 'INT. COURTYARD — 6:50 AM. The crew unites one last time.',
      panels: [
        { env: 'home', action: 'Harry gulps trembling violently... then slaps his own cheeks and grins heroically at Rashmika!',
          chars: [{ id: 'harry', x: 150, y: 246, expr: 'determined' }, { id: 'rashmika', x: 255, y: 244, expr: 'happy' }],
          say: [{ who: 'Harry', text: 'Count me in! Just... maybe buy me slightly better running shoes first!', x: 42, y: 12, tail: 'dl' }] },
        { env: 'home', action: 'Rashmika laughs wiping tears of relief.',
          chars: [{ id: 'rashmika', x: 200, y: 244, expr: 'happy' }],
          say: [{ who: 'Rashmika', text: 'Deal. And this time nobody goes alone.', x: 50, y: 14, tail: 'd' }] },
        { env: 'home', action: 'Outside Dadi’s bright sunlit lane, a passing village chai-boy walks softly past the courtyard window...',
          narr: 'Everything looked peaceful.' }
      ]
    },
    { page: 193, title: 'Beneath the Window', env: 'twist', layout: '2v',
      scene: 'EXT. NAVAPUR LANE — 6:51 AM. The final spine-tingling sting of Book One!',
      panels: [
        { env: 'morning', action: 'A calm silhouette in a faded green overshirt strolls quietly down the sunlit village lane humming an ancient melody.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'smirk', pose: 'walk' }],
          narr: 'Far down the road, no dust kicked up beneath his boots.' },
        { env: 'twist', action: 'Close-up on his reflection inside the shiny steel milk-can sitting by the porch gate: glowing crimson eyes, wide stretched grin, and heels pointing cleanly forward.',
          chars: [{ id: 'kabir-evil', x: 200, y: 246, expr: 'evil', backFeet: true }],
          say: [{ who: '???', text: '“Hello, Navapur.”', x: 50, y: 14, tail: 'd', type: 'eerie' }] }
      ]
    },
    { page: 194, title: 'End of Story — Book One', env: 'dawn', layout: 'splash',
      scene: 'EXT. NAVAPUR SKYLINE — SUNRISE. THE END... OR JUST THE BEGINNING?',
      panels: [{ env: 'haveli', zoom: 'wide',
        action: 'Final dramatic story splash: the ancient Peepal tree glowing amber under sunrise above Navapur, as the bold graphic novel closing banner rises across the sky.',
        narr: 'END OF BOOK ONE • PRETLOK: THE SEVEN REALMS OF THE DEAD. Wait... flip ahead for Clue Replay, the Real Indian Folklore Field Guide & Glossary!',
        sfx: { text: 'TO BE CONTINUED...', x: 50, y: 80, color: 'yellow' }
      }]
    }
  ];

  P.forEach((pg) => window.PRETLOK_PAGES.push(Object.assign({ chapter: ch, realm: r }, pg)));
})();
