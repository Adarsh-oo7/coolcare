export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  detailedIntro: string;
  includes: string[];
  localNote: string;
  whatsappPrompt: string;
  image: string;
  imageAlt: string;
  iconName:
    | "wrench"
    | "sparkles"
    | "gauge"
    | "plus-square"
    | "truck"
    | "piping"
    | "amc"
    | "building";
}

export interface ProblemItem {
  title: string;
  searchIntent: string;
  symptom: string;
  action: string;
  whatsappPrompt: string;
}

export interface LocalityCluster {
  id: string;
  region: string;
  badge: string;
  summary: string;
  primaryLocations: string[];
  subLocalities: string[];
}

export interface CoverageRow {
  zone: string;
  primaryHubs: string;
  extendedLocalities: string;
  serviceHighlight: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  language?: "en" | "ml";
}

export const CONFIRMED_MAIN_AREAS = [
  "Thiruvananthapuram",
  "Attingal",
  "Kazhakkoottam",
  "Sreekariyam",
  "Pattom",
  "Kowdiar",
  "Karamana",
  "Venjaramoodu",
  "Varkala",
  "Killimanoor",
] as const;

export const CUSTOMER_INTENTS = [
  {
    id: "emergency",
    eyebrow: "Breakdown & Repair",
    title: "AC Not Cooling or Leaking?",
    description:
      "Get troubleshooting for cooling loss, indoor water leakage, unusual noise, or startup faults across Thiruvananthapuram.",
    ctaLabel: "Book Repair on WhatsApp",
    href: "/ac-services-trivandrum#ac-repair",
    whatsappText:
      "Hi Cool Care, my AC has a problem (not cooling / leaking / not turning on). I need an AC repair technician.",
  },
  {
    id: "maintenance",
    eyebrow: "Cleaning & Gas Check",
    title: "Routine AC Service & Gas Filling",
    description:
      "Keep your split or window AC clean, odour-free, and cooling efficiently with thorough servicing and refrigerant leak inspection.",
    ctaLabel: "Explore Cleaning & Gas Filling",
    href: "/ac-services-trivandrum#ac-servicing-cleaning",
    whatsappText:
      "Hi Cool Care, I want to book AC servicing / deep cleaning or AC gas check at home.",
  },
  {
    id: "installation",
    eyebrow: "New Unit & Relocation",
    title: "AC Installation & Shifting",
    description:
      "Need a new air conditioner fitted or relocating your existing AC to another room or home? Book safe installation & shifting.",
    ctaLabel: "View Installation & Shifting",
    href: "/ac-services-trivandrum#ac-installation",
    whatsappText:
      "Hi Cool Care, I need AC installation / uninstallation & shifting service.",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "ac-repair",
    title: "AC Repair Services",
    shortTitle: "AC Repair",
    summary:
      "Professional troubleshooting and repair for air conditioners experiencing cooling problems, water leakage, unusual noise and other technical issues.",
    detailedIntro:
      "Experiencing problems with your split, window, or inverter air conditioner? Our AC repair technicians in Trivandrum diagnose the root cause clearly before starting work, covering electrical, airflow, drainage, and cooling issues.",
    includes: [
      "AC not cooling properly or taking too long to cool",
      "Water leakage from indoor AC units & blocked drain lines",
      "Unusual noise, rattling, and unit vibration",
      "AC not switching on, power supply & startup troubleshooting",
      "Indoor airflow restrictions & outdoor condenser unit faults",
      "General cooling performance inspection and component repair",
    ],
    localNote:
      "Available for home AC repair in Trivandrum, Pattom, Kowdiar, Kazhakkoottam, Karamana, Attingal, and nearby areas.",
    whatsappPrompt:
      "Hi Cool Care, I need AC repair service in Thiruvananthapuram. My AC issue is: ",
    image: "/images/ac-service-trivandrum-hero.jpg",
    imageAlt:
      "Cool Care technician inspecting a wall-mounted split air conditioner for AC repair in Thiruvananthapuram",
    iconName: "wrench",
  },
  {
    id: "ac-servicing-cleaning",
    title: "AC Servicing & Deep Cleaning",
    shortTitle: "AC Servicing & Cleaning",
    summary:
      "Keep your air conditioner clean and performing efficiently with regular AC servicing and deep cleaning for split and window units.",
    detailedIntro:
      "Dust, humidity, and clogged coils reduce cooling efficiency and cause bad smells inside rooms. Regular AC servicing and deep cleaning helps restore steady airflow, cleaner air, and reliable cooling.",
    includes: [
      "Indoor AC unit cover & blower wheel cleaning",
      "Air filter wash and dust removal",
      "Evaporator cooling coil cleaning",
      "Drainage tray and drain pipe flushing to prevent leaks",
      "Outdoor condenser unit wash and debris clearance",
      "Post-service cooling temperature and airflow check",
    ],
    localNote:
      "Book split AC cleaning and maintenance in Sreekariyam, Pattom, Kowdiar, Medical College, Ulloor, and surrounding localities.",
    whatsappPrompt:
      "Hi Cool Care, I would like to book AC servicing and deep cleaning at my location.",
    image: "/images/ac-deep-cleaning-service.jpg",
    imageAlt:
      "Split AC indoor unit deep cleaning and coil washing service in Trivandrum by Cool Care",
    iconName: "sparkles",
  },
  {
    id: "ac-gas-filling",
    title: "AC Gas Filling & Refrigerant Services",
    shortTitle: "AC Gas Filling",
    summary:
      "AC refrigerant inspection, pressure testing, leak checking and gas refilling based on your air conditioner's actual requirement.",
    detailedIntro:
      "Refrigerant does not get used up during normal operation—low gas usually points to a leak in joints, flares, or coils. We inspect pressure levels and check for gas leakage before refilling so your cooling lasts.",
    includes: [
      "Refrigerant pressure inspection with manifold gauges",
      "Leak checking across joints, valves, and copper lines",
      "Refrigerant top-up or full gas charging when required",
      "Vacuuming and system seal verification where applicable",
      "Cooling output and amp-draw performance check after filling",
    ],
    localNote:
      "Serving AC gas filling and leak checking requests across Thiruvananthapuram, Attingal, Kazhakkoottam, Varkala, and Venjaramoodu.",
    whatsappPrompt:
      "Hi Cool Care, I need AC gas leak checking and AC gas filling service.",
    image: "/images/ac-gas-filling-check.jpg",
    imageAlt:
      "HVAC technician checking AC refrigerant pressure with manifold gauges for AC gas filling in Trivandrum",
    iconName: "gauge",
  },
  {
    id: "ac-installation",
    title: "AC Installation",
    shortTitle: "AC Installation",
    summary:
      "Proper installation of split and window air conditioning units for homes, apartments, offices and shops, subject to site requirements.",
    detailedIntro:
      "Correct mounting height, wall alignment, drainage slope, and outdoor unit airflow directly affect how well your new AC cools. We carry out neat, secure AC installations for residential and commercial spaces.",
    includes: [
      "Site check for indoor & outdoor unit placement",
      "Secure bracket mounting and spirit-level alignment",
      "Copper pipe connection, insulation, and drain pipe routing",
      "Electrical connection check and leak test at flare joints",
      "Full test run for cooling, drainage, and noise levels",
    ],
    localNote:
      "Providing home and office AC installation in Kazhakkoottam, Technopark area, Sreekariyam, Pattom, and across Trivandrum.",
    whatsappPrompt:
      "Hi Cool Care, I need a new AC installation at my home/office.",
    image: "/images/ac-installation-commercial.jpg",
    imageAlt:
      "Neatly installed wall-mounted split air conditioner in a Thiruvananthapuram home and office by Cool Care",
    iconName: "plus-square",
  },
  {
    id: "ac-uninstallation-shifting",
    title: "AC Uninstallation & Shifting",
    shortTitle: "AC Uninstallation & Shifting",
    summary:
      "Safe AC removal, shifting, relocation handling and reinstallation services when moving your air conditioner to a new home or room.",
    detailedIntro:
      "Planning to shift houses or move an AC to another room? Improper removal can waste refrigerant or bend copper lines. Cool Care handles careful uninstallation, relocation assistance, and reinstallation.",
    includes: [
      "Safe refrigerant pump-down before dismantling (where unit is operational)",
      "Careful removal of indoor unit, outdoor condenser, and brackets",
      "Protective disconnection of copper tubing and wiring",
      "Relocation support between rooms or properties",
      "Reinstallation, leak check, and cooling test at the new location",
    ],
    localNote:
      "Reliable AC uninstallation and shifting service across Karamana, Vattiyoorkavu, Kazhakkoottam, Attingal, and Killimanoor.",
    whatsappPrompt:
      "Hi Cool Care, I need AC uninstallation / AC shifting and reinstallation service.",
    image: "/images/ac-installation-commercial.jpg",
    imageAlt:
      "AC uninstallation, shifting and reinstallation service across Thiruvananthapuram",
    iconName: "truck",
  },
  {
    id: "ac-piping-services",
    title: "AC Piping Services (Copper & Drain Piping)",
    shortTitle: "AC Piping Services",
    summary:
      "Concealed and exposed AC copper piping, thermal insulation, drain line routing, and pressure testing for new homes, renovations, and commercial buildings.",
    detailedIntro:
      "Building a new house, renovating an apartment, or setting up an office in Thiruvananthapuram? Cool Care provides neat, leak-tested AC copper piping and drainage line installations sized cleanly for split, cassette, ductable, and centralised AC systems.",
    includes: [
      "Concealed copper piping during construction & renovation",
      "Exposed copper line routing with neat PVC trunking & casing",
      "Quality thermal foam insulation & protective wrapping",
      "Properly sloped condensate drain pipe installation",
      "Nitrogen / pressure leak testing before wall plastering",
      "Piping support for Split, Cassette, Ductable & Centralised AC",
    ],
    localNote:
      "Available for new homes, villas, flats & commercial builds in Thiruvananthapuram, Kazhakkoottam, Pattom, Attingal, Varkala & Venjaramoodu.",
    whatsappPrompt:
      "Hi Cool Care, I need AC piping services (copper piping / concealed piping) for my building.",
    image: "/images/ac-installation-commercial.jpg",
    imageAlt:
      "Professional AC copper piping and concealed AC line installation services in Thiruvananthapuram by Cool Care",
    iconName: "piping",
  },
  {
    id: "ac-amc-services",
    title: "AC AMC Services (Annual Maintenance Contracts)",
    shortTitle: "AC AMC Services",
    summary:
      "Scheduled Annual Maintenance Contracts (AMC) for residential homes, offices, shops, clinics, and commercial spaces to keep all AC brands running reliably year-round.",
    detailedIntro:
      "Avoid sudden summer breakdowns and high electricity bills with Cool Care's AC AMC Services. We offer structured preventive maintenance plans covering Split, Window, Cassette, Ductable, Centralised, and Tower AC systems for all companies.",
    includes: [
      "Scheduled periodic filter, coil & condenser cleaning visits",
      "Preventive electrical, drainage & cooling performance inspections",
      "Priority breakdown troubleshooting support for AMC units",
      "Coverage for Split, Window, Cassette, Ductable & Tower ACs",
      "Service & maintenance plans for all AC brands and companies",
      "Customized single-home or multi-unit commercial AMC schedules",
    ],
    localNote:
      "Offering AC AMC services for homes, offices, clinics & shops across Trivandrum, Technopark, Pattom, Kowdiar, Karamana & Attingal.",
    whatsappPrompt:
      "Hi Cool Care, I would like details and pricing for AC AMC (Annual Maintenance Contract) services.",
    image: "/images/ac-deep-cleaning-service.jpg",
    imageAlt:
      "Scheduled AC AMC annual maintenance and preventive servicing in Trivandrum by Cool Care",
    iconName: "amc",
  },
  {
    id: "commercial-ac-service",
    title: "Commercial, Cassette, Ductable, Centralised & Tower AC Services",
    shortTitle: "Commercial & Central AC",
    summary:
      "Expert servicing, repair, installation & maintenance for Cassette AC, Ductable AC, Centralised AC, and Tower AC systems across all companies.",
    detailedIntro:
      "Commercial buildings and large spaces demand dependable HVAC care. Cool Care handles servicing, troubleshooting, piping, and maintenance for Cassette, Ductable, Centralised, and Tower AC systems across offices, retail showrooms, hotels, auditoriums, and clinics.",
    includes: [
      "Cassette AC servicing, drainage clearing & cooling repair",
      "Ductable AC maintenance, airflow checks & component repair",
      "Centralised AC preventive inspection & system maintenance",
      "Tower AC (floor-standing) cleaning, gas check & troubleshooting",
      "Multi-brand commercial support for offices, shops & buildings",
      "Flexible periodic upkeep & commercial AMC coordination",
    ],
    localNote:
      "Supporting Cassette, Ductable, Centralised & Tower AC systems across Technopark, Kazhakkoottam, Thampanoor, Palayam, Pattom, Attingal & Varkala.",
    whatsappPrompt:
      "Hi Cool Care, I need service/maintenance for Commercial AC (Cassette / Ductable / Centralised / Tower AC).",
    image: "/images/ac-service-trivandrum-hero.jpg",
    imageAlt:
      "Cassette, Ductable, Centralised and Tower AC commercial maintenance in Thiruvananthapuram by Cool Care",
    iconName: "building",
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    title: "Transparent Service Charges",
    description:
      "We clearly explain inspection findings, required repairs, and estimated charges before proceeding so there are no surprises.",
  },
  {
    title: "Complete AC Solutions in One Place",
    description:
      "From emergency breakdown troubleshooting to deep cleaning, gas leak checks, installation, shifting, and commercial upkeep.",
  },
  {
    title: "Residential & Commercial Coverage",
    description:
      "Experienced with home split and window ACs as well as multi-unit commercial cooling setups in offices and shops.",
  },
  {
    title: "Wide Thiruvananthapuram & Nearby Reach",
    description:
      "Covering city localities from Kazhakkoottam and Pattom to Karamana, plus extended towns like Attingal, Venjaramoodu, Varkala, and Killimanoor.",
  },
  {
    title: "Convenient Home Service Booking",
    description:
      "Book directly by phone or WhatsApp without complex forms—share your locality and AC symptom to schedule a visit.",
  },
  {
    title: "Clean, Careful Workmanship",
    description:
      "Respectful home visits with tidy work practices, proper leak checking before gas refilling, and post-service cooling tests.",
  },
] as const;

export const COMMON_PROBLEMS: ProblemItem[] = [
  {
    title: "AC Not Cooling Properly",
    searchIntent: "AC not cooling repair",
    symptom:
      "The unit turns on and blows air, but the room stays warm or takes too long to cool.",
    action:
      "Caused by dirty filters/coils, blocked outdoor airflow, capacitor/compressor fault, or low refrigerant. Needs inspection to pinpoint the exact cause.",
    whatsappPrompt: "Hi Cool Care, my AC is running but not cooling properly.",
  },
  {
    title: "AC Leaking Water Inside",
    searchIntent: "AC water leakage repair",
    symptom:
      "Water dripping down the interior wall or splashing from the indoor split AC vents.",
    action:
      "Usually due to a clogged drain pipe, dirty drain tray, improper tilt, or iced-up cooling coils. We flush drainage and restore proper flow.",
    whatsappPrompt: "Hi Cool Care, my indoor AC unit is leaking water.",
  },
  {
    title: "AC Making Unusual Noise",
    searchIntent: "AC making noise",
    symptom:
      "Rattling, buzzing, humming, or loud vibration from the indoor blower or outdoor unit.",
    action:
      "Can stem from loose panels, fan blade imbalance, worn motor bearings, or mounting vibration. Early checking prevents larger component damage.",
    whatsappPrompt: "Hi Cool Care, my AC is making an unusual noise.",
  },
  {
    title: "AC Not Turning On / Suddenly Stopped",
    searchIntent: "AC not turning on",
    symptom:
      "Unit shows no display, trips the MCB, or stops working mid-cycle without restarting.",
    action:
      "We inspect power connections, stabilizer input, sensor issues, PCB faults, and remote receiver responses safely.",
    whatsappPrompt: "Hi Cool Care, my AC is not turning on / suddenly stopped working.",
  },
  {
    title: "Low AC Gas Symptoms & Frosting",
    searchIntent: "AC gas low symptoms",
    symptom:
      "Weak cooling, hissing sound near pipes, or ice forming on the copper line or indoor coil.",
    action:
      "We check refrigerant pressure and trace leaks first before performing AC gas refilling so the gas doesn't escape again.",
    whatsappPrompt: "Hi Cool Care, I suspect low AC gas / ice on AC pipes and need an inspection.",
  },
  {
    title: "Bad Smell & Musty Odour from AC",
    searchIntent: "AC bad smell cleaning",
    symptom:
      "Unpleasant damp or dusty smell whenever the air conditioner starts cooling.",
    action:
      "Caused by moisture, dust, and buildup inside filters, drain trays, and evaporator coils. Solved through thorough AC deep cleaning.",
    whatsappPrompt: "Hi Cool Care, my AC has a bad smell and needs deep cleaning.",
  },
  {
    title: "Outdoor Unit Not Working",
    searchIntent: "AC outdoor unit not working",
    symptom:
      "Indoor unit blows room-temperature air while the outdoor fan or compressor stays off.",
    action:
      "We troubleshoot outdoor capacitor, fan motor, communication wire, contactor, and compressor startup conditions.",
    whatsappPrompt: "Hi Cool Care, my AC outdoor unit is not working.",
  },
  {
    title: "AC Taking Too Long to Cool",
    searchIntent: "AC taking too long to cool",
    symptom:
      "AC runs continuously for hours with high power use but struggles to reach set temperature.",
    action:
      "Often improved through indoor/outdoor coil cleaning, airflow clearing, or refrigerant level verification.",
    whatsappPrompt: "Hi Cool Care, my AC is taking too long to cool the room.",
  },
];

export const LOCALITY_CLUSTERS: LocalityCluster[] = [
  {
    id: "north-northeast",
    region: "North & North-East Thiruvananthapuram",
    badge: "IT Corridor & North City",
    summary:
      "Home AC service, installation, and repair around Kazhakkoottam, Technopark, Sreekariyam, and northern suburbs.",
    primaryLocations: [
      "Kazhakkoottam",
      "Technopark Area",
      "Sreekariyam",
      "Kariavattom",
      "Chempazhanthy",
      "Powdikonam",
      "Akkulam",
      "Kulathoor",
      "Attipra",
      "Pallithura",
      "Karikkakam",
      "Chackai",
    ],
    subLocalities: [
      "Chanthavila",
      "Sainika School",
      "Kattaikonam",
      "Chellamangalam",
      "Cheruvaikkal",
      "Pangappara",
      "Chenkottukonam",
      "Njandoorkonam",
      "Alathara",
      "Poundkadavu",
      "Kadakampally",
      "Anamugham",
      "Kaniyapuram",
      "Pathirapalli",
      "Chettivilakam",
      "Kinavoor",
      "Technocity",
    ],
  },
  {
    id: "central",
    region: "Central Thiruvananthapuram",
    badge: "City Core",
    summary:
      "Residential and commercial AC repair, cleaning, and gas filling across Pattom, Kowdiar, Medical College, and central Trivandrum.",
    primaryLocations: [
      "Pattom",
      "Kowdiar",
      "Kuravankonam",
      "Peroorkada",
      "Ambalamukku",
      "Medical College",
      "Ulloor",
      "Kesavadasapuram",
      "Nalanchira",
      "Muttada",
      "Palayam",
      "Pettah",
      "Thampanoor",
      "Vazhuthacaud",
    ],
    subLocalities: [
      "Gowreeshapattom",
      "Mannanthala",
      "Kudappanakunnu",
      "Edavacode",
      "Nanthancode",
      "Kunnukuzhy",
      "Vanchiyoor",
      "Kannammoola",
      "Thycaud",
      "Jagathy",
      "Sreevaraham",
      "Sreekanteswaram",
      "Thuruthummoola",
      "Vazhottukonam",
      "Kodunganoor",
    ],
  },
  {
    id: "east-south",
    region: "East & South Thiruvananthapuram",
    badge: "East & South Wards",
    summary:
      "AC servicing, water-leakage repair, and shifting across Vattiyoorkavu, Sasthamangalam, Poojappura, Karamana, and southern localities.",
    primaryLocations: [
      "Vattiyoorkavu",
      "Nettayam",
      "Sasthamangalam",
      "Thirumala",
      "Poojappura",
      "Karamana",
      "Nemom",
      "Pappanamcode",
      "Manacaud",
      "Attukal",
      "Ambalathara",
      "Thiruvallam",
      "Vizhinjam",
    ],
    subLocalities: [
      "Kachani",
      "Kanjirampara",
      "Pangode",
      "Valiyavila",
      "Mudavanmugal",
      "Nedumcaud",
      "Ponnumangalam",
      "Melamcode",
      "Punnakkamugal",
      "Thrikkannapuram",
      "Arannoor",
      "Kaladi",
      "Karumom",
      "Estate",
      "Chalai",
      "Fort",
      "Kalippankulam",
      "Kamaleswaram",
      "Valiyasala",
      "Perunthanni",
      "Vellar",
      "Harbour",
      "Venganoor",
      "Poonkulam",
      "Poonthura",
      "Puthenppalli",
      "Valiyathura",
      "Vallakkadavu",
      "Vettukadu",
      "Beemapalli",
      "Punchakkari",
      "Kuzhivila",
    ],
  },
  {
    id: "nearby-towns",
    region: "Extended Service Towns (North & Nearby)",
    badge: "Attingal • Varkala • Venjaramoodu • Killimanoor",
    summary:
      "Extended AC repair, installation, and maintenance coverage in Attingal, Venjaramoodu, Varkala, Killimanoor, and surrounding areas.",
    primaryLocations: [
      "Attingal",
      "Venjaramoodu",
      "Varkala",
      "Killimanoor",
      "Nedumangad",
      "Chirayinkeezhu",
      "Alamcode",
      "Sivagiri",
    ],
    subLocalities: [
      "Avanavanchery",
      "Keezhattingal",
      "Mudakkal",
      "Elamba",
      "Edakkodu",
      "Kizhuvilam",
      "Kadakkavoor",
      "Vakkom",
      "Azhoor",
      "Manamboor",
      "Maithanam",
      "Edava",
      "Kappil",
      "Odayam",
      "Vettoor",
      "Cherunniyoor",
      "Ottoor",
      "Navaikulam",
      "Kudavoor",
      "Pazhayakunnummel",
      "Nagaroor",
      "Vellalloor",
      "Pulimath",
      "Madavoor",
      "Pallikkal",
      "Koduvazhannoor",
      "Vamanapuram",
      "Nellanad",
      "Vembayam",
      "Kallara",
      "Manickal",
      "Nanniyode",
      "Panavoor",
      "Karakulam",
      "Vattappara",
      "Pullampara",
    ],
  },
];

export const COVERAGE_TABLE_ROWS: CoverageRow[] = [
  {
    zone: "North Thiruvananthapuram",
    primaryHubs: "Kazhakkoottam, Technopark, Sreekariyam, Kariavattom, Chempazhanthy",
    extendedLocalities:
      "Powdikonam, Akkulam, Kulathoor, Attipra, Pallithura, Chanthavila, Kattaikonam, Kaniyapuram",
    serviceHighlight: "Home AC service, installation & office AC maintenance near Technopark",
  },
  {
    zone: "Central Thiruvananthapuram",
    primaryHubs: "Pattom, Kowdiar, Peroorkada, Medical College, Ulloor, Kesavadasapuram",
    extendedLocalities:
      "Kuravankonam, Ambalamukku, Nalanchira, Muttada, Palayam, Pettah, Thampanoor, Vazhuthacaud, Nanthancode",
    serviceHighlight: "Split AC deep cleaning, repair & commercial AC servicing",
  },
  {
    zone: "East Thiruvananthapuram",
    primaryHubs: "Vattiyoorkavu, Sasthamangalam, Thirumala, Poojappura",
    extendedLocalities:
      "Nettayam, Kachani, Kanjirampara, Pangode, Valiyavila, Mudavanmugal, Kodunganoor",
    serviceHighlight: "AC repair, water leakage fixing & home AC shifting",
  },
  {
    zone: "South Thiruvananthapuram",
    primaryHubs: "Karamana, Nemom, Pappanamcode, Manacaud, Attukal",
    extendedLocalities:
      "Ambalathara, Thiruvallam, Vizhinjam, Venganoor, Poonthura, Valiyathura, Kamaleswaram, Fort",
    serviceHighlight: "AC troubleshooting, gas checking & residential AC maintenance",
  },
  {
    zone: "Extended Towns",
    primaryHubs: "Attingal, Venjaramoodu, Varkala, Killimanoor",
    extendedLocalities:
      "Avanavanchery, Alamcode, Chirayinkeezhu, Vakkom, Sivagiri, Edava, Kappil, Nagaroor, Madavoor, Vamanapuram, Nedumangad",
    serviceHighlight: "AC repair, gas filling & installation across northern Trivandrum towns",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Do you provide AC repair at home in Trivandrum?",
    answer:
      "Yes. Cool Care provides doorstep home AC repair, servicing, and maintenance across our supported service areas in Thiruvananthapuram and nearby towns.",
    language: "en",
  },
  {
    question: "Do you provide AC gas filling and leak checking?",
    answer:
      "Yes. We provide AC gas filling services including refrigerant pressure inspection and leak checking before refilling, based on what your air conditioner actually requires.",
    language: "en",
  },
  {
    question: "Can I book AC installation, uninstallation, and shifting?",
    answer:
      "Yes. You can contact Cool Care for new AC installation, safe AC uninstallation, relocation shifting, and reinstallation for residential and commercial spaces.",
    language: "en",
  },
  {
    question: "Which areas around Thiruvananthapuram do you cover?",
    answer:
      "We cover Thiruvananthapuram city localities including Kazhakkoottam, Sreekariyam, Pattom, Kowdiar, Medical College, Peroorkada, Vattiyoorkavu, and Karamana, as well as nearby towns including Attingal, Venjaramoodu, Varkala, and Killimanoor. Call or WhatsApp us to confirm technician availability in your exact locality.",
    language: "en",
  },
  {
    question: "How can I book an AC technician with Cool Care?",
    answer:
      "Simply call us or tap the WhatsApp booking button, share your location and AC issue (such as not cooling, leaking water, cleaning, or installation), and our team will coordinate a convenient visit.",
    language: "en",
  },
  {
    question: "Do you handle AC piping services, AC AMC, and commercial Cassette or Ductable ACs?",
    answer:
      "Yes. Cool Care provides AC copper piping (concealed and exposed), Annual Maintenance Contracts (AC AMC), and repair & maintenance for Split, Window, Cassette, Ductable, Centralised, and Tower ACs across all companies.",
    language: "en",
  },
  {
    question: "തിരുവനന്തപുരത്ത് വീട്ടിൽ AC സർവീസും റിപ്പയറും ലഭിക്കുമോ? (Home AC Service in Trivandrum)",
    answer:
      "അതെ. തിരുവനന്തപുരം നഗരത്തിലും സമീപ പ്രദേശങ്ങളിലും (ആറ്റിങ്ങൽ, കഴക്കൂട്ടം, പട്ടം, കവടിയാർ, കരമന, വെഞ്ഞാറമൂട്, വർക്കല, കിളിമാനൂർ) Cool Care വീട്ടിലെത്തി AC റിപ്പയർ, ക്ലീനിംഗ്, ഗ്യാസ് ഫില്ലിംഗ്, ഇൻസ്റ്റാളേഷൻ സേവനങ്ങൾ നൽകുന്നു. ബുക്ക് ചെയ്യാൻ വിളിക്കുകയോ WhatsApp ചെയ്യുകയോ ചെയ്യാം.",
    language: "ml",
  },
  {
    question: "AC തണുക്കുന്നില്ല (AC cooling illa) അല്ലെങ്കിൽ വെള്ളം ലീക്കാവുന്നു — എന്ത് ചെയ്യണം?",
    answer:
      "ഫിൽട്ടറിലെ പൊടി, കോയിൽ അഴുക്ക്, ഡ്രെയിൻ പൈപ്പ് ബ്ലോക്ക്, അല്ലെങ്കിൽ ഗ്യാസ് കുറവ് എന്നിവയാകാം കാരണം. ശരിയായ പരിശോധനയിലൂടെ പ്രശ്നം കണ്ടെത്തി പരിഹരിക്കാൻ Cool Care ടെക്നീഷ്യനെ WhatsApp അല്ലെങ്കിൽ ഫോൺ വഴി ബുക്ക് ചെയ്യുക.",
    language: "ml",
  },
  {
    question: "എസി ഗ്യാസ് ഫില്ലിംഗ് (AC gas filling) എപ്പോഴാണ് ആവശ്യമായി വരുന്നത്?",
    answer:
      "സാധാരണ ഉപയോഗത്തിൽ AC ഗ്യാസ് തീർന്നുപോകില്ല; പൈപ്പിലോ ജോയിന്റിലോ ലീക്ക് ഉണ്ടാകുമ്പോഴാണ് ഗ്യാസ് കുറയുന്നത്. Cool Care ആദ്യം പ്രഷറും ലീക്കും പരിശോധിച്ച് പരിഹരിച്ച ശേഷമാണ് ആവശ്യമെങ്കിൽ ഗ്യാസ് ഫില്ലിംഗ് ചെയ്യുന്നത്.",
    language: "ml",
  },
];

export const SERVICES_FAQS: FaqItem[] = [
  {
    question: "How often should I service my air conditioner?",
    answer:
      "AC servicing frequency depends on daily usage, dust levels, and manufacturer recommendations. Regular filter cleaning and periodic professional deep cleaning help keep cooling efficient and prevent indoor water leaks.",
  },
  {
    question: "Why is my AC running but not cooling the room?",
    answer:
      "Common reasons include clogged air filters, dirty cooling coils, outdoor unit airflow blockages, electrical or capacitor faults, or refrigerant leakage. A technician inspection identifies the exact issue before any repair is done.",
  },
  {
    question: "When does an AC need gas filling?",
    answer:
      "Air conditioner refrigerant does not normally get consumed like fuel. Low gas usually indicates a leak that should be checked and fixed before refilling refrigerant.",
  },
  {
    question: "Do you provide AC uninstallation and shifting when moving house?",
    answer:
      "Yes. Cool Care provides AC uninstallation, safe handling for relocation, and reinstallation at your new home or office within our service coverage.",
  },
  {
    question: "Do you handle commercial AC maintenance for offices and shops?",
    answer:
      "Yes. We provide commercial AC servicing, troubleshooting, and maintenance for offices, retail shops, and commercial buildings. Contact us with your location and unit count to discuss your requirements.",
  },
  {
    question: "Do you offer AC AMC services and AC piping for new buildings?",
    answer:
      "Yes. We provide Annual Maintenance Contracts (AC AMC) for residential and commercial setups, as well as concealed and exposed AC copper piping and drain routing during house construction or office renovation.",
  },
  {
    question: "Which AC types and brands do you service?",
    answer:
      "Cool Care provides service and maintenance for all companies/brands across Split AC, Window AC, Cassette AC, Ductable AC, Centralised AC, and Tower AC systems.",
  },
  {
    question: "Can I check technician availability for Attingal, Varkala, Venjaramoodu, or Killimanoor?",
    answer:
      "Yes. Message us on WhatsApp or call with your exact locality and required AC service, and we will confirm technician availability and scheduling.",
  },
];

export const TRUST_STATS = [
  {
    value: "5,000+",
    label: "Clients Served",
    sublabel: "Homes & businesses in Trivandrum",
  },
  {
    value: "100+",
    label: "Localities Covered",
    sublabel: "City wards & nearby towns",
  },
  {
    value: "All Brands",
    label: "All AC Systems",
    sublabel: "Split, Window, Cassette, Ductable & Tower",
  },
  {
    value: "EN / മ",
    label: "Local Support",
    sublabel: "English & മലയാളം booking",
  },
] as const;

export const LOCAL_SERVICE_HIGHLIGHTS = [
  {
    title: "Home AC Service near Kazhakkoottam & Technopark",
    description:
      "Doorstep split AC servicing, deep cleaning, and installation for apartments, homes, and offices across Kazhakkoottam, Kariavattom, Kulathoor, and Sreekariyam.",
    href: "/ac-services-trivandrum#ac-servicing-cleaning",
  },
  {
    title: "AC Repair & Deep Cleaning in Pattom & Kowdiar",
    description:
      "Fast troubleshooting for AC not cooling, water leakage, and periodic split & window AC cleaning across Pattom, Kowdiar, Medical College, Ulloor, and Peroorkada.",
    href: "/ac-services-trivandrum#ac-repair",
  },
  {
    title: "AC Gas Filling & Shifting in Karamana & South Trivandrum",
    description:
      "Pressure testing, leak checking, refrigerant refilling, and safe AC relocation across Karamana, Poojappura, Nemom, Pappanamcode, Vattiyoorkavu, and Manacaud.",
    href: "/ac-services-trivandrum#ac-gas-filling",
  },
  {
    title: "AC Repair & Servicing in Attingal & Venjaramoodu",
    description:
      "Dedicated extended coverage for residential AC repair, gas checking, cleaning, and installation in Attingal, Alamcode, Chirayinkeezhu, Venjaramoodu, and Nedumangad.",
    href: "/ac-services-trivandrum#areas-we-serve",
  },
  {
    title: "AC Installation & Maintenance in Varkala & Killimanoor",
    description:
      "Reliable AC fitting, uninstallation, shifting, and cooling maintenance across Varkala, Sivagiri, Edava, Killimanoor, Nagaroor, and Madavoor.",
    href: "/ac-services-trivandrum#ac-installation",
  },
  {
    title: "Commercial AC Service Across Thiruvananthapuram",
    description:
      "Scheduled AC maintenance and breakdown repair for retail shops, showrooms, clinics, and office spaces around Thampanoor, Palayam, Technopark, and Pattom.",
    href: "/ac-services-trivandrum#commercial-ac-service",
  },
] as const;

export const AC_TYPES_SUPPORTED = [
  {
    name: "Split AC",
    detail:
      "Doorstep repair, deep jet cleaning, gas filling, piping, AMC & installation for all Split & Inverter AC brands.",
  },
  {
    name: "Window AC",
    detail:
      "Filter wash, cooling coil cleaning, cooling loss repair, installation & shifting for all Window AC units.",
  },
  {
    name: "Cassette AC",
    detail:
      "Ceiling cassette AC deep servicing, drain pump cleaning, gas checking, installation & office AMC support.",
  },
  {
    name: "Ductable AC",
    detail:
      "Ductable AC troubleshooting, airflow inspection, copper piping & preventive maintenance for commercial spaces.",
  },
  {
    name: "Centralised AC",
    detail:
      "Centralised air conditioning maintenance, periodic servicing, inspection & AMC for commercial buildings.",
  },
  {
    name: "Tower AC",
    detail:
      "Floor-standing Tower AC servicing, deep cleaning, refrigerant inspection, repair & installation for halls and shops.",
  },
] as const;
