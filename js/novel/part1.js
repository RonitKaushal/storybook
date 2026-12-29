/* PRETLOK 200-Page Hinglish Novel — Part 1 (Pages 1–42) */
(function () {
  window.PRETLOK_BOOK_CHAPTERS.push(
    { id: 'intro', num: '00', title: 'Cover & Characters', short: 'Intro', realm: 'Navapur, Gujarat', start: 1, end: 4 },
    { id: 'ch1', num: '01', title: 'Amavasya Aur Shamshan Wali Haveli', short: 'Ch 1', realm: 'Navapur, Gujarat', start: 5, end: 24 },
    { id: 'ch2', num: '02', title: '“Insaan! Insaan Aa Gaya!”', short: 'Ch 2', realm: 'Pretlok Bazaar', start: 25, end: 42 }
  );

  const P = [
    // Pages 1–4: Intro
    { page: 1, chapter: 'intro', kind: 'cover' },
    { page: 2, chapter: "intro", heading: "Kahani Shuru Karne Se Pehle",
      blocks: [
      {"p":"Paanch college friends. Ek purani haveli. Aur ek aisi duniya jahan bhoot insaan ko dekh kar bhaagte hain. Problem? Kuch bhoot bhaagte nahi… peeche pad jaate hain."},
      {"p":"Kahani simple Hinglish mein hai — thodi Hindi, thodi English, bilkul doston ki late-night baat jaisi. Hansi bhi aayegi, aur kabhi lagega ki light on hi rehne do."},
      {"title":"Is kahani ka rule","note":"Hindu myths aur doosri lok-kahaniyon se inspired saare supernatural rules sirf fictional Pretlok mein kaam karte hain. Human world mein seeti, ped, namak, nimbu-mirchi ya pooja kisi bhoot ko bulaate ya bhagaate nahi. Dono duniya ko jodne wala haveli ka gate is story ka fictional raasta hai; magic uski Pretlok wali side par hi chalta hai."}
    ]},
    { page: 3, chapter: "intro", heading: "Hamare Paanch Dost",
      portraits: [{"src":"assets/roman.jpg","name":"Roman"},{"src":"assets/nancy.jpg","name":"Nancy"},{"src":"assets/kabir.jpg","name":"Kabir"}],
      blocks: [
      {"p":"Roman — Nancy ka bhai. Light brown skin, sharp dimaag aur har situation mein ek funny comment ready. Dadi ki purani Pretlok diary itni baar padhi hai ki use saat ilakon ke rules yaad hain. Gyaan jhaadne se zyada use problem solve karna pasand hai. Rules jaanta hai, lekin saamne wala sach bol raha hai ya acting kar raha hai — ye use bhi samajhna padta hai."},
      {"p":"Nancy — Roman ki behan. Seedhi baat karti hai, details notice karti hai aur har plan ka weak point pakad leti hai. Roman ko rules yaad hain; Nancy check karti hai ki unhe kaise use karein."},
      {"p":"Kabir — Smart Muslim dost. Bhoot-woot pe bilkul vishwas nahi karta. Uska manna hai ki raat ko sab hawa aur imagination ka khel hota hai."}
    ]},
    { page: 4, chapter: "intro", heading: "Harry Aur Rashmika",
      portraits: [{"src":"assets/vetaal.jpg","name":"Vetaal Kaka"},{"src":"assets/chudail.jpg","name":"Meera-bai"},{"src":"assets/twist.jpg","name":"???"}],
      blocks: [
      {"p":"Harry — Group ka sabse bada darpok! Chipkali se bhi darr ke kursi pe chadh jaata hai. Par Rashmika ke saamne hero banne ke chakkar mein kuch bhi maan leta hai, bina logic lagaye."},
      {"p":"Rashmika — Nancy ki best friend. Warm, funny aur logon ki feelings jaldi samajh leti hai. Zaroorat padne par sabse pehle help karti hai. Harry ko woh pasand hai; uski overacting bhi usse chhupti nahi."},
      {"p":"Warning: Is book mein 6 chhote clues chhupe hue hain. Dhyaan se padhna — asli twist aapke hosh uda dega."}
    ]},

    // Ch 1: Pages 5–24
    { page: 5, chapter: 'ch1', chapterStart: true, heading: 'Garmi Ki Chhutti', blocks: [
      { p: 'May 2027 ki shaam thi. Gujarat ke chhote se gaon Navapur mein dhoop dheere-dheere dhal rahi thi. Galiyon mein sookhi mitti aur garam masala chai ki khushboo ghuli hui thi.' },
      { p: 'Roman aur Nancy ke purane ghar ke aangan mein chaarpai aur plastic ki kursiyan lagi thi. Paanchon dost college ki chhuttiyon mein 4 din ke liye aaye the — bilkul chill karne.' },
      { who: 'Roman', d: 'Guys, sach batao — Goa jaane se better ye gaon nahi hai? Na traffic, na assignment, bas Dadi ke haath ka dhokla!' },
      { who: 'Kabir', d: 'Haan bhai, jab tak phone mein 4G chal raha hai, sab swarg hai.' }
    ]},
    { page: 6, chapter: "ch1", heading: "Dadi Ka Evening Routine",
      blocks: [
      {"p":"6:45 baje Dadi ne aangan mein kapoor aur loban jalaya. Nancy ne dhue se bachne ke liye apni kursi thodi side kar li."},
      {"who":"Nancy","d":"Dadi, shaam ka routine start?"},
      {"who":"Dadi","d":"Haan beta. Mujhe iski khushboo achhi lagti hai. Din khatam, ab araam."},
      {"who":"Harry","d":"Aur bhoot?"},
      {"who":"Roman","d":"Unka yahan koi appointment nahi hai. Tu chai pakad, thandi ho rahi hai."}
    ]},
    { page: 7, chapter: 'ch1', heading: 'Harry Aur Chipkali', blocks: [
      { p: 'Rashmika apna phone dekh kar muskura rahi thi. Uske theek bagal mein Harry baitha tha — chaati chauri karke, jaise koi army commando ho.' },
      { p: 'Tabhi upar deewar se ek chhoti si chipkali neeche table ke paas gir gayi.' },
      { sfx: 'THAPP!' },
      { who: 'Harry', tone: 'chillate hue', d: 'AAAHHH!! ANACONDA!! SAB BHAAGO!!' },
      { p: 'Harry 1 second mein seedha plastic ki kursi pe khada ho gaya. Rashmika zor se hans padi. Harry ne jhat se baal set kiye.' },
      { who: 'Harry', d: 'Wo… main height check kar raha tha! Floor pe baith ke bor ho gaya tha.' }
    ]},
    { page: 8, chapter: "ch1", heading: "Dadi Ki Warning",
      blocks: [
      {"p":"Aangan ka purana bulb jhapka. Nancy ne loose switch dabaya toh roshni theek ho gayi. Dadi ne chai rakh kar sabki taraf dekha."},
      {"who":"Dadi","d":"Ek baat dhyaan se sun lo bachcho. Aaj Amavasya hai — poore mahine ki sabse kaali raat."},
      {"who":"Dadi","d":"Shamshan ke peeche Desai Haveli hai. Uski seedhiyan tooti hain. Aur uske neeche wale band raaste ke baare mein jo diary mein likha hai… usse mazaak mat samajhna."},
      {"p":"Kabir ne chai ka cup neeche rakha aur halki si muskaan di."},
      {"who":"Kabir","d":"Dadi, aap bhi na! Pure gaon ke bachchon ko darane ka purana formula hai ye."}
    ]},
    { page: 9, chapter: "ch1", heading: "Haveli Ka Raaz",
      blocks: [
      {"p":"Dadi ne Kabir ki taraf dekha. Unki aawaz ab bilkul dheemi, thandi thi."},
      {"who":"Dadi","d":"Main mazaak nahi kar rahi, Kabir beta. 40 saal pehle wahan ek aadmi raat ko gaya tha. Subah uske sirf joote mile… haveli ke bahar, ulte rakhe hue."},
      {"who":"Roman","d":"Ulte joote se kuch prove nahi hota, Dadi. Par diary wala band raasta isi haveli mein hai? Woh map toh aapne mujhse bhi chhupa rakha tha."},
      {"who":"Dadi","d":"Haan. Peepal ki jadon ke paas ek purana arch hai. Kahani kehti hai aaj ki raat uske paar Pretlok ka raasta milta hai. Isliye mana kar rahi hoon."}
    ]},
    { page: 10, chapter: "ch1", heading: "Science Vs Kahaniyan",
      blocks: [
      {"p":"Dadi sone gayi toh Kabir ne apna cup table par rakha."},
      {"who":"Kabir","d":"Purani building, andhera, ajeeb awaazein. Logon ne story bana di hogi."},
      {"who":"Nancy","d":"Ho sakta hai. Par guess ko proof mat bol. Tooti building ka risk toh waise bhi real hai."},
      {"who":"Roman","d":"Fair. Ped bechara apna kaam kar raha hai, usko villain mat banao. Bas gate bahar se dekhte hain. Kuch weird laga toh seedha return."},
      {"p":"Roman ne baat casual rakhi, par diary ka adhoora map uske dimaag se nikal nahi raha tha."}
    ]},
    { page: 11, chapter: "ch1", heading: "Roman Ka Shaitani Plan",
      blocks: [
      {"p":"Sabne dekha Harry chup-chaap apna phone scroll kar raha tha, paseena poonchhte hue."},
      {"who":"Roman","d":"Harry, chalna hai toh apne liye chal. Rashmika ko impress karne ke chakkar mein haveli ka rent mat bhar dena."},
      {"who":"Rashmika","d":"Sach mein. Darr lag raha hai toh bol sakte ho. Koi bravery ka interview nahi le raha."},
      {"who":"Rashmika","d":"Thoda toh cute lagega agar koi brave ho!"},
      {"p":"Agle hi second Harry khada ho gaya — aankhein badi, awaaz kaanpti hui."},
      {"p":"Roman ne Nancy ko dekha. Nancy ne aankhon hi aankhon mein kaha: iski zimmedari teri hai."},
      {"p":"Roman ne Nancy ko dekh kar aankh maari. Match set ho chuka tha."}
    ]},
    { page: 12, chapter: "ch1", heading: "11:45 PM — Mission Packing",
      blocks: [
      {"p":"Dadi ke kharraate hall mein goonj rahe the. Paanchon ne chupke se bag pack kiya."},
      {"p":"Roman ne torch ke saath ek chhoti si thaili mein sendha namak, thodi rai aur ek lohe ki keel rakh li."},
      {"who":"Nancy","d":"Tu picnic pe ja raha hai ya sabzi banaane? Namak aur rai kyun?"},
      {"who":"Roman","d":"Diary ki packing list hai. Pretlok ke andar inka use hai; yahan namak bas namak hai. Waise chips bhi rakh le — unka use dono jagah samajh aa raha hai."},
      {"p":"Harry ne apni bag mein ek steel ka chamach rakh liya. Kabir has-has ke lotpot ho gaya."}
    ]},
    { page: 13, chapter: "ch1", heading: "Sunsaan Chauraha",
      blocks: [
      {"p":"Gaon ki galiyan 11:55 baje bilkul shaant thi. Chaand poora gayab tha — aasman sirf kaali chaadar lag raha tha."},
      {"p":"Gali khatam hote hi ek sunsaan chauraha aaya. Beech mein ek nimbu, saat kaati hui mirchein, aur kuch sikke pade the."},
      {"who":"Roman","d":"Side se chalo, Harry. Mirchi pe phisla toh bhoot nahi, hum uthayenge."},
      {"who":"Kabir","d":"Bhai, sabzi mandi giri hogi kisi ki."},
      {"who":"Harry","tone":"dheere se","d":"Main toh hawa mein ud ke cross karunga!"}
    ]},
    { page: 14, chapter: "ch1", heading: "Harry Ki Seeti!",
      blocks: [
      {"p":"Harry jeb mein haath daal kar movie hero jaisi chaal chal raha tha. Phir usne seeti bajayi."},
      {"sfx":"PHEEEEW..."},
      {"who":"Roman","d":"Bhai, stealth mission pe aaye hain. Apna entry music kyun baja raha hai?"},
      {"p":"Door khet ki taraf se waisi hi seeti sunai di. Harry ki chaal turant normal ho gayi."}
    ]},
    { page: 15, chapter: "ch1", heading: "Doosri Seeti",
      blocks: [
      {"p":"Sab ruk gaye. Nancy ne khet ki taraf torch ghumayi. Ek chowkidar ne torch utha kar jawaab diya."},
      {"who":"Rashmika","d":"Oh. Koi hai wahan."},
      {"who":"Roman","d":"Haan, night shift wala insaan. Harry ne bina baat uska duet start kar diya."},
      {"who":"Harry","d":"Main bas check kar raha tha ki security active hai."}
    ]},
    { page: 16, chapter: "ch1", heading: "Shamshan Ka Kinara",
      blocks: [
      {"p":"12:04 AM. Raaste ke daayein taraf village shamshan aa gaya. Kuch jali hui chitaon ki raakh abhi bhi halka laal chamak rahi thi."},
      {"p":"Achanak ek kaala kutta raaste ke beech khada hoke lamba, dardnaak rone laga."},
      {"sfx":"AWOOOOOO..."},
      {"who":"Roman","d":"Kutte ko space do. Aur Harry, har awaaz pe background mein horror music mat chala. Abhi hum apni duniya mein hain."},
      {"who":"Harry","d":"Bhai… hum wapas chal ke Ludo khel lein? Please? Meri mummy bula rahi hongi… sapne mein!"}
    ]},
    { page: 17, chapter: "ch1", heading: "Thandi Hawa",
      blocks: [
      {"p":"Shamshan ke baad raasta neeche utarta tha. Ek purani paani ki tanki ke paas hawa thodi thandi thi. Rashmika ne dono haath ragde."},
      {"who":"Harry","d":"Cold spot! Diary wala?"},
      {"who":"Roman","d":"Nahi. Har thandi hawa ka ghost connection nahi hota. Pretlok ka cold spot alag hota hai — pehle gate toh mile."},
      {"p":"Nancy ne torch aage ki. Dhundhle andhere mein haveli ka gate dikh raha tha."}
    ]},
    { page: 18, chapter: "ch1", heading: "Desai Haveli",
      blocks: [
      {"p":"Aur tab saamne dikhi — Old Desai Haveli. Tooti hui mehraab, zang laga loha ka gate, aur chhat ke beech se nikla hua ek danav jaisa bada Peepal ped."},
      {"p":"Haveli ke upar hawa se Peepal ke patte hil rahe the. Neeche tooti deewaron ke beech zameen par sookhe patte pade the."},
      {"who":"Kabir","d":"Chalo, selfie lo aur wapas. Dekh liya tumhara ‘bhoot bangle’."},
      {"p":"Andar, jadon ke paas, diary ke sketch jaisa patthar ka arch tha. Uske beech se saamne ki deewar dikhni chahiye thi. Lekin wahan ek lamba corridor nazar aa raha tha."}
    ]},
    { page: 19, chapter: "ch1", heading: "Boundary Ke Us Paar",
      blocks: [
      {"p":"Roman ne diary ka chhota sketch nikala. Arch ke neeche bana saat lakeeron ka nishaan bilkul match kar raha tha."},
      {"who":"Roman","d":"Mil gaya. Is line ke us paar Pretlok ki boundary hai. Sab saath rehna. Koi solo adventure nahi."},
      {"p":"Paanchon ne arch paar kiya. Peeche gaon ki awaaz ekdum band ho gayi. Unke saamne ab haveli nahi, neeli dhundh wala corridor tha. Yahan ki thand seedhi haddiyon tak ja rahi thi."},
      {"p":"Bina kisi phool ke tez chameli ki khushboo aayi. Roman ne turant sabko rukne ka ishara kiya."},
      {"who":"Roman","d":"Ab yeh smell warning hai. Hum Pretlok ki side par hain. Koi humse pehle yahan baitha hai."},
      {"p":"Seedhiyon ke neeche andhere mein kuch hila. Wapas mudne se pehle hi ek awaaz aayi."}
    ]},
    { page: 20, chapter: "ch1", heading: "Teen Baar Naam!",
      blocks: [
      {"p":"Us andhere darwaze se pehli awaaz aayi — bilkul pyaari, maamta bhari."},
      {"who":"Awaaz","tone":"dheere se","d":"Rashmika…"},
      {"p":"Rashmika chaunk kar ruk gayi. Uske haath se phone chhootte-chhootte bacha."},
      {"who":"Awaaz","d":"Rashmika… beta, main gir gayi hoon…"},
      {"who":"Roman","tone":"chillate hue","d":"Rashmika, reply mat kar! Yahan voice-copy wala trap hota hai. Teesri call pe bhi—"},
      {"who":"Awaaz","d":"RASHMIKA!!"},
      {"p":"Teesri awaaz bilkul uski Mummy ki thi. Rashmika ki aankhon mein aansu aa gaye."}
    ]},
    { page: 21, chapter: "ch1", heading: "Andar Koodna",
      blocks: [
      {"who":"Nancy","d":"Rashmika, ruk! Teri mummy Mumbai mein hain. Abhi ghar par call ki thi!"},
      {"p":"Par Rashmika ne kuch nahi suna. Wo seedhi darwaze ke andar daud gayi."},
      {"p":"Harry ne ek second bhi nahi socha. Uske pair kaanp rahe the, par dil ne darr ko peeche dhakel diya."},
      {"who":"Harry","d":"RASHMIKA!! MAIN AA RAHA HOON!!"},
      {"p":"Uske peeche Roman aur Nancy bhi neeche seedhiyon par daud pade — aur ek achanak tez hawa ne unhe neeche kheench liya. Zameen unke pairon ke neeche se gayab ho gayi."}
    ]},
    { page: 22, chapter: "ch1", heading: "Waapis Aayi Parchhayi", clueId: "c1",
      blocks: [
      {"p":"Kabir corridor ke upar wale hisse mein ruk gaya. Woh bhi boundary paar kar chuka tha, lekin neeche nahi utara tha. Pretlok ki taraf phaili jadon mein se ek lamba kaala haath nikla."},
      {"sfx":"TAP..."},
      {"p":"Kabir kuch bol paata, usse pehle haath use jadon ke peeche kheench le gaya. Uska phone seedhiyon par gir kar neeche phisal gaya."},
      {"p":"Neeche dusri duniya ki gali mein chaaron dost dhadaam se gire. Sab ghabraye hue the… tabhi andhere se ‘Kabir’ muskurata hua bahar aaya."},
      {"who":"Kabir","d":"Relax, nerds. Main tumhare peeche hi gira tha."},
      {"p":"Sabne chain ki saans li. Kisi ne nahi dekha ki jab wo chala, toh deewar par uski parchhayi poora ek second peeche ruk gayi… aur akeli muskurayi."},
      {"p":"Nancy ne seedhiyon ke paas pada Kabir ka phone uthakar bag mein rakh liya. Screen toot gayi thi, par phone ab bhi on tha."}
    ]},
    { page: 23, chapter: 'ch1', heading: 'Normal Gaon?', blocks: [
      { p: 'Sabke phone mein signal zero ho chuka tha. Ghadi 12:20 AM par jam gayi thi.' },
      { p: 'Gali ke bahar tez roshni aur shor sunai de raha tha. Nancy khush hoke aage badhi.' },
      { who: 'Nancy', d: 'Arre dekho! Yahan toh poora market khula hai! Log chai pee rahe hain! Chalo ghar ka raasta poochh lete hain.' },
      { p: 'Saamne rang-birange jharokhe, lal-peeli lanterns, aur hans-khel rahe bachche the. Par hawa mein ajeeb sa thanda kapoor aur chameli mila hua tha.' }
    ]},
    { page: 24, chapter: 'ch1', heading: 'Ch 1 End — Ulte Pair!', blocks: [
      { p: 'Sabziwala muskura kar neele rang ke kaddu tol raha tha. Harry khush hoke uske paas gaya.' },
      { who: 'Harry', d: 'Bhaiya, Ahmedabad highway kitni door hai?' },
      { p: 'Sabziwala hans ke bola, “Peeche wali aasmaani gali se seedha!”' },
      { p: 'Tabhi Nancy ki nazar sabziwale ke pairon pe gayi. Usne Roman ka haath itna kas ke pakda ki nakhun chubh gaye.' },
      { p: 'Sabziwale ke pair peeche ghoome hue the. Ek chhoti bachchi zameen se do foot upar ud rahi thi. Aur ek buzurg dada-ji apna khud ka muskurata hua sir haath mein lekar ghoom rahe the!' },
      { sfx: 'END OF CHAPTER 1' }
    ]},

    // Ch 2: Pages 25–42 (Pretlok Bazaar & Baori)
    { page: 25, chapter: "ch2", chapterStart: true, heading: "Fancy Dress Festival?",
      blocks: [
      {"p":"Harry ne dada-ji ko dekh kar khushi se haath hila diya. Uska dimaag darr se off ho chuka tha."},
      {"who":"Harry","d":"Wah uncle! Zabardast Halloween mask hai! Sir kahan se kharida?"},
      {"p":"Dada-ji ke haath mein rakhe sir ne palkein jhapkayi aur pyaar se muskuraya."},
      {"who":"Dada-ji","d":"Shukriya beta! 1857 ki ladayi mein gir gaya tha. Ab haath mein hi rakhta hoon — aasaan rehta hai."},
      {"p":"Roman ne Harry ko side kheench liya. “Uncle ka head detachable hai, bhai. Review baad mein dena, abhi thoda quietly chalte hain.”"}
    ]},
    { page: 26, chapter: 'ch2', heading: 'Ek Pyaari Galti', blocks: [
      { p: 'Paanchon dost dheere-dheere deewar se chipak kar chal rahe the. Har jagah neeli aur baingani roshni jal rahi thi.' },
      { p: 'Tabhi ek chhoti si udti hui bachchi apni kagaz ki patang pakadte-pakadte neeche aayi — aur seedha Roman ki kalaai pakad li!' },
      { p: 'Usne garmi mehsoos ki. Usne khoon ka dhaadakna mehsoos kiya.' },
      { sfx: 'DHAK... DHAK... DHAK...' },
      { p: 'Bachchi ki neeli aankhein phat gayi. Wo chehre se safed pad gayi.' }
    ]},
    { page: 27, chapter: 'ch2', heading: '“Insaan! Insaan Aa Gaya!”', blocks: [
      { p: 'Bachchi aasmaan cheerne wali aawaz mein cheekhi!' },
      { who: 'Bachchi', tone: 'chillate hue', d: 'INSAAN!! INSAAN AA GAYA!!' },
      { p: 'Ek second mein poore bazaar mein haa-haa-kaar mach gaya! Sabziwala kaddu chhod ke bhaaga. Dukaandaaron ne shutter gira diye. Dada-ji apna sir dabaa ke gali mein daud gaye!' },
      { p: 'Ek maa apne bachche ko kheench kar cheekhi — “Bhaago! Zinda insaan aa gaya! Saans le raha hai!!”' }
    ]},
    { page: 28, chapter: 'ch2', heading: 'Duniya Ulti Hai!', blocks: [
      { p: '5 second mein poora bhara market bilkul khaali ho gaya. Paanchon dost beech sadak pe hairaan khade the.' },
      { who: 'Harry', d: 'Ruko… kya abhi-abhi poora bhoot shahar mujhse darr ke bhaag gaya? Rashmika, main khatarnaak lagta hoon na?' },
      { who: 'Rashmika', d: 'Haan hero… par 10 minute pehle tum chipkali dekh ke kursi pe chadh gaye the.' },
      { who: 'Kabir', d: 'Bhai, sab sapna hai. Mujhe zor se chootki kaato.' },
      { p: 'Roman ne zor se kaat di. Kabir chillaya — “Oye! Sach mein dard hua!”' }
    ]},
    { page: 29, chapter: 'ch2', heading: 'Alarm Ki Ghanti', blocks: [
      { p: 'Hansi sirf das second rahi. Achanak chhaton par laal lanterns jal uthin aur door se lohe ki ghanti bajne lagi.' },
      { sfx: 'DONG! DONG! DONG!' },
      { p: 'Aam bhoot darr ke chhup gaye… par bhookhe shikari (hunters) bahar nikal aaye the.' },
      { p: 'Tabhi ek pillar ke peeche se ek patla, jhukta hua haath nikla aur Roman ki collar pakad li.' },
      { who: 'Awaaz', d: 'Neeche baori mein koodo bevakoofon! Jaldi — warna tumhari khushboo pakad lenge!' }
    ]},
    { page: 30, chapter: "ch2", heading: "Vetaal Kaka",
      blocks: [
      {"p":"Paanchon dost tezi se zameen ke neeche jaati gehri seedhiyon se utar gaye — ye Gujarat ki purani stepwell (vav) jaisi thi. Upar ka patthar dhadaam se band ho gaya."},
      {"p":"Saamne safed uljhe baal, chamakdaar peeli aankhein aur puraani neeli shawl mein ek buzurg muskura raha tha. Uske haath mein peetal ki laathi thi."},
      {"who":"Roman","d":"Betaal! Paheli wale. Kaka, pehle bachaa lo, quiz baad mein le lena."},
      {"who":"Vetaal Kaka","d":"Vetaal Kaka bol, beta! Retired paheli-maker aur full-time chai lover. Tum log abhi seedha maut ke bazaar mein ghus aaye the."}
    ]},
    { page: 31, chapter: "ch2", heading: "Pretlok Ka Sach",
      blocks: [
      {"p":"Vetaal Kaka ne hawa mein dhue se ek tasveer banayi — ek bhoot maa apne chhote bachche ko sula rahi thi aur dara rahi thi."},
      {"who":"Vetaal Kaka","d":"Insaano ki tarah yahan bhoot bhi apne bachchon ko daraate hain: “Khaana khaa lo warna zinda INSAAN aa ke tumpe saans maar dega!”"},
      {"who":"Nancy","d":"Wait… matlab yahan hum myth hain?"},
      {"who":"Vetaal Kaka","d":"Yahan afwaah hai ki zinda insaan ki shadow se chipak kar bhoot bahar ja sakta hai. Isliye shikari tumhare peeche hain. Par bahar Pretlok ka jaadu nahi chalta. Gate par hi unhe rokna hoga."},
      {"who":"Roman","d":"Matlab hum yahan tourist bhi hain aur free ride bhi. Great. Kisi ko lift nahi deni."}
    ]},
    { page: 32, chapter: "ch2", heading: "Saat Duniya (Seven Realms)",
      blocks: [
      {"p":"Vetaal Kaka ne kaale paani pe ek chamakta map khola. Usme saat alag ilake dikh rahe the."},
      {"p":"1. Chudail Gaon. 2. Pishach Shamshan. 3. Yakshini Jungle. 4. Jinn Sultanat. 5. Brahmarakshas Library. 6. Khavis Pahad. 7. Betaal Darbaar."},
      {"who":"Vetaal Kaka","d":"Earth wapas jaane ka safe exit seventh realm ke paar hai. Woh sunrise se kuch minute pehle khulta hai. Entry waale raaste se ab waapas nahi ja sakte."},
      {"who":"Kabir","d":"Aur agar hum subah tak nahi pahunche?"},
      {"who":"Vetaal Kaka","d":"Toh ek saal ka wait. Aaj wali Amavasya par hi yeh raasta khulta hai. Subah se pehle pahunchna hoga."}
    ]},
    { page: 33, chapter: "ch2", heading: "Lohe Ki Keel Aur Namak",
      blocks: [
      {"p":"Vetaal Kaka ne darwaze ke neele nishaan par lohe ki keel lagayi. Bahar ke nakhun wahin ruk gaye."},
      {"who":"Roman","d":"Yeh seal hai. Yahan loha isko lock karta hai. Ghar ki keel se aisa kuch nahi hoga — woh bas photo taangegi."},
      {"p":"Kaka ne ek matka khola. Andar Pretlok ki neeli mitti aur raakh thi."},
      {"who":"Vetaal Kaka","d":"Chehre aur haathon pe lagao. Yahan ki mitti tumhari body heat chhupa degi."},
      {"who":"Nancy","d":"Kitni der?"},
      {"who":"Roman","d":"Jab tak sookhe ya dhule nahi. Baarish dikhe toh hero wali slow-motion entry mat lena."}
    ]},
    { page: 34, chapter: "ch2", heading: "Harry Aur Rashmika Ki Mitti",
      blocks: [
      {"p":"Rashmika ne halke haathon se thandi mitti lekar Harry ki naak pe laga di."},
      {"who":"Rashmika","d":"Hilo mat Harry! Tum bhoot ban ke bhi bahut cute lag rahe ho."},
      {"p":"Harry ki saans tham gayi — uska dil achanak itni zor se bajne laga jaise shaadi ka dhol ho!"},
      {"sfx":"DHUM! DHUM! DHUM!"},
      {"who":"Roman","d":"Harry, saans normal. Teri crush ko pata chal gaya, ab poore bazaar ko announcement mat bhej."}
    ]},
    { page: 35, chapter: 'ch2', heading: 'Ghost-Walk Training', blocks: [
      { p: 'Vetaal Kaka ne sikhaya: “Ghosts gardan seedhi rakhte hain, lambi saans nahi lete, aur halke tairte hain.”' },
      { p: 'Roman ne ajeeb si shakal bana ke acting ki — “Ooh, main exam result ka intezaar karte-karte mar gaya!” Sab hans pade.' },
      { p: 'Harry ne bhi udne ki koshish ki… par apni hi lace mein phans ke zameen pe seedha moonh ke bal phisal gaya.' },
      { sfx: 'SKIIID! BONK!' },
      { who: 'Vetaal Kaka', d: 'Arre beta, bhoot udte hain — zameen pe pocha nahi maarte!' }
    ]},
    { page: 36, chapter: "ch2", heading: "Ulte Joote Ka Prank",
      blocks: [
      {"p":"Roman chupke se Harry ke paas gaya aur uske kaan mein dheere se phusphusaya."},
      {"who":"Roman","d":"Tere joote ulte honge toh local lagega… arre, joke tha! Harry, pehen mat—"},
      {"p":"Harry ne bina soche-samjhe apne laal sneakers utaare aur left wala right mein, right wala left mein pehen liye."},
      {"who":"Harry","d":"Sach mein? Full swag lag raha hai na?"},
      {"p":"Harry apne joote dikhane Rashmika ke paas chala gaya. Roman use rokne hi wala tha ki upar se ghanti baj uthi."}
    ]},
    { page: 37, chapter: 'ch2', heading: 'Kabir Ka Thanda Haath', blocks: [
      { p: 'Vetaal Kaka sabko ek-ek kar ke dekh rahe the. Jab wo Kabir ke paas aaye, toh unki peeli aankhein thodi chhoti ho gayi.' },
      { who: 'Vetaal Kaka', d: 'Ajeeb baat hai beta… tune abhi tak thandi mitti lagayi bhi nahi, phir bhi tera haath barf jaisa thanda kyun hai?' },
      { p: 'Kabir ne ek second mein muskura kar kaha, “Aadat hai Kaka. Darr nahi lagta isliye khoon shaant rehta hai.”' },
      { p: 'Vetaal Kaka ne kuch nahi kaha, par unhone uski taraf do baar peeche mud kar dekha.' }
    ]},
    { page: 38, chapter: "ch2", heading: "Teen Tohfe",
      blocks: [
      {"p":"Nikalne se pehle Vetaal Kaka ne teen chhote tohfe diye."},
      {"p":"Nancy ko ek purana peetal ka compass — jo illusions ko chhod kar seedha sunrise ki taraf point karta hai."},
      {"p":"Roman ko chamakta hua neela sendha namak. Aur Harry ko ek chhoti si peetal ki ghanti."},
      {"who":"Vetaal Kaka","d":"Yeh ghanti mushkil mein himmat yaad dilayegi. Aur neela namak bacha ke rakhna — gate par bhi zaroorat pad sakti hai."}
    ]},
    { page: 39, chapter: 'ch2', heading: 'Upar Shikari Aa Gaye!', blocks: [
      { p: 'Achanak upar ki chhat par bhaari zanjeeron aur nakhunon ki awaaz goonji. Mitti sabke sir pe girne lagi!' },
      { sfx: 'SCRAAAAAPE!' },
      { p: 'Vetaal Kaka ne jharne ke peeche chhupa ek secret gate khol diya.' },
      { who: 'Vetaal Kaka', d: 'Bhaago is tunnel se! Seedha Chudail Gaon! Main 7th Gate pe milunga — agar zinda bache toh!' }
    ]},
    { page: 40, chapter: "ch2", heading: "Tunnel Mein Daud",
      blocks: [
      {"p":"Paanchon dost patli andheri tunnel mein daudne lage. Saamne laal aur neeli dhundh chamak rahi thi."},
      {"p":"Peeche achanak Nancy ne Harry ke pair dekhe aur sir pakad liya."},
      {"who":"Nancy","d":"Harry… kya tune sach mein joote ulte pehne hain?"},
      {"who":"Harry","d":"Roman ne bola tha Chudailon ko pasand hai!"},
      {"who":"Nancy","d":"Roman, ghar pahunch ke tera PlayStation main chhupaungi."},
      {"who":"Roman","d":"Harry, meri galti. Bahar pahunchte hi seedhe karwaata hoon. Tab tak dheere."}
    ]},
    { page: 41, chapter: 'ch2', heading: 'Tez Chameli Ki Khushboo', blocks: [
      { p: 'Jaise hi tunnel khatam hui, ek badi si ghaati unke saamne thi. Hawa mein tez chameli, geeli laal mitti, aur purane shaadi ke kapdon jaisi khushboo bhari thi.' },
      { p: 'Chaaron taraf laal kapdon mein saji auratein haath mein neeli batti wala diya lekar shaanti se tair rahi thi.' },
      { p: 'Sabke pair aage nahi… peeche ki taraf the.' }
    ]},
    { page: 42, chapter: "ch2", heading: "Ch 2 End — Realm I Ka Rule",
      blocks: [
      {"p":"Roman ne sabko ek khambe ke peeche bula kar dheere se teen rule bataye."},
      {"who":"Roman","d":"Quick briefing: free paan mat lena, yahan khaaya toh yahin atakoge. Copy wali awaaz ko reply mat karna. Aur Harry… free likha ho toh pehle mujhse poochhna."},
      {"p":"Saamne Chudail Gaon ka bada darwaza khul gaya. Neeli battiyaan jhalmala rahi thi."},
      {"sfx":"END OF CHAPTER 2"}
    ]}
  ];

  P.forEach((pg) => window.PRETLOK_NOVEL.push(pg));
})();
