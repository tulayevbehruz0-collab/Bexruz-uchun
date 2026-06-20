const allQuestions = {

  umumiy: [
    {
      question: "Dunyo bo'yicha eng ko'p gapiriladigan til qaysi?",
      options: ["Ingliz tili", "Xitoy tili (Mandarin)", "Ispan tili", "Arab tili"],
      correct: 1,
      explanation: "Mandarin xitoy tili ~1.1 milliard ona tilida so'zlashuvchi bilan birinchi o'rinda turadi."
    },
    {
      question: "Yer yuzidagi eng chuqur okean qaysi?",
      options: ["Atlantik okean", "Hind okeani", "Tinch okean", "Arktika okeani"],
      correct: 2,
      explanation: "Tinch okean eng chuqur bo'lib, Mariana chuqurchasi 11,034 metr chuqurlikka ega."
    },
    {
      question: "Quyosh sistemasida eng katta sayyora qaysi?",
      options: ["Saturn", "Neptun", "Yupiter", "Uran"],
      correct: 2,
      explanation: "Yupiter quyosh sistemasidagi eng katta sayyora hisoblanadi."
    },
    {
      question: "1 yilda necha kun bor?",
      options: ["364", "365", "366", "360"],
      correct: 1,
      explanation: "Oddiy yilda 365 kun, kabisa yilida esa 366 kun bo'ladi."
    },
    {
      question: "Insonning tanasida nechta suyak bor (kattalar)?",
      options: ["206", "212", "198", "220"],
      correct: 0,
      explanation: "Kattalar tanasida 206 ta suyak mavjud."
    },
    {
      question: "Eng katta qit'a qaysi?",
      options: ["Afrika", "Amerika", "Osiyo", "Antarktida"],
      correct: 2,
      explanation: "Osiyo qit'asi 44.6 million km² maydoni bilan eng katta qit'adir."
    },
    {
      question: "Qaysi rang ko'z uchun eng qulay hisoblanadi?",
      options: ["Qizil", "Ko'k", "Yashil", "Sariq"],
      correct: 2,
      explanation: "Yashil rang ko'z uchun eng qulay rang hisoblanadi."
    },
    {
      question: "Internet qachon ixtiro qilingan?",
      options: ["1969", "1991", "1985", "2000"],
      correct: 0,
      explanation: "ARPANET tarmog'i 1969 yilda yaratilgan, bu internetnig asosi hisoblanadi."
    },
    {
      question: "Eng katta cho'l qaysi?",
      options: ["Sahara", "Gobi", "Antarktida", "Arabiston"],
      correct: 2,
      explanation: "Antarktida 14.2 million km² bilan dunyodagi eng katta cho'ldir (sovuq cho'l)."
    },
    {
      question: "Vizual ranglar spektrida nechtadan rang bor?",
      options: ["5", "6", "7", "8"],
      correct: 2,
      explanation: "Kamalak ranglarida 7 ta rang: qizil, to'q sariq, sariq, yashil, ko'k, nil, binafsha."
    }
  ],

  tarix: [
    {
      question: "O'zbekiston qachon mustaqillikka erishdi?",
      options: ["1990-yil", "1991-yil", "1992-yil", "1993-yil"],
      correct: 1,
      explanation: "O'zbekiston 1991-yil 1-sentabrda mustaqilligini e'lon qildi."
    },
    {
      question: "Amir Temur qaysi yili tug'ilgan?",
      options: ["1320", "1336", "1350", "1370"],
      correct: 1,
      explanation: "Sohibqiron Amir Temur 1336-yili Shahrisabz yaqinida tug'ilgan."
    },
    {
      question: "Ikkinchi Jahon urushi qachon boshlangan?",
      options: ["1937", "1938", "1939", "1940"],
      correct: 2,
      explanation: "Ikkinchi Jahon urushi 1939-yil 1-sentabrda boshlangan."
    },
    {
      question: "Buyuk Ipak yo'li qaysi ikki hududni bog'lagan?",
      options: ["Yevropa va Afrika", "Xitoy va O'rta er dengizi", "Hindiston va Rossiya", "Arab va Yevropa"],
      correct: 1,
      explanation: "Buyuk Ipak yo'li Xitoydan O'rta er dengizigacha cho'zilgan savdo yo'li."
    },
    {
      question: "Al-Xorazmiy kim bo'lgan?",
      options: ["Shoir", "Matematik va astronom", "Tabib", "Sarkarda"],
      correct: 1,
      explanation: "Muhammad ibn Muso al-Xorazmiy buyuk matematik va astronom, algebra fanining asoschilaridan biri."
    },
    {
      question: "Samarqanddagi Registon maydoni qachon qurilgan?",
      options: ["XIV asr", "XV asr", "XVI asr", "XVII asr"],
      correct: 1,
      explanation: "Registon majmuasi asosan XV asrda Temuriylar davrida qurilgan."
    },
    {
      question: "Birinchi kosmosga uchgan inson kim?",
      options: ["Neil Armstrong", "Yuriy Gagarin", "Buzz Aldrin", "Alan Shepard"],
      correct: 1,
      explanation: "Yuriy Gagarin 1961-yil 12-aprelda kosmosga uchgan birinchi inson bo'ldi."
    },
    {
      question: "Ulug'bek rasadxonasi qaysi shaharda joylashgan?",
      options: ["Buxoro", "Toshkent", "Samarqand", "Xiva"],
      correct: 2,
      explanation: "Mirzo Ulug'bek rasadxonasi Samarqandda joylashgan."
    },
    {
      question: "Ibn Sino asosan qaysi sohada mashhur?",
      options: ["Matematika", "Tibbiyot va falsafa", "Astronomiya", "Arxitektura"],
      correct: 1,
      explanation: "Abu Ali ibn Sino (Avitsenna) tibbiyot va falsafa sohasidagi buyuk olim."
    },
    {
      question: "Berlin devori qachon qurilgan?",
      options: ["1955", "1961", "1968", "1971"],
      correct: 1,
      explanation: "Berlin devori 1961-yil 13-avgustda qurilishga boshlangan."
    }
  ],

  fan: [
    {
      question: "Suv qanday kimyoviy formulaga ega?",
      options: ["H3O", "H2O", "HO2", "H2O2"],
      correct: 1,
      explanation: "Suv H2O formulasiga ega: ikkita vodorod va bitta kislorod atomi."
    },
    {
      question: "Yorug'lik tezligi qancha?",
      options: ["200,000 km/s", "250,000 km/s", "300,000 km/s", "350,000 km/s"],
      correct: 2,
      explanation: "Yorug'lik tezligi taxminan 299,792 km/s, ya'ni ~300,000 km/s."
    },
    {
      question: "DNA nima degan so'z?",
      options: [
        "Deoxyribonucleic Acid",
        "Diribonucleic Atom",
        "Dynamic Nuclear Acid",
        "Dimensional Nucleic Agent"
      ],
      correct: 0,
      explanation: "DNA - Deoxyribonucleic Acid (Dezoksiribonuklein kislota)."
    },
    {
      question: "Insonning normal tana harorati qancha?",
      options: ["35.5°C", "36.6°C", "37.5°C", "38°C"],
      correct: 1,
      explanation: "Insonning normal tana harorati 36.6°C hisoblanadi."
    },
    {
      question: "Eng yengil kimyoviy element qaysi?",
      options: ["Geliy", "Kislorod", "Vodorod", "Azot"],
      correct: 2,
      explanation: "Vodorod (H) - atom massasi 1 bo'lgan eng yengil kimyoviy element."
    },
    {
      question: "Quyosh Yerdan taxminan qancha masofada joylashgan?",
      options: ["100 mln km", "150 mln km", "200 mln km", "250 mln km"],
      correct: 1,
      explanation: "Quyoshdan Yergacha bo'lgan o'rtacha masofa taxminan 150 million km."
    },
    {
      question: "Pythonni kim yaratgan?",
      options: ["Bill Gates", "Guido van Rossum", "Linus Torvalds", "James Gosling"],
      correct: 1,
      explanation: "Python dasturlash tili 1991-yilda Guido van Rossum tomonidan yaratilgan."
    },
    {
      question: "WWW nima degan qisqartma?",
      options: [
        "World Wide Web",
        "World Wire Web",
        "Wide World Web",
        "Web Wide World"
      ],
      correct: 0,
      explanation: "WWW - World Wide Web, Tim Berners-Li tomonidan 1991-yilda yaratilgan."
    },
    {
      question: "Inson miyasi taxminan necha foiz suvdan iborat?",
      options: ["55%", "65%", "75%", "85%"],
      correct: 2,
      explanation: "Inson miyasi taxminan 75% suvdan iborat."
    },
    {
      question: "Elektr toki o'lchov birligi nima?",
      options: ["Vatt", "Volt", "Amper", "Om"],
      correct: 2,
      explanation: "Elektr toki kuchi Amper (A) bilan o'lchanadi."
    }
  ],

  sport: [
    {
      question: "FIFA Jahon chempionati qaysi yili birinchi marta o'tkazilgan?",
      options: ["1926", "1930", "1934", "1938"],
      correct: 1,
      explanation: "FIFA Jahon chempionati 1930-yilda Urugvayda birinchi marta o'tkazilgan."
    },
    {
      question: "Lionel Messi qaysi davlatdan?",
      options: ["Braziliya", "Ispaniya", "Argentina", "Urugvay"],
      correct: 2,
      explanation: "Lionel Messi 1987-yil 24-iyunda Argentinaning Rosario shahrida tug'ilgan."
    },
    {
      question: "Olimpiya o'yinlari har necha yilda bir marta o'tkaziladi?",
      options: ["2 yil", "3 yil", "4 yil", "5 yil"],
      correct: 2,
      explanation: "Yozgi Olimpiya o'yinlari har 4 yilda bir marta o'tkaziladi."
    },
    {
      question: "Basketbolda bir to'p qancha ball beradi (odatda)?",
      options: ["1", "2", "3", "4"],
      correct: 1,
      explanation: "Odatdagi to'p 2 ball beradi. 3 ball chizig'idan tashqaridan 3 ball, jarima zarbidan 1 ball."
    },
    {
      question: "Tennisd 'Grand Slam' nechtadan turnirdan iborat?",
      options: ["2", "3", "4", "5"],
      correct: 2,
      explanation: "Grand Slam 4 turnirdan iborat: Avstraliya ochiq, Roland Garros, Wimbledon, US Open."
    },
    {
      question: "Kriket o'yini asosan qaysi mamlakatda mashhur?",
      options: ["Braziliya", "Hindiston", "Xitoy", "Rossiya"],
      correct: 1,
      explanation: "Kriket Hindiston, Pokiston, Angliya va Avstraliyada keng tarqalgan."
    },
    {
      question: "Futbolda bir jamoada nechta o'yinchi bo'ladi (maydonda)?",
      options: ["9", "10", "11", "12"],
      correct: 2,
      explanation: "Futbolda har bir jamoa maydonida 11 ta o'yinchi bo'ladi."
    },
    {
      question: "O'zbekiston birinchi Olimpiya oltin medalini qachon qo'lga kiritdi?",
      options: ["1992", "1994", "1996", "2000"],
      correct: 2,
      explanation: "O'zbekiston 1996-yil Atlanta Olimpiadasida birinchi oltin medalini qo'lga kiritdi."
    },
    {
      question: "Ronaldo (Cristiano Ronaldo) qaysi mamlakatdan?",
      options: ["Ispaniya", "Italiya", "Braziliya", "Portugaliya"],
      correct: 3,
      explanation: "Cristiano Ronaldo 1985-yil 5-fevralda Portugaliyaning Madeyra orolida tug'ilgan."
    },
    {
      question: "Suzish bo'yicha eng ko'p Olimpiya medali olgan sportchi kim?",
      options: ["Mark Spitz", "Michael Phelps", "Ian Thorpe", "Ryan Lochte"],
      correct: 1,
      explanation: "Michael Phelps 23 ta oltin medal bilan eng ko'p Olimpiya medali olgan sportchi."
    }
  ]

};
