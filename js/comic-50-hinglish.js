/* =====================================================================
   PRETLOK — 50-Page Dark Goth Anime Comic Book (Easy Hinglish Edition)
   5 Dost • 7 Duniya • 1 Khatarnaak Darwaza
   ===================================================================== */
(function () {
  window.PRETLOK_CHAPTERS = [
    { id: 'front', num: '00', title: 'Cover & Hamare Dost', realm: 'Navapur, Gujarat', start: 1, end: 4, color: '#ff4757', summary: 'Dark goth cover, intro note aur sab characters ki entry.' },
    { id: 'ch1', num: '01', title: 'Shamshan Wali Haveli', realm: 'Navapur, Gujarat', start: 5, end: 12, color: '#f5b942', summary: 'Amavasya raat, Dadi ki warning, aur Peepal gate ke andar jaana.' },
    { id: 'ch2', num: '02', title: '“Insaan! Insaan Aa Gaya!”', realm: 'Pretlok Bazaar', start: 13, end: 19, color: '#42d9c8', summary: 'Bhooton ka market, Vetaal Kaka ki entry aur ghost-acting training!' },
    { id: 'ch3', num: '03', title: 'Realm I — Chudail Gaon', realm: 'Chudail Gaon', start: 20, end: 24, color: '#ff3b6b', summary: 'Ulta pair comedy, Mirror Bridge logic aur Meera-bai ka clue.' },
    { id: 'ch4', num: '04', title: 'Realm II — Pishach Shamshan', realm: 'Pishach Grounds', start: 25, end: 28, color: '#5cff8d', summary: 'Hari aag, floating lantern aur Nancy ka garam-patthar trick.' },
    { id: 'ch5', num: '05', title: 'Realm III — Yakshini Jungle', realm: 'Yakshini Forest', start: 29, end: 32, color: '#ffe66d', summary: 'Fake Dadi, Superstar Fake Harry aur Rashmika ka cute decision.' },
    { id: 'ch6', num: '06', title: 'Realm IV — Jinn Sultanat', realm: 'Jinn Kingdom', start: 33, end: 36, color: '#2ee6d6', summary: 'Samosa wish disaster, Silver Seal clue aur magic fire Lampu!' },
    { id: 'ch7', num: '07', title: 'Realm V — Brahmarakshas Library', realm: 'Library', start: 37, end: 39, color: '#f2c14e', summary: 'Purana shlok clue aur Nancy ka dil chhoo lene wala jawaab.' },
    { id: 'ch8', num: '08', title: 'Realm VI — Khavis Pahad', realm: 'Khavis Peaks', start: 40, end: 42, color: '#9cd6ff', summary: 'Harry ki sabse badi himmat aur barf mein zero saans clue.' },
    { id: 'ch9', num: '09', title: 'Realm VII — Sirf Chaar Aaye The', realm: 'Dawn Gate', start: 43, end: 48, color: '#ff385c', summary: 'Backward-feet twist, Lampu blast aur subah ka escape!' },
    { id: 'ch10', num: '10', title: 'Subah Ke Baad + Next Part', realm: 'Epilogue', start: 49, end: 50, color: '#c44dff', summary: 'Asli Kabir ka missed call aur Clue Replay.' }
  ];

  const P = [
    // ================= FRONT MATTER (1–4) =================
    { page: 1, chapter: 'front', title: 'Cover — PRETLOK', realm: 'Navapur, Gujarat', env: 'haveli', layout: 'splash', fullBleed: true,
      scene: 'EXT. HAVELI GATE — AMAVASYA MIDNIGHT. Five friends before the ancient Peepal tree.',
      panels: [{ img: 'assets/cover.jpg', imgPos: 'center center', coverOverlay: true, action: 'Dark goth anime cover art of all five friends before the haunted Gujarat haveli.' }]
    },
    { page: 2, chapter: 'front', title: 'Story Intro & Rules', realm: 'Navapur, Gujarat', env: 'home', type: 'info-intro',
      scene: 'Welcome to the 50-page Hinglish dark goth anime edition of PRETLOK.',
      blocks: [
        { heading: 'Ye Kahani Kya Hai?', body: '2027 ki garmi ki chhutti. 5 dost — Roman, Nancy, Harry, Rashmika aur Kabir — Gujarat ke ek purane gaon jaate hain. Dadi mana karti hain ki Amavasya ki raat shamshan ke peechhe wali haveli mat jaana… par college kids kahan maante hain?' },
        { heading: 'Asli Indian Folklore Vibes', body: 'Isme woh sab desi stories hain jo hum sabne bachpan se suni hain: Peepal ped, ulta pair Chudail, Pishach, Yakshini, Jinn, Brahmarakshas, Khavis aur Betaal. Bas 7 duniya aur story original fiction hai!' },
        { heading: 'Padhne Ke Shortcuts', body: 'Arrow Keys (←/→) se page palto • D se Two-Page Spread • S se Hinglish Script panel • K se Mystery Clues • M se Horror Soundscape.' }
      ]
    },
    { page: 3, chapter: 'front', title: 'Cast Sheet (1/2)', realm: 'Navapur, Gujarat', env: 'home', type: 'cast-sheet', castIds: ['roman', 'nancy', 'harry'],
      scene: 'Dark goth anime character dossiers for Roman, Nancy, and Harry.'
    },
    { page: 4, chapter: 'front', title: 'Cast Sheet (2/2)', realm: 'Navapur, Gujarat', env: 'home', type: 'cast-sheet', castIds: ['rashmika', 'kabir'], showMap: true,
      scene: 'Dark goth anime character dossiers for Rashmika, Kabir, and the Seven Realms Map.'
    },

    // ================= CH 1: SHAMSHAN WALI HAVELI (5–12) =================
    { page: 5, chapter: 'ch1', title: 'Ch 1 — Garmi Ki Chhutti', realm: 'Navapur, Gujarat', env: 'village', layout: 'splash',
      scene: 'EXT. NAVAPUR GAON — SHAM. Lanterns jal rahe hain, hawa mein garam chai ki khushboo.',
      panels: [{ env: 'village', zoom: 'wide',
        action: 'Paanchon dost sham ko Navapur gaon ki gali mein aate hain.',
        chars: [{ id: 'roman', x: 105, y: 246, expr: 'grin', pose: 'walk' }, { id: 'nancy', x: 162, y: 246, expr: 'happy', prop: 'notebook' }, { id: 'rashmika', x: 218, y: 248, expr: 'happy' }, { id: 'harry', x: 270, y: 250, expr: 'blush' }, { id: 'kabir', x: 322, y: 246, expr: 'skeptical' }],
        narr: 'CHAPTER 1: SHAMSHAN WALI HAVELI • Summer 2027, Navapur (Gujarat). 5 dost, zero tension, aur ek bahut badi galti.'
      }]
    },
    { page: 6, chapter: 'ch1', title: 'Garam Chai & Dadi Ki Kahani', realm: 'Navapur, Gujarat', env: 'home', layout: '3top',
      scene: 'INT. DADI KA AANGAN — RAAT. Sab chai aur dhokla kha rahe hain.',
      panels: [
        { env: 'home', action: 'Dadi serious hoke sabko dekh rahi hain.',
          chars: [{ id: 'dadi', x: 100, y: 238, expr: 'angry', prop: 'chai' }, { id: 'roman', x: 205, y: 242, expr: 'grin' }, { id: 'nancy', x: 285, y: 242, expr: 'neutral' }],
          say: [{ who: 'Dadi', text: 'Aaj Amavasya hai beta. Shamshan ke peechhe wali haveli bilkul mat jaana.', x: 46, y: 12, tail: 'dl' }] },
        { img: 'assets/kabir.jpg', action: 'Kabir calmly chai peete hue has deta hai.',
          say: [{ who: 'Kabir', text: 'Arre Dadi, bhoot-woot kuch nahi hota! Sab hawa aur mann ka darr hai.', x: 50, y: 66, tail: 'd' }] },
        { img: 'assets/harry.jpg', action: 'Harry Rashmika ko dekh kar smart banne ki acting karta hai.',
          say: [{ who: 'Harry', text: 'Haan haan! Main toh bhoot ko roz chai mein dooba ke khaata hoon! (Mummy bachao...)', x: 50, y: 66, tail: 'd' }] }
      ]
    },
    { page: 7, chapter: 'ch1', title: 'Roman Ka Funny Trap', realm: 'Navapur, Gujarat', env: 'home', layout: '3bot',
      scene: 'INT. AANGAN — 10:30 PM. Dadi sone chali jaati hain.',
      panels: [
        { img: 'assets/roman.jpg', action: 'Roman cheeky grin ke saath sabko dekh raha hai.',
          say: [{ who: 'Roman', text: 'Chal Kabir, shart lagate hain! 10 minute haveli ke andar. Haara toh poore hafte fafda-jalebi khilayega!', x: 50, y: 66, tail: 'd' }] },
        { img: 'assets/nancy.jpg', action: 'Nancy chashma set karke logic bolti hai.',
          say: [{ who: 'Nancy', text: 'Darr nahi lagta, par raat ko purani building mein gir gaye toh? Torch leke chalenge.', x: 50, y: 66, tail: 'd' }] },
        { env: 'home', action: 'Roman Harry ko ungli dikhata hai, aur Rashmika muskuraati hai.',
          chars: [{ id: 'roman', x: 112, y: 244, expr: 'smirk', pose: 'point' }, { id: 'harry', x: 205, y: 246, expr: 'shock' }, { id: 'rashmika', x: 298, y: 244, expr: 'happy' }],
          say: [{ who: 'Roman', text: 'Waise Rashmika ko na, darpok ladke bilkul pasand nahi hain.', x: 38, y: 12, tail: 'dl' }, { who: 'Harry', text: 'MAIN SABSE AAGE CHALUNGA!!', x: 66, y: 42, tail: 'dr', type: 'shout' }] }
      ]
    },
    { page: 8, chapter: 'ch1', title: 'Midnight Shamshan', realm: 'Shamshan', env: 'shamshan', layout: '2h',
      scene: 'EXT. SHAMSHAN — 12:04 AM. Raaste mein koi kutta bhi nahi bhonk raha.',
      panels: [
        { env: 'shamshan', action: 'Paanchon dost thande shamshan ke kinare se guzar rahe hain.',
          chars: [{ id: 'roman', x: 100, y: 246, expr: 'grin', prop: 'torch' }, { id: 'nancy', x: 158, y: 246, expr: 'determined', prop: 'phone' }, { id: 'rashmika', x: 214, y: 246, expr: 'scared' }, { id: 'harry', x: 268, y: 248, expr: 'terrified' }, { id: 'kabir', x: 322, y: 246, expr: 'skeptical' }],
          narr: '12:04 AM. Nancy ke phone ka compass gol-gol ghoomne laga.' },
        { env: 'shamshan', action: 'Ullu ki awaaz aate hi Harry seedha Roman ki peeth pe chadh jaata hai!',
          chars: [{ id: 'harry', x: 175, y: 240, expr: 'scream', pose: 'panic' }, { id: 'roman', x: 230, y: 248, expr: 'laugh' }],
          say: [{ who: 'Harry', text: 'AAH! CHUDAIL BOLI!!', x: 36, y: 12, tail: 'dl', type: 'shout' }, { who: 'Roman', text: 'Bhai, wo ullu tha! Tera naam “Whoo” hai kya?', x: 68, y: 42, tail: 'dr' }] }
      ]
    },
    { page: 9, chapter: 'ch1', title: 'Bada Peepal Ped & Haveli', realm: 'Old Haveli', env: 'haveli', layout: 'splash',
      scene: 'EXT. OLD DESAI HAVELI — 12:12 AM. Haveli ki chhat phaad ke nikla ek bada Peepal ped.',
      panels: [{ env: 'haveli', zoom: 'wide',
        action: 'Splash view of the haunted haveli and giant Peepal tree glowing cyan at the underground arch.',
        chars: [{ id: 'roman', x: 118, y: 252, expr: 'grin', prop: 'torch' }, { id: 'nancy', x: 170, y: 252, expr: 'shock' }, { id: 'rashmika', x: 222, y: 252, expr: 'scared' }, { id: 'harry', x: 270, y: 254, expr: 'terrified' }, { id: 'kabir', x: 320, y: 252, expr: 'skeptical' }],
        narr: 'Neeche hawa bilkul band thi… par Peepal ke har patte aise hil rahe the jaise koi phusphusa raha ho.',
        sfx: { text: 'CREEEAAAK...', x: 50, y: 16, color: 'cyan' }
      }]
    },
    { page: 10, chapter: 'ch1', title: 'Mummy Ki Awaaz!', realm: 'Old Haveli', env: 'portal', layout: '3top',
      scene: 'INT. UNDERGROUND ARCHWAY — 12:19 AM. Andhere darwaze se ek jaani-pehchaani awaaz aati hai.',
      panels: [
        { env: 'portal', action: 'Glow karta hua stone portal neeche seedhiyon ki taraf ja raha hai.',
          say: [{ who: 'Awaaz', text: '“Rashmika… beta? Andar aa ja, yahan bahut thand hai…”', x: 50, y: 34, tail: 'd', type: 'eerie' }] },
        { img: 'assets/rashmika.jpg', action: 'Rashmika ki aankhon mein aansu aa jaate hain.',
          say: [{ who: 'Rashmika', text: 'Ye… ye toh meri Mummy ki awaaz hai!!', x: 50, y: 66, tail: 'd', type: 'whisper' }] },
        { env: 'haveli', action: 'Nancy phone dikhati hai aur Roman chillaata hai!',
          chars: [{ id: 'nancy', x: 155, y: 244, expr: 'angry', prop: 'phone' }, { id: 'roman', x: 255, y: 244, expr: 'shock' }],
          say: [{ who: 'Nancy', text: 'Impossible! Aunty toh 500 km door Mumbai mein hain!', x: 38, y: 12, tail: 'dl' }, { who: 'Roman', text: 'MAT JA!!', x: 68, y: 42, tail: 'dr', type: 'shout' }] }
      ]
    },
    { page: 11, chapter: 'ch1', title: 'Sab Andar… Sirf Kabir Rukta Hai', realm: 'Portal', env: 'portal', layout: '3bot', clueId: 'clue-1',
      scene: 'INT. PORTAL — 12:20 AM. Rashmika andar bhaagti hai, sab peeche koodte hain!',
      panels: [
        { env: 'portal', fx: 'speed', action: 'Harry darte hue bhi sabse pehle Rashmika ke peeche koodta hai!',
          chars: [{ id: 'rashmika', x: 148, y: 244, expr: 'scream', pose: 'run' }, { id: 'harry', x: 248, y: 244, expr: 'determined', pose: 'run' }],
          say: [{ who: 'Harry', text: 'RUK RASHMIKA! MAIN AA RAHA HOON!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'haveli', action: 'Upar Kabir akele khada hai — ek kaala haath peeche se uske kandhe pe tap karta hai!',
          chars: [{ id: 'kabir', x: 205, y: 244, expr: 'terrified' }],
          sfx: { text: 'TAP...', x: 28, y: 34, color: 'red' } },
        { env: 'pretlok', action: 'Neeche gali mein “Kabir” aata hai — par uski parchhayi 1 second late hilti hai!',
          chars: [{ id: 'kabir', x: 224, y: 244, expr: 'smirk', pose: 'walk' }],
          narr: 'CLUE #1 — Jab sab aage nikle, Kabir ki parchhayi deewar pe ruk ke ajeeb muskurayi…' }
      ]
    },
    { page: 12, chapter: 'ch1', title: 'Ch 1 End — Ye Kaunsa Gaon Hai?!', realm: 'Pretlok Bazaar', env: 'pretlok', layout: 'splash',
      scene: 'EXT. PRETLOK BAZAAR — RAAT. Dukaanein khuli hain, par kuch toh bahut galat hai!',
      panels: [{ env: 'pretlok',
        action: 'Sabziwale ke pair peeche ghoome hue, ek bachchi hawa mein ud rahi hai, aur dada-ji apna sir haath mein pakad ke ghoom rahe hain!',
        chars: [{ id: 'vendor', x: 96, y: 244, expr: 'grin', backFeet: true }, { id: 'kid', x: 204, y: 204, expr: 'happy' }, { id: 'headless', x: 306, y: 242, expr: 'grin' }],
        narr: 'END OF CH 1 • Ye Gujarat nahi tha. Ye tha — PRETLOK!',
        sfx: { text: 'OMG!!', x: 50, y: 18, color: 'red' }
      }]
    },

    // ================= CH 2: INSAAN AA GAYA (13–19) =================
    { page: 13, chapter: 'ch2', title: 'Ch 2 — Fancy Dress Nahi Hai!', realm: 'Pretlok Bazaar', env: 'pretlok', layout: '2h',
      scene: 'EXT. PRETLOK BAZAAR — RAAT. Harry abhi bhi believe nahi kar raha.',
      panels: [
        { env: 'pretlok', action: 'Harry dada-ji ke haath mein pakde sir ko dekh kar haath hilata hai.',
          chars: [{ id: 'harry', x: 148, y: 246, expr: 'dizzy' }, { id: 'headless', x: 256, y: 242, expr: 'happy' }],
          say: [{ who: 'Harry', text: 'Wah uncle! Mast Halloween mask hai!', x: 36, y: 12, tail: 'dl' }, { who: 'Dada-ji', text: 'Thanks beta! 1857 mein gir gaya tha.', x: 68, y: 42, tail: 'dr', type: 'ghost' }] },
        { env: 'pretlok', action: 'Roman Harry ka moonh daba deta hai!',
          chars: [{ id: 'roman', x: 155, y: 244, expr: 'terrified' }, { id: 'harry', x: 245, y: 246, expr: 'scream' }],
          say: [{ who: 'Roman', text: 'Chup reh gadhe! Ye asli bhoot hain — normal act kar!', x: 50, y: 12, tail: 'd', type: 'whisper' }] }
      ]
    },
    { page: 14, chapter: 'ch2', title: '“INSAAN! INSAAN AA GAYA!”', realm: 'Pretlok Bazaar', env: 'pretlok', layout: '3top',
      scene: 'EXT. PRETLOK BAZAAR — RAAT. Ek udti hui bachchi galti se Roman ki kalaai chhoo leti hai.',
      panels: [
        { env: 'pretlok', action: 'Bachchi Roman ka garam haath aur heartbeat mehsoos karti hai!',
          chars: [{ id: 'kid', x: 152, y: 222, expr: 'shock' }, { id: 'roman', x: 242, y: 246, expr: 'shock' }],
          sfx: { text: 'DHAK... DHAK...', x: 50, y: 46, color: 'red' } },
        { env: 'pretlok', zoom: 'closeup', action: 'Bachchi darr se cheekh padti hai!',
          chars: [{ id: 'kid', x: 200, y: 230, expr: 'scream' }],
          say: [{ who: 'Bachchi', text: 'INSAAN!! INSAAN AA GAYA!!', x: 50, y: 12, tail: 'd', type: 'shout' }] },
        { env: 'pretlok', fx: 'speed', action: 'Poora market band karke bhoot log ulta bhaag jaate hain!',
          chars: [{ id: 'vendor', x: 105, y: 242, expr: 'scream', pose: 'run' }, { id: 'headless', x: 208, y: 244, expr: 'scream', pose: 'run' }, { id: 'chudail', x: 308, y: 242, expr: 'terrified', pose: 'run' }],
          say: [{ who: 'Crowd', text: 'BHAAGO!! GHAR KE DARWAZE BAND KARO!!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 15, chapter: 'ch2', title: 'Bhoot Humse Darte Hain?!', realm: 'Pretlok Bazaar', env: 'pretlok', layout: '2v',
      scene: 'EXT. KHAALI MARKET — RAAT.',
      panels: [
        { img: 'assets/harry.jpg', action: 'Harry proud hoke chest phulaata hai.',
          say: [{ who: 'Harry', text: 'Rashmika dekha? Poora bhoot shahar mujhse darr ke bhaag gaya!', x: 50, y: 66, tail: 'd' }] },
        { img: 'assets/rashmika.jpg', action: 'Rashmika has ke jawaab deti hai.',
          say: [{ who: 'Rashmika', text: 'Haan hero — par 10 minute pehle tum ullu se dare the!', x: 50, y: 66, tail: 'd' }] }
      ]
    },
    { page: 16, chapter: 'ch2', title: 'Vetaal Kaka Ki Entry', realm: 'Baori (Stepwell)', env: 'baori', layout: '3bot',
      scene: 'INT. GUJARATI STEPWELL (BAORI) — RAAT. Alarm baj raha hai, ek buzurg inhe neeche chhupa deta hai.',
      panels: [
        { img: 'assets/vetaal.jpg', action: 'Vetaal Kaka glowing cyan mist aur lantern staff ke saath muskuraate hain.',
          say: [{ who: 'Vetaal Kaka', text: 'Aao warm-blooded bevakoofon! Hunters aa rahe hain, is baori mein chhup jao!', x: 50, y: 66, tail: 'd', type: 'ghost' }] },
        { img: 'assets/roman.jpg', action: 'Roman excited hoke bolta hai.',
          say: [{ who: 'Roman', text: 'Arre wah! Aap toh asli Betaal ho! Vikram–Betaal wale?!', x: 50, y: 66, tail: 'd' }] },
        { env: 'baori', action: 'Vetaal Kaka poori sacchai batata hai.',
          chars: [{ id: 'vetaal', x: 145, y: 244, expr: 'angry', prop: 'staff' }, { id: 'roman', x: 255, y: 244, expr: 'shock' }],
          say: [{ who: 'Vetaal Kaka', text: 'Yahan insaan monster maane jaate hain! Aur purani kahawat hai — jo bhoot insaan ki body chura le, wo Earth pe ja sakta hai!', x: 46, y: 12, tail: 'dl', type: 'ghost' }] }
      ]
    },
    { page: 17, chapter: 'ch2', title: '7 Realms Ka Map', realm: 'Baori', env: 'baori', layout: 'splash',
      scene: 'INT. BAORI — RAAT. Vetaal Kaka paani par 7 duniya ka map dikhata hai.',
      panels: [{ hero: 'map', action: 'Map showing all 7 territories of Pretlok leading to the Dawn Gate.',
        narr: '“Ghar wapas jaane ka sirf EK raasta hai — 7th Realm ke paar Sunrise Gate. Subah se pehle pahunchna hoga!”'
      }]
    },
    { page: 18, chapter: 'ch2', title: 'Bhoot Banne Ki Training!', realm: 'Baori', env: 'baori', layout: '3stack',
      scene: 'INT. BAORI — RAAT. Funny disguise montage!',
      panels: [
        { env: 'baori', action: 'Sab chehre pe thandi mitti lagate hain taaki body heat chhup jaaye.',
          chars: [{ id: 'nancy', x: 130, y: 244, expr: 'determined' }, { id: 'rashmika', x: 205, y: 244, expr: 'happy' }, { id: 'harry', x: 278, y: 246, expr: 'blush' }],
          say: [{ who: 'Nancy', text: 'Cool! Thandi mitti se heat signal kam ho jayega.', x: 46, y: 12, tail: 'dl' }] },
        { env: 'baori', action: 'Roman Harry ke kaan mein shaitani idea bolta hai.',
          chars: [{ id: 'roman', x: 148, y: 244, expr: 'smirk' }, { id: 'harry', x: 252, y: 246, expr: 'shock' }],
          say: [{ who: 'Roman', text: 'Psst! Joote ULTE pehen le bhai — Chudailon mein yehi latest fashion hai!', x: 46, y: 12, tail: 'dl' }] },
        { env: 'baori', action: 'Harry khushi se apne ulte laal joote dekhta hai!',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'grin', backFeet: true }],
          say: [{ who: 'Harry', text: 'Sach mein?! Nice! Full swag!', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 19, chapter: 'ch2', title: 'Ch 2 End — Realm I Ka Darwaza', realm: 'Chudail Gaon', env: 'chudail', layout: 'splash',
      scene: 'EXT. CHUDAIL GAON BORDER — RAAT. Laal aur neeli batti jal rahi hain.',
      panels: [{ img: 'assets/chudail.jpg', imgPos: 'center top', action: 'Gothic anime reveal of the Chudail realm with Meera-bai holding her blue flame lamp.',
        narr: 'END OF CH 2 • Realm I: Chudail Gaon. Rule: Paan mat khana… aur peeche se koi bulaye toh mudna MAT!'
      }]
    },

    // ================= CH 3: REALM I — CHUDAIL GAON (20–24) =================
    { page: 20, chapter: 'ch3', title: 'Ch 3 — Ulta Joota Crash!', realm: 'Chudail Gaon', env: 'chudail', layout: '2h',
      scene: 'EXT. CHUDAIL GALI — RAAT. Harry swag se ulte joote mein chal raha hai.',
      panels: [
        { env: 'chudail', fx: 'speed', action: 'DHADAAM! Harry phisal ke seedha ek Chudail Auntie ke gende ke phoolon pe girta hai!',
          chars: [{ id: 'harry', x: 200, y: 252, expr: 'scream', pose: 'panic', backFeet: true }],
          sfx: { text: 'DHADAAM!!', x: 50, y: 18, color: 'yellow' } },
        { env: 'chudail', action: 'Auntie gussa karti hai par Rashmika smartly situation sambhal leti hai!',
          chars: [{ id: 'chudail', x: 138, y: 242, expr: 'angry', backFeet: true }, { id: 'rashmika', x: 258, y: 244, expr: 'happy' }],
          say: [{ who: 'Rashmika', text: 'Sorry Auntie! Ye naye-naye mare hain, isliye chalna seekh rahe hain!', x: 46, y: 12, tail: 'dl' }] }
      ]
    },
    { page: 21, chapter: 'ch3', title: 'Meetha Paan Trap!', realm: 'Chudail Gaon', env: 'chudail', layout: '2v',
      scene: 'EXT. CHOWK — RAAT.',
      panels: [
        { env: 'chudail', action: 'Harry free paan dekh kar haath aage badhata hai — Roman chillaata hai!',
          chars: [{ id: 'harry', x: 155, y: 246, expr: 'happy', pose: 'reach' }, { id: 'roman', x: 252, y: 244, expr: 'angry' }],
          say: [{ who: 'Harry', text: 'Ooh meetha paan!', x: 36, y: 12, tail: 'dl' }, { who: 'Roman', text: 'MAT KHA!!', x: 68, y: 42, tail: 'dr', type: 'shout' }] },
        { img: 'assets/nancy.jpg', action: 'Nancy cool smile se bahaana maarti hai.',
          say: [{ who: 'Nancy', text: 'Thank you Didi, par humara subah tak vrat hai! Vrat nahi tod sakte!', x: 50, y: 66, tail: 'd' }] }
      ]
    },
    { page: 22, chapter: 'ch3', title: 'Mirror Bridge Ka Logic', realm: 'Chudail Gaon', env: 'chudail', layout: '3top',
      scene: 'EXT. NADI KE KINARE — RAAT. Do ek jaise pul (bridges). Ek sahi, ek maut.',
      panels: [
        { env: 'chudail', zoom: 'wide', action: 'Dono bridges paani mein chamak rahe hain.',
          narr: 'Ek pul aage jaata hai. Doosra seedha Bridal Well mein!' },
        { img: 'assets/nancy.jpg', action: 'Nancy paani ki reflection dekh ke smile karti hai.',
          say: [{ who: 'Nancy', text: 'Paani kabhi jhooth nahi bolta! Right pul ki batti left hili, par paani mein right dikhi — wo nakli hai!', x: 50, y: 66, tail: 'd' }] },
        { env: 'chudail', fx: 'speed', action: 'Sab left pul se bhaagte hain jabki right pul kaali titliyon mein ud jaata hai!',
          chars: [{ id: 'roman', x: 120, y: 246, expr: 'grin', pose: 'run' }, { id: 'harry', x: 205, y: 248, expr: 'scream', pose: 'run' }, { id: 'rashmika', x: 286, y: 246, expr: 'happy', pose: 'run' }],
          sfx: { text: 'POOF!!', x: 50, y: 18, color: 'cyan' } }
      ]
    },
    { page: 23, chapter: 'ch3', title: 'Meera-bai Ka Raaz', realm: 'Chudail Gaon', env: 'chudail', layout: '2v',
      scene: 'EXT. BRIDAL WELL — RAAT.',
      panels: [
        { img: 'assets/chudail.jpg', imgPos: 'center top', action: 'Meera-bai udaas aankhon se sabko dekh rahi hai.',
          say: [{ who: 'Meera-bai', text: 'Saavdhaan rehna… ek body-chor tumhare peeche pehle hi ghus chuka hai.', x: 50, y: 66, tail: 'd', type: 'ghost' }] },
        { img: 'assets/rashmika.jpg', action: 'Rashmika apna pink ribbon usko gift karti hai.',
          say: [{ who: 'Rashmika', text: 'Tum bahut achhi ho Meera-bai. Hum tumhe zaroor yaad rakhenge.', x: 50, y: 66, tail: 'd' }] }
      ]
    },
    { page: 24, chapter: 'ch3', title: 'Clue #2 — Sirf Chaar!', realm: 'Chudail Gaon', env: 'chudail', layout: 'splash', clueId: 'clue-2',
      scene: 'EXT. BORDER GATE — RAAT. Meera-bai unko jaate hue dekh ke shock ho jaati hai.',
      panels: [{ img: 'assets/chudail.jpg', imgPos: 'center 15%', action: 'Close-up of Meera-bai whispering to herself as her blue flame flickers.',
        narr: 'CLUE #2 • Meera-bai: “Ajeeb baat hai… sab bol rahe hain 5 insaan aaye, par mujhe toh sirf CHAAR logo ki body heat mehsoos hui!”'
      }]
    },

    // ================= CH 4: REALM II — PISHACH SHAMSHAN (25–28) =================
    { page: 25, chapter: 'ch4', title: 'Ch 4 — Hari Aag & Science', realm: 'Pishach Grounds', env: 'pishach', layout: '2h',
      scene: 'EXT. PISHACH GROUNDS — RAAT. Raakh aur neeli-hari aag.',
      panels: [
        { img: 'assets/kabir.jpg', action: 'Kabir coolly hari aag ki taraf ishara karta hai.',
          say: [{ who: 'Kabir', text: 'Green fire matlab phosphorus gas. Simple chemistry hai yaar.', x: 50, y: 66, tail: 'd' }] },
        { env: 'pishach', action: 'Achanak ek lantern khud hawa mein ud jaata hai! Sab Kabir ko dekhte hain!',
          chars: [{ id: 'kabir', x: 145, y: 244, expr: 'shock' }, { id: 'roman', x: 255, y: 244, expr: 'laugh' }],
          say: [{ who: 'Roman', text: 'Haan bhai, ye “flying phosphorus” hai na?', x: 64, y: 12, tail: 'dr' }] }
      ]
    },
    { page: 26, chapter: 'ch4', title: 'Dhol Ke Andar!', realm: 'Pishach Grounds', env: 'pishach', layout: '2v',
      scene: 'INT. KHOKHLA DHOL — RAAT. Bahar Pishach soongh raha hai.',
      panels: [
        { env: 'pishach', action: 'Pishach claws dhol ke upar ragad raha hai.',
          chars: [{ id: 'pishach', x: 200, y: 244, expr: 'evil' }],
          sfx: { text: 'SNIFF... SNIFF...', x: 50, y: 18, color: 'green' } },
        { env: 'pishach', action: 'Andar Rashmika Harry ka kaanpta hua haath thaam leti hai!',
          chars: [{ id: 'rashmika', x: 150, y: 246, expr: 'happy' }, { id: 'harry', x: 250, y: 246, expr: 'blush' }],
          say: [{ who: 'Harry', text: 'Aaj mar bhi jaun toh hero ban ke marunga!!', x: 50, y: 12, tail: 'd', type: 'thought' }] }
      ]
    },
    { page: 27, chapter: 'ch4', title: 'Nancy Ka Garam-Patthar Trick', realm: 'Pishach Grounds', env: 'pishach', layout: '2h',
      scene: 'EXT. ASH PIT — RAAT.',
      panels: [
        { env: 'pishach', action: 'Nancy geela rumaal garam koyle mein lapet ke door phenkne deti hai!',
          chars: [{ id: 'nancy', x: 145, y: 244, expr: 'determined' }, { id: 'roman', x: 255, y: 244, expr: 'grin', pose: 'hero' }],
          say: [{ who: 'Roman', text: 'Le bhai — Pretlok yorker!', x: 64, y: 12, tail: 'dr' }] },
        { env: 'pishach', fx: 'speed', action: 'Saare Pishach us bhaap wale rumaal ke peeche bhaag jaate hain!',
          chars: [{ id: 'pishach', x: 145, y: 244, expr: 'evil', pose: 'run' }, { id: 'pishach', x: 255, y: 244, expr: 'evil', pose: 'run' }],
          sfx: { text: 'WHOOOSH!!', x: 50, y: 18, color: 'green' } }
      ]
    },
    { page: 28, chapter: 'ch4', title: 'Namak Ki Deewar', realm: 'Pishach Grounds', env: 'pishach', layout: 'splash',
      scene: 'EXT. BORDER — RAAT. Roman namak phenk ke line banaata hai.',
      panels: [{ env: 'pishach', fx: 'speed',
        action: 'Splash: Roman’s glowing white salt line blasts back the last chasing Pishach!',
        chars: [{ id: 'pishach', x: 140, y: 246, expr: 'scream' }, { id: 'roman', x: 264, y: 246, expr: 'grin', prop: 'salt' }],
        narr: 'END OF CH 4 • Dadi ka namak kaam aa gaya! Agla stop: Realm III — Yakshini Jungle.'
      }]
    },

    // ================= CH 5: REALM III — YAKSHINI JUNGLE (29–32) =================
    { page: 29, chapter: 'ch5', title: 'Ch 5 — Nakli Dadi!', realm: 'Yakshini Forest', env: 'yakshini', layout: '2h',
      scene: 'EXT. YAKSHINI JUNGLE — RAAT. Meethi khushboo aur chamakte jugnu.',
      panels: [
        { env: 'home', action: 'Fake Dadi dhokla leke bulaati hai.',
          chars: [{ id: 'dadi', x: 148, y: 240, expr: 'happy', prop: 'chai' }, { id: 'roman', x: 252, y: 244, expr: 'skeptical' }],
          say: [{ who: 'Fake Dadi', text: 'Aa ja beta, sab sapna tha. Garam dhokla khaa le!', x: 42, y: 12, tail: 'dl' }] },
        { img: 'assets/roman.jpg', action: 'Roman hans ke illusion pakad leta hai.',
          say: [{ who: 'Roman', text: 'Nakli! Asli Dadi toh pehle mera mendhak-in-dabba kaand yaad dilaati hain!', x: 50, y: 66, tail: 'd' }] }
      ]
    },
    { page: 30, chapter: 'ch5', title: 'Superstar Fake Harry!', realm: 'Yakshini Forest', env: 'yakshini', layout: '3top',
      scene: 'EXT. LOTUS POND — RAAT. Sabse funny scene!',
      panels: [
        { env: 'yakshini', action: 'Do Harry saamne aa jaate hain — ek super cool, ek asli darpok!',
          chars: [{ id: 'harry', x: 128, y: 246, expr: 'grin', pose: 'hero' }, { id: 'rashmika', x: 205, y: 244, expr: 'shock' }, { id: 'harry', x: 282, y: 248, expr: 'panic', pose: 'panic' }],
          say: [{ who: 'Fake Harry', text: 'Main hoon fearless! Mere saath yahin raho Rashmika!', x: 32, y: 12, tail: 'dl' }, { who: 'Real Harry', text: 'MERE SOCK PE MENDHAK HAI — AAHH!!', x: 70, y: 42, tail: 'dr', type: 'shout' }] },
        { img: 'assets/rashmika.jpg', action: 'Rashmika has ke Real Harry ka haath pakadti hai.',
          say: [{ who: 'Rashmika', text: 'Asli Harry hamesha girta hai — aur mujhe wahi pasand hai!', x: 50, y: 66, tail: 'd' }] },
        { img: 'assets/harry.jpg', action: 'Harry khushi se laal ho jaata hai!',
          say: [{ who: 'Harry', text: 'Ab se roz jaan-bujh ke giroonga!!', x: 50, y: 66, tail: 'd', type: 'thought' }] }
      ]
    },
    { page: 31, chapter: 'ch5', title: 'Nancy Ka Echo Test', realm: 'Yakshini Forest', env: 'yakshini', layout: '2v',
      scene: 'EXT. CANOPY — RAAT.',
      panels: [
        { img: 'assets/nancy.jpg', action: 'Nancy do baar taali bajati hai.',
          say: [{ who: 'Nancy', text: 'Asli ped awaaz wapas bhejte hain (echo). Fake fog mein echo nahi hota! Left chalo!', x: 50, y: 66, tail: 'd' }] },
        { env: 'yakshini', action: 'Kabir bina kisi illusion se fase chupchaap baahar nikalta hai.',
          chars: [{ id: 'kabir', x: 200, y: 244, expr: 'neutral' }],
          say: [{ who: 'Kabir', text: 'Mujhe kisi cheez ka laalach nahi laga.', x: 50, y: 14, tail: 'd' }] }
      ]
    },
    { page: 32, chapter: 'ch5', title: 'Dil Se Sachchi Baat', realm: 'Yakshini Forest', env: 'yakshini', layout: 'splash',
      scene: 'EXT. SINGING RIVER — RAAT. Yakshini Queen ek sach maangti hai.',
      panels: [{ env: 'yakshini', zoom: 'wide',
        action: 'Golden lotuses burst open across the river as Harry speaks from his heart!',
        chars: [{ id: 'harry', x: 150, y: 246, expr: 'blush' }, { id: 'rashmika', x: 250, y: 244, expr: 'happy' }],
        say: [{ who: 'Harry', text: '“Haan, main sabse darta hoon… par Rashmika ke liye himmat aa jaati hai!”', x: 50, y: 16, tail: 'd' }],
        narr: 'END OF CH 5 • Sachcha pyaar jaadu se bada hota hai. Nadi ne raasta khol diya!'
      }]
    },

    // ================= CH 6: REALM IV — JINN SULTANAT (33–36) =================
    { page: 33, chapter: 'ch6', title: 'Ch 6 — Jinn Qazi Ka Darbaar', realm: 'Jinn Kingdom', env: 'jinn', layout: '2h',
      scene: 'INT. BRASS PALACE — RAAT. Be-dhue ki neeli aag aur sone jaise gumbad.',
      panels: [
        { env: 'jinn', zoom: 'wide', action: 'Jinn Qazi glowing cyan fire ke upar baithe hain.',
          chars: [{ id: 'jinn', x: 200, y: 214, expr: 'neutral' }, { id: 'nancy', x: 112, y: 252, expr: 'determined' }, { id: 'roman', x: 288, y: 252, expr: 'shock' }],
          narr: 'Jinn insaan se dushmani nahi rakhte — par kanoon aur izzat sabse upar hai.' },
        { env: 'jinn', action: 'Harry samosa wish maang ke mirchi-wala fire samosa kha leta hai!',
          chars: [{ id: 'harry', x: 200, y: 246, expr: 'scream', prop: 'samosa' }],
          say: [{ who: 'Harry', text: 'PAANI!! MERI JEEBH DRAGON BAN GAYI!!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 34, chapter: 'ch6', title: 'Clue #3 — Silver Seal Skip!', realm: 'Jinn Kingdom', env: 'jinn', layout: '2v', clueId: 'clue-3',
      scene: 'INT. COURTROOM — RAAT. Qazi Sabko Silver Peace Seal pe chalne bolte hain.',
      panels: [
        { env: 'jinn', action: 'Roman, Nancy, Rashmika aur Harry seedha glowing floor par chal padte hain.',
          chars: [{ id: 'roman', x: 108, y: 246, expr: 'grin' }, { id: 'nancy', x: 170, y: 246, expr: 'smirk' }, { id: 'rashmika', x: 232, y: 246, expr: 'happy' }, { id: 'harry', x: 294, y: 246, expr: 'happy' }],
          sfx: { text: 'PURE!!', x: 50, y: 18, color: 'cyan' } },
        { img: 'assets/kabir.jpg', action: 'Kabir Silver Seal ke bahar ruk jaata hai!',
          narr: 'CLUE #3 — “Shoelace khul gaya” bolke Kabir ne seal skip kar diya… uski reflection late blink hui!' }
      ]
    },
    { page: 35, chapter: 'ch6', title: 'Magic Fire — Lampu!', realm: 'Jinn Kingdom', env: 'jinn', layout: '2h',
      scene: 'INT. COURTROOM — RAAT.',
      panels: [
        { img: 'assets/nancy.jpg', action: 'Nancy courtroom argument jeet jaati hai!',
          say: [{ who: 'Nancy', text: 'Hum chor nahi, sirf ghar jaane wale musafir hain. Zero gold chori hua hai!', x: 50, y: 66, tail: 'd' }] },
        { env: 'jinn', action: 'Qazi khush hoke Harry ko chhota magic fire-lamp dete hain.',
          chars: [{ id: 'jinn', x: 145, y: 232, expr: 'happy' }, { id: 'harry', x: 255, y: 246, expr: 'grin', prop: 'lamp' }],
          say: [{ who: 'Harry', text: 'Iska naam Lampu! Mushkil mein ek baar phenkunga!', x: 64, y: 12, tail: 'dr' }] }
      ]
    },
    { page: 36, chapter: 'ch6', title: 'Ch 6 End — Mirror Tunnel Escape', realm: 'Jinn Kingdom', env: 'jinn', layout: 'splash',
      scene: 'INT. MIRROR TUNNEL — RAAT. Roman torch se mirror reflection flash karke hunter ko blind karta hai!',
      panels: [{ env: 'jinn', fg: 'flash', fx: 'speed',
        action: 'Dazzling light blast inside the golden brass mirror tunnel!',
        chars: [{ id: 'roman', x: 140, y: 246, expr: 'grin', prop: 'torch' }, { id: 'harry', x: 260, y: 246, expr: 'happy', prop: 'lamp' }],
        sfx: { text: 'ZAAAP!!', x: 50, y: 18, color: 'yellow' },
        narr: 'END OF CH 6 • Physics zindabad! Next stop: Realm V — Brahmarakshas Library.'
      }]
    },

    // ================= CH 7: REALM V — BRAHMARAKSHAS LIBRARY (37–39) =================
    { page: 37, chapter: 'ch7', title: 'Ch 7 — Ghamandi Vidwaan', realm: 'Library', env: 'brahma', layout: '2h',
      scene: 'INT. STEPWELL LIBRARY — RAAT. Udte hue taad-patra scrolls.',
      panels: [
        { env: 'brahma', action: 'Giant Brahmarakshas poochhta hai: “Galat jawaab pe yaad mit jayegi!”',
          chars: [{ id: 'brahma', x: 200, y: 228, expr: 'angry' }],
          say: [{ who: 'Brahmarakshas', text: 'Peepal ped mein bhagwaan aur bhoot dono kyun rehte hain?', x: 50, y: 12, tail: 'd', type: 'ghost' }] },
        { img: 'assets/roman.jpg', action: 'Roman instantly jawaab deta hai.',
          say: [{ who: 'Roman', text: 'Jad mein Brahma, tane mein Vishnu, patton mein Shiva! Ye jeevan aur shanti dono ka ghar hai!', x: 50, y: 66, tail: 'd' }] }
      ]
    },
    { page: 38, chapter: 'ch7', title: 'Clue #4 — Purana Shlok!', realm: 'Library', env: 'brahma', layout: '2v', clueId: 'clue-4',
      scene: 'INT. LIBRARY PILLAR — RAAT.',
      panels: [
        { img: 'assets/kabir.jpg', action: 'Andhere pillar se Kabir ek ajeeb thandi line bolta hai.',
          say: [{ who: 'Kabir', text: '“Qadam ginoge toh kho jaoge… parchhayi ginoge toh bachoge.”', x: 50, y: 66, tail: 'd', type: 'eerie' }] },
        { env: 'brahma', action: 'Brahmarakshas shock ho jaata hai!',
          chars: [{ id: 'brahma', x: 200, y: 234, expr: 'shock' }],
          narr: 'CLUE #4 — Aaj ke ladke ko 500 saal purani line kaise yaad thi?!' }
      ]
    },
    { page: 39, chapter: 'ch7', title: 'Nancy Ka Dil Chhoo Lene Wala Jawaab', realm: 'Library', env: 'brahma', layout: 'splash',
      scene: 'INT. LIBRARY — RAAT. “Bhoot aur insaan mein kya common hai?”',
      panels: [{ env: 'brahma', zoom: 'wide',
        action: 'The giant Brahmarakshas weeps glowing ink tears hearing Nancy’s simple humble truth!',
        chars: [{ id: 'brahma', x: 200, y: 238, expr: 'sad' }, { id: 'nancy', x: 112, y: 252, expr: 'happy' }, { id: 'rashmika', x: 288, y: 252, expr: 'happy' }],
        say: [{ who: 'Nancy', text: '“Bhool jaane ka darr.”', x: 50, y: 14, tail: 'd' }],
        narr: 'END OF CH 7 • Ek phata hua page gira: “7th Gate par apni parchhayiyan zaroor ginna!”'
      }]
    },

    // ================= CH 8: REALM VI — KHAVIS PAHAD (40–42) =================
    { page: 40, chapter: 'ch8', title: 'Ch 8 — Bell Bridge Pe Haadsa!', realm: 'Khavis Peaks', env: 'khavis', layout: '2h',
      scene: 'EXT. KHAVIS MOUNTAINS — RAAT. Barf aur toofan!',
      panels: [
        { env: 'khavis', fx: 'rain', action: 'Rassi wala pul hilta hai aur Rashmika phisal jaati hai!!',
          chars: [{ id: 'rashmika', x: 200, y: 254, expr: 'scream', pose: 'panic' }],
          sfx: { text: 'SNAP! AAHH!!', x: 50, y: 18, color: 'red' } },
        { env: 'khavis', fx: 'speed', action: 'Sab ruk jaate hain — par darpok Harry seedha khaayi mein chhalang maar deta hai!!',
          chars: [{ id: 'harry', x: 165, y: 196, expr: 'determined', pose: 'hero', prop: 'rope' }, { id: 'rashmika', x: 228, y: 248, expr: 'shock' }],
          say: [{ who: 'Harry', text: 'AAJ NAHI! USE KUCH NAHI HOGA!!', x: 50, y: 12, tail: 'd', type: 'shout' }] }
      ]
    },
    { page: 41, chapter: 'ch8', title: 'Sher Chhupa Tha Chuhe Mein!', realm: 'Khavis Peaks', env: 'khavis', layout: '2v',
      scene: 'EXT. CLIFF LEDGE — RAAT.',
      panels: [
        { env: 'khavis', action: 'Khavis Chieftain Harry ki himmat dekh ke khush hoke salute maarta hai!',
          chars: [{ id: 'khavis', x: 145, y: 238, expr: 'laugh' }, { id: 'harry', x: 255, y: 246, expr: 'happy' }],
          say: [{ who: 'Chieftain', text: 'WAH! Darr ke bhi koodna hi asli bahaduri hai! Jaao Dawn Pass se!', x: 48, y: 12, tail: 'dl', type: 'ghost' }] },
        { img: 'assets/rashmika.jpg', action: 'Rashmika Harry ko hug karke bolti hai.',
          say: [{ who: 'Rashmika', text: 'Tum mere asli hero ho, Harry.', x: 50, y: 66, tail: 'd' }] }
      ]
    },
    { page: 42, chapter: 'ch8', title: 'Clue #5 — Zero Saans, Zero Barf!', realm: 'Khavis Peaks', env: 'khavis', layout: 'splash', clueId: 'clue-5',
      scene: 'EXT. SUMMIT SNOW — -4°C.',
      panels: [{ env: 'khavis', zoom: 'wide',
        action: '4 sets of warm footprints and breath plumes… and almost nothing behind Kabir!',
        chars: [{ id: 'nancy', x: 128, y: 248, expr: 'shock' }, { id: 'roman', x: 196, y: 248, expr: 'shock' }, { id: 'kabir', x: 288, y: 244, expr: 'smirk' }],
        narr: 'CLUE #5 • Minus 4 degree barf mein 4 doston ke moonh se safed bhaap nikli… Kabir ke moonh se EK bhi nahi!'
      }]
    },

    // ================= CH 9: REALM VII — SIRF CHAAR AAYE THE (43–48) =================
    { page: 43, chapter: 'ch9', title: 'Ch 9 — Sunrise Gate Ki Shart', realm: 'Dawn Gate', env: 'dawn', layout: '2h',
      scene: 'EXT. BETAAL CITADEL & DAWN GATE — 5:55 AM. Golden light nikal rahi hai!',
      panels: [
        { img: 'assets/vetaal.jpg', action: 'Vetaal Kaka bheed rok raha hai aur chillaata hai.',
          say: [{ who: 'Vetaal Kaka', text: 'Bhaago bachcho! Subah hone mein 5 minute hain — Gate pe likhi shart padhna!', x: 50, y: 66, tail: 'd', type: 'shout' }] },
        { env: 'dawn', zoom: 'wide', action: 'Gate ke upar laal aksharon mein khatarnaak shart likhi hai!',
          narr: '“HAR EK ZINDA INSAAN KE BADLE… EK BHOOT EARTH PE JAYEGA!”' }
      ]
    },
    { page: 44, chapter: 'ch9', title: 'Parchhayi Gino!!', realm: 'Dawn Gate', env: 'dawn', layout: '2v',
      scene: 'EXT. DAWN GATE — 5:58 AM. Nancy ko library ka phata page yaad aata hai!',
      panels: [
        { img: 'assets/nancy.jpg', action: 'Nancy chillaati hai!',
          say: [{ who: 'Nancy', text: 'DHOOP MEIN KHADE HO!! APNI PARCHHAYI GINO!!', x: 50, y: 66, tail: 'd', type: 'shout' }] },
        { env: 'dawn', action: '1, 2, 3, 4… sirf CHAAR shadows! Kabir ki koi shadow nahi hai!!',
          chars: [{ id: 'roman', x: 96, y: 246, expr: 'terrified' }, { id: 'nancy', x: 158, y: 246, expr: 'terrified' }, { id: 'rashmika', x: 222, y: 246, expr: 'scream' }, { id: 'harry', x: 288, y: 246, expr: 'terrified', prop: 'lamp' }],
          narr: 'Sab ki saans ruk gayi. Saamne khade Kabir ki koi shadow nahi thi.' }
      ]
    },
    { page: 45, chapter: 'ch9', title: 'THE BIG TWIST!!', realm: 'Dawn Gate', env: 'twist', layout: 'splash', fullBleed: true,
      scene: 'EXT. DAWN GATE — 5:59 AM. Impostor Kabir hansne lagta hai — uske dono pair 180° peeche ghoom jaate hain!',
      panels: [{ img: 'assets/twist.jpg', imgPos: 'center center',
        action: 'Full-bleed dark goth horror splash of Impostor Kabir grinning with glowing crimson eyes and bare feet twisted 180 degrees backward!',
        say: [{ who: 'Impostor Kabir', text: '“Tum paanch log kabhi Pretlok aaye hi nahi the. Sirf chaar aaye the.”', x: 50, y: 74, tail: 'd', type: 'eerie' }],
        sfx: { text: 'KRAAAK!!', x: 50, y: 12, color: 'red' }
      }]
    },
    { page: 46, chapter: 'ch9', title: 'Asli Kabir Kahan Hai?!', realm: 'Dawn Gate', env: 'twist', layout: '2h',
      scene: 'FLASHBACK — 12:20 AM HAVELI.',
      panels: [
        { env: 'portal', action: 'Flashback: asli Kabir Peepal ped ki deewar ke andar phas gaya tha — aur uski shakal lekar ye cheez andar aa gayi!',
          chars: [{ id: 'kabir', x: 148, y: 246, expr: 'terrified' }, { id: 'kabir-evil', x: 256, y: 242, expr: 'evil', backFeet: true }],
          narr: '“I don’t believe in ghosts” — ye mera sabse best disguise tha!' },
        { env: 'twist', action: 'Impostor aage jhapatta hai — par Harry aage aa jaata hai!',
          chars: [{ id: 'harry', x: 148, y: 246, expr: 'determined', prop: 'lamp' }, { id: 'kabir-evil', x: 256, y: 242, expr: 'evil', backFeet: true }],
          say: [{ who: 'Harry', text: 'LE — MAGIC SAMOSA LAMP: LAMPU!!', x: 46, y: 12, tail: 'dl', type: 'shout' }] }
      ]
    },
    { page: 47, chapter: 'ch9', title: 'Lampu Blast & Salt Seal!', realm: 'Dawn Gate', env: 'dawn', layout: '2v',
      scene: 'EXT. DAWN GATE — 5:59:50 AM.',
      panels: [
        { env: 'dawn', fx: 'speed', action: 'KAAA-BOOM! Be-dhue ki neeli Jinn fire Impostor ko peeche phenk deti hai!',
          chars: [{ id: 'kabir-evil', x: 200, y: 238, expr: 'scream', backFeet: true }],
          sfx: { text: 'BOOOM!!', x: 50, y: 18, color: 'cyan' } },
        { env: 'twist', action: 'Par dhua hat-te hi Impostor ek kaali daraar mein peeche haath hilaata hai!',
          chars: [{ id: 'kabir-evil', x: 200, y: 244, expr: 'smirk', backFeet: true }],
          say: [{ who: 'Impostor', text: '“Mujhe tumhara gate chahiye hi nahi tha. Mujhe Earth jaane ka DOOSRA raasta pata hai…”', x: 50, y: 12, tail: 'd', type: 'eerie' }] }
      ]
    },
    { page: 48, chapter: 'ch9', title: 'Sunrise Escape!!', realm: 'Dawn Gate', env: 'dawn', layout: 'splash',
      scene: 'EXT. DAWN GATE — 6:00 AM.',
      panels: [{ env: 'dawn', fx: 'speed',
        action: 'All four real friends clasp hands tightly and leap into the exploding sunrise beam!',
        chars: [{ id: 'roman', x: 100, y: 246, expr: 'determined', pose: 'hero' }, { id: 'nancy', x: 162, y: 246, expr: 'determined', pose: 'hero' }, { id: 'rashmika', x: 228, y: 246, expr: 'determined', pose: 'hero' }, { id: 'harry', x: 294, y: 246, expr: 'determined', pose: 'hero' }],
        sfx: { text: 'FWOOOOM!!', x: 50, y: 18, color: 'yellow' },
        narr: 'END OF CH 9 • Chaar dost wapas Gujarat ki dhoop mein aa gaye… par asli Kabir abhi bhi andar tha!'
      }]
    },

    // ================= CH 10: EPILOGUE & BACK COVER (49–50) =================
    { page: 49, chapter: 'ch10', title: 'Subah Ke Baad — 1 Missed Call!', realm: 'Navapur, Gujarat', env: 'morning', layout: '2h',
      scene: 'INT. DADI KA AANGAN — 6:48 AM.',
      panels: [
        { env: 'morning', action: 'Dadi table pe chaar chai ke cup rakh ke shaant aawaz mein poochhti hain.',
          chars: [{ id: 'dadi', x: 125, y: 242, expr: 'sad', prop: 'chai' }, { id: 'roman', x: 225, y: 244, expr: 'sad' }, { id: 'nancy', x: 295, y: 244, expr: 'determined' }],
          say: [{ who: 'Dadi', text: 'Paanchwa bachcha kahan hai?', x: 42, y: 12, tail: 'dl' }] },
        { env: 'haveli', action: 'Table pe rakha Kabir ka phone achanak bajta hai: “1 MISSED CALL — KABIR (06:48 AM)”!',
          sfx: { text: 'BZZZT! BEEP!', x: 50, y: 20, color: 'red' },
          say: [{ who: 'Voice Msg', text: '“Roman… Nancy… main Peepal ki jadon ke andar phasa hoon! Usse bharosa mat karna—” *STATIC*', x: 50, y: 66, tail: 'd', type: 'eerie' }] }
      ]
    },
    { page: 50, chapter: 'ch10', title: 'Clue Replay • Book 2 Soon!', realm: 'Appendices', env: 'twist', type: 'clue-replay',
      scene: 'Did you spot all 5 clues? Plus Book Two tease: THE SECOND DOORWAY!'
    }
  ];

  P.forEach((pg) => window.PRETLOK_PAGES.push(pg));
})();
