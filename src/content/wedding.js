// All invitation text lives here, in both scripts. Edit freely —
// every component reads from this file through the <T /> helper.

export const WEDDING = {
  // 30 Dec 2026, 3:10 PM IST (muhurta)
  muhurtaISO: '2026-12-30T15:10:00+05:30',
  mapsQuery: 'Shree Ram Palace Kashil Patan Satara',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Ram+Palace+Kashil+Patan+Satara',
  addressEn: 'Shree Ram Palace, Kashil, Taluka Patan, Zilla Satara, Maharashtra',
  addressMr: 'श्री राम पैलेस, काशीळ, तालुका पाटण, जिल्हा सातारा, महाराष्ट्र',
}

// Calendar events (UTC times; IST = UTC + 5:30)
export const EVENTS = {
  haldi: {
    id: 'haldi',
    title: 'Haldi · Vikram & Priyanka',
    start: '20261230T063000Z', // 12:00 PM IST
    end: '20261230T073000Z', //   1:00 PM IST
  },
  wedding: {
    id: 'wedding',
    title: 'Shubh Vivah · Vikram & Priyanka',
    start: '20261230T094000Z', // 3:10 PM IST
    end: '20261230T114000Z', //   5:10 PM IST (approx.)
  },
}

// Background music — starts when a guest taps the curtain open (browsers only allow
// sound after a tap). `mr` plays for मराठी and Both, `en` for English.
// Files live in public/audio/ and are loudness-matched (about -14 LUFS), so they share
// one `volume` (0–1). Unprocessed originals are kept in audio-originals/ (not published).
const audio = (file) => `${import.meta.env.BASE_URL}audio/${file}`
export const MUSIC = {
  mr: { src: audio('marathi.mp3'), title: 'वाटेवरी मोगरा · Vatevari Mogra', volume: 0.7 },
  en: { src: audio('english.mp3'), title: 'Ordinary · Alex Warren', volume: 0.7 },
}

export const S = {
  invocation: { mr: '॥ श्री गणेशाय नमः ॥', en: 'Shri Ganeshaya Namah' },
  title: { mr: '॥ शुभविवाह ॥', en: 'Shubh Vivah · The Wedding' },
  tapToOpen: { mr: 'उघडण्यासाठी स्पर्श करा', en: 'Tap to Open' },
  gettingMarried: { mr: 'आम्ही विवाहबंधनात अडकत आहोत', en: "We're getting married" },
  groomPrefix: { mr: 'चि.', en: '' },
  groom: { mr: 'विक्रम', en: 'Vikram' },
  bridePrefix: { mr: 'चि. सौ. कां.', en: '' },
  bride: { mr: 'प्रियंका', en: 'Priyanka' },
  and: { mr: 'आणि', en: '&' },
  inviteBody: {
    mr: 'वडीलधाऱ्यांच्या आशीर्वादाने, चि. विक्रम व चि. सौ. कां. प्रियंका यांच्या शुभविवाह सोहळ्यास आपण सहकुटुंब, सहपरिवार उपस्थित राहून वधू-वरांस शुभाशीर्वाद द्यावेत, ही आग्रहाची विनंती.',
    en: 'With the blessings of our elders, we warmly invite you and your family to grace the wedding of Vikram & Priyanka, and to bless the couple as they begin their journey together.',
  },
  dateLong: { mr: 'बुधवार, ३० डिसेंबर २०२६', en: 'Wednesday, 30 December 2026' },
  hostsLabel: { mr: 'निमंत्रक', en: 'With love from' },
  hosts: { mr: 'समस्त लोरे व रोकडे परिवार', en: 'The Lore & Rokade Families' },
  scrollHint: { mr: 'खाली सरकवा', en: 'Scroll' },

  // Scratch card
  scratchTitle: { mr: 'खरवडा आणि तारीख पाहा', en: 'Scratch to Reveal' },
  scratchHelp: { mr: 'हृदयावर बोट फिरवा', en: 'Swipe across the heart' },
  revealInstantly: { mr: 'लगेच दाखवा', en: 'Reveal instantly' },
  saveTheDate: { mr: 'तारीख राखून ठेवा', en: 'Save the Date' },
  addToCalendar: { mr: 'कॅलेंडरमध्ये जोडा', en: 'Add to Calendar' },
  googleCal: { mr: 'Google Calendar', en: 'Google Calendar' },
  icsCal: { mr: 'Apple / Outlook (.ics)', en: 'Apple / Outlook (.ics)' },
  savedCopied: { mr: 'निमंत्रण कॉपी झाले — शेअर करा!', en: 'Invite copied — paste it anywhere!' },
  shareText: {
    mr: '॥ शुभविवाह ॥ चि. विक्रम व चि. सौ. कां. प्रियंका — बुधवार, ३० डिसेंबर २०२६, दुपारी ३:१० वा., श्री राम पैलेस, काशीळ, सातारा.',
    en: 'Save the date! Vikram & Priyanka are getting married — Wednesday, 30 Dec 2026, 3:10 PM at Shree Ram Palace, Kashil, Satara.',
  },

  // Countdown + timeline
  countdownTitle: { mr: 'शुभमुहूर्ताची प्रतीक्षा', en: 'Counting down to forever' },
  countdownSub: { mr: '३० डिसेंबर, दुपारी ३:१० (IST)', en: '30 December · 3:10 PM IST' },
  days: { mr: 'दिवस', en: 'Days' },
  hours: { mr: 'तास', en: 'Hours' },
  minutes: { mr: 'मिनिटे', en: 'Minutes' },
  seconds: { mr: 'सेकंद', en: 'Seconds' },
  married: { mr: 'शुभमंगल सावधान! 🌼', en: 'Just married — thank you for the blessings!' },
  timelineTitle: { mr: 'सोहळ्यांचा कार्यक्रम', en: 'Ceremony timeline' },
  timelineHint: { mr: 'तपशील पाहण्यासाठी सोहळ्यावर टॅप करा', en: 'Tap a ceremony for the details' },
  vibe: { mr: 'वातावरण', en: 'The vibe' },
  wear: { mr: 'काय परिधान करावे', en: 'What to wear' },
  palette: { mr: 'रंगसंगती', en: 'Colour notes' },
  remindMe: { mr: 'आठवण ठेवा', en: 'Remind me' },

  // Venue
  venueTitle: { mr: 'विवाहस्थळ', en: 'Venue' },
  venueName: { mr: 'श्री राम पैलेस, काशीळ', en: 'Shree Ram Palace, Kashil' },
  venueLine: { mr: 'तालुका पाटण, जिल्हा सातारा, महाराष्ट्र', en: 'Taluka Patan, Zilla Satara, Maharashtra' },
  copyAddress: { mr: 'पत्ता कॉपी करा', en: 'Copy address' },
  copied: { mr: 'पत्ता कॉपी झाला', en: 'Address copied' },
  copyFailed: { mr: 'कॉपी झाले नाही — पत्ता निवडून कॉपी करा', en: "Couldn't copy — select the address to copy it" },
  openMaps: { mr: 'नकाशात उघडा', en: 'Open in Google Maps' },
  routeTitle: { mr: 'प्रवासाचा मार्ग', en: 'Route & travel vibe' },
  routeFrom: { mr: 'कुठून येताय?', en: 'Coming from' },
  startDirections: { mr: 'मार्ग सुरू करा', en: 'Start directions' },
  approx: { mr: 'अंदाजे', en: 'approx.' },
  landmarkTitle: { mr: 'खुणा', en: 'Landmark tips' },
  mapNote: { mr: 'नकाशा प्रमाणात नाही', en: 'Schematic — not to scale' },

  // Gallery
  galleryTitle: { mr: 'आठवणींचा अल्बम', en: 'Memories & moments' },
  gallerySub: {
    mr: 'साक्षगंध, प्री-वेडिंग व केळवणच्या आठवणी आल्या आहेत; विवाह सोहळ्याचा अल्बम लवकरच',
    en: 'Engagement, pre-wedding and Kelvan memories are here; the wedding album is coming soon',
  },

  // Blessings
  blessTitle: { mr: 'आशीर्वाद पाठवा', en: 'Send Blessings' },
  blessSub: { mr: 'एक शुभेच्छा निवडा किंवा स्वतः लिहा', en: 'Pick a wish or write your own' },
  yourName: { mr: 'आपले नाव (आवश्यक)', en: 'Your name (required)' },
  nameNeeded: { mr: 'कृपया आपले नाव लिहा', en: 'Please add your name' },
  yourWish: { mr: 'आपला संदेश…', en: 'Your message…' },
  send: { mr: 'आशीर्वाद द्या', en: 'Send blessing' },
  sentThanks: { mr: 'आपल्या आशीर्वादाबद्दल धन्यवाद!', en: 'Thank you for your blessing!' },
  sendWhatsApp: { mr: 'WhatsApp वर पाठवा', en: 'Share on WhatsApp' },
  wallTitle: { mr: 'आशीर्वादांची भिंत', en: 'Blessings wall' },
  // used only while Firebase isn't set up (see README)
  wallNote: {
    mr: 'आपले संदेश या उपकरणावरच जतन होतात.',
    en: 'Wishes are saved on this device only.',
  },
  wallNoteShared: {
    mr: 'आपला संदेश व नाव सर्व पाहुण्यांना दिसेल.',
    en: 'Your wish and name are visible to every guest.',
  },
  wallLoading: { mr: 'आशीर्वाद येत आहेत…', en: 'Loading blessings…' },
  wallError: {
    mr: 'आशीर्वाद आत्ता दाखवता आले नाहीत. थोड्या वेळाने पुन्हा पहा.',
    en: "Couldn't load the blessings right now. Please check back soon.",
  },
  wallMore: { mr: 'आणखी आशीर्वाद पहा', en: 'Show more blessings' },
  sendFailed: {
    mr: 'आशीर्वाद पाठवता आला नाही. कृपया पुन्हा प्रयत्न करा.',
    en: "Couldn't send your blessing. Please try again.",
  },

  footerLine: { mr: 'आपल्या उपस्थितीची आतुरतेने वाट पाहत आहोत', en: 'We look forward to celebrating with you' },
}

export const TIMELINE = [
  {
    id: 'haldi',
    name: { mr: 'हळदी', en: 'Haldi' },
    time: { mr: 'दुपारी १२ ते १', en: '12:00 PM – 1:00 PM' },
    accent: '#E8B33A',
    swatches: ['#E8B33A', '#F2CF6B', '#F6E7B0', '#E58F3A'],
    vibe: {
      mr: 'वधू-वरांना हळद लावून मंगलकामना करण्याचा आनंदी, हसरा सोहळा — झेंडूची फुले, गाणी आणि थोडीशी पिवळी धमाल!',
      en: 'A sunny, laughter-filled hour as turmeric paste is smoothed on the couple for glow and good fortune — marigolds, songs and a little happy mess.',
    },
    wear: {
      mr: 'पिवळे, केशरी किंवा झेंडू रंगाचे सुती कपडे — थोडी हळद लागली तरी चालेल असे.',
      en: "Yellow, mustard or marigold tones in breathable cotton — something you won't mind getting a little haldi on.",
    },
  },
  {
    id: 'wedding',
    name: { mr: 'शुभविवाह', en: 'Wedding Ceremony' },
    time: { mr: 'दुपारी ३:१० वाजता', en: '3:10 PM' },
    accent: '#4E5D46',
    swatches: ['#4E5D46', '#C8A97E', '#F7F2E8', '#E9C9BD'],
    vibe: {
      mr: 'दुपारी ३:१० चा शुभमुहूर्त — मंगलाष्टकांचे सूर, अंतरपाट दूर होताच वधू-वरांवर अक्षतांचा वर्षाव.',
      en: 'The auspicious 3:10 PM muhurta — Mangalashtaka are sung, the antarpat is lowered, and everyone showers akshata on the couple.',
    },
    wear: {
      mr: 'पारंपरिक पोशाख — पैठणी, नऊवारी, कुर्ता किंवा शेरवानी व फेटा. थोडे लवकर येऊन अक्षतांसाठी स्थानापन्न व्हा.',
      en: 'Traditional festive wear — paithani or nauvari, kurta or sherwani with a pheta. Come a little early so you are seated for the akshata.',
    },
  },
]

// Approximate road notes for the venue explorer. Distances are rounded.
export const ROUTES = [
  {
    id: 'satara',
    name: { mr: 'सातारा', en: 'Satara' },
    distance: { mr: '~२६ किमी · ३५–४५ मि.', en: '~26 km · 35–45 min' },
    mode: 'car',
    route: {
      mr: 'पुणे–बंगळूर महामार्गाने (NH48) कराडच्या दिशेने दक्षिणेकडे; नागठाणे, अतित ओलांडल्यावर काशीळ.',
      en: 'Head south on the Pune–Bengaluru highway (NH48) towards Karad, past Nagthane and Atit, to Kashil.',
    },
    vibe: {
      mr: 'छोटा, सरळ महामार्ग प्रवास — हळदीपूर्वी चहासाठी वेळ मिळेल.',
      en: 'A short, straight highway hop — time for a chai before the haldi.',
    },
    origin: 'Satara, Maharashtra',
  },
  {
    id: 'karad',
    name: { mr: 'कराड', en: 'Karad' },
    distance: { mr: '~२६ किमी · ३५–४५ मि.', en: '~26 km · 35–45 min' },
    mode: 'car',
    route: {
      mr: 'NH48 ने साताऱ्याच्या दिशेने उत्तरेकडे; उंब्रज ओलांडल्यावर सुमारे १० किमीवर काशीळ.',
      en: 'Take NH48 north towards Satara; Kashil comes up about 10 km after Umbraj.',
    },
    vibe: {
      mr: 'कृष्णा नदीच्या काठाने हिरवागार प्रवास.',
      en: 'A green run alongside the Krishna valley.',
    },
    origin: 'Karad, Maharashtra',
  },
  {
    id: 'pune',
    name: { mr: 'पुणे', en: 'Pune' },
    distance: { mr: '~१४० किमी · २.५–३ तास', en: '~140 km · 2.5–3 hr' },
    mode: 'car',
    route: {
      mr: 'NH48 ने खेड-शिवापूर, खंबाटकी घाट मार्गे सातारा; पुढे कराडच्या दिशेने सुमारे २६ किमी.',
      en: 'NH48 south via Khed-Shivapur and the Khambatki ghat to Satara, then ~26 km further towards Karad.',
    },
    vibe: {
      mr: 'घाटातील डिसेंबरचे धुके — सकाळी लवकर निघा.',
      en: 'Misty December ghat views — leave early and enjoy the drive.',
    },
    origin: 'Pune, Maharashtra',
  },
  {
    id: 'mumbai',
    name: { mr: 'मुंबई', en: 'Mumbai' },
    distance: { mr: '~२९० किमी · ५–६ तास', en: '~290 km · 5–6 hr' },
    mode: 'car',
    route: {
      mr: 'मुंबई–पुणे द्रुतगती मार्ग, नंतर NH48 ने सातारा मार्गे काशीळ. रेल्वेने: सातारा किंवा कराड स्थानक.',
      en: 'Mumbai–Pune Expressway, then NH48 via Satara to Kashil. By rail: get off at Satara or Karad station.',
    },
    vibe: {
      mr: 'सह्याद्रीतून लांबचा, निसर्गरम्य प्रवास — वाटेत नाश्त्याचा थांबा नक्की!',
      en: 'A long, scenic Sahyadri road trip — plan a breakfast stop on the way.',
    },
    origin: 'Mumbai, Maharashtra',
  },
]

export const LANDMARKS = [
  {
    mr: 'काशीळ हे साताऱ्या–कराडच्या मध्ये, NH48 वर, कृष्णा व उरमोडी नद्यांच्या संगमाजवळ आहे.',
    en: 'Kashil sits on NH48 midway between Satara and Karad, near the Krishna–Urmodi confluence.',
  },
  {
    mr: 'पाल (खंडोबा) कडे जाणारा फाटा काशीळ येथूनच फुटतो.',
    en: 'The turn-off to Pal (Khandoba temple) branches from the highway at Kashil.',
  },
  {
    mr: 'सातारा व कराडहून एस.टी. बस काशीळला थांबतात.',
    en: 'MSRTC buses from Satara and Karad stop at Kashil.',
  },
]

export const BLESSINGS = [
  {
    mr: 'सुखी संसारासाठी मनःपूर्वक शुभेच्छा!',
    en: 'Wishing you a lifetime of love and laughter!',
  },
  {
    mr: 'तुमचे नाते प्रत्येक ऋतूत असेच बहरत राहो.',
    en: 'May your bond bloom in every season.',
  },
  {
    mr: 'नव्या आयुष्याच्या वाटचालीस भरभरून आशीर्वाद!',
    en: 'Heartfelt blessings as you begin this new journey together.',
  },
  {
    mr: 'लक्ष्मी-नारायणाचा जोडा सदैव आनंदी राहो.',
    en: 'May you always be as happy as you are today.',
  },
]
