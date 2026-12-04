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
  imageFocalClass?: string;
}

export interface ProblemItem {
  id: string;
  title: string;
  searchIntent: string;
  symptom: string;
  action: string;
  whatsappPrompt: string;
}

export const QUICK_REPAIR_CHECKLIST = [
  {
    label: "AC Installation",
    anchor: "ac-installation",
  },
  {
    label: "AC Power On Issues",
    anchor: "ac-power-on-issues",
  },
  {
    label: "AC Unwanted Smell",
    anchor: "ac-unwanted-smell",
  },
  {
    label: "AC Gas Problem",
    anchor: "ac-gas-filling",
  },
  {
    label: "AC Compressor Repair",
    anchor: "ac-compressor-repair",
  },
  {
    label: "AC Water Leakage Repair",
    anchor: "ac-water-leakage-repair",
  },
] as const;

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
  "Kazhakkoottam",
  "Sreekariyam",
  "Pattom",
  "Kowdiar",
  "Karamana",
  "Attingal",
  "Varkala",
  "Killimanoor",
  "Venjaramoodu",
  "Nedumangad",
  "Kattakada",
  "Neyyattinkara",
  "Balaramapuram",
  "Kovalam",
  "Parassala",
] as const;

export const CUSTOMER_INTENTS = [
  {
    id: "emergency",
    eyebrow: "Breakdown & Repair",
    title: "AC Not Cooling or Leaking?",
    description:
      "Get prompt doorstep troubleshooting for cooling loss, indoor water leakage, inverter PCB faults, unusual noise, or startup issues across Thiruvananthapuram.",
    ctaLabel: "Book Repair on WhatsApp",
    href: "/ac-services-trivandrum/#ac-repair",
    whatsappText:
      "Hi Cool Care, my AC has a problem (not cooling / leaking / not turning on). I need an AC repair technician.",
  },
  {
    id: "maintenance",
    eyebrow: "Cleaning & Gas Check",
    title: "Routine AC Service & Gas Filling",
    description:
      "Restore strong cooling and clean indoor air with split & window AC deep cleaning, drain line flushing, and leak-checked R32/R410A/R22 gas filling.",
    ctaLabel: "Explore Cleaning & Gas Filling",
    href: "/ac-services-trivandrum/#ac-servicing-cleaning",
    whatsappText:
      "Hi Cool Care, I want to book AC servicing / deep cleaning or AC gas check at home.",
  },
  {
    id: "installation",
    eyebrow: "New Unit & Relocation",
    title: "AC Installation, Piping & Shifting",
    description:
      "Need a new air conditioner installed, concealed copper piping laid during construction, or safe AC uninstallation and shifting? Book trained technicians.",
    ctaLabel: "View Installation & Shifting",
    href: "/ac-services-trivandrum/#ac-installation",
    whatsappText:
      "Hi Cool Care, I need AC installation / uninstallation & shifting service.",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "ac-repair",
    title: "AC Repair Services in Trivandrum",
    shortTitle: "AC Repair",
    summary:
      "Doorstep troubleshooting and repair for Inverter, Split, and Window ACs experiencing cooling loss, water leakage, PCB faults, or unusual noise.",
    detailedIntro:
      "Experiencing weak cooling, sudden tripping, or water dripping from your split, inverter, or window air conditioner? Our AC repair technicians in Thiruvananthapuram diagnose electrical, PCB, airflow, drainage, and compressor issues transparently before starting work.",
    includes: [
      "AC not cooling properly or taking too long to cool",
      "Water leakage from indoor AC units & blocked drain lines",
      "Inverter AC PCB, sensor, capacitor & fan motor repair",
      "Unusual noise, rattling, and outdoor unit vibration",
      "AC not switching on, MCB tripping & startup troubleshooting",
      "Post-repair airflow, amp-draw & cooling temperature check",
    ],
    localNote:
      "Available for home AC repair in Trivandrum, Pattom, Kowdiar, Kazhakkoottam, Karamana, Attingal, and nearby areas.",
    whatsappPrompt:
      "Hi Cool Care, I need AC repair service in Thiruvananthapuram. My AC issue is: ",
    image: "/images/ac-repair-trivandrum.jpg",
    imageAlt:
      "Cool Care technician inspecting a wall-mounted split air conditioner for AC repair in Thiruvananthapuram",
    iconName: "wrench",
  },
  {
    id: "ac-servicing-cleaning",
    title: "AC Servicing & Deep Cleaning",
    shortTitle: "AC Servicing & Cleaning",
    summary:
      "Thorough indoor and outdoor AC deep cleaning for Split, Window, and Inverter ACs to boost cooling speed, reduce dust/allergy triggers, and stop bad odours.",
    detailedIntro:
      "Coastal humidity, trapped dust, and clogged coils in Thiruvananthapuram can trigger allergies, musty smells, weak cooling, and higher electricity bills. Our deep AC servicing washes filters, coils, and drain trays so your family breathes cleaner, cooler air.",
    includes: [
      "Indoor AC unit cover, air filter & blower wheel deep wash",
      "Evaporator cooling coil cleaning to clear trapped dust & allergens",
      "Drainage tray and drain pipe flushing to prevent water leaks",
      "Outdoor condenser coil wash and airflow debris clearance",
      "Anti-odour hygiene rinse for fresher indoor air",
      "Post-service cooling temperature and airflow check",
    ],
    localNote:
      "Book split AC cleaning and maintenance in Sreekariyam, Pattom, Kowdiar, Medical College, Ulloor, and surrounding localities.",
    whatsappPrompt:
      "Hi Cool Care, I would like to book AC servicing and deep cleaning at my location.",
    image: "/images/ac-jet-wash-cleaning-trivandrum.webp",
    imageAlt:
      "Split AC indoor unit deep cleaning and coil washing service in Trivandrum by Cool Care",
    iconName: "sparkles",
  },
  {
    id: "ac-gas-filling",
    title: "AC Gas Filling & Refrigerant Leak Check",
    shortTitle: "AC Gas Filling",
    summary:
      "Precision AC refrigerant pressure testing, flare & coil leak detection, vacuuming, and R32, R410A, or R22 gas refilling based on actual unit needs.",
    detailedIntro:
      "AC refrigerant does not get consumed during normal cooling—low gas almost always means a leak at flare nuts, valves, or copper coils. We test pressure with manifold gauges and fix leaks first before charging R32, R410A, or R22 refrigerant so your cooling lasts.",
    includes: [
      "Refrigerant pressure inspection with manifold gauges",
      "Leak checking across flare joints, valves, and copper lines",
      "Brazing / flare repair before refilling when leaks are found",
      "R32, R410A & R22 refrigerant top-up or full gas charging",
      "Vacuuming and system seal verification before charging",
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
    title: "AC Installation in Thiruvananthapuram",
    shortTitle: "AC Installation",
    summary:
      "Accurate Split and Window AC installation for homes, flats, offices, and shops with spirit-level mounting, sealed flare joints, and full test run.",
    detailedIntro:
      "Correct indoor mounting height, proper drain slope, tight flare connections, and unobstructed outdoor airflow determine how efficiently a new AC cools and how long its compressor lasts. Cool Care performs neat residential and commercial AC installations.",
    includes: [
      "Site inspection for optimal indoor & outdoor unit placement",
      "Secure bracket mounting and spirit-level wall alignment",
      "Copper pipe flaring, thermal insulation & drain pipe routing",
      "Electrical connection check and soap/pressure leak test",
      "Full operational test run for cooling, drainage, and noise",
    ],
    localNote:
      "Providing home and office AC installation in Kazhakkoottam, Technopark area, Sreekariyam, Pattom, and across Trivandrum.",
    whatsappPrompt:
      "Hi Cool Care, I need a new AC installation at my home/office.",
    image: "/images/ac-installation-trivandrum.jpg",
    imageAlt:
      "Neatly installed wall-mounted split air conditioner in a Thiruvananthapuram home and office by Cool Care",
    iconName: "plus-square",
  },
  {
    id: "ac-uninstallation-shifting",
    title: "AC Uninstallation & Shifting",
    shortTitle: "AC Uninstallation & Shifting",
    summary:
      "Safe AC removal with refrigerant pump-down, careful handling during home or room shifting, and complete reinstallation across Trivandrum.",
    detailedIntro:
      "Moving houses or shifting an AC to another room? Unprofessional dismantling can vent refrigerant or kink copper tubing. Cool Care handles pump-down uninstallation, protective transport handling, and leak-checked reinstallation.",
    includes: [
      "Safe refrigerant pump-down before dismantling (where operational)",
      "Careful removal of indoor unit, outdoor condenser, and brackets",
      "Protective disconnection of copper tubing and power wiring",
      "Room-to-room or property-to-property AC relocation support",
      "Reinstallation, joint leak check & cooling test at new site",
    ],
    localNote:
      "Reliable AC uninstallation and shifting service across Karamana, Vattiyoorkavu, Kazhakkoottam, Attingal, and Killimanoor.",
    whatsappPrompt:
      "Hi Cool Care, I need AC uninstallation / AC shifting and reinstallation service.",
    image: "/images/ac-uninstallation-shifting-trivandrum.jpg",
    imageAlt:
      "AC uninstallation, shifting and reinstallation service across Thiruvananthapuram",
    imageFocalClass: "object-[50%_18%]",
    iconName: "truck",
  },
  {
    id: "ac-piping-services",
    title: "AC Piping Services (Copper & Drain Piping)",
    shortTitle: "AC Piping Services",
    summary:
      "Concealed and exposed AC copper piping, thermal insulation, sloped drain routing, and pressure testing for new homes, flats, and commercial builds.",
    detailedIntro:
      "Constructing a new home, finishing an apartment interior, or setting up an office in Thiruvananthapuram? Cool Care installs properly gauged copper refrigerant lines and sloped condensate drain piping for Split, Cassette, Ductable, and Centralised AC systems.",
    includes: [
      "Concealed AC copper piping before wall chasing & plastering",
      "Exposed copper line routing with neat PVC trunking & casing",
      "Closed-cell thermal foam insulation & UV-safe wrapping",
      "Properly sloped condensate drain pipe installation",
      "Pressure leak testing prior to false ceiling or plaster closure",
      "Piping support for Split, Cassette, Ductable & Centralised AC",
    ],
    localNote:
      "Available for new homes, villas, flats & commercial builds in Thiruvananthapuram, Kazhakkoottam, Pattom, Attingal, Varkala & Venjaramoodu.",
    whatsappPrompt:
      "Hi Cool Care, I need AC piping services (copper piping / concealed piping) for my building.",
    image: "/images/ac-copper-piping-pressure-check-trivandrum.jpg",
    imageAlt:
      "Professional AC copper piping and concealed AC line installation services in Thiruvananthapuram by Cool Care",
    imageFocalClass: "object-[38%_50%]",
    iconName: "piping",
  },
  {
    id: "ac-amc-services",
    title: "AC AMC Services (Annual Maintenance Contracts)",
    shortTitle: "AC AMC Services",
    summary:
      "Planned Annual Maintenance Contracts (AMC) for homes, offices, clinics, and showrooms to keep all AC brands efficient and breakdown-free year-round.",
    detailedIntro:
      "Prevent peak-summer AC breakdowns and rising electricity costs with Cool Care's AC AMC Services. Our scheduled preventive maintenance contracts cover Split, Window, Cassette, Ductable, Centralised, and Tower ACs across all companies.",
    includes: [
      "Scheduled periodic filter, coil & condenser cleaning visits",
      "Preventive electrical, drainage & cooling performance checks",
      "Priority breakdown troubleshooting support for AMC units",
      "Coverage for Split, Window, Cassette, Ductable & Tower ACs",
      "Multi-brand service & maintenance for all AC companies",
      "Flexible single-home or multi-unit commercial AMC plans",
    ],
    localNote:
      "Offering AC AMC services for homes, offices, clinics & shops across Trivandrum, Technopark, Pattom, Kowdiar, Karamana & Attingal.",
    whatsappPrompt:
      "Hi Cool Care, I would like details and pricing for AC AMC (Annual Maintenance Contract) services.",
    image: "/images/ac-amc-maintenance-trivandrum.jpg",
    imageAlt:
      "Scheduled AC AMC annual maintenance and preventive servicing in Trivandrum by Cool Care",
    iconName: "amc",
  },
  {
    id: "commercial-ac-service",
    title: "Commercial, Cassette, Ductable, Centralised & Tower AC Services",
    shortTitle: "Commercial & Central AC",
    summary:
      "Dedicated servicing, repair, installation & maintenance for Cassette AC, Ductable AC, Centralised AC, and Tower AC systems across all companies.",
    detailedIntro:
      "Commercial workplaces, clinics, and retail spaces rely on uninterrupted cooling. Cool Care services, repairs, and maintains Cassette, Ductable, Centralised, and Tower AC units across offices, showrooms, hotels, clinics, and halls in Thiruvananthapuram.",
    includes: [
      "Cassette AC servicing, drain pump clearing & cooling repair",
      "Ductable AC maintenance, airflow balancing & fault repair",
      "Centralised AC preventive inspection & system maintenance",
      "Tower AC (floor-standing) cleaning, gas check & repair",
      "Multi-brand commercial support for offices, shops & clinics",
      "Flexible periodic upkeep & commercial AMC coordination",
    ],
    localNote:
      "Supporting Cassette, Ductable, Centralised & Tower AC systems across Technopark, Kazhakkoottam, Thampanoor, Palayam, Pattom, Attingal & Varkala.",
    whatsappPrompt:
      "Hi Cool Care, I need service/maintenance for Commercial AC (Cassette / Ductable / Centralised / Tower AC).",
    image: "/images/ac-installation-commercial.jpg",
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
    title: "Complete Thiruvananthapuram District Coverage",
    description:
      "Serving every city ward, town, and residential area across all 6 taluks—from Varkala, Attingal & Kazhakkoottam to Nedumangad, Kattakada, Neyyattinkara & Parassala.",
  },
  {
    title: "Convenient Home Service Booking",
    description:
      "Book directly by phone or WhatsApp without complex forms—share your locality and AC symptom to schedule a visit.",
  },
  {
    title: "Clean, Careful Workmanship & Service Warranty",
    description:
      "Respectful home visits with tidy work practices, warranty-backed service support, leak checking before gas refilling, and post-service cooling tests.",
  },
] as const;

export const COMMON_PROBLEMS: ProblemItem[] = [
  {
    id: "ac-not-cooling",
    title: "AC Not Cooling Properly",
    searchIntent: "AC not cooling repair",
    symptom:
      "The unit turns on and blows air, but the room stays warm or takes too long to cool.",
    action:
      "Caused by dirty filters/coils, blocked outdoor airflow, capacitor/compressor fault, or low refrigerant. Needs inspection to pinpoint the exact cause.",
    whatsappPrompt: "Hi Cool Care, my AC is running but not cooling properly.",
  },
  {
    id: "ac-water-leakage-repair",
    title: "AC Leaking Water Inside",
    searchIntent: "AC water leakage repair",
    symptom:
      "Water dripping down the interior wall or splashing from the indoor split AC vents.",
    action:
      "Usually due to a clogged drain pipe, dirty drain tray, improper tilt, or iced-up cooling coils. We flush drainage and restore proper flow.",
    whatsappPrompt: "Hi Cool Care, my indoor AC unit is leaking water.",
  },
  {
    id: "ac-unusual-noise",
    title: "AC Making Unusual Noise",
    searchIntent: "AC making noise",
    symptom:
      "Rattling, buzzing, humming, or loud vibration from the indoor blower or outdoor unit.",
    action:
      "Can stem from loose panels, fan blade imbalance, worn motor bearings, or mounting vibration. Early checking prevents larger component damage.",
    whatsappPrompt: "Hi Cool Care, my AC is making an unusual noise.",
  },
  {
    id: "ac-power-on-issues",
    title: "AC Not Turning On / Power On Issues",
    searchIntent: "AC not turning on",
    symptom:
      "Unit shows no display, trips the MCB, or stops working mid-cycle without restarting.",
    action:
      "We inspect power connections, stabilizer input, sensor issues, PCB faults, and remote receiver responses safely.",
    whatsappPrompt: "Hi Cool Care, my AC is not turning on / has a power-on issue.",
  },
  {
    id: "ac-gas-problem",
    title: "Low AC Gas Symptoms & Frosting",
    searchIntent: "AC gas low symptoms",
    symptom:
      "Weak cooling, hissing sound near pipes, or ice forming on the copper line or indoor coil.",
    action:
      "We check refrigerant pressure and trace leaks first before performing AC gas refilling so the gas doesn't escape again.",
    whatsappPrompt: "Hi Cool Care, I suspect low AC gas / ice on AC pipes and need an inspection.",
  },
  {
    id: "ac-unwanted-smell",
    title: "Bad Smell & Unwanted Odour from AC",
    searchIntent: "AC bad smell cleaning",
    symptom:
      "Unpleasant damp, musty, or dusty smell whenever the air conditioner starts cooling.",
    action:
      "Caused by moisture, dust, and buildup inside filters, drain trays, and evaporator coils. Solved through thorough AC deep cleaning.",
    whatsappPrompt: "Hi Cool Care, my AC has an unwanted smell and needs deep cleaning.",
  },
  {
    id: "ac-compressor-repair",
    title: "AC Compressor & Outdoor Unit Repair",
    searchIntent: "AC compressor repair",
    symptom:
      "Indoor unit blows room-temperature air while the outdoor compressor or condenser fan fails to start or trips.",
    action:
      "We troubleshoot outdoor capacitor, overload protector, fan motor, communication wire, contactor, and compressor startup faults.",
    whatsappPrompt: "Hi Cool Care, my AC compressor / outdoor unit needs inspection and repair.",
  },
  {
    id: "ac-slow-cooling",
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
    id: "north-city",
    region: "North Thiruvananthapuram & IT Corridor",
    badge: "Kazhakkoottam • Technopark • Sreekariyam • Pothencode",
    summary:
      "Doorstep AC service, deep cleaning, piping, and installation across Kazhakkoottam, Technopark, Sreekariyam, Pothencode, Mangalapuram, and northern suburbs.",
    primaryLocations: [
      "Kazhakkoottam",
      "Technopark Area",
      "Sreekariyam",
      "Kariavattom",
      "Pothencode",
      "Mangalapuram",
      "Kaniyapuram",
      "Chempazhanthy",
      "Powdikonam",
      "Akkulam",
      "Kulathoor",
      "Chackai",
    ],
    subLocalities: [
      "Attipra",
      "Pallithura",
      "Karikkakam",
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
      "Pathirapalli",
      "Chettivilakam",
      "Kinavoor",
      "Technocity",
      "Andoorkonam",
      "Murukkumpuzha",
      "Menamkulam",
      "Thonnakkal",
      "St. Andrews",
      "Kadinamkulam",
      "Veli",
    ],
  },
  {
    id: "central-city",
    region: "Central Thiruvananthapuram City",
    badge: "Pattom • Kowdiar • Medical College • Thampanoor • Vattiyoorkavu",
    summary:
      "Residential and commercial AC repair, deep cleaning, AMC, and gas filling across Pattom, Kowdiar, Medical College, Ulloor, Peroorkada, and central Trivandrum.",
    primaryLocations: [
      "Pattom",
      "Kowdiar",
      "Kuravankonam",
      "Peroorkada",
      "Medical College",
      "Ulloor",
      "Kesavadasapuram",
      "Nalanchira",
      "Palayam",
      "Pettah",
      "Thampanoor",
      "Vazhuthacaud",
      "Sasthamangalam",
      "Vattiyoorkavu",
    ],
    subLocalities: [
      "Ambalamukku",
      "Muttada",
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
      "Nettayam",
      "Kachani",
      "Kanjirampara",
      "Pangode",
      "Thuruthummoola",
      "Vazhottukonam",
      "Kodunganoor",
      "Statue",
      "Bakery Junction",
      "Plamoodu",
      "PMG",
      "Vellayambalam",
      "Museum",
      "Kumarapuram",
      "Pattoor",
    ],
  },
  {
    id: "south-city-coastal",
    region: "South City & Coastal Thiruvananthapuram",
    badge: "Karamana • Poojappura • Nemom • Kovalam • Vizhinjam",
    summary:
      "AC troubleshooting, water-leakage repair, gas filling, and shifting across Karamana, Poojappura, Thirumala, Nemom, Pappanamcode, Kovalam, and Vizhinjam.",
    primaryLocations: [
      "Karamana",
      "Poojappura",
      "Thirumala",
      "Nemom",
      "Pappanamcode",
      "Manacaud",
      "Attukal",
      "Ambalathara",
      "Thiruvallam",
      "Kovalam",
      "Vizhinjam",
      "Venganoor",
    ],
    subLocalities: [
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
      "East Fort",
      "Kalippankulam",
      "Kamaleswaram",
      "Valiyasala",
      "Perunthanni",
      "Vellar",
      "Harbour",
      "Poonkulam",
      "Poonthura",
      "Puthenppalli",
      "Valiyathura",
      "Vallakkadavu",
      "Vettukadu",
      "Beemapalli",
      "Shanghumugham",
      "Punchakkari",
      "Kuzhivila",
      "Kalliyoor",
      "Vellayani",
      "Pravachambalam",
    ],
  },
  {
    id: "north-district",
    region: "Attingal, Varkala & Killimanoor (North District)",
    badge: "Chirayinkeezhu & Varkala Taluks",
    summary:
      "Complete AC repair, installation, copper piping, and maintenance across Attingal, Varkala, Killimanoor, Chirayinkeezhu, Vakkom, and surrounding northern towns.",
    primaryLocations: [
      "Attingal",
      "Varkala",
      "Killimanoor",
      "Chirayinkeezhu",
      "Alamcode",
      "Sivagiri",
      "Kadakkavoor",
      "Vakkom",
      "Edava",
      "Kappil",
      "Navaikulam",
      "Madavoor",
    ],
    subLocalities: [
      "Avanavanchery",
      "Keezhattingal",
      "Mudakkal",
      "Elamba",
      "Edakkodu",
      "Kizhuvilam",
      "Azhoor",
      "Anchuthengu",
      "Manamboor",
      "Maithanam",
      "Odayam",
      "Vettoor",
      "Cherunniyoor",
      "Ottoor",
      "Kudavoor",
      "Pazhayakunnummel",
      "Nagaroor",
      "Vellalloor",
      "Pulimath",
      "Pallikkal",
      "Koduvazhannoor",
      "Karavaram",
      "Chemmaruthy",
      "Ilakamon",
      "Thattathumala",
      "Kallambalam",
    ],
  },
  {
    id: "east-district",
    region: "Nedumangad, Venjaramoodu & Kattakada (East District)",
    badge: "Nedumangad & Kattakada Taluks",
    summary:
      "24/7 doorstep AC repair, gas filling, cleaning, and shifting across Nedumangad, Venjaramoodu, Kattakada, Peyad, Malayinkeezhu, Aryanad, Vithura, and Palode.",
    primaryLocations: [
      "Nedumangad",
      "Venjaramoodu",
      "Kattakada",
      "Peyad",
      "Malayinkeezhu",
      "Vattappara",
      "Karakulam",
      "Aryanad",
      "Vithura",
      "Palode",
      "Vamanapuram",
      "Kallara",
    ],
    subLocalities: [
      "Aruvikkara",
      "Vilappilsala",
      "Vilavoorkkal",
      "Maranalloor",
      "Pallichal",
      "Poovachal",
      "Kuttichal",
      "Kallikkad",
      "Amboori",
      "Ottasekharamangalam",
      "Vazhichal",
      "Veeranakavu",
      "Nellanad",
      "Vembayam",
      "Manickal",
      "Nanniyode",
      "Panavoor",
      "Pullampara",
      "Anad",
      "Uzhamalakkal",
      "Tholicode",
      "Peringammala",
      "Pangode (Kallara)",
      "Bharathannoor",
      "Vellanad",
      "Kundamonkadavu",
      "Kachani",
    ],
  },
  {
    id: "south-district",
    region: "Neyyattinkara, Balaramapuram & Parassala (South District)",
    badge: "Neyyattinkara Taluk — All Towns & Panchayats",
    summary:
      "Doorstep Split, Window, Inverter & Commercial AC repair, gas refill, piping, and installation across Neyyattinkara, Balaramapuram, Poovar, Parassala, and southern villages.",
    primaryLocations: [
      "Neyyattinkara",
      "Balaramapuram",
      "Parassala",
      "Poovar",
      "Kanjiramkulam",
      "Amaravila",
      "Dhanuvachapuram",
      "Vellarada",
      "Perunkadavila",
      "Athiyannoor",
      "Kottukal",
      "Thirupuram",
    ],
    subLocalities: [
      "Udayankulangara",
      "Marayamuttom",
      "Chenkal",
      "Karode",
      "Karumkulam",
      "Pulluvila",
      "Kulathoor (Neyyattinkara)",
      "Aralummoodu",
      "Ooruttambalam",
      "Vazhimukku",
      "Nellimoodu",
      "Kunnathukal",
      "Kollayil",
      "Aryancode",
      "Panachamoodu",
      "Plamoottukada",
      "Parasuvakkal",
      "Uchakkada",
      "Pozhiyoor",
      "Kaliyikkavila Border",
    ],
  },
];

export const COVERAGE_TABLE_ROWS: CoverageRow[] = [
  {
    zone: "North City & Technopark",
    primaryHubs: "Kazhakkoottam, Technopark, Sreekariyam, Kariavattom, Pothencode",
    extendedLocalities:
      "Mangalapuram, Kaniyapuram, Chempazhanthy, Powdikonam, Akkulam, Kulathoor, Pallithura, Chanthavila, Thonnakkal",
    serviceHighlight: "Home AC service, installation & office AC maintenance near Technopark",
  },
  {
    zone: "Central Thiruvananthapuram",
    primaryHubs: "Pattom, Kowdiar, Medical College, Ulloor, Peroorkada, Thampanoor, Vattiyoorkavu",
    extendedLocalities:
      "Kuravankonam, Ambalamukku, Kesavadasapuram, Nalanchira, Muttada, Palayam, Pettah, Vazhuthacaud, Sasthamangalam",
    serviceHighlight: "Split AC deep cleaning, repair & commercial AC AMC",
  },
  {
    zone: "South City & Coastal",
    primaryHubs: "Karamana, Poojappura, Thirumala, Nemom, Pappanamcode, Kovalam, Vizhinjam",
    extendedLocalities:
      "Manacaud, Attukal, Ambalathara, Thiruvallam, Venganoor, Poonthura, Valiyathura, Kamaleswaram, Fort, Vellayani",
    serviceHighlight: "AC repair, water leakage fixing, gas filling & shifting",
  },
  {
    zone: "Attingal, Varkala & Killimanoor",
    primaryHubs: "Attingal, Varkala, Killimanoor, Chirayinkeezhu, Alamcode, Kallambalam",
    extendedLocalities:
      "Avanavanchery, Kadakkavoor, Vakkom, Sivagiri, Edava, Kappil, Navaikulam, Madavoor, Nagaroor, Pallikkal",
    serviceHighlight: "Full northern district AC repair, copper piping & installation",
  },
  {
    zone: "Nedumangad, Venjaramoodu & Kattakada",
    primaryHubs: "Nedumangad, Venjaramoodu, Kattakada, Peyad, Malayinkeezhu, Vithura, Palode",
    extendedLocalities:
      "Vattappara, Karakulam, Aryanad, Aruvikkara, Vilappilsala, Vamanapuram, Kallara, Maranalloor, Poovachal",
    serviceHighlight: "Doorstep residential & commercial AC repair across east & hill towns",
  },
  {
    zone: "Neyyattinkara, Balaramapuram & Parassala",
    primaryHubs: "Neyyattinkara, Balaramapuram, Parassala, Poovar, Kanjiramkulam, Vellarada",
    extendedLocalities:
      "Amaravila, Dhanuvachapuram, Perunkadavila, Athiyannoor, Kottukal, Aralummoodu, Ooruttambalam, Nellimoodu, Pozhiyoor",
    serviceHighlight: "Complete southern Trivandrum district AC servicing, gas refill & shifting",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "How fast can I book an AC service or technician near me in Thiruvananthapuram?",
    answer:
      "Cool Care operates 24/7 from Sreekariyam with mobile AC technicians covering all locations in Thiruvananthapuram district—including Kazhakkoottam, Technopark, Pattom, Kowdiar, Karamana, Kovalam, Attingal, Varkala, Killimanoor, Venjaramoodu, Nedumangad, Kattakada, and Neyyattinkara. Call or WhatsApp +91 99475 05260 with your area to get the nearest available technician dispatched.",
    language: "en",
  },
  {
    question: "Do you provide AC repair at home in Trivandrum?",
    answer:
      "Yes. Cool Care provides 24/7 doorstep home AC repair, servicing, and maintenance across all places in Thiruvananthapuram (Trivandrum) district for both Inverter and Non-Inverter ACs.",
    language: "en",
  },
  {
    question: "Which AC brands and types do you service?",
    answer:
      "Cool Care services all AC companies and brands across Split AC, Window AC, Inverter AC, Cassette AC, Ductable AC, Centralised AC, and Tower AC systems for homes, offices, and commercial buildings.",
    language: "en",
  },
  {
    question: "Do you provide AC gas filling and leak checking (R32, R410A, R22)?",
    answer:
      "Yes. We inspect refrigerant pressure with manifold gauges, trace and seal leaks across flare joints or coils first, and perform R32, R410A, or R22 AC gas filling based on your unit's actual requirement.",
    language: "en",
  },
  {
    question: "Can I book AC installation, uninstallation, and shifting?",
    answer:
      "Yes. You can contact Cool Care for new Split or Window AC installation, refrigerant pump-down uninstallation, room-to-room or home relocation shifting, and reinstallation.",
    language: "en",
  },
  {
    question: "Which areas in Thiruvananthapuram district do you cover?",
    answer:
      "We cover all places across Thiruvananthapuram district—including all city wards (Kazhakkoottam, Technopark, Sreekariyam, Pattom, Kowdiar, Medical College, Peroorkada, Vattiyoorkavu, Karamana, Kovalam, Vizhinjam) as well as Attingal, Varkala, Killimanoor, Venjaramoodu, Nedumangad, Kattakada, Peyad, Malayinkeezhu, Neyyattinkara, Balaramapuram, Poovar, and Parassala.",
    language: "en",
  },
  {
    question: "How can I book an AC technician with Cool Care?",
    answer:
      "Call us or tap the WhatsApp booking button, share your locality and AC issue (such as not cooling, leaking water, deep cleaning, gas check, or installation), and our team will confirm technician availability.",
    language: "en",
  },
  {
    question: "Do you handle AC piping services, AC AMC, and commercial Cassette or Ductable ACs?",
    answer:
      "Yes. Cool Care provides concealed and exposed AC copper piping for new builds, Annual Maintenance Contracts (AC AMC), and repair & maintenance for Cassette, Ductable, Centralised, and Tower ACs across all companies.",
    language: "en",
  },
  {
    question: "തിരുവനന്തപുരത്ത് വീട്ടിൽ AC സർവീസും റിപ്പയറും ലഭിക്കുമോ? (Home AC Service in Trivandrum)",
    answer:
      "അതെ. തിരുവനന്തപുരം ജില്ലയിലെ എല്ലാ സ്ഥലങ്ങളിലും (കഴക്കൂട്ടം, ശ്രീകാര്യം, പട്ടം, കവടിയാർ, കരമന, ആറ്റിങ്ങൽ, വർക്കല, കിളിമാനൂർ, വെഞ്ഞാറമൂട്, നെടുമങ്ങാട്, കാട്ടാക്കട, നെയ്യാറ്റിൻകര, ബാലരാമപുരം, കോവളം, പാറശ്ശാല ഉൾപ്പെടെ) Cool Care 24/7 വീട്ടിലെത്തി AC റിപ്പയർ, ഡീപ് ക്ലീനിംഗ്, ഗ്യാസ് ഫില്ലിംഗ്, ഇൻസ്റ്റാളേഷൻ, AC ഷിഫ്റ്റിംഗ് സേവനങ്ങൾ നൽകുന്നു.",
    language: "ml",
  },
  {
    question: "AC തണുക്കുന്നില്ല (AC cooling illa) അല്ലെങ്കിൽ വെള്ളം ലീക്കാവുന്നു — എന്ത് ചെയ്യണം?",
    answer:
      "ഫിൽട്ടറിലെ പൊടി, കോയിൽ അഴുക്ക്, ഡ്രെയിൻ പൈപ്പ് ബ്ലോക്ക്, അല്ലെങ്കിൽ ഗ്യാസ് ലീക്ക് എന്നിവയാകാം കാരണം. ശരിയായ പരിശോധനയിലൂടെ പ്രശ്നം കണ്ടെത്തി പരിഹരിക്കാൻ Cool Care ടെക്നീഷ്യനെ WhatsApp അല്ലെങ്കിൽ ഫോൺ വഴി ബുക്ക് ചെയ്യുക.",
    language: "ml",
  },
  {
    question: "എസി ഗ്യാസ് ഫില്ലിംഗ് (AC gas filling) എപ്പോഴാണ് ആവശ്യമായി വരുന്നത്?",
    answer:
      "സാധാരണ ഉപയോഗത്തിൽ AC ഗ്യാസ് തീർന്നുപോകില്ല; പൈപ്പിലോ ജോയിന്റിലോ ലീക്ക് ഉണ്ടാകുമ്പോഴാണ് ഗ്യാസ് കുറയുന്നത്. Cool Care ആദ്യം പ്രഷറും ലീക്കും പരിശോധിച്ച് പരിഹരിച്ച ശേഷമാണ് ആവശ്യമെങ്കിൽ ഗ്യാസ് ഫില്ലിംഗ് ചെയ്യുന്നത്.",
    language: "ml",
  },
  {
    question: "വീടുകൾക്കും ഓഫീസുകൾക്കും AC AMC, AC പൈപ്പിംഗ് സേവനങ്ങൾ ലഭ്യമാണോ?",
    answer:
      "അതെ. പുതിയ വീടുകൾക്കും കെട്ടിടങ്ങൾക്കും കൺസീൽഡ് AC കോപ്പർ പൈപ്പിംഗ്, വാർഷിക മെയിന്റനൻസ് (AC AMC), കൂടാതെ Split, Window, Cassette, Ductable, Centralised, Tower AC-കൾക്കുള്ള സർവീസും Cool Care നൽകുന്നു.",
    language: "ml",
  },
];

export const SERVICES_FAQS: FaqItem[] = [
  {
    question: "How often should I service my air conditioner in Trivandrum's climate?",
    answer:
      "Due to coastal humidity and dust in Thiruvananthapuram, regular home filter rinsing and periodic professional deep cleaning (typically every 4–6 months for heavy use or before peak summer) keep cooling fast, lower power consumption, and prevent indoor water leaks.",
  },
  {
    question: "Why is my AC running but not cooling the room?",
    answer:
      "Common reasons include clogged air filters, dirty evaporator or condenser coils, outdoor unit airflow blockages, faulty capacitors or inverter PCB issues, or refrigerant leakage. A technician inspection identifies the exact cause before any repair is done.",
  },
  {
    question: "What is the difference between basic cleaning and AC deep cleaning?",
    answer:
      "Basic cleaning only rinses the front mesh filters, whereas professional AC deep cleaning washes the evaporator coil, blower wheel, drain tray, drain line, and outdoor condenser coil to remove hidden grime, musty odours, and airflow restrictions.",
  },
  {
    question: "When does an AC need gas filling?",
    answer:
      "Air conditioner refrigerant (R32, R410A, or R22) does not get consumed like fuel during normal use. Low gas almost always indicates a leak at flare nuts, valves, or coils that should be pressure-tested and repaired before refilling.",
  },
  {
    question: "Do you provide AC uninstallation and shifting when moving house?",
    answer:
      "Yes. Cool Care performs refrigerant pump-down uninstallation (when the unit runs), protective handling for relocation, and complete reinstallation with leak testing at your new home or office.",
  },
  {
    question: "When should concealed AC copper piping be installed during house construction?",
    answer:
      "Concealed AC copper piping and sloped drain lines should be laid after brickwork/chasing and before wall plastering or false ceiling work, and pressure-tested for leaks before closing the wall.",
  },
  {
    question: "Do you handle commercial AC maintenance and AC AMC for offices and shops?",
    answer:
      "Yes. We provide commercial AC servicing, breakdown repair, and Annual Maintenance Contracts (AC AMC) for offices, Technopark workspaces, retail shops, clinics, and buildings across Split, Cassette, Ductable, Centralised, and Tower AC systems.",
  },
  {
    question: "Do you serve all towns and rural areas across Thiruvananthapuram district?",
    answer:
      "Yes. Cool Care covers all 6 taluks of Thiruvananthapuram district—including Thiruvananthapuram city, Attingal, Varkala, Killimanoor, Venjaramoodu, Nedumangad, Kattakada, Neyyattinkara, Balaramapuram, Kovalam, Poovar, and Parassala. Call or WhatsApp +91 99475 05260 with your exact location to schedule a technician visit.",
  },
];

export const TRUST_STATS = [
  {
    value: "5,000+",
    label: "Clients Served",
    sublabel: "Homes & businesses in Trivandrum",
  },
  {
    value: "24/7",
    label: "Always Available",
    sublabel: "Round-the-clock AC support",
  },
  {
    value: "200+",
    label: "District Locations",
    sublabel: "All 6 taluks of Trivandrum district",
  },
  {
    value: "All Brands",
    label: "Warranty Service",
    sublabel: "Split, Window, Cassette, Ductable & Tower",
  },
] as const;

export const SERVICE_PROCESS_STEPS = [
  {
    step: "01",
    title: "Share Locality & AC Issue",
    description:
      "Call or message on WhatsApp with your area in Thiruvananthapuram and symptom (not cooling, water leak, cleaning, gas check, or installation).",
  },
  {
    step: "02",
    title: "Clear Inspection & Estimate",
    description:
      "Our technician inspects airflow, coils, electrical/PCB components, or refrigerant pressure and explains findings and charges before starting.",
  },
  {
    step: "03",
    title: "Tidy Work & Cooling Verification",
    description:
      "After repair, deep cleaning, leak-checked gas filling, or installation, we verify drain flow, joint seals, and room cooling output.",
  },
] as const;

export const LOCAL_SERVICE_HIGHLIGHTS = [
  {
    title: "Home AC Service near Kazhakkoottam & Technopark",
    description:
      "Doorstep split AC servicing, deep cleaning, and installation for apartments, homes, and offices across Kazhakkoottam, Kariavattom, Kulathoor, Pothencode, and Sreekariyam.",
    href: "/ac-services-trivandrum/#ac-servicing-cleaning",
  },
  {
    title: "AC Repair & Deep Cleaning in Pattom & Kowdiar",
    description:
      "Fast troubleshooting for AC not cooling, water leakage, and periodic split & window AC cleaning across Pattom, Kowdiar, Medical College, Ulloor, Peroorkada, and Vattiyoorkavu.",
    href: "/ac-services-trivandrum/#ac-repair",
  },
  {
    title: "AC Repair & Gas Filling in Neyyattinkara, Balaramapuram & Parassala",
    description:
      "Complete southern district doorstep AC repair, refrigerant leak checking, gas refilling, and installation across Neyyattinkara, Balaramapuram, Kovalam, Poovar, and Parassala.",
    href: "/ac-services-trivandrum/#ac-gas-filling",
  },
  {
    title: "AC Service in Nedumangad, Kattakada & Venjaramoodu",
    description:
      "24/7 doorstep residential AC repair, deep cleaning, piping, and shifting across Nedumangad, Kattakada, Peyad, Malayinkeezhu, Venjaramoodu, Aryanad, and Vithura.",
    href: "/ac-services-trivandrum/#areas-we-serve",
  },
  {
    title: "AC Installation & Repair in Attingal, Varkala & Killimanoor",
    description:
      "Reliable AC fitting, uninstallation, gas filling, and cooling maintenance across Attingal, Chirayinkeezhu, Varkala, Sivagiri, Killimanoor, and Kallambalam.",
    href: "/ac-services-trivandrum/#ac-installation",
  },
  {
    title: "Commercial AC Service Across Thiruvananthapuram District",
    description:
      "Scheduled AC maintenance, AMC, and breakdown repair for offices, showrooms, hospitals, and hotels across Thampanoor, Palayam, Technopark, Karamana, and all district hubs.",
    href: "/ac-services-trivandrum/#commercial-ac-service",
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

export const AC_BRANDS_SUPPORTED = [
  "Daikin",
  "LG",
  "Voltas",
  "Blue Star",
  "Samsung",
  "Carrier",
  "Panasonic",
  "Godrej",
  "Haier",
  "Lloyd",
  "Whirlpool",
] as const;

export const VIDEO_TRANSCRIPT = {
  malayalam:
    "അലർജി രോഗങ്ങൾ വിട്ടുമാറുന്നില്ലേ? എങ്കിൽ ശരിയായ ചികിത്സ വേണം — നിങ്ങൾക്കല്ല, നിങ്ങളുടെ എസിക്ക്. അതെ, വിട്ടുമാറാത്ത അലർജി രോഗങ്ങൾക്ക് എസിയും ഒരു കാരണമാകാറുണ്ട്. അതുകൊണ്ടുതന്നെ കൃത്യമായ ഇടവേളകളിൽ നിങ്ങളുടെ എസിക്ക് കൂൾ കെയറിന്റെ മികച്ച സർവീസ് തന്നെ ഉറപ്പാക്കൂ. നിങ്ങളുടെ എസി ഏത് കമ്പനിയും ആയിക്കൊള്ളട്ടെ, ഞങ്ങളുടെ എക്സ്പെർട്ട് ടീം നേരിട്ടെത്തി എസി സർവീസ് ചെയ്യുന്നു — അതും വാറന്റിയോടുകൂടി. കൂൾ കെയർ കൂടെയുള്ളപ്പോൾ ഇനി എസി സർവീസിനായി എന്തിന് മടിക്കണം? കൂൾ കെയർ സർവീസ് ആൻഡ് മെയിന്റനൻസ്, ശ്രീകാര്യം, തിരുവനന്തപുരം. വാട്സ്ആപ്പ് നമ്പർ: 9947505260.",
  english:
    "Struggling with persistent allergies? Your air conditioner may need proper care—not just medication. Dust and buildup inside unserviced ACs often trigger allergies, which is why periodic servicing by Cool Care keeps indoor air healthier. Regardless of your AC brand (Samsung, Panasonic, Godrej, Haier, LG, Daikin, Lloyd, Voltas, Blue Star, Carrier, Whirlpool, and more), our expert team visits your doorstep in Thiruvananthapuram with warranty-backed AC service. Cool Care Service & Maintenance, Sreekariyam, Thiruvananthapuram — WhatsApp: +91 99475 05260.",
} as const;
