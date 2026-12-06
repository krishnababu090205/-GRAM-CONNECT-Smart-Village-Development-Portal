export const PROJECT_CATEGORIES = [
  'Digital Village',
  'Drinking Water',
  'Education',
  'Healthcare',
  'Agriculture',
  'Roads and Infrastructure',
  'Employment',
];

export const PROJECT_STATUSES = ['Planned', 'In Progress', 'Completed', 'On Hold'];
export const COMPLAINT_STATUSES = ['Submitted', 'Under Review', 'In Progress', 'Resolved'];

export const sampleVillageInfo = {
  villageName: {
    en: 'Vanamalli Model Gram Panchayat (Demo)',
    te: 'వనమల్లి నమూనా గ్రామ పంచాయతీ (డెమో)',
  },
  district: {
    en: 'Alluri Sitharama Raju (ASR) District, Andhra Pradesh',
    te: 'అల్లూరి సీతారామరాజు (ASR) జిల్లా, ఆంధ్రప్రదేశ్',
  },
  history: {
    en: 'Nestled in the Eastern Ghats of Alluri Sitharama Raju District, this illustrative model Gram Panchayat showcases how eco-conscious heritage—shade-grown coffee, bamboo craft, and community self-help—can combine with clean solar infrastructure and transparent digital governance.',
    te: 'అల్లూరి సీతారామరాజు జిల్లాలోని తూర్పు కనుమల కొండల మధ్య ఉన్న ఈ నమూనా గ్రామ పంచాయతీ—కాఫీ సాగు, వెదురు హస్తకళలు మరియు స్వయం సహాయక సంఘాల సంప్రదాయాలను సోలార్ మరియు డిజిటల్ పారదర్శకతతో ఎలా అనుసంధానించవచ్చో చూపిస్తుంది.',
  },
  populationStats: {
    households: '420 (Demo)',
    totalPopulation: '1,680 (Demo)',
    literacyRate: '68% (Demo)',
    youthCount: '490 (Demo)',
    femalePopulation: '855 (Demo)',
    malePopulation: '825 (Demo)',
  },
  facilities: [
    {
      id: 'fac-1',
      name: { en: 'ZP High School & Smart STEM Wing', te: 'జడ్పీ హైస్కూల్ & స్మార్ట్ STEM విభాగం' },
      type: { en: 'Education', te: 'విద్య' },
      details: {
        en: 'Classes 6–10 with interactive smart boards, Telugu-English library, and solar power backup (demo).',
        te: '6–10 తరగతుల కోసం స్మార్ట్ బోర్డులు, తెలుగు-ఇంగ్లీష్ లైబ్రరీ మరియు సోలార్ బ్యాకప్ (డెమో).',
      },
    },
    {
      id: 'fac-2',
      name: { en: 'Telemedicine & Maternal Sub-Centre', te: 'టెలిమెడిసిన్ & మాతా ఆరోగ్య ఉప-కేంద్రం' },
      type: { en: 'Healthcare', te: 'ఆరోగ్యం' },
      details: {
        en: 'Outpatient diagnostics, cold-chain vaccine storage, and specialist tele-consultations (demo).',
        te: 'రోగ నిర్ధారణ పరీక్షలు, వ్యాక్సిన్ కోల్డ్-చైన్ మరియు టెలి-కన్సల్టేషన్ వసతి (డెమో).',
      },
    },
    {
      id: 'fac-3',
      name: { en: 'GRAM CONNECT Seva Kendra & Wi-Fi Hub', te: 'గ్రామ్ కనెక్ట్ సేవా కేంద్రం & వై-ఫై హబ్' },
      type: { en: 'Digital Governance', te: 'డిజిటల్ పాలన' },
      details: {
        en: 'Public Wi-Fi hotspot, citizen certificate desk, and youth AI & digital literacy terminal (demo).',
        te: 'పబ్లిక్ వై-ఫై హాట్‌స్పాట్, పౌర సేవల డెస్క్ మరియు యువత AI అభ్యాస కేంద్రం (డెమో).',
      },
    },
    {
      id: 'fac-4',
      name: { en: 'Solar Gravity-Fed Water Filtration Tank', te: 'సోలార్ తాగునీటి శుద్ధి & ఓవర్‌హెడ్ ట్యాంక్' },
      type: { en: 'Water & Clean Energy', te: 'తాగునీరు & సోలార్' },
      details: {
        en: 'Solar-pumped clean drinking water network serving 4 demonstration wards (demo).',
        te: '4 నమూనా వార్డులకు సోలార్ పంపింగ్ ద్వారా స్వచ్ఛమైన తాగునీటి సరఫరా (డెమో).',
      },
    },
  ],
  landmarks: [
    {
      id: 'lm-1',
      x: 24,
      y: 34,
      category: 'Education',
      status: 'Operational (Demo)',
      zone: 'Ward 1 – North Ridge',
      metric: '210 Demo Students',
      name: { en: 'ZP High School & Anganwadi', te: 'జడ్పీ హైస్కూల్ & అంగన్‌వాడీ' },
      info: {
        en: 'Smart classroom active • Solar-backed digital library & mid-day kitchen garden.',
        te: 'స్మార్ట్ తరగతి గది సిద్ధం • సోలార్ డిజిటల్ లైబ్రరీ మరియు పాఠశాల తోట.',
      },
    },
    {
      id: 'lm-2',
      x: 51,
      y: 26,
      category: 'Digital Hub',
      status: 'Active Hotspot (Demo)',
      zone: 'Central Square',
      metric: '3 Wi-Fi Zones',
      name: { en: 'Gram Sachivalayam & Digital Kendra', te: 'గ్రామ సచివాలయం & డిజిటల్ కేంద్రం' },
      info: {
        en: 'Community Wi-Fi hub, grievance kiosk, and Youth AI & Digital Literacy workspace.',
        te: 'కమ్యూనిటీ వై-ఫై హబ్, ఫిర్యాదుల కియోస్క్ మరియు యువత AI అభ్యాస కేంద్రం.',
      },
    },
    {
      id: 'lm-3',
      x: 78,
      y: 36,
      category: 'Healthcare',
      status: 'Upgrading 58% (Demo)',
      zone: 'Main Road East',
      metric: 'Tele-Consult Desk',
      name: { en: 'Health & Wellness Sub-Centre', te: 'ఆరోగ్య ఉప-కేంద్రం' },
      info: {
        en: 'Maternal care, primary diagnostics, and scheduled doctor video consultations.',
        te: 'మాతా శిశు సంరక్షణ, ప్రాథమిక పరీక్షలు మరియు వీడియో వైద్య సంప్రదింపులు.',
      },
    },
    {
      id: 'lm-4',
      x: 33,
      y: 67,
      category: 'Water',
      status: '72% Complete (Demo)',
      zone: 'Ward 2–4 Reservoir',
      metric: '420 Tap Goal',
      name: { en: 'Solar Water Filtration Plant', te: 'సోలార్ తాగునీటి శుద్ధి కేంద్రం' },
      info: {
        en: 'Solar-pumped filtration unit supplying clean household tap water across wards.',
        te: 'వార్డులకు స్వచ్ఛమైన ఇంటింటి నల్లా నీటిని అందించే సోలార్ శుద్ధి కేంద్రం.',
      },
    },
    {
      id: 'lm-5',
      x: 68,
      y: 71,
      category: 'Agriculture',
      status: '40% Complete (Demo)',
      zone: 'East Colony FPO',
      metric: '120 Farmers (Demo)',
      name: { en: 'Coffee & Millet Solar Drying Yard', te: 'కాఫీ & చిరుధాన్యాల సోలార్ డ్రైయింగ్ యార్డ్' },
      info: {
        en: 'Shared FPO processing yard for shade-grown coffee grading and millet storage.',
        te: 'గిరిజన రైతు సంఘం కోసం కాఫీ గ్రేడింగ్ మరియు చిరుధాన్యాల నిల్వ కేంద్రం.',
      },
    },
    {
      id: 'lm-6',
      x: 15,
      y: 62,
      category: 'Clean Energy',
      status: '64% Complete (Demo)',
      zone: 'Hamlet Approach',
      metric: '45 Solar Lights',
      name: { en: 'Solar Microgrid & Smart Streetlights', te: 'సోలార్ మైక్రోగ్రిడ్ & స్మార్ట్ వీధి దీపాలు' },
      info: {
        en: 'Eco-friendly solar lighting along school paths, ward junctions, and community halls.',
        te: 'పాఠశాల రహదారులు మరియు కూడళ్లలో పర్యావరణ అనుకూల సోలార్ వీధి దీపాలు.',
      },
    },
  ],
};

export const sampleAnnouncements = [
  {
    _id: 'ann-1',
    title: {
      en: 'Demo Notice: Youth AI & Digital Literacy Weekend Cohort Open',
      te: 'డెమో ప్రకటన: యువత AI & డిజిటల్ అక్షరాస్యత వారాంతపు బ్యాచ్ నమోదు',
    },
    description: {
      en: 'Hands-on training at the Digital Seva Kendra covering productivity software, resume crafting, and safe AI workflows.',
      te: 'డిజిటల్ సేవా కేంద్రంలో కంప్యూటర్ నైపుణ్యాలు, రెజ్యూమ్ తయారీ మరియు సురక్షిత AI వినియోగంపై శిక్షణ.',
    },
    category: { en: 'Youth & AI', te: 'యువత & AI' },
    date: '2026-12-04',
  },
  {
    _id: 'ann-2',
    title: {
      en: 'Demo Notice: Solar Drinking Water Pressure Check in Ward 2 & 3',
      te: 'డెమో ప్రకటన: వార్డు 2 & 3 లో సోలార్ తాగునీటి పైప్‌లైన్ తనిఖీ',
    },
    description: {
      en: 'Technician testing scheduled this Friday morning. Villagers can report tap feedback directly in the Feedback & Complaints tab.',
      te: 'ఈ శుక్రవారం ఉదయం నల్లా నీటి సరఫరా తనిఖీ ఉంటుంది. సూచనలను కమ్యూనిటీ ఫీడ్‌బ్యాక్‌లో తెలపవచ్చు.',
    },
    category: { en: 'Water Grid', te: 'తాగునీరు' },
    date: '2026-12-01',
  },
  {
    _id: 'ann-3',
    title: {
      en: 'Demo Notice: Shade-Grown Coffee & Millet Grading Workshop',
      te: 'డెమో ప్రకటన: కాఫీ & చిరుధాన్యాల నాణ్యత గ్రేడింగ్ శిబిరం',
    },
    description: {
      en: 'Demonstration of moisture meters and solar drying tables for smallholder FPO members.',
      te: 'రైతు ఉత్పత్తిదారుల సంఘం సభ్యుల కోసం తేమ పరీక్షా పరికరాలు మరియు సోలార్ డ్రైయింగ్ టేబుళ్ల ప్రదర్శన.',
    },
    category: { en: 'Eco-Agri', te: 'వ్యవసాయం' },
    date: '2026-11-27',
  },
];

export const sampleProjects = [
  {
    _id: 'proj-1',
    name: {
      en: 'Community Digital Seva & Wi-Fi Kiosk',
      te: 'కమ్యూనిటీ డిజిటల్ సేవా & వై-ఫై కియోస్క్',
    },
    category: 'Digital Village',
    description: {
      en: 'Solar-backed public Wi-Fi hotspot and 6-seat digital literacy lab for students, women SHGs, and farmers (demo project).',
      te: 'విద్యార్థులు, మహిళా సంఘాలు మరియు రైతుల కోసం సోలార్ వై-ఫై మరియు డిజిటల్ అక్షరాస్యత కేంద్రం (డెమో ప్రాజెక్ట్).',
    },
    budget: 450000,
    startDate: '2026-01-15',
    completionDate: '2026-06-30',
    status: 'Completed',
    progress: 100,
    location: { en: 'Gram Sachivalayam Complex', te: 'గ్రామ సచివాలయ ప్రాంగణం' },
  },
  {
    _id: 'proj-8',
    name: {
      en: 'Smart Solar Streetlight Telemetry & Ward Wi-Fi',
      te: 'స్మార్ట్ సోలార్ వీధి దీపాల పర్యవేక్షణ & వార్డు వై-ఫై',
    },
    category: 'Digital Village',
    description: {
      en: 'Installing 45 solar smart streetlights with fault alerts and extending Wi-Fi coverage to Wards 2 & 3 (demo).',
      te: 'వార్డు 2 & 3 లలో 45 సోలార్ స్మార్ట్ వీధి దీపాలు మరియు కమ్యూనిటీ వై-ఫై విస్తరణ (డెమో).',
    },
    budget: 520000,
    startDate: '2026-06-15',
    completionDate: '2027-02-20',
    status: 'In Progress',
    progress: 64,
    location: { en: 'Wards 2 & 3 Junctions', te: 'వార్డు 2 & 3 కూడళ్లు' },
  },
  {
    _id: 'proj-2',
    name: {
      en: 'Solar-Powered Household Drinking Water Grid',
      te: 'సోలార్ ఆధారిత ఇంటింటి తాగునీటి సరఫరా',
    },
    category: 'Drinking Water',
    description: {
      en: 'Elevated storage reservoir with solar pumping and metered household tap connections across 4 wards (demo).',
      te: '4 వార్డులలో ఇంటింటి నల్లా కనెక్షన్లతో సోలార్ పంపింగ్ మరియు తాగునీటి ట్యాంక్ నిర్మాణం (డెమో).',
    },
    budget: 1850000,
    startDate: '2026-03-10',
    completionDate: '2026-12-30',
    status: 'In Progress',
    progress: 72,
    location: { en: 'Wards 1 to 4', te: 'వార్డులు 1 నుండి 4' },
  },
  {
    _id: 'proj-3',
    name: {
      en: 'Smart Classroom & Telugu-English STEM Library',
      te: 'స్మార్ట్ తరగతి గది & తెలుగు-ఇంగ్లీష్ STEM లైబ్రరీ',
    },
    category: 'Education',
    description: {
      en: 'Equipping the village high school with interactive smart boards, bilingual STEM kits, and solar backup lighting (demo).',
      te: 'గ్రామ హైస్కూల్‌లో ఇంటరాక్టివ్ స్మార్ట్ బోర్డులు, ద్విభాషా STEM కిట్లు మరియు సోలార్ లైటింగ్ (డెమో).',
    },
    budget: 620000,
    startDate: '2026-04-01',
    completionDate: '2026-11-15',
    status: 'In Progress',
    progress: 85,
    location: { en: 'ZP High School Campus', te: 'జడ్పీ హైస్కూల్ ప్రాంగణం' },
  },
  {
    _id: 'proj-4',
    name: {
      en: 'Telemedicine & Maternal Nutrition Sub-Centre',
      te: 'టెలిమెడిసిన్ & మాతా శిశు పోషకాహార కేంద్రం',
    },
    category: 'Healthcare',
    description: {
      en: 'Upgrading the health sub-centre with cold-chain storage, diagnostic kits, and specialist video tele-consultation (demo).',
      te: 'కోల్డ్-చైన్ స్టోరేజ్, పరీక్షా పరికరాలు మరియు వీడియో టెలి-కన్సల్టేషన్ డెస్క్‌తో ఆరోగ్య కేంద్ర ఆధునీకరణ (డెమో).',
    },
    budget: 780000,
    startDate: '2026-05-20',
    completionDate: '2027-01-31',
    status: 'In Progress',
    progress: 58,
    location: { en: 'Main Road Sub-Centre', te: 'ప్రధాన రహదారి ఆరోగ్య కేంద్రం' },
  },
  {
    _id: 'proj-5',
    name: {
      en: 'Coffee & Millet Solar Drying Yard and FPO Hub',
      te: 'కాఫీ & చిరుధాన్యాల సోలార్ డ్రైయింగ్ యార్డ్ & FPO హబ్',
    },
    category: 'Agriculture',
    description: {
      en: 'Raised solar drying tables, moisture meters, and shared eco-storage for tribal smallholder farmers (demo).',
      te: 'గిరిజన రైతుల కోసం ఆధునిక సోలార్ డ్రైయింగ్ టేబుళ్లు, తేమ పరీక్షా పరికరాలు మరియు నిల్వ కేంద్రం (డెమో).',
    },
    budget: 940000,
    startDate: '2026-07-01',
    completionDate: '2027-03-15',
    status: 'In Progress',
    progress: 40,
    location: { en: 'East Colony FPO Plot', te: 'తూర్పు కాలనీ FPO ప్రాంగణం' },
  },
  {
    _id: 'proj-6',
    name: {
      en: 'All-Weather Hamlet Approach Road & Culverts',
      te: 'అన్ని కాలాల్లో ఉపయోగపడే గిరిజన ఆవాస రహదారి',
    },
    category: 'Roads and Infrastructure',
    description: {
      en: 'Strengthening drainage culverts and eco-permeable stone paving on hillside hamlet paths (demo).',
      te: 'కొండ ఆవాసాల రహదారులపై వర్షపు నీటి కాలువలు, కల్వర్టులు మరియు పర్యావరణ అనుకూల రోడ్డు నిర్మాణం (డెమో).',
    },
    budget: 2400000,
    startDate: '2026-08-15',
    completionDate: '2027-05-30',
    status: 'Planned',
    progress: 15,
    location: { en: 'Hilltop Habitation Link', te: 'కొండపై ఆవాస లింక్ రోడ్డు' },
  },
  {
    _id: 'proj-7',
    name: {
      en: 'Rural Youth Skill & Green Enterprise Center',
      te: 'గ్రామీణ యువత నైపుణ్య & హరిత ఉపాధి కేంద్రం',
    },
    category: 'Employment',
    description: {
      en: 'Training studio for solar PV technicians, bamboo craft design, and remote digital work (demo).',
      te: 'సోలార్ టెక్నీషియన్, వెదురు హస్తకళల డిజైన్ మరియు డిజిటల్ ఉపాధి నైపుణ్యాల శిక్షణా కేంద్రం (డెమో).',
    },
    budget: 560000,
    startDate: '2026-02-10',
    completionDate: '2026-09-20',
    status: 'Completed',
    progress: 100,
    location: { en: 'Youth Resource Wing', te: 'యువత వనరుల విభాగం' },
  },
];

export const sampleYouthPrograms = [
  {
    _id: 'yp-1',
    type: 'skill',
    title: {
      en: 'Solar PV Technician & Microgrid Care',
      te: 'సోలార్ పీవీ టెక్నీషియన్ & మైక్రోగ్రిడ్ నిర్వహణ',
    },
    description: {
      en: 'Hands-on training in installing and maintaining rooftop solar panels, batteries, and solar water pumps.',
      te: 'రూఫ్‌టాప్ సోలార్ ప్యానెల్స్, బ్యాటరీలు మరియు సోలార్ నీటి పంపుల ఏర్పాటు, నిర్వహణలో ప్రత్యక్ష శిక్షణ.',
    },
    duration: { en: '8 Weeks', te: '8 వారాలు' },
    mode: { en: 'Offline • Village Hub', te: 'ఆఫ్‌లైన్ • గ్రామ కేంద్రం' },
    provider: { en: 'ASR Green Skills (Demo)', te: 'ASR గ్రీన్ స్కిల్స్ (డెమో)' },
    link: 'https://www.skillindiadigital.gov.in/',
  },
  {
    _id: 'yp-2',
    type: 'ai',
    title: {
      en: 'AI Tools & Bilingual Digital Productivity',
      te: 'AI టూల్స్ & ద్విభాషా డిజిటల్ నైపుణ్యాలు',
    },
    description: {
      en: 'Learn spreadsheets, cloud docs, safe internet habits, and practical generative AI workflows in Telugu & English.',
      te: 'స్ప్రెడ్‌షీట్లు, సురక్షిత ఇంటర్నెట్ మరియు తెలుగు-ఇంగ్లీష్‌లలో AI టూల్స్ వినియోగం.',
    },
    duration: { en: '6 Weeks', te: '6 వారాలు' },
    mode: { en: 'Hybrid • Digital Kiosk', te: 'హైబ్రిడ్ • డిజిటల్ కియోస్క్' },
    provider: { en: 'GRAM CONNECT Lab (Demo)', te: 'గ్రామ్ కనెక్ట్ ల్యాబ్ (డెమో)' },
    link: 'https://www.futureskillsprime.in/',
  },
  {
    _id: 'yp-3',
    type: 'ai',
    title: {
      en: 'Frontend Web & React Youth Bootcamp',
      te: 'ఫ్రంట్‌ఎండ్ వెబ్ & React యువత బూట్‌క్యాంప్',
    },
    description: {
      en: 'Beginner pathway in HTML, CSS, JavaScript, and React for college students and job seekers.',
      te: 'విద్యార్థులు మరియు ఉద్యోగార్థుల కోసం HTML, CSS, JavaScript మరియు React శిక్షణ.',
    },
    duration: { en: '12 Weeks', te: '12 వారాలు' },
    mode: { en: 'Online + Weekend Lab', te: 'ఆన్‌లైన్ + వారాంతపు ల్యాబ్' },
    provider: { en: 'AP Youth Tech Circle (Demo)', te: 'ఏపీ యువత టెక్ సర్కిల్ (డెమో)' },
    link: 'https://swayam.gov.in/',
  },
  {
    _id: 'yp-4',
    type: 'jobs',
    title: {
      en: 'Eco-Tourism & Coffee Value Chain Roles',
      te: 'ఎకో-టూరిజం & కాఫీ వాల్యూ చైన్ ఉద్యోగాలు',
    },
    description: {
      en: 'Sample local employment pathways with tribal FPOs, eco-stays, packaging, and digital bookkeeping.',
      te: 'గిరిజన FPOలు, ఎకో-టూరిజం, ప్యాకేజింగ్ మరియు డిజిటల్ అకౌంటింగ్‌లో స్థానిక ఉపాధి.',
    },
    duration: { en: 'Apprenticeship', te: 'అప్రెంటిస్‌షిప్' },
    mode: { en: 'ASR District Local', te: 'ASR జిల్లా స్థానికం' },
    provider: { en: 'FPO & SHG Network (Demo)', te: 'FPO & SHG నెట్‌వర్క్ (డెమో)' },
    link: 'https://www.ncs.gov.in/',
  },
  {
    _id: 'yp-5',
    type: 'skill',
    title: {
      en: 'Bamboo Craft & Sustainable Packaging Studio',
      te: 'వెదురు హస్తకళలు & సుస్థిర ప్యాకేజింగ్ శిక్షణ',
    },
    description: {
      en: 'Product finishing, digital photography, and direct cooperative marketing for local artisans.',
      te: 'స్థానిక కళాకారుల కోసం ఆధునిక ఉత్పత్తుల తయారీ, ఫోటోగ్రఫీ మరియు మార్కెటింగ్ శిక్షణ.',
    },
    duration: { en: '4 Weeks', te: '4 వారాలు' },
    mode: { en: 'Offline Studio', te: 'ఆఫ్‌లైన్ వర్క్‌షాప్' },
    provider: { en: 'Tribal Craft Guild (Demo)', te: 'గిరిజన హస్తకళల సంఘం (డెమో)' },
    link: 'https://www.skillindiadigital.gov.in/',
  },
  {
    _id: 'yp-6',
    type: 'learning',
    title: {
      en: 'SWAYAM, NPTEL & Diksha Open Learning',
      te: 'స్వయం (SWAYAM), NPTEL & దీక్ష ఆన్‌లైన్ కోర్సులు',
    },
    description: {
      en: 'Curated free online courses in smart farming, spoken English, exam prep, and AI basics.',
      te: 'స్మార్ట్ వ్యవసాయం, స్పోకెన్ ఇంగ్లీష్, పోటీ పరీక్షలు మరియు AI పై ఉచిత ఆన్‌లైన్ కోర్సులు.',
    },
    duration: { en: 'Self-Paced', te: 'మీ వీలును బట్టి' },
    mode: { en: 'Free Online', te: 'ఉచిత ఆన్‌లైన్' },
    provider: { en: 'National Open Portals', te: 'జాతీయ ఉచిత పోర్టల్స్' },
    link: 'https://swayam.gov.in/',
  },
];

export const sampleSchemes = [
  {
    _id: 'sch-1',
    category: { en: 'Agriculture', te: 'వ్యవసాయం' },
    name: {
      en: 'PM-KISAN & Annadata Farmer Support (Demo Info)',
      te: 'పీఎం-కిసాన్ & అన్నదాత రైతు సహాయం (డెమో సమాచారం)',
    },
    description: {
      en: 'Direct income support initiatives aimed at assisting eligible landholding farmer families with input needs.',
      te: 'అర్హులైన రైతు కుటుంబాలకు వ్యవసాయ పెట్టుబడి అవసరాల కోసం ఆర్థిక సహాయం అందించే పథకాలు.',
    },
    eligibility: {
      en: 'Small and marginal landholding farmer families as per official land records and Aadhaar e-KYC norms.',
      te: 'అధికారిక భూ రికార్డులు మరియు ఆధార్ e-KYC ప్రకారం అర్హులైన చిన్న, సన్నకారు రైతులు.',
    },
    benefits: {
      en: 'Periodic direct benefit transfer to verified bank accounts (verify current norms on official portal).',
      te: 'అర్హులైన రైతుల బ్యాంకు ఖాతాలకు నేరుగా ఆర్థిక సహాయం (అధికారిక పోర్టల్‌లో వివరాలు చూడండి).',
    },
    applyUrl: 'https://pmkisan.gov.in/',
  },
  {
    _id: 'sch-2',
    category: { en: 'Healthcare', te: 'ఆరోగ్యం' },
    name: {
      en: 'Dr. NTR Vaidya Seva / Ayushman Bharat Health',
      te: 'డాక్టర్ ఎన్టీఆర్ వైద్య సేవ / ఆయుష్మాన్ భారత్',
    },
    description: {
      en: 'Cashless secondary and tertiary medical treatment coverage at empaneled network hospitals.',
      te: 'నమోదిత ఆసుపత్రులలో అర్హులైన కుటుంబాలకు నగదు రహిత వైద్య చికిత్స సదుపాయం.',
    },
    eligibility: {
      en: 'Eligible families holding valid state ration/health cards or listed under official SECC/PMJAY criteria.',
      te: 'చెల్లుబాటు అయ్యే రేషన్/ఆరోగ్య కార్డు లేదా అధికారిక అర్హత జాబితాలో ఉన్న కుటుంబాలు.',
    },
    benefits: {
      en: 'Cashless hospitalization, diagnostics, and follow-up procedures as per scheme guidelines.',
      te: 'పథకం నిబంధనల ప్రకారం నగదు రహిత ఆసుపత్రి చికిత్స మరియు పరీక్షలు.',
    },
    applyUrl: 'https://pmjay.gov.in/',
  },
  {
    _id: 'sch-3',
    category: { en: 'Employment', te: 'ఉపాధి' },
    name: {
      en: 'MGNREGS Rural Wage & Asset Convergence',
      te: 'మహాత్మా గాంధీ జాతీయ గ్రామీణ ఉపాధి హామీ (MGNREGS)',
    },
    description: {
      en: 'Guarantees rural households manual wage work on water conservation, plantation, and rural paths.',
      te: 'నీటి సంరక్షణ, మొక్కల పెంపకం మరియు గ్రామీణ రహదారుల పనుల ద్వారా ఉపాధి హామీ.',
    },
    eligibility: {
      en: 'Adult members of rural households holding a valid Gram Panchayat Job Card.',
      te: 'గ్రామ పంచాయతీ జాబ్ కార్డు కలిగిన గ్రామీణ కుటుంబాల వయోజన సభ్యులు.',
    },
    benefits: {
      en: 'Demand-based wage employment and durable green community assets.',
      te: 'డిమాండ్ ఆధారిత వేతన ఉపాధి మరియు శాశ్వత గ్రామ ఆస్తుల నిర్మాణం.',
    },
    applyUrl: 'https://nrega.nic.in/',
  },
  {
    _id: 'sch-4',
    category: { en: 'Education & Youth', te: 'విద్య & యువత' },
    name: {
      en: 'National Scholarship & Tribal Fellowships',
      te: 'నేషనల్ స్కాలర్‌షిప్ & గిరిజన ఉపకార వేతనాలు',
    },
    description: {
      en: 'Pre-matric and post-matric scholarships supporting school, ITI, polytechnic, and degree students.',
      te: 'పాఠశాల, ఐటీఐ, పాలిటెక్నిక్ మరియు డిగ్రీ విద్యార్థులకు ఉపకార వేతనాలు.',
    },
    eligibility: {
      en: 'Students meeting income, attendance, and institutional verification norms.',
      te: 'ఆదాయ, హాజరు మరియు విద్యా సంస్థ ధృవీకరణ నియమాలకు అర్హులైన విద్యార్థులు.',
    },
    benefits: {
      en: 'Tuition and maintenance allowance credited directly to student bank accounts.',
      te: 'ట్యూషన్ ఫీజు మరియు నిర్వహణ భత్యం నేరుగా విద్యార్థుల బ్యాంకు ఖాతాలకు జమ.',
    },
    applyUrl: 'https://scholarships.gov.in/',
  },
  {
    _id: 'sch-5',
    category: { en: 'Drinking Water & Housing', te: 'తాగునీరు & గృహనిర్మాణం' },
    name: {
      en: 'Jal Jeevan Mission & Rural Housing Support',
      te: 'జల్ జీవన్ మిషన్ & గ్రామీణ గృహనిర్మాణం',
    },
    description: {
      en: 'Initiatives focused on functional household tap connections and safe all-weather rural housing.',
      te: 'ఇంటింటికీ సురక్షిత నల్లా నీటి కనెక్షన్లు మరియు పక్కా గ్రామీణ ఇళ్ల నిర్మాణంపై దృష్టి.',
    },
    eligibility: {
      en: 'Rural households covered under Gram Sabha priority lists and official verification.',
      te: 'గ్రామసభ ప్రాధాన్యత జాబితా మరియు అధికారిక ధృవీకరణ కింద ఉన్న గ్రామీణ కుటుంబాలు.',
    },
    benefits: {
      en: 'Piped clean drinking water infrastructure and phased housing assistance.',
      te: 'స్వచ్ఛమైన తాగునీటి పైప్‌లైన్ వసతి మరియు దశలవారీ గృహ సహాయం.',
    },
    applyUrl: 'https://jaljeevanmission.gov.in/',
  },
];

export const sampleComplaints = [
  {
    _id: 'cmp-1',
    trackingId: 'ASR-2026-1001',
    citizenName: 'Ramesh Korra (Demo)',
    phone: '9876543210',
    ward: 'Ward 2 – Kotha Veedhi',
    category: 'Drinking Water',
    subject: 'Low water pressure near Ward 2 standpost',
    description: 'Water flow at the Ward 2 corner pipeline has been slow during morning hours for the past 3 days.',
    status: 'In Progress',
    adminRemarks: 'Pipeline valve inspection scheduled with village water technician.',
    createdAt: '2026-11-26T09:30:00.000Z',
    updatedAt: '2026-12-03T11:15:00.000Z',
  },
  {
    _id: 'cmp-2',
    trackingId: 'ASR-2026-1002',
    citizenName: 'Lakshmi Pangi (Demo)',
    phone: '9123456780',
    ward: 'Ward 1 – School Road',
    category: 'Roads and Streetlights',
    subject: 'Solar streetlight near school gate not turning on',
    description: 'The solar pole battery box near ZP High School entrance needs inspection as the light stays off at night.',
    status: 'Resolved',
    adminRemarks: 'Solar charge controller replaced and tested. Light operational.',
    createdAt: '2026-11-20T14:00:00.000Z',
    updatedAt: '2026-11-29T16:40:00.000Z',
  },
];

export const sampleCommunityFeedback = [
  {
    _id: 'fb-1',
    name: 'Satyavati Killo (Demo)',
    role: { en: 'Women SHG Coordinator • Ward 2', te: 'మహిళా SHG సమన్వయకర్త • వార్డు 2' },
    rating: 5,
    topic: { en: 'Solar Water Grid', te: 'సోలార్ తాగునీటి గ్రిడ్' },
    message: {
      en: 'Having transparent completion timelines on GRAM CONNECT helps every household follow when ward tap testing begins.',
      te: 'గ్రామ్ కనెక్ట్‌లో పనుల పూర్తి తేదీలు పారదర్శకంగా ఉండటం వల్ల ప్రతి కుటుంబానికి స్పష్టమైన సమాచారం లభిస్తోంది.',
    },
    date: '2026-12-02',
  },
  {
    _id: 'fb-2',
    name: 'Arjun Gemmeli (Demo)',
    role: { en: 'B.Sc Student • Youth AI Cohort', te: 'విద్యార్థి • యువత AI బ్యాచ్' },
    rating: 5,
    topic: { en: 'Digital Literacy Lab', te: 'డిజిటల్ అక్షరాస్యత ల్యాబ్' },
    message: {
      en: 'The weekend AI and spreadsheet sessions in Telugu & English gave our youth confidence to apply for digital roles.',
      te: 'తెలుగు మరియు ఇంగ్లీష్‌లో వారాంతపు AI శిక్షణ మా యువతకు డిజిటల్ ఉద్యోగాలపై నమ్మకాన్ని ఇచ్చింది.',
    },
    date: '2026-11-30',
  },
  {
    _id: 'fb-3',
    name: 'Narasimha Rao Pangi (Demo)',
    role: { en: 'Coffee Smallholder • East Colony', te: 'కాఫీ రైతు • తూర్పు కాలనీ' },
    rating: 4,
    topic: { en: 'FPO Solar Drying Yard', te: 'సోలార్ డ్రైయింగ్ యార్డ్' },
    message: {
      en: 'We appreciate the live map and progress updates for the coffee drying tables. Excited for completion before harvest peak.',
      te: 'కాఫీ డ్రైయింగ్ టేబుళ్ల పురోగతి మరియు మ్యాప్ వివరాలు చాలా ఉపయోగకరంగా ఉన్నాయి.',
    },
    date: '2026-11-28',
  },
];

export const sampleRecentActivities = [
  {
    id: 'act-1',
    type: 'project',
    title: {
      en: 'Smart Classroom & STEM Library reached 85% milestone (Demo)',
      te: 'స్మార్ట్ తరగతి గది & STEM లైబ్రరీ 85% పురోగతికి చేరింది (డెమో)',
    },
    time: '2 hours ago',
    badge: 'Education',
  },
  {
    id: 'act-2',
    type: 'complaint',
    title: {
      en: 'Complaint ASR-2026-1001 moved to In Progress (Demo)',
      te: 'ఫిర్యాదు ASR-2026-1001 ప్రగతిలో ఉన్న స్థితికి మారింది (డెమో)',
    },
    time: 'Yesterday',
    badge: 'Water Grid',
  },
  {
    id: 'act-3',
    type: 'announcement',
    title: {
      en: 'Published Youth AI & Digital Literacy Weekend Notice (Demo)',
      te: 'యువత AI & డిజిటల్ అక్షరాస్యత ప్రకటన విడుదలైంది (డెమో)',
    },
    time: '2 days ago',
    badge: 'Youth Hub',
  },
  {
    id: 'act-4',
    type: 'project',
    title: {
      en: 'Solar Streetlight Telemetry crossed 64% installation (Demo)',
      te: 'సోలార్ వీధి దీపాల ఏర్పాటు 64% పూర్తయింది (డెమో)',
    },
    time: '4 days ago',
    badge: 'Digital Village',
  },
];
