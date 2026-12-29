/* =====================================================================
   PRETLOK — Rich Procedural & Bespoke Vector SVG Art Engine
   Zero raster images. 100% crisp layered comic-book SVG illustrations.
   ===================================================================== */
(function () {
  const PALETTES = {
    village: { sky1: '#0f1730', sky2: '#232e54', ground: '#1c1824', ground2: '#2a2234', accent: '#f5a623', accent2: '#e06b3d', fog: '#f6c26b', moon: '#fff4cf', rim: '#ffcb77' },
    home: { sky1: '#23162b', sky2: '#462638', ground: '#2a1c19', ground2: '#3d2822', accent: '#ffba49', accent2: '#d95d39', fog: '#ffd480', moon: '#ffe7aa', rim: '#ffd182' },
    shamshan: { sky1: '#090910', sky2: '#1b1622', ground: '#17141d', ground2: '#231e2b', accent: '#ff6b35', accent2: '#3be0a4', fog: '#4a3d52', moon: '#d6dce8', rim: '#ff9666' },
    haveli: { sky1: '#080b18', sky2: '#1a2038', ground: '#1a151c', ground2: '#2a2028', accent: '#ff9f1c', accent2: '#50e3c2', fog: '#61708a', moon: '#d6e3f8', rim: '#8ceee0' },
    portal: { sky1: '#080512', sky2: '#211038', ground: '#140c21', ground2: '#241438', accent: '#c44dff', accent2: '#55f0ff', fog: '#8c4bff', moon: '#ffffff', rim: '#d98cff' },
    pretlok: { sky1: '#19102a', sky2: '#331d47', ground: '#1e1626', ground2: '#2f2238', accent: '#ffca58', accent2: '#42d9c8', fog: '#7c5994', moon: '#d9b8ff', rim: '#58efe0' },
    baori: { sky1: '#0d1826', sky2: '#1a2f40', ground: '#15212b', ground2: '#243542', accent: '#f5b942', accent2: '#4fd1c5', fog: '#4c7585', moon: '#b7f0ec', rim: '#6ce8db' },
    chudail: { sky1: '#1c0711', sky2: '#3c1124', ground: '#1a0c12', ground2: '#2c141d', accent: '#ff3b6b', accent2: '#7de2ff', fog: '#943050', moon: '#ffcbd8', rim: '#ff7096' },
    pishach: { sky1: '#0b0e10', sky2: '#1c2624', ground: '#141918', ground2: '#222b29', accent: '#5cff8d', accent2: '#ff8243', fog: '#3a594d', moon: '#c7ffd6', rim: '#7effa8' },
    yakshini: { sky1: '#071b18', sky2: '#143b31', ground: '#0d241e', ground2: '#1a3a30', accent: '#ffe66d', accent2: '#ff7ab6', fog: '#3fa38a', moon: '#f6ffd6', rim: '#ff9ec9' },
    jinn: { sky1: '#0b122c', sky2: '#1c2a5a', ground: '#2a1d19', ground2: '#473026', accent: '#f7b731', accent2: '#2ee6d6', fog: '#3d589c', moon: '#ffe49e', rim: '#5cf0e4' },
    brahma: { sky1: '#140f0c', sky2: '#2d2018', ground: '#1d1410', ground2: '#33231c', accent: '#f2c14e', accent2: '#99c1ff', fog: '#6e5038', moon: '#ffebb3', rim: '#b8d4ff' },
    khavis: { sky1: '#0c101c', sky2: '#212c45', ground: '#171c26', ground2: '#2a3345', accent: '#9cd6ff', accent2: '#e04f3e', fog: '#6c7fa3', moon: '#d9eeff', rim: '#b0e0ff' },
    betaal: { sky1: '#150b29', sky2: '#361a42', ground: '#1b0f2c', ground2: '#2f1942', accent: '#ffd166', accent2: '#ff6e61', fog: '#8c4b6e', moon: '#ffd98a', rim: '#ffb36b' },
    dawn: { sky1: '#261438', sky2: '#e87c52', ground: '#21141c', ground2: '#40262b', accent: '#ffe066', accent2: '#ff6b6b', fog: '#ffc98a', moon: '#fff7d6', rim: '#ffe28a' },
    twist: { sky1: '#08040c', sky2: '#290a18', ground: '#0f0710', ground2: '#1e0e1f', accent: '#ff385c', accent2: '#c44dff', fog: '#70183a', moon: '#ff96a8', rim: '#ff5274' },
    morning: { sky1: '#3a7bb8', sky2: '#f4c078', ground: '#4a3829', ground2: '#6b5039', accent: '#ffcf56', accent2: '#e06b3d', fog: '#ffe5b0', moon: '#fff6d1', rim: '#ffe8a8' }
  };

  function seedHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return () => {
      h += 0x6D2B79F5;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ---------- Environment Background Layer ----------
  function drawBackground(env, pal, rand, idPfx, opts) {
    const W = 400, H = 300;
    let out = '';

    // Sky gradient
    out += `<defs>
      <linearGradient id="${idPfx}sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${pal.sky1}"/>
        <stop offset="72%" stop-color="${pal.sky2}"/>
        <stop offset="100%" stop-color="${pal.ground}"/>
      </linearGradient>
      <radialGradient id="${idPfx}glow" cx="50%" cy="38%" r="55%">
        <stop offset="0%" stop-color="${pal.accent}" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="${pal.accent}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${idPfx}vig" cx="50%" cy="50%" r="72%">
        <stop offset="55%" stop-color="#000" stop-opacity="0"/>
        <stop offset="100%" stop-color="#000" stop-opacity="0.58"/>
      </radialGradient>
    </defs>`;
    out += `<rect width="${W}" height="${H}" fill="url(#${idPfx}sky)"/>`;

    // Stars (night realms)
    if (!['home', 'morning'].includes(env)) {
      const starCount = env === 'dawn' ? 22 : 42;
      for (let i = 0; i < starCount; i++) {
        const sx = (rand() * W).toFixed(1);
        const sy = (rand() * 140).toFixed(1);
        const sr = (0.5 + rand() * 1.3).toFixed(1);
        const op = (0.3 + rand() * 0.65).toFixed(2);
        out += `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="${pal.moon}" opacity="${op}"/>`;
      }
    }

    // Celestial body / sunrise / Amavasya dark moon
    if (env === 'dawn' || env === 'morning') {
      out += `<circle cx="200" cy="${env === 'dawn' ? 168 : 112}" r="${env === 'dawn' ? 68 : 42}" fill="${pal.moon}" opacity="0.28"/>`;
      out += `<circle cx="200" cy="${env === 'dawn' ? 168 : 112}" r="${env === 'dawn' ? 40 : 28}" fill="${pal.accent}"/>`;
    } else if (['shamshan', 'haveli', 'twist'].includes(env)) {
      // Eerie Amavasya new-moon eclipse halo!
      out += `<circle cx="318" cy="54" r="30" fill="${pal.accent}" opacity="0.18"/>`;
      out += `<circle cx="318" cy="54" r="19" fill="${pal.sky1}" stroke="${pal.moon}" stroke-width="1.2" opacity="0.8"/>`;
    } else if (!['home', 'baori', 'brahma', 'portal'].includes(env)) {
      out += `<circle cx="322" cy="52" r="34" fill="${pal.moon}" opacity="0.14"/>`;
      out += `<circle cx="322" cy="52" r="18" fill="${pal.moon}" opacity="0.88"/>`;
      if (env === 'jinn') {
        out += `<circle cx="328" cy="48" r="15" fill="${pal.sky1}"/>`; // Crescent moon
      }
    }

    // Realm-specific architecture & landmarks
    switch (env) {
      case 'home':
        // Warm Gujarati dining courtyard interior
        out += `<rect x="0" y="0" width="400" height="215" fill="#3a2320"/>`;
        out += `<path d="M0 0 H400 V40 Q200 72 0 40 Z" fill="#241315"/>`;
        // Carved wooden pillars & archway
        out += `<rect x="26" y="34" width="22" height="190" fill="#221210" stroke="#613726" stroke-width="1.5"/>`;
        out += `<rect x="352" y="34" width="22" height="190" fill="#221210" stroke="#613726" stroke-width="1.5"/>`;
        out += `<path d="M48 80 Q200 18 352 80 L352 62 Q200 2 48 62 Z" fill="#5a3222"/>`;
        // Hanging brass lantern
        out += `<line x1="200" y1="22" x2="200" y2="62" stroke="#180e0a" stroke-width="2"/>`;
        out += `<circle cx="200" cy="74" r="34" fill="#ffba49" opacity="0.22"/>`;
        out += `<polygon points="190,62 210,62 214,82 186,82" fill="#ffe18c" stroke="#422211" stroke-width="1.5"/>`;
        // Open night window showing distant trees
        out += `<rect x="132" y="88" width="136" height="84" rx="4" fill="#101833" stroke="#5e3727" stroke-width="4"/>`;
        out += `<path d="M132 162 Q175 130 220 155 Q245 128 268 158 V172 H132 Z" fill="#0c0f1e"/>`;
        // Floor & low wooden table / mat
        out += `<rect x="0" y="212" width="400" height="88" fill="#4f3326"/>`;
        out += `<line x1="0" y1="212" x2="400" y2="212" stroke="#1c0e09" stroke-width="2"/>`;
        out += `<rect x="64" y="220" width="272" height="18" rx="3" fill="#2f1a12" stroke="#7d4a31" stroke-width="1.5"/>`;
        break;

      case 'village':
        // Distant houses, flat roofs, domes & palm trees
        for (let i = 0; i < 6; i++) {
          const hx = 10 + i * 68;
          const hh = 52 + Math.floor(rand() * 34);
          out += `<rect x="${hx}" y="${210 - hh}" width="60" height="${hh}" fill="#171426" stroke="#0d0b17" stroke-width="1.2"/>`;
          if (rand() > 0.35) {
            out += `<rect x="${hx + 16}" y="${210 - hh + 14}" width="12" height="15" fill="${pal.accent}" opacity="0.72"/>`;
            out += `<rect x="${hx + 34}" y="${210 - hh + 14}" width="12" height="15" fill="${pal.accent}" opacity="0.45"/>`;
          }
        }
        // Temple spire + village lantern string
        out += `<path d="M180 148 L194 96 L208 148 Z" fill="#120f1c"/>`;
        out += `<path d="M14 108 Q200 146 386 108" fill="none" stroke="#0c0912" stroke-width="1.4"/>`;
        for (let i = 1; i < 9; i++) {
          const lx = 24 + i * 40;
          const ly = 110 + Math.sin((i / 9) * Math.PI) * 20;
          out += `<circle cx="${lx}" cy="${ly}" r="11" fill="${pal.accent}" opacity="0.22"/>`;
          out += `<circle cx="${lx}" cy="${ly}" r="3.5" fill="#ffe79e"/>`;
        }
        out += `<rect x="0" y="210" width="400" height="90" fill="${pal.ground}"/>`;
        out += `<path d="M140 210 L60 300 H340 L260 210 Z" fill="${pal.ground2}"/>`;
        break;

      case 'shamshan':
        // Burning pyres, smoky hills, iron gate
        out += `<path d="M0 190 Q90 148 180 182 Q290 132 400 178 V300 H0 Z" fill="#14111a"/>`;
        // Distant pyre glow
        for (const px of [92, 305]) {
          out += `<circle cx="${px}" cy="196" r="38" fill="#ff6b35" opacity="0.22"/>`;
          out += `<path d="M${px - 18} 208 L${px - 6} 182 L${px} 195 L${px + 7} 176 L${px + 18} 208 Z" fill="#ff7b29" opacity="0.88"/>`;
          out += `<path d="M${px - 10} 208 Q${px} 188 ${px + 10} 208 Z" fill="#ffe082"/>`;
        }
        // Crooked trees
        out += `<path d="M35 215 Q42 155 24 115 M40 165 Q68 148 80 128 M36 150 Q14 140 4 125" stroke="#0d0a12" stroke-width="6" fill="none" stroke-linecap="round"/>`;
        out += `<rect x="0" y="208" width="400" height="92" fill="${pal.ground}"/>`;
        // Swirling mist
        out += `<ellipse cx="140" cy="214" rx="140" ry="18" fill="${pal.fog}" opacity="0.22"/>`;
        out += `<ellipse cx="290" cy="222" rx="120" ry="14" fill="${pal.accent2}" opacity="0.1"/>`;
        break;

      case 'haveli':
        // Haunted Gujarati haveli silhouette + HUGE ancient Peepal tree breaking through courtyard!
        out += `<path d="M38 220 V98 L72 72 H328 L362 98 V220 Z" fill="#12101a" stroke="#2d2638" stroke-width="2"/>`;
        // Haveli domes & jharokha balconies
        out += `<path d="M54 88 Q74 44 94 88 Z" fill="#191624"/>`;
        out += `<path d="M306 88 Q326 44 346 88 Z" fill="#191624"/>`;
        out += `<path d="M150 220 V142 Q200 100 250 142 V220 Z" fill="#06040a" stroke="#4f405c" stroke-width="2.5"/>`;
        // Broken upper windows
        for (const wx of [76, 112, 266, 302]) {
          out += `<rect x="${wx}" y="114" width="20" height="32" rx="10" fill="#070812" stroke="#3c344a" stroke-width="1.5"/>`;
          if (wx === 266) out += `<rect x="${wx + 4}" y="122" width="12" height="16" rx="5" fill="${pal.accent2}" opacity="0.35"/>`;
        }
        // Giant Peepal Tree wrapping through courtyard & roof
        out += `<path d="M192 145 Q186 92 200 45 Q214 92 208 145 Z" fill="#0f0b14"/>`;
        out += `<path d="M196 105 Q138 78 96 92 M204 98 Q265 68 312 88 M200 72 Q162 28 118 42 M200 68 Q242 26 286 44" stroke="#0f0b14" stroke-width="8" fill="none" stroke-linecap="round"/>`;
        out += `<circle cx="155" cy="48" r="34" fill="#111d24" opacity="0.92"/>`;
        out += `<circle cx="248" cy="46" r="36" fill="#111d24" opacity="0.92"/>`;
        out += `<circle cx="200" cy="30" r="38" fill="#15242b" opacity="0.95"/>`;
        // Glowing stone portal doorway under Peepal
        out += `<path d="M174 220 V168 Q200 144 226 168 V220 Z" fill="#080c18" stroke="${pal.accent2}" stroke-width="2" opacity="0.9"/>`;
        out += `<path d="M180 220 V172 Q200 152 220 172 V220 Z" fill="${pal.accent2}" opacity="0.22"/>`;
        out += `<rect x="0" y="218" width="400" height="82" fill="${pal.ground}"/>`;
        out += `<path d="M140 218 L80 300 H320 L260 218 Z" fill="${pal.ground2}"/>`;
        break;

      case 'portal':
        // Swirling inter-dimensional stone doorway vortex
        for (let r = 155; r > 15; r -= 20) {
          out += `<ellipse cx="200" cy="148" rx="${r}" ry="${r * 0.85}" fill="none" stroke="${r % 40 === 15 ? pal.accent2 : pal.accent}" stroke-width="${r < 60 ? 3 : 1.8}" opacity="${(1 - r / 180).toFixed(2)}"/>`;
        }
        out += `<circle cx="200" cy="148" r="46" fill="${pal.accent}" opacity="0.25"/>`;
        out += `<path d="M0 242 H400 V300 H0 Z" fill="${pal.ground}"/>`;
        break;

      case 'pretlok':
        // Bustling parallel supernatural village market!
        out += `<path d="M0 210 H400 V300 H0 Z" fill="${pal.ground}"/>`;
        out += `<path d="M110 210 L10 300 H390 L290 210 Z" fill="${pal.ground2}"/>`;
        // Slanted rooftops, stalls, colorful awnings
        for (let i = 0; i < 5; i++) {
          const sx = 6 + i * 80;
          const sh = 74 + (i % 2) * 26;
          out += `<rect x="${sx}" y="${210 - sh}" width="72" height="${sh}" fill="#231433" stroke="#11091a" stroke-width="1.5"/>`;
          // Awning
          out += `<polygon points="${sx - 4},${210 - 36} ${sx + 76},${210 - 36} ${sx + 80},${210 - 20} ${sx - 8},${210 - 20}" fill="${i % 2 ? '#8f2d56' : '#2f7f7d'}"/>`;
          // Glowing lanterns
          out += `<circle cx="${sx + 36}" cy="${210 - 12}" r="14" fill="${pal.accent}" opacity="0.26"/>`;
          out += `<ellipse cx="${sx + 36}" cy="${210 - 12}" rx="4.5" ry="6.5" fill="${pal.accent}"/>`;
          // Windows
          out += `<rect x="${sx + 16}" y="${210 - sh + 16}" width="14" height="16" fill="${pal.accent}" opacity="0.58"/>`;
          out += `<rect x="${sx + 42}" y="${210 - sh + 16}" width="14" height="16" fill="${pal.accent2}" opacity="0.45"/>`;
        }
        // Overhead garland of glowing spirit-diyas
        out += `<path d="M0 78 Q200 132 400 78" fill="none" stroke="#11081c" stroke-width="1.5"/>`;
        for (let i = 1; i < 10; i++) {
          const gx = i * 40;
          const gy = 80 + Math.sin((i / 10) * Math.PI) * 26;
          out += `<circle cx="${gx}" cy="${gy}" r="3.2" fill="${i % 2 ? pal.accent : pal.accent2}"/>`;
        }
        break;

      case 'baori':
        // Iconic geometric Gujarati stepwell (Vav / Baori)!
        out += `<rect x="0" y="0" width="400" height="300" fill="${pal.sky1}"/>`;
        for (let i = 0; i < 6; i++) {
          const y = 34 + i * 32;
          const inset = i * 24;
          out += `<polygon points="${inset},${y} ${400 - inset},${y} ${386 - inset},${y + 32} ${inset + 14},${y + 32}" fill="${i % 2 ? '#1a2f40' : '#132433'}" stroke="#0b151e" stroke-width="1.5"/>`;
          // Zig-zag symmetrical stairs!
          for (let s = inset + 26; s < 370 - inset; s += 46) {
            out += `<path d="M${s} ${y + 32} L${s + 16} ${y + 8} L${s + 32} ${y + 32}" fill="none" stroke="#2c495e" stroke-width="2"/>`;
          }
        }
        // Shimmering underground pool at bottom
        out += `<rect x="115" y="218" width="170" height="58" fill="#0d3c47" opacity="0.9"/>`;
        out += `<line x1="128" y1="234" x2="272" y2="234" stroke="${pal.accent2}" stroke-width="1.2" opacity="0.5"/>`;
        out += `<rect x="0" y="215" width="400" height="85" fill="${pal.ground}" opacity="0.45"/>`;
        break;

      case 'chudail':
        // Crimson lantern village, crooked bridal arches, blue flame oil lamps
        out += `<rect x="0" y="208" width="400" height="92" fill="${pal.ground}"/>`;
        for (let i = 0; i < 6; i++) {
          const cx = i * 68;
          const ch = 66 + (i % 3) * 20;
          out += `<path d="M${cx} 208 V${208 - ch} L${cx + 34} ${188 - ch} L${cx + 68} ${208 - ch} V208 Z" fill="#2b0c19" stroke="#13050b" stroke-width="1.5"/>`;
          out += `<rect x="${cx + 22}" y="${208 - ch + 20}" width="18" height="22" rx="9" fill="${pal.accent}" opacity="0.42"/>`;
        }
        // Floating crimson & blue lanterns
        for (const [lx, ly, col] of [[48, 86, '#ff3b6b'], [134, 114, '#7de2ff'], [266, 102, '#ff3b6b'], [352, 82, '#7de2ff']]) {
          out += `<line x1="${lx}" y1="0" x2="${lx}" y2="${ly}" stroke="#1a060e" stroke-width="1.2"/>`;
          out += `<circle cx="${lx}" cy="${ly + 10}" r="24" fill="${col}" opacity="0.22"/>`;
          out += `<ellipse cx="${lx}" cy="${ly + 10}" rx="8" ry="11" fill="${col}" opacity="0.88"/>`;
          out += `<ellipse cx="${lx}" cy="${ly + 10}" rx="4" ry="6" fill="#fff" opacity="0.72"/>`;
        }
        // Marigold/flower cart on road edge
        out += `<path d="M92 208 L10 300 H390 L308 208 Z" fill="${pal.ground2}"/>`;
        break;

      case 'pishach':
        // Ash storms, bone-chime poles, green-blue pyre fires
        out += `<path d="M0 198 Q100 144 210 184 Q300 138 400 178 V300 H0 Z" fill="#18211f"/>`;
        for (const px of [58, 198, 342]) {
          out += `<line x1="${px}" y1="210" x2="${px}" y2="112" stroke="#0c100f" stroke-width="5"/>`;
          out += `<line x1="${px - 18}" y1="128" x2="${px + 18}" y2="128" stroke="#c8c5b6" stroke-width="2.5"/>`;
          out += `<circle cx="${px - 14}" cy="138" r="3" fill="#e4e2d5"/>`;
          out += `<circle cx="${px + 14}" cy="138" r="3" fill="#e4e2d5"/>`;
        }
        // Eerie emerald pyre flames
        for (const fx of [118, 276]) {
          out += `<circle cx="${fx}" cy="202" r="34" fill="${pal.accent}" opacity="0.2"/>`;
          out += `<path d="M${fx - 18} 214 L${fx - 5} 178 L${fx + 2} 194 L${fx + 10} 170 L${fx + 18} 214 Z" fill="${pal.accent}" opacity="0.75"/>`;
          out += `<path d="M${fx - 8} 214 Q${fx} 192 ${fx + 8} 214 Z" fill="#eaffef"/>`;
        }
        out += `<rect x="0" y="212" width="400" height="88" fill="${pal.ground}"/>`;
        // Ash specks
        for (let i = 0; i < 24; i++) {
          out += `<circle cx="${(rand() * 400).toFixed(1)}" cy="${(rand() * 280).toFixed(1)}" r="${(0.8 + rand() * 1.4).toFixed(1)}" fill="#cbd6d0" opacity="0.45"/>`;
        }
        break;

      case 'yakshini':
        // Lush moonlit banyan & kadamba forest, fireflies, lotus river
        for (const tx of [24, 92, 308, 376]) {
          out += `<rect x="${tx - 11}" y="0" width="22" height="230" fill="#071612"/>`;
          // Hanging aerial banyan roots
          out += `<line x1="${tx + 12}" y1="0" x2="${tx + 16}" y2="178" stroke="#0d2922" stroke-width="2.5"/>`;
          out += `<line x1="${tx - 14}" y1="0" x2="${tx - 18}" y2="162" stroke="#0d2922" stroke-width="2"/>`;
        }
        // Flowing canopy
        out += `<ellipse cx="80" cy="18" rx="110" ry="44" fill="#0d2e25"/>`;
        out += `<ellipse cx="320" cy="16" rx="118" ry="48" fill="#0d2e25"/>`;
        out += `<ellipse cx="200" cy="10" rx="100" ry="38" fill="#133d32"/>`;
        // River / forest floor
        out += `<rect x="0" y="206" width="400" height="94" fill="#0c211c"/>`;
        out += `<path d="M120 206 Q200 240 60 300 H260 Q280 240 245 206 Z" fill="#123a42" opacity="0.8"/>`;
        // Fireflies + glowing lotus petals
        for (let i = 0; i < 20; i++) {
          const fx = (rand() * 400).toFixed(1);
          const fy = (40 + rand() * 200).toFixed(1);
          const col = i % 3 === 0 ? pal.accent2 : pal.accent;
          out += `<circle cx="${fx}" cy="${fy}" r="5" fill="${col}" opacity="0.22"/>`;
          out += `<circle cx="${fx}" cy="${fy}" r="1.7" fill="${col}"/>`;
        }
        break;

      case 'jinn':
        // Brass domes, sandstone arches, floating amber lamps & geometry!
        out += `<path d="M0 198 H400 V300 H0 Z" fill="${pal.ground}"/>`;
        // Grand palace skyline
        out += `<path d="M70 198 V126 Q135 58 200 126 Q265 58 330 126 V198 Z" fill="#2b2029" stroke="${pal.accent}" stroke-width="1.2"/>`;
        out += `<path d="M150 132 Q200 32 250 132 Z" fill="#3a2a24" stroke="${pal.accent}" stroke-width="1.6"/>`;
        out += `<line x1="200" y1="30" x2="200" y2="54" stroke="${pal.accent}" stroke-width="2.5"/>`;
        // Minarets
        for (const mx of [44, 344]) {
          out += `<rect x="${mx}" y="54" width="14" height="148" fill="#261c22" stroke="${pal.accent}" stroke-width="1"/>`;
          out += `<path d="M${mx - 3} 54 Q${mx + 7} 32 ${mx + 17} 54 Z" fill="${pal.accent}"/>`;
        }
        // Central glowing arch
        out += `<path d="M168 202 V146 Q200 112 232 146 V202 Z" fill="#102042" stroke="${pal.accent2}" stroke-width="2"/>`;
        // Floating brass oil lamps
        for (const [lx, ly] of [[96, 86], [148, 62], [254, 62], [306, 90]]) {
          out += `<circle cx="${lx}" cy="${ly}" r="18" fill="${pal.accent}" opacity="0.24"/>`;
          out += `<ellipse cx="${lx}" cy="${ly}" rx="7" ry="4" fill="${pal.accent}"/>`;
          out += `<path d="M${lx - 2} ${ly - 4} Q${lx} ${ly - 14} ${lx + 2} ${ly - 4} Z" fill="${pal.accent2}"/>`;
        }
        // Geometric floor mosaic
        out += `<path d="M60 202 L0 300 H400 L340 202 Z" fill="${pal.ground2}"/>`;
        out += `<polygon points="150,248 200,222 250,248 200,276" fill="none" stroke="${pal.accent}" stroke-width="1.5" opacity="0.6"/>`;
        break;

      case 'brahma':
        // Towering ancient stepwell library + floating palm-leaf manuscripts!
        out += `<rect x="0" y="0" width="400" height="300" fill="${pal.sky1}"/>`;
        // Shelves & pillars left/right
        for (const bx of [0, 326]) {
          out += `<rect x="${bx}" y="0" width="74" height="236" fill="#211610" stroke="#0f0906" stroke-width="2"/>`;
          for (let y = 26; y < 220; y += 28) {
            out += `<line x1="${bx + 6}" y1="${y}" x2="${bx + 68}" y2="${y}" stroke="#593c28" stroke-width="2"/>`;
            out += `<rect x="${bx + 10}" y="${y - 12}" width="22" height="10" fill="#7d5332"/>`;
            out += `<rect x="${bx + 36}" y="${y - 14}" width="26" height="12" fill="#4f321e"/>`;
          }
        }
        // Central arched window shaft of pale ink-blue light
        out += `<polygon points="145,0 255,0 295,230 105,230" fill="${pal.accent2}" opacity="0.08"/>`;
        // Floating palm-leaf scrolls (taad-patra)
        for (let i = 0; i < 8; i++) {
          const sx = 95 + rand() * 205;
          const sy = 38 + rand() * 145;
          const rot = Math.floor(-24 + rand() * 48);
          out += `<g transform="translate(${sx.toFixed(1)},${sy.toFixed(1)}) rotate(${rot})">
            <rect x="-18" y="-5" width="36" height="10" rx="2" fill="#f0d9a3" stroke="#593a1a" stroke-width="1"/>
            <line x1="-12" y1="-1" x2="12" y2="-1" stroke="#63401f" stroke-width="0.9"/>
            <line x1="-10" y1="2" x2="8" y2="2" stroke="#63401f" stroke-width="0.9"/>
          </g>`;
        }
        out += `<rect x="0" y="220" width="400" height="80" fill="${pal.ground}"/>`;
        break;

      case 'khavis':
        // Jagged obsidian mountain peaks, rope bridge with hanging bells, lightning!
        out += `<polygon points="0,235 64,96 138,186 210,68 292,174 352,82 400,210 400,300 0,300" fill="#141a26" stroke="#2d3b54" stroke-width="1.5"/>`;
        // Snow/frost edges
        out += `<polyline points="64,96 76,120 56,124" fill="#d9eeff" opacity="0.5"/>`;
        out += `<polyline points="210,68 228,100 198,96" fill="#d9eeff" opacity="0.5"/>`;
        // Faint distant lightning fork
        out += `<polyline points="282,12 268,54 286,58 264,108" fill="none" stroke="${pal.accent}" stroke-width="1.8" opacity="0.55"/>`;
        // Hanging bell bridge across chasm
        out += `<path d="M0 196 Q200 226 400 196" fill="none" stroke="#4d5a70" stroke-width="4"/>`;
        out += `<path d="M0 218 Q200 248 400 218" fill="none" stroke="#2b3342" stroke-width="6"/>`;
        for (let b = 45; b < 370; b += 58) {
          const by = 202 + Math.sin((b / 400) * Math.PI) * 16;
          out += `<polygon points="${b - 4},${by} ${b + 4},${by} ${b + 6},${by + 11} ${b - 6},${by + 11}" fill="#d49b4b"/>`;
        }
        out += `<rect x="0" y="216" width="400" height="84" fill="${pal.ground}" opacity="0.9"/>`;
        break;

      case 'betaal':
        // Upside-down floating banyan citadel over a violet abyss & sunrise rim!
        out += `<ellipse cx="200" cy="236" rx="220" ry="60" fill="${pal.accent2}" opacity="0.22"/>`;
        // Upside-down hanging island + banyan roots dripping down
        out += `<path d="M76 0 H324 Q310 56 266 64 Q236 112 200 94 Q164 114 134 62 Q90 52 76 0 Z" fill="#120921" stroke="${pal.accent}" stroke-width="1.5"/>`;
        for (let r = 112; r < 298; r += 26) {
          out += `<path d="M${r} 48 Q${r + (rand() - 0.5) * 20} 110 ${r + (rand() - 0.5) * 16} ${128 + rand() * 38}" fill="none" stroke="#2d1742" stroke-width="3.5"/>`;
        }
        // Floating stone bridge to dawn gate
        out += `<rect x="0" y="216" width="400" height="84" fill="${pal.ground}"/>`;
        out += `<path d="M128 216 V136 Q200 92 272 136 V216 Z" fill="#120b24" stroke="${pal.accent}" stroke-width="2.5"/>`;
        out += `<path d="M144 216 V144 Q200 108 256 144 V216 Z" fill="${pal.accent}" opacity="0.22"/>`;
        break;

      case 'dawn':
        // Radiant Sunrise Gateway!
        for (let i = 0; i < 12; i++) {
          const ang = (-165 + i * 15) * (Math.PI / 180);
          const x2 = 200 + Math.cos(ang) * 260;
          const y2 = 175 + Math.sin(ang) * 260;
          out += `<line x1="200" y1="175" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${pal.accent}" stroke-width="12" opacity="0.09"/>`;
        }
        // Massive ancient stone gateway with Sanskrit-styled geometric frame
        out += `<path d="M124 226 V108 Q200 54 276 108 V226 Z" fill="none" stroke="#2c1621" stroke-width="16"/>`;
        out += `<path d="M134 226 V112 Q200 66 266 112 V226 Z" fill="${pal.accent}" opacity="0.34" stroke="${pal.accent}" stroke-width="2"/>`;
        out += `<rect x="0" y="218" width="400" height="82" fill="${pal.ground}"/>`;
        out += `<path d="M134 218 L60 300 H340 L266 218 Z" fill="${pal.accent}" opacity="0.2"/>`;
        break;

      case 'twist':
        // Cracked reality crimson-black shock backdrop + speed rays!
        for (let i = 0; i < 18; i++) {
          const ang = (i * 20) * (Math.PI / 180);
          const x2 = 200 + Math.cos(ang) * 260;
          const y2 = 145 + Math.sin(ang) * 240;
          out += `<line x1="200" y1="145" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${i % 2 ? pal.accent : pal.accent2}" stroke-width="${i % 3 === 0 ? 5 : 2}" opacity="0.24"/>`;
        }
        out += `<path d="M0 220 H400 V300 H0 Z" fill="#12060f"/>`;
        break;

      case 'morning':
        // Peaceful golden morning in Gujarat village!
        out += `<path d="M0 198 Q120 162 240 194 Q320 168 400 192 V300 H0 Z" fill="#5e7d52" opacity="0.55"/>`;
        out += `<path d="M40 214 V120 L74 96 H326 L360 120 V214 Z" fill="#b08c69" stroke="#5e4331" stroke-width="2"/>`;
        out += `<path d="M150 214 V142 Q200 108 250 142 V214 Z" fill="#4f3528"/>`;
        out += `<rect x="0" y="212" width="400" height="88" fill="${pal.ground}"/>`;
        break;
    }

    // Center atmospheric glow & subtle dark vignette
    if (!opts?.noGlow) out += `<rect width="${W}" height="${H}" fill="url(#${idPfx}glow)"/>`;
    out += `<rect width="${W}" height="${H}" fill="url(#${idPfx}vig)"/>`;

    // Speed lines for high-energy action panels!
    if (opts?.fx === 'speed') {
      for (let i = 0; i < 20; i++) {
        const ang = (i * 18 + rand() * 8) * (Math.PI / 180);
        const r1 = 80 + rand() * 25;
        out += `<line x1="${(200 + Math.cos(ang) * r1).toFixed(1)}" y1="${(145 + Math.sin(ang) * r1 * 0.72).toFixed(1)}" x2="${(200 + Math.cos(ang) * 260).toFixed(1)}" y2="${(145 + Math.sin(ang) * 210).toFixed(1)}" stroke="#fff" stroke-width="${(0.8 + rand() * 1.4).toFixed(1)}" opacity="0.35"/>`;
      }
    } else if (opts?.fx === 'rain') {
      for (let i = 0; i < 38; i++) {
        const rx = rand() * 420;
        const ry = rand() * 300;
        out += `<line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${(rx - 14).toFixed(1)}" y2="${(ry + 28).toFixed(1)}" stroke="#a8d4ff" stroke-width="1" opacity="0.35"/>`;
      }
    }
    return out;
  }

  // ---------- Expressive Character Vector Rigs ----------
  const CHAR_SPECS = {
    roman: { skin: '#b8845d', hair: '#1d1616', top: '#d95d2b', top2: '#f5ead6', bottom: '#23324a', shoe: '#d94832', gender: 'm', style: 'roman' },
    nancy: { skin: '#c6936c', hair: '#1c1518', top: '#e2ab2d', top2: '#1f3654', bottom: '#23283d', shoe: '#38b2ac', gender: 'f', style: 'nancy' },
    harry: { skin: '#d7ad8c', hair: '#2a1d19', top: '#3c85c4', top2: '#f4f7fb', bottom: '#2f3445', shoe: '#e85d5d', gender: 'm', style: 'harry' },
    rashmika: { skin: '#d29f78', hair: '#1e1418', top: '#d46a8c', top2: '#f7dce5', bottom: '#3f2238', shoe: '#f0b865', gender: 'f', style: 'rashmika' },
    kabir: { skin: '#c89c78', hair: '#18181c', top: '#1f5e4d', top2: '#2d3138', bottom: '#1e2129', shoe: '#566370', gender: 'm', style: 'kabir' },
    'kabir-evil': { skin: '#897a8f', hair: '#0c0810', top: '#1b3832', top2: '#160c1f', bottom: '#120f17', shoe: '#3b0b1a', gender: 'm', style: 'kabir-evil' },
    dadi: { skin: '#b58462', hair: '#d9d6cf', top: '#7f1d32', top2: '#e8b95b', bottom: '#5e1424', shoe: '#5c3c28', gender: 'f', style: 'dadi' },
    vetaal: { skin: '#8ab0a8', hair: '#f0ece1', top: '#3a2b5c', top2: '#d4af37', bottom: '#261b3d', shoe: '#47362b', gender: 'm', style: 'vetaal' },
    chudail: { skin: '#cfe2ea', hair: '#0e0b12', top: '#9c1738', top2: '#f5b942', bottom: '#660e26', shoe: '#cfe2ea', gender: 'f', style: 'chudail' },
    pishach: { skin: '#4f6359', hair: '#17211d', top: '#1f2b26', top2: '#5cff8d', bottom: '#141c19', shoe: '#2c3832', gender: 'm', style: 'pishach' },
    yakshini: { skin: '#e8d0c8', hair: '#141024', top: '#1f7a68', top2: '#ff8ec4', bottom: '#124a40', shoe: '#ffe66d', gender: 'f', style: 'yakshini' },
    jinn: { skin: '#36c9c0', hair: '#11192e', top: '#203166', top2: '#f7b731', bottom: '#1a274d', shoe: '#f7b731', gender: 'm', style: 'jinn' },
    brahma: { skin: '#9b96a8', hair: '#e8e2d2', top: '#593320', top2: '#f2c14e', bottom: '#382014', shoe: '#593320', gender: 'm', style: 'brahma' },
    khavis: { skin: '#545b70', hair: '#161b26', top: '#3a232b', top2: '#e04f3e', bottom: '#232836', shoe: '#161a24', gender: 'm', style: 'khavis' },
    betaal: { skin: '#b3b8d9', hair: '#f0e9d8', top: '#3b1e54', top2: '#ffd166', bottom: '#241236', shoe: '#ffd166', gender: 'm', style: 'betaal' },
    vendor: { skin: '#b59ba8', hair: '#2e262e', top: '#4e3b5c', top2: '#f5be58', bottom: '#2f263b', shoe: '#d99e70', gender: 'm', style: 'vendor' },
    headless: { skin: '#9e97ad', hair: '#e0dcd2', top: '#c9c2b2', top2: '#7c5338', bottom: '#594233', shoe: '#402c20', gender: 'm', style: 'headless' },
    kid: { skin: '#c7dfe6', hair: '#15151f', top: '#4fd1c5', top2: '#ffe066', bottom: '#2a364d', shoe: '#ff6b6b', gender: 'f', style: 'kid' }
  };

  function drawFace(expr, spec, cx, cy) {
    let f = '';
    const isEvil = spec.style === 'kabir-evil' || spec.style === 'pishach' || spec.style === 'chudail';
    const eyeCol = spec.style === 'kabir-evil' ? '#ff385c'
      : spec.style === 'pishach' ? '#5cff8d'
      : spec.style === 'jinn' ? '#ffe66d'
      : spec.style === 'vetaal' || spec.style === 'betaal' ? '#ffe48f'
      : '#17111a';

    // Eyebrows
    if (['scared', 'terrified', 'scream', 'shock'].includes(expr)) {
      f += `<path d="M${cx - 10} ${cy - 7} Q${cx - 6} ${cy - 11} ${cx - 2} ${cy - 8}" stroke="#17111a" stroke-width="1.5" fill="none"/>`;
      f += `<path d="M${cx + 2} ${cy - 8} Q${cx + 6} ${cy - 11} ${cx + 10} ${cy - 7}" stroke="#17111a" stroke-width="1.5" fill="none"/>`;
    } else if (['angry', 'determined', 'evil'].includes(expr) || isEvil) {
      f += `<line x1="${cx - 10}" y1="${cy - 8}" x2="${cx - 2}" y2="${cy - 5}" stroke="#17111a" stroke-width="1.8" stroke-linecap="round"/>`;
      f += `<line x1="${cx + 10}" y1="${cy - 8}" x2="${cx + 2}" y2="${cy - 5}" stroke="#17111a" stroke-width="1.8" stroke-linecap="round"/>`;
    } else if (expr === 'skeptical') {
      f += `<line x1="${cx - 10}" y1="${cy - 6}" x2="${cx - 3}" y2="${cy - 6}" stroke="#17111a" stroke-width="1.5"/>`;
      f += `<path d="M${cx + 2} ${cy - 7} Q${cx + 6} ${cy - 10} ${cx + 10} ${cy - 6}" stroke="#17111a" stroke-width="1.5" fill="none"/>`;
    } else {
      f += `<line x1="${cx - 9}" y1="${cy - 6}" x2="${cx - 3}" y2="${cy - 6}" stroke="#17111a" stroke-width="1.3"/>`;
      f += `<line x1="${cx + 3}" y1="${cy - 6}" x2="${cx + 9}" y2="${cy - 6}" stroke="#17111a" stroke-width="1.3"/>`;
    }

    // Eyes
    if (['shock', 'terrified', 'scream', 'scared'].includes(expr)) {
      f += `<circle cx="${cx - 5.5}" cy="${cy - 1.5}" r="3.4" fill="#fff" stroke="#17111a" stroke-width="1"/>`;
      f += `<circle cx="${cx + 5.5}" cy="${cy - 1.5}" r="3.4" fill="#fff" stroke="#17111a" stroke-width="1"/>`;
      f += `<circle cx="${cx - 5.5}" cy="${cy - 1.5}" r="1.3" fill="${eyeCol}"/>`;
      f += `<circle cx="${cx + 5.5}" cy="${cy - 1.5}" r="1.3" fill="${eyeCol}"/>`;
    } else if (spec.style === 'kabir-evil' || spec.style === 'pishach' || spec.style === 'jinn') {
      f += `<ellipse cx="${cx - 5.5}" cy="${cy - 1.5}" rx="3.2" ry="2.2" fill="${eyeCol}"/>`;
      f += `<ellipse cx="${cx + 5.5}" cy="${cy - 1.5}" rx="3.2" ry="2.2" fill="${eyeCol}"/>`;
    } else if (expr === 'happy' || expr === 'laugh') {
      f += `<path d="M${cx - 8} ${cy - 1} Q${cx - 5.5} ${cy - 4.5} ${cx - 3} ${cy - 1}" stroke="#17111a" stroke-width="1.8" fill="none"/>`;
      f += `<path d="M${cx + 3} ${cy - 1} Q${cx + 5.5} ${cy - 4.5} ${cx + 8} ${cy - 1}" stroke="#17111a" stroke-width="1.8" fill="none"/>`;
    } else {
      f += `<ellipse cx="${cx - 5.5}" cy="${cy - 1.5}" rx="2.1" ry="2.4" fill="${eyeCol}"/>`;
      f += `<ellipse cx="${cx + 5.5}" cy="${cy - 1.5}" rx="2.1" ry="2.4" fill="${eyeCol}"/>`;
      if (spec.gender === 'f') {
        // Subtle cute eyelashes & highlight for Nancy/Rashmika
        f += `<circle cx="${cx - 4.8}" cy="${cy - 2.3}" r="0.8" fill="#fff"/>`;
        f += `<circle cx="${cx + 6.2}" cy="${cy - 2.3}" r="0.8" fill="#fff"/>`;
      }
    }

    // Blush for Rashmika or Harry blushing
    if (spec.style === 'rashmika' || expr === 'blush') {
      f += `<ellipse cx="${cx - 9}" cy="${cy + 3}" rx="3" ry="1.6" fill="#ff6b8b" opacity="0.45"/>`;
      f += `<ellipse cx="${cx + 9}" cy="${cy + 3}" rx="3" ry="1.6" fill="#ff6b8b" opacity="0.45"/>`;
    }

    // Nancy's iconic logical round glasses!
    if (spec.style === 'nancy') {
      f += `<circle cx="${cx - 5.5}" cy="${cy - 1.5}" r="5.2" fill="rgba(255,255,255,0.14)" stroke="#1a1420" stroke-width="1.3"/>`;
      f += `<circle cx="${cx + 5.5}" cy="${cy - 1.5}" r="5.2" fill="rgba(255,255,255,0.14)" stroke="#1a1420" stroke-width="1.3"/>`;
      f += `<line x1="${cx - 0.3}" y1="${cy - 1.5}" x2="${cx + 0.3}" y2="${cy - 1.5}" stroke="#1a1420" stroke-width="1.3"/>`;
    }

    // Sweat drop on scared Harry!
    if (['scared', 'terrified', 'dizzy'].includes(expr)) {
      f += `<path d="M${cx + 12} ${cy - 7} Q${cx + 15} ${cy - 2} ${cx + 12} ${cy - 1} Q${cx + 9} ${cy - 2} ${cx + 12} ${cy - 7} Z" fill="#7ce8ff"/>`;
    }

    // Mouths
    if (expr === 'scream' || expr === 'terrified') {
      f += `<ellipse cx="${cx}" cy="${cy + 8}" rx="4.5" ry="5.5" fill="#420a14" stroke="#17111a" stroke-width="1.2"/>`;
      f += `<rect x="${cx - 3}" y="${cy + 4}" width="6" height="2" fill="#fff"/>`;
    } else if (expr === 'evil' || spec.style === 'kabir-evil') {
      f += `<path d="M${cx - 9} ${cy + 5} Q${cx} ${cy + 14} ${cx + 9} ${cy + 4}" fill="#fff" stroke="#17111a" stroke-width="1.5"/>`;
      f += `<line x1="${cx - 8}" y1="${cy + 7}" x2="${cx + 8}" y2="${cy + 7}" stroke="#17111a" stroke-width="0.9"/>`;
    } else if (expr === 'grin' || expr === 'laugh' || expr === 'happy') {
      f += `<path d="M${cx - 6} ${cy + 5.5} Q${cx} ${cy + 11.5} ${cx + 6} ${cy + 5.5} Z" fill="#fff" stroke="#17111a" stroke-width="1.2"/>`;
    } else if (expr === 'smirk') {
      f += `<path d="M${cx - 3} ${cy + 7} Q${cx + 3} ${cy + 9} ${cx + 7} ${cy + 4.5}" stroke="#17111a" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    } else if (expr === 'shock') {
      f += `<circle cx="${cx}" cy="${cy + 7.5}" r="3.2" fill="#3a0d16"/>`;
    } else if (expr === 'scared' || expr === 'sad' || expr === 'whisper') {
      f += `<path d="M${cx - 5} ${cy + 8.5} Q${cx} ${cy + 5} ${cx + 5} ${cy + 8.5}" stroke="#17111a" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    } else if (expr === 'skeptical') {
      f += `<line x1="${cx - 4.5}" y1="${cy + 7.5}" x2="${cx + 4.5}" y2="${cy + 6.5}" stroke="#17111a" stroke-width="1.6" stroke-linecap="round"/>`;
    } else {
      f += `<path d="M${cx - 4.5} ${cy + 6.5} Q${cx} ${cy + 9.5} ${cx + 4.5} ${cy + 6.5}" stroke="#17111a" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
    }
    return f;
  }

  function drawHairAndHeadgear(spec) {
    let h = '';
    const hc = spec.hair;
    switch (spec.style) {
      case 'roman':
        h += `<path d="M-16 -4 Q-18 -23 0 -22 Q18 -23 16 -4 Q12 -14 2 -11 Q-3 -17 -10 -12 Z" fill="${hc}"/>`;
        h += `<path d="M-8 -16 Q-2 -27 8 -20" stroke="${hc}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
        break;
      case 'nancy':
        // Ponytail with teal hairband!
        h += `<path d="M12 -10 Q28 -4 26 20 Q20 12 13 6 Z" fill="${hc}"/>`;
        h += `<circle cx="13" cy="-8" r="3.4" fill="#2dd4bf"/>`;
        h += `<path d="M-16 -2 Q-18 -22 0 -22 Q18 -22 16 -2 Q10 -13 -10 -13 Z" fill="${hc}"/>`;
        break;
      case 'rashmika':
        // Long beautiful flowing dark wavy hair + rose clip!
        h += `<path d="M-18 -6 Q-24 22 -16 42 H16 Q24 22 18 -6 Q18 -23 0 -23 Q-18 -23 -18 -6 Z" fill="${hc}"/>`;
        h += `<circle cx="11" cy="-12" r="4" fill="#ff5d8f"/>`;
        h += `<circle cx="11" cy="-12" r="1.6" fill="#ffe066"/>`;
        // Re-overlay face oval is handled by caller
        break;
      case 'harry':
        // Spiky panicked hair
        h += `<polygon points="-16,-5 -18,-18 -9,-15 -5,-25 2,-16 11,-24 12,-14 19,-16 16,-4 8,-12 -8,-12" fill="${hc}"/>`;
        break;
      case 'kabir':
      case 'kabir-evil':
        h += `<path d="M-16 -5 Q-17 -21 0 -21 Q17 -21 16 -5 Q10 -13 -10 -13 Z" fill="${hc}"/>`;
        if (spec.style === 'kabir-evil') {
          // Cracked dark shadow aura!
          h += `<path d="M-21 -14 L-26 -24 M21 -14 L26 -24 M0 -22 L0 -32" stroke="#ff385c" stroke-width="1.6" opacity="0.8"/>`;
        }
        break;
      case 'dadi':
        h += `<circle cx="0" cy="-21" r="8" fill="${hc}"/>`;
        h += `<path d="M-16 -3 Q-16 -21 0 -20 Q16 -21 16 -3 Q10 -13 -10 -13 Z" fill="${hc}"/>`;
        break;
      case 'vetaal':
      case 'betaal':
        // Wild flowing sage hair
        h += `<path d="M-18 -4 Q-26 -20 -10 -24 Q0 -30 12 -22 Q28 -18 18 -4 Z" fill="${hc}"/>`;
        h += `<path d="M-14 4 Q-22 20 -12 30" stroke="${hc}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
        h += `<path d="M14 4 Q22 20 12 30" stroke="${hc}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
        break;
      case 'chudail':
        h += `<path d="M-20 -6 Q-28 24 -22 50 H22 Q28 24 20 -6 Q20 -25 0 -25 Q-20 -25 -20 -6 Z" fill="${hc}"/>`;
        break;
      case 'yakshini':
        h += `<path d="M-18 -4 Q-24 20 -16 40 H16 Q24 20 18 -4 Q18 -23 0 -23 Q-18 -23 -18 -4 Z" fill="${hc}"/>`;
        // Golden lotus crown
        h += `<polygon points="-14,-16 -8,-28 -2,-19 0,-32 2,-19 8,-28 14,-16" fill="#ffe66d" stroke="#854d0e" stroke-width="1"/>`;
        break;
      case 'jinn':
        // Ornate regal turban + glowing plume + brass crescent
        h += `<ellipse cx="0" cy="-16" rx="22" ry="12" fill="#f7b731" stroke="#613708" stroke-width="1.4"/>`;
        h += `<path d="M-20 -14 Q0 -26 20 -14" fill="none" stroke="#2ee6d6" stroke-width="2.5"/>`;
        h += `<circle cx="0" cy="-22" r="4.5" fill="#ff4f6a" stroke="#fff" stroke-width="1"/>`;
        break;
      case 'brahma':
        h += `<path d="M-17 -5 Q-18 -24 0 -26 Q18 -24 17 -5 Z" fill="${hc}"/>`;
        h += `<circle cx="0" cy="-27" r="6" fill="${hc}"/>`;
        h += `<line x1="-7" y1="-10" x2="7" y2="-10" stroke="#f2c14e" stroke-width="2"/>`; // Tilak stripes
        break;
      default:
        h += `<path d="M-15 -5 Q-16 -21 0 -21 Q16 -21 15 -5 Z" fill="${hc}"/>`;
    }
    return h;
  }

  function drawCharacter(charCfg, rimCol) {
    const id = charCfg.id || 'roman';
    const spec = CHAR_SPECS[id] || CHAR_SPECS.roman;
    const x = charCfg.x ?? 200;
    const y = charCfg.y ?? 232;
    const scale = charCfg.scale ?? 1.0;
    const flip = charCfg.flip ? -1 : 1;
    const expr = charCfg.expr || 'neutral';
    const pose = charCfg.pose || 'idle';
    const backFeet = Boolean(charCfg.backFeet || spec.style === 'chudail');
    const prop = charCfg.prop || '';

    let g = `<g transform="translate(${x}, ${y}) scale(${scale * flip}, ${scale})">`;

    // Ground shadow
    if (spec.style !== 'kid' && spec.style !== 'jinn' && spec.style !== 'betaal') {
      g += `<ellipse cx="0" cy="4" rx="22" ry="6" fill="#000" opacity="0.4"/>`;
    }

    // Floating effect for kid/betaal/jinn!
    const floatY = spec.style === 'kid' ? -24 : spec.style === 'jinn' ? -14 : 0;
    const invertY = spec.style === 'betaal' && pose === 'upside-down' ? -1 : 1;
    const hangOffset = invertY === -1 ? -68 : 0;
    g += `<g transform="translate(0, ${floatY + hangOffset}) scale(1, ${invertY})">`;

    // Jinn smokeless fire tail instead of legs!
    if (spec.style === 'jinn') {
      g += `<path d="M-20 -42 Q-28 -12 0 10 Q28 -12 20 -42 Z" fill="${spec.skin}" opacity="0.72"/>`;
      g += `<path d="M-12 -38 Q-14 -14 0 4 Q14 -14 12 -38 Z" fill="#f7b731" opacity="0.5"/>`;
    } else if (spec.style === 'yakshini' || spec.style === 'chudail' || spec.style === 'dadi') {
      // Flowing saree / skirt silhouette
      g += `<path d="M-15 -42 L-23 -4 H23 L15 -42 Z" fill="${spec.top}" stroke="#120e17" stroke-width="1.5"/>`;
      g += `<path d="M-22 -11 H22" stroke="${spec.top2}" stroke-width="3.5"/>`;
      // Feet (backward feet rendered clearly for Chudail!)
      if (backFeet) {
        g += `<ellipse cx="-10" cy="-1" rx="8" ry="3.2" fill="${spec.skin}" stroke="#120e17" stroke-width="1.2"/>`;
        g += `<ellipse cx="10" cy="-1" rx="8" ry="3.2" fill="${spec.skin}" stroke="#120e17" stroke-width="1.2"/>`;
        // Heel marks pointing forward to highlight ulta pair!
        g += `<line x1="-15" y1="-1" x2="-10" y2="-1" stroke="#7c162e" stroke-width="1.3"/>`;
        g += `<line x1="5" y1="-1" x2="10" y2="-1" stroke="#7c162e" stroke-width="1.3"/>`;
      } else {
        g += `<ellipse cx="-8" cy="-1" rx="6" ry="3" fill="${spec.shoe}"/>`;
        g += `<ellipse cx="8" cy="-1" rx="6" ry="3" fill="${spec.shoe}"/>`;
      }
    } else {
      // Standard legs with pose
      const lAngle = pose === 'run' ? -22 : pose === 'walk' ? -12 : pose === 'hero' ? -18 : 0;
      const rAngle = pose === 'run' ? 22 : pose === 'walk' ? 12 : pose === 'hero' ? 18 : 0;
      g += `<g transform="translate(-8,-38) rotate(${lAngle})">
        <rect x="-5.5" y="0" width="11" height="36" rx="4" fill="${spec.bottom}" stroke="#120e17" stroke-width="1.3"/>
        <ellipse cx="${backFeet ? -5 : 3}" cy="36" rx="8.5" ry="4" fill="${spec.shoe}" stroke="#120e17" stroke-width="1.2"/>
      </g>`;
      g += `<g transform="translate(8,-38) rotate(${rAngle})">
        <rect x="-5.5" y="0" width="11" height="36" rx="4" fill="${spec.bottom}" stroke="#120e17" stroke-width="1.3"/>
        <ellipse cx="${backFeet ? -5 : 3}" cy="36" rx="8.5" ry="4" fill="${spec.shoe}" stroke="#120e17" stroke-width="1.2"/>
      </g>`;
    }

    // Back hair for long-haired female characters
    if (['rashmika', 'chudail', 'yakshini'].includes(spec.style)) {
      g += `<path d="M-19 -88 Q-28 -52 -20 -34 H20 Q28 -52 19 -88 Z" fill="${spec.hair}"/>`;
    }

    // Torso
    const isBig = ['khavis', 'brahma', 'jinn'].includes(spec.style);
    const tw = isBig ? 48 : 34;
    g += `<rect x="${-tw / 2}" y="-78" width="${tw}" height="42" rx="9" fill="${spec.top}" stroke="#120e17" stroke-width="1.6"/>`;
    // Rim highlight on shoulder
    g += `<path d="M${-tw / 2 + 4} -75 H${tw / 2 - 4}" stroke="${rimCol}" stroke-width="2" opacity="0.55" stroke-linecap="round"/>`;
    // Inner vest/shirt stripe detail
    if (spec.style === 'roman' || spec.style === 'harry' || spec.style === 'kabir' || spec.style === 'nancy') {
      g += `<rect x="-7" y="-76" width="14" height="36" rx="2" fill="${spec.top2}"/>`;
    } else if (spec.style === 'rashmika' || spec.style === 'dadi' || spec.style === 'vetaal') {
      g += `<path d="M-16 -74 Q0 -52 18 -38" fill="none" stroke="${spec.top2}" stroke-width="7" stroke-linecap="round" opacity="0.9"/>`;
    } else if (spec.style === 'brahma') {
      g += `<line x1="-18" y1="-74" x2="18" y2="-38" stroke="#f2c14e" stroke-width="3.5"/>`; // Sacred thread
    }
    // Harry's iconic fluttering red muffler!
    if (spec.style === 'harry') {
      const mFlap = ['run', 'panic', 'jump', 'hero'].includes(pose) ? -22 : -4;
      g += `<path d="M-12 -74 H12 Q2 ${-68} -12 -74 Z" fill="#e03131"/>`;
      g += `<path d="M8 -72 Q22 ${-68 + mFlap} 30 ${-54 + mFlap}" stroke="#e03131" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    }

    // Arms
    const la = pose === 'panic' ? -135 : pose === 'reach' ? -80 : pose === 'point' ? -20 : 12;
    const ra = pose === 'panic' ? 135 : pose === 'point' ? -82 : pose === 'reach' ? -95 : pose === 'hero' ? -60 : -12;
    g += `<g transform="translate(${-tw / 2 + 2}, -72) rotate(${la})">
      <rect x="-4.5" y="0" width="9" height="30" rx="4" fill="${spec.top}" stroke="#120e17" stroke-width="1.3"/>
      <circle cx="0" cy="31" r="4.8" fill="${spec.skin}" stroke="#120e17" stroke-width="1.2"/>
    </g>`;
    g += `<g transform="translate(${tw / 2 - 2}, -72) rotate(${ra})">
      <rect x="-4.5" y="0" width="9" height="30" rx="4" fill="${spec.top}" stroke="#120e17" stroke-width="1.3"/>
      <circle cx="0" cy="31" r="4.8" fill="${spec.skin}" stroke="#120e17" stroke-width="1.2"/>
      ${prop === 'torch' ? `<rect x="-3" y="24" width="6" height="18" fill="#59351e"/><circle cx="0" cy="18" r="14" fill="#ffbe4f" opacity="0.35"/><path d="M-6 25 Q0 6 6 25 Z" fill="#ffca58"/>` : ''}
      ${prop === 'lamp' ? `<line x1="0" y1="30" x2="0" y2="42" stroke="#111" stroke-width="1.4"/><circle cx="0" cy="48" r="13" fill="#ffcf5c" opacity="0.35"/><polygon points="-6,42 6,42 8,54 -8,54" fill="#ffe485" stroke="#59320c" stroke-width="1.2"/>` : ''}
      ${prop === 'blue-lamp' ? `<circle cx="0" cy="44" r="14" fill="#7de2ff" opacity="0.35"/><ellipse cx="0" cy="44" rx="6" ry="8" fill="#7de2ff"/>` : ''}
      ${prop === 'notebook' ? `<rect x="-8" y="26" width="16" height="13" rx="2" fill="#f7eed6" stroke="#17111a" stroke-width="1.3"/>` : ''}
      ${prop === 'salt' ? `<circle cx="0" cy="34" r="7" fill="#fffdf7" stroke="#5c4028" stroke-width="1.2"/>` : ''}
      ${prop === 'staff' ? `<line x1="0" y1="-26" x2="0" y2="62" stroke="#7d5324" stroke-width="3.5"/><circle cx="0" cy="-28" r="6" fill="#ffd166"/>` : ''}
      ${prop === 'samosa' ? `<polygon points="0,24 -9,38 9,38" fill="#e69f3c" stroke="#7a4408" stroke-width="1.2"/>` : ''}
      ${prop === 'phone' ? `<rect x="-5" y="22" width="10" height="16" rx="2" fill="#171722" stroke="#7de2ff" stroke-width="1.4"/><rect x="-3.5" y="24" width="7" height="10" fill="#7de2ff"/>` : ''}
      ${prop === 'chai' ? `<rect x="-5" y="25" width="10" height="10" rx="2" fill="#f7efe1" stroke="#59351e" stroke-width="1.2"/>` : ''}
      ${prop === 'rope' ? `<path d="M0 30 Q20 46 38 68" stroke="#c99b5d" stroke-width="3" fill="none"/>` : ''}
    </g>`;

    // Headless grandpa carries his head under left arm!
    if (spec.style === 'headless' || spec.style === 'khavis') {
      g += `<g transform="translate(-26, -54)">
        <circle cx="0" cy="0" r="15" fill="${spec.skin}" stroke="#120e17" stroke-width="1.5"/>
        ${drawFace(spec.style === 'khavis' ? 'evil' : 'grin', spec, 0, 1)}
      </g>`;
    } else {
      // Normal neck + head + face
      g += `<rect x="-5" y="-85" width="10" height="9" fill="${spec.skin}"/>`;
      g += `<g transform="translate(0, -100)">`;
      // Ears
      g += `<circle cx="-15" cy="1" r="3.5" fill="${spec.skin}"/>`;
      g += `<circle cx="15" cy="1" r="3.5" fill="${spec.skin}"/>`;
      // Head shape
      g += `<ellipse cx="0" cy="0" rx="15.5" ry="17.5" fill="${spec.skin}" stroke="#120e17" stroke-width="1.6"/>`;
      // Rashmika's cute hoop earrings
      if (spec.style === 'rashmika') {
        g += `<circle cx="-15" cy="6" r="3" fill="none" stroke="#ffd166" stroke-width="1.3"/>`;
        g += `<circle cx="15" cy="6" r="3" fill="none" stroke="#ffd166" stroke-width="1.3"/>`;
      }
      g += drawHairAndHeadgear(spec);
      g += drawFace(expr, spec, 0, 2);
      g += `</g>`;
    }

    g += `</g></g>`;
    return g;
  }

  // ---------- Special Bespoke Hero Art (Cover, Maps, Reveals!) ----------
  function renderHeroArt(heroId) {
    switch (heroId) {
      case 'cover':
        return `<svg viewBox="0 0 600 900" class="panel-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pretlok Cover Artwork">
          <defs>
            <linearGradient id="covSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#070510"/>
              <stop offset="45%" stop-color="#1e0f2e"/>
              <stop offset="78%" stop-color="#4d182f"/>
              <stop offset="100%" stop-color="#0d0814"/>
            </linearGradient>
            <radialGradient id="covMoon" cx="50%" cy="32%" r="36%">
              <stop offset="0%" stop-color="#ffba49" stop-opacity="0.72"/>
              <stop offset="45%" stop-color="#e04f3e" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#000" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="600" height="900" fill="url(#covSky)"/>
          <rect width="600" height="900" fill="url(#covMoon)"/>
          <!-- Stars -->
          ${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 97) % 600}" cy="${(i * 53) % 360}" r="${(i % 3 === 0 ? 1.8 : 1)}" fill="#fff2cc" opacity="${(0.35 + (i % 5) * 0.14).toFixed(2)}"/>`).join('')}
          <!-- Giant Amavasya Eclipse Moon -->
          <circle cx="300" cy="272" r="102" fill="#0d0718" stroke="#ffcb69" stroke-width="4"/>
          <circle cx="300" cy="272" r="118" fill="none" stroke="#ff6b35" stroke-width="2" opacity="0.45"/>
          <!-- Ancient Peepal Tree Silhouette & Haveli Gate -->
          <path d="M278 480 Q272 340 300 220 Q328 340 322 480 Z" fill="#09060d"/>
          <path d="M294 340 Q180 260 90 310 M306 330 Q420 250 520 300 M300 280 Q210 190 140 210 M300 278 Q390 185 470 205" stroke="#09060d" stroke-width="14" fill="none" stroke-linecap="round"/>
          <circle cx="195" cy="225" r="72" fill="#101824" opacity="0.82"/>
          <circle cx="408" cy="220" r="76" fill="#101824" opacity="0.82"/>
          <circle cx="300" cy="188" r="82" fill="#141e2e" opacity="0.88"/>
          <!-- Haunted Haveli Facade -->
          <path d="M64 620 V420 L118 378 H482 L536 420 V620 Z" fill="#0e0914" stroke="#36243d" stroke-width="3"/>
          <path d="M210 620 V460 Q300 370 390 460 V620 Z" fill="#080b18" stroke="#46e0c6" stroke-width="4"/>
          <path d="M226 620 V472 Q300 392 374 472 V620 Z" fill="#46e0c6" opacity="0.22"/>
          <!-- Seven Floating Realm Orbs around the arch -->
          ${['#ff3b6b', '#5cff8d', '#ffe66d', '#2ee6d6', '#f2c14e', '#9cd6ff', '#c44dff'].map((c, idx) => {
            const a = (-158 + idx * 23) * (Math.PI / 180);
            const ox = 300 + Math.cos(a) * 155;
            const oy = 472 + Math.sin(a) * 145;
            return `<circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="16" fill="${c}" opacity="0.25"/><circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="6" fill="${c}"/>`;
          }).join('')}
          <!-- Ground & dramatic path -->
          <rect x="0" y="616" width="600" height="284" fill="#0a060e"/>
          <path d="M220 616 L30 900 H570 L380 616 Z" fill="#1c1124"/>
          <!-- The Five Friends standing boldly before the glowing portal! -->
          ${drawCharacter({ id: 'kabir', x: 108, y: 742, scale: 1.55, expr: 'skeptical' }, '#68f2ff')}
          ${drawCharacter({ id: 'harry', x: 198, y: 752, scale: 1.5, expr: 'terrified', pose: 'panic' }, '#ffd166')}
          ${drawCharacter({ id: 'rashmika', x: 398, y: 748, scale: 1.5, expr: 'shock' }, '#ff9ec9')}
          ${drawCharacter({ id: 'nancy', x: 486, y: 740, scale: 1.55, expr: 'determined', prop: 'notebook' }, '#ffe66d')}
          ${drawCharacter({ id: 'roman', x: 300, y: 774, scale: 1.72, expr: 'grin', prop: 'torch' }, '#ffbe4f')}
          <!-- Bold Graphic Novel Title Lockup -->
          <rect x="44" y="42" width="512" height="114" rx="10" fill="rgba(8,5,16,0.72)" stroke="#f5a623" stroke-width="2.5"/>
          <text x="300" y="108" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="900" font-size="68" letter-spacing="10" fill="#ffcf66" stroke="#180a10" stroke-width="3">PRETLOK</text>
          <text x="300" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="14" letter-spacing="5" fill="#f7e7cc">THE SEVEN REALMS OF THE DEAD</text>
          <!-- Footer tagline -->
          <rect x="70" y="818" width="460" height="50" rx="6" fill="rgba(8,5,16,0.88)" stroke="#e04f3e" stroke-width="2"/>
          <text x="300" y="841" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="700" font-size="13" fill="#ffbe76" letter-spacing="2">A 200-PAGE INDIAN FOLKLORE GRAPHIC NOVEL</text>
          <text x="300" y="859" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="11" fill="#d9cee8" letter-spacing="1.5">FIVE FRIENDS • SEVEN TERRITORIES • ONE FORBIDDEN DOORWAY</text>
        </svg>`;

      case 'map':
        return `<svg viewBox="0 0 500 320" class="panel-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map of the Seven Realms of Pretlok">
          <rect width="500" height="320" fill="#f0e2c3"/>
          <rect x="10" y="10" width="480" height="300" fill="none" stroke="#59371e" stroke-width="3" stroke-dasharray="8 4"/>
          <text x="250" y="34" text-anchor="middle" font-family="Cinzel, serif" font-weight="900" font-size="16" fill="#2e180b" letter-spacing="2">MAP OF THE SEVEN REALMS</text>
          <path d="M55 256 C95 210, 110 140, 165 130 C225 118, 220 225, 285 215 C345 206, 330 98, 395 92 C430 88, 448 165, 445 215" fill="none" stroke="#8a2626" stroke-width="3.5" stroke-dasharray="7 5"/>
          ${[
            [55, 256, '0', 'Haveli Gate', '#2d233a'],
            [116, 174, 'I', 'Chudail Village', '#a81c45'],
            [168, 128, 'II', 'Pishach Grounds', '#235e3e'],
            [225, 190, 'III', 'Yakshini Forest', '#1b6b5c'],
            [286, 214, 'IV', 'Jinn Kingdom', '#1f3f85'],
            [338, 134, 'V', 'Brahmarakshas', '#694122'],
            [396, 92, 'VI', 'Khavis Peaks', '#3c4c6e'],
            [445, 212, 'VII', 'Betaal & Dawn', '#802b8a']
          ].map(([x, y, n, label, col]) => `
            <circle cx="${x}" cy="${y}" r="14" fill="${col}" stroke="#fff6e0" stroke-width="2"/>
            <text x="${x}" y="${y + 4}" text-anchor="middle" font-family="Cinzel, serif" font-weight="800" font-size="10" fill="#fff">${n}</text>
            <text x="${x}" y="${y + 27}" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="9.5" fill="#2b170b">${label}</text>
          `).join('')}
        </svg>`;

      case 'twist-feet':
        // ICONIC Chapter 10 reveal: Kabir's bare feet slowly rotating 180 degrees backward!
        return `<svg viewBox="0 0 400 300" class="panel-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kabir's feet twisting backward in the dawn light">
          <rect width="400" height="300" fill="#0c040d"/>
          ${Array.from({ length: 16 }, (_, i) => {
            const a = (i * 22.5) * Math.PI / 180;
            return `<line x1="200" y1="185" x2="${(200 + Math.cos(a) * 240).toFixed(1)}" y2="${(185 + Math.sin(a) * 200).toFixed(1)}" stroke="${i % 2 ? '#ff385c' : '#c44dff'}" stroke-width="4" opacity="0.26"/>`;
          }).join('')}
          <ellipse cx="200" cy="232" rx="140" ry="26" fill="#260c1a"/>
          <!-- Dark pant legs -->
          <rect x="138" y="0" width="44" height="196" fill="#18121f" stroke="#ff385c" stroke-width="1.5"/>
          <rect x="218" y="0" width="44" height="196" fill="#18121f" stroke="#ff385c" stroke-width="1.5"/>
          <!-- Twisted Backward Feet! -->
          <g transform="translate(160, 212)">
            <ellipse cx="-16" cy="10" rx="34" ry="15" fill="#a28eb0" stroke="#110412" stroke-width="2.5"/>
            <circle cx="-46" cy="5" r="5" fill="#a28eb0"/>
            <circle cx="-43" cy="14" r="4.5" fill="#a28eb0"/>
            <circle cx="-37" cy="20" r="4" fill="#a28eb0"/>
            <path d="M22 4 Q38 14 20 22" fill="none" stroke="#ff385c" stroke-width="3" stroke-dasharray="4 3"/>
          </g>
          <g transform="translate(240, 212)">
            <ellipse cx="-16" cy="10" rx="34" ry="15" fill="#a28eb0" stroke="#110412" stroke-width="2.5"/>
            <circle cx="-46" cy="5" r="5" fill="#a28eb0"/>
            <circle cx="-43" cy="14" r="4.5" fill="#a28eb0"/>
            <circle cx="-37" cy="20" r="4" fill="#a28eb0"/>
            <path d="M22 4 Q38 14 20 22" fill="none" stroke="#ff385c" stroke-width="3" stroke-dasharray="4 3"/>
          </g>
          <!-- Rotational snap arrows -->
          <path d="M110 174 A65 26 0 0 1 290 174" fill="none" stroke="#ffe066" stroke-width="3" stroke-dasharray="8 5"/>
          <text x="200" y="64" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="38" fill="#ff385c" stroke="#11030b" stroke-width="2" letter-spacing="3">KRAAK... TWIST!</text>
          <text x="200" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="13" fill="#ffe6f0" letter-spacing="2">HEELS FORWARD. TOES BACKWARD.</text>
        </svg>`;

      case 'back-cover':
        return `<svg viewBox="0 0 600 900" class="panel-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pretlok Back Cover">
          <defs>
            <linearGradient id="bcBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#090612"/>
              <stop offset="60%" stop-color="#21102e"/>
              <stop offset="100%" stop-color="#09050e"/>
            </linearGradient>
          </defs>
          <rect width="600" height="900" fill="url(#bcBg)"/>
          <circle cx="300" cy="300" r="150" fill="#c44dff" opacity="0.14"/>
          <circle cx="300" cy="300" r="102" fill="none" stroke="#f5a623" stroke-width="3"/>
          <circle cx="300" cy="300" r="82" fill="none" stroke="#46e0c6" stroke-width="1.5" stroke-dasharray="6 6"/>
          <!-- Peepal leaf emblem -->
          <path d="M300 212 C348 260, 360 318, 300 374 C240 318, 252 260, 300 212 Z" fill="#172f36" stroke="#f5a623" stroke-width="2.5"/>
          <line x1="300" y1="226" x2="300" y2="394" stroke="#f5a623" stroke-width="2.5"/>
          <text x="300" y="510" text-anchor="middle" font-family="Cinzel, serif" font-weight="900" font-size="38" fill="#ffcf66" letter-spacing="6">PRETLOK</text>
          <text x="300" y="544" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="14" fill="#c5fff4" letter-spacing="4">BOOK TWO COMING SOON</text>
          <text x="300" y="592" text-anchor="middle" font-family="Cinzel, serif" font-weight="800" font-size="24" fill="#ff758f" letter-spacing="3">THE SECOND DOORWAY</text>
          <text x="300" y="646" text-anchor="middle" font-family="Comic Neue, sans-serif" font-style="italic" font-size="18" fill="#f3efe6">“Four friends came home at sunrise.</text>
          <text x="300" y="674" text-anchor="middle" font-family="Comic Neue, sans-serif" font-style="italic" font-size="18" fill="#f3efe6">The real Kabir is still inside the tree.”</text>
          <rect x="150" y="758" width="300" height="58" rx="8" fill="rgba(255,255,255,0.06)" stroke="#f5a623" stroke-width="1.5"/>
          <text x="300" y="784" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="12" fill="#ffd982" letter-spacing="2">COMPLETE 200-PAGE EDITION</text>
          <text x="300" y="803" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#bfb5cf">HTML • CSS • JS • 100% VECTOR SVG ARTWORK</text>
        </svg>`;

      case 'portrait':
      default:
        return '';
    }
  }

  function renderPortrait(charId, bgColor) {
    const bg = bgColor || '#1e1628';
    return `<svg viewBox="0 0 120 135" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="135" fill="${bg}"/>
      <circle cx="60" cy="64" r="46" fill="#fff" opacity="0.06"/>
      ${drawCharacter({ id: charId, x: 60, y: 174, scale: 1.18, expr: charId === 'kabir' ? 'skeptical' : charId === 'harry' ? 'scared' : charId === 'roman' ? 'grin' : charId === 'rashmika' ? 'happy' : 'smirk' }, '#ffd166')}
    </svg>`;
  }

  // ---------- Main Panel SVG Generator ----------
  function renderPanelSVG(panel, uniqueKey) {
    if (panel.hero) return renderHeroArt(panel.hero);

    const env = panel.env || 'village';
    const pal = PALETTES[env] || PALETTES.village;
    const rand = seedHash(String(uniqueKey || 'p'));
    const idPfx = 'g_' + String(uniqueKey).replace(/[^a-zA-Z0-9]/g, '') + '_';

    let svg = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" class="panel-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(panel.alt || panel.action || 'Comic panel')}">`;
    svg += drawBackground(env, pal, rand, idPfx, panel);

    // Optional camera zoom / dramatic close-up transform!
    const chars = panel.chars || [];
    if (panel.zoom === 'closeup' && chars.length > 0) {
      const c = chars[0];
      svg += `<g transform="translate(200, 315) scale(1.95) translate(${-c.x}, ${-c.y})">`;
      svg += drawCharacter(c, pal.rim);
      svg += `</g>`;
    } else if (panel.zoom === 'wide') {
      svg += `<g transform="translate(200, 238) scale(0.84) translate(-200, -238)">`;
      chars.forEach((c) => { svg += drawCharacter(c, pal.rim); });
      svg += `</g>`;
    } else {
      chars.forEach((c) => { svg += drawCharacter(c, pal.rim); });
    }

    // Optional subtle foreground silhouette bar for cinematic depth
    if (panel.fg === 'mist') {
      svg += `<ellipse cx="200" cy="290" rx="240" ry="34" fill="${pal.fog}" opacity="0.28"/>`;
    } else if (panel.fg === 'flash') {
      svg += `<rect width="400" height="300" fill="#fff" opacity="0.18"/>`;
    }

    svg += `</svg>`;
    return svg;
  }

  window.PretlokSVG = {
    PALETTES,
    renderPanelSVG,
    renderHeroArt,
    renderPortrait
  };
})();
