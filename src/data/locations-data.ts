import type { FaqItem } from "@/data/seo-data";

export interface LocationHub {
  slug: string;
  name: string;
  shortName: string;
  taluk: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  keywords: string[];
  localContextTitle: string;
  localContextBody: string;
  localHighlights: string[];
  primaryAreas: string[];
  subLocalities: string[];
  topDemandServices: {
    title: string;
    detail: string;
    serviceAnchor: string;
  }[];
  faqs: FaqItem[];
  nearbySlugs: string[];
  mapQuery: string;
}

export const LOCATION_HUBS: LocationHub[] = [
  {
    slug: "ac-service-kazhakkoottam",
    name: "Kazhakkoottam & Technopark",
    shortName: "Kazhakkoottam",
    taluk: "North Thiruvananthapuram & IT Corridor",
    seoTitle: "AC Service & Repair in Kazhakkoottam & Technopark | Cool Care",
    metaDescription:
      "24/7 doorstep AC service, repair, deep jet cleaning, gas filling, installation & AMC in Kazhakkoottam, Technopark, Sreekariyam & Kariavattom. Call +91 99475 05260.",
    h1: "AC Service & Repair in Kazhakkoottam, Technopark & Sreekariyam",
    heroSummary:
      "Fast 24/7 doorstep AC repair, split & inverter AC deep cleaning, R32/R410A gas filling, apartment shifting, and office Cassette/Ductable AMC across Kazhakkoottam, Technopark, Sreekariyam, Kariavattom, and Pothencode.",
    keywords: [
      "AC service in Kazhakkoottam",
      "AC repair near Technopark",
      "AC service Sreekariyam",
      "AC deep cleaning Kazhakkoottam",
      "AC gas filling Technopark",
      "AC installation Kariavattom",
      "AC repair Kulathoor",
      "AC service Pothencode",
      "AC technician Kazhakkoottam",
    ],
    localContextTitle:
      "Tailored for High-Rise Apartments, IT Homes & Technopark Offices",
    localContextBody:
      "Cool Care operates right along the Sreekariyam–Kazhakkoottam–Technopark belt, serving IT professionals, gated apartments, independent villas, and commercial offices. High-rise balcony outdoor units and 12–16 hour work-from-home AC usage cause faster dust buildup in blower wheels and clogged drain lines—our technicians carry jet-wash jackets, safety gear, and manifold gauges for tidy, leak-checked service in one visit.",
    localHighlights: [
      "Quick doorstep dispatch across Sreekariyam, Kazhakkoottam & Technopark Phase 1–3",
      "Apartment-safe split AC jet cleaning with protective splash bags (zero wall mess)",
      "New flat AC installation, concealed copper piping & tenant relocation shifting",
      "Commercial Cassette, Ductable & Centralised AC AMC for IT workspaces & shops",
    ],
    primaryAreas: [
      "Kazhakkoottam",
      "Technopark",
      "Sreekariyam",
      "Kariavattom",
      "Kulathoor",
      "Pothencode",
      "Mangalapuram",
      "Chempazhanthy",
      "Akkulam",
      "Kaniyapuram",
    ],
    subLocalities: [
      "Chanthavila",
      "Sainika School",
      "Kattaikonam",
      "Chellamangalam",
      "Cheruvaikkal",
      "Pangappara",
      "Chenkottukonam",
      "Powdikonam",
      "Njandoorkonam",
      "Alathara",
      "Attipra",
      "Pallithura",
      "Karikkakam",
      "Chackai",
      "Technocity",
      "Andoorkonam",
      "Murukkumpuzha",
      "Menamkulam",
      "Thonnakkal",
      "St. Andrews",
      "Kadinamkulam",
    ],
    topDemandServices: [
      {
        title: "Apartment Split AC Deep Jet Cleaning",
        detail:
          "Mess-free indoor evaporator & blower wash plus drain flushing for flats across Kazhakkoottam, Kulathoor, and Akkulam.",
        serviceAnchor: "ac-servicing-cleaning",
      },
      {
        title: "Tenant Move-In / Move-Out AC Shifting",
        detail:
          "Refrigerant pump-down uninstallation and reinstallation when relocating between flats near Technopark and Sreekariyam.",
        serviceAnchor: "ac-uninstallation-shifting",
      },
      {
        title: "Inverter AC Not Cooling & Gas Leak Fix",
        detail:
          "Manifold pressure inspection, flare-nut leak sealing, PCB troubleshooting, and R32/R410A gas refilling.",
        serviceAnchor: "ac-gas-filling",
      },
      {
        title: "Office Cassette & Ductable AC AMC",
        detail:
          "Scheduled preventive maintenance contracts for IT offices, clinics, and commercial spaces around Technopark.",
        serviceAnchor: "ac-amc-services",
      },
    ],
    faqs: [
      {
        question: "Do you provide AC service in Kazhakkoottam apartments and near Technopark?",
        answer:
          "Yes. Cool Care regularly serves apartments, gated communities, villas, and offices across Kazhakkoottam, Technopark Phase 1–3, Kariavattom, Kulathoor, and Sreekariyam 24/7.",
      },
      {
        question: "Can you uninstall and shift my split AC when changing flats near Technopark?",
        answer:
          "Yes. We perform safe refrigerant pump-down uninstallation, careful copper line handling, and complete reinstallation with leak testing at your new flat.",
      },
      {
        question: "കഴക്കൂട്ടത്തും ശ്രീകാര്യത്തും വീട്ടിൽ AC ക്ലീനിംഗും റിപ്പയറും ലഭിക്കുമോ?",
        answer:
          "അതെ. കഴക്കൂട്ടം, ടെക്നോപാർക്ക്, ശ്രീകാര്യം, കാര്യവട്ടം, കുളത്തൂർ, പോത്തൻകോട് പ്രദേശങ്ങളിൽ 24/7 വീട്ടിലെത്തി AC റിപ്പയർ, ജെറ്റ് ക്ലീനിംഗ്, ഗ്യാസ് ഫില്ലിംഗ്, ഷിഫ്റ്റിംഗ് സേവനങ്ങൾ Cool Care നൽകുന്നു.",
      },
    ],
    nearbySlugs: [
      "ac-service-pattom-kowdiar",
      "ac-service-attingal",
      "ac-service-venjaramoodu-nedumangad",
    ],
    mapQuery: "Kazhakkoottam,Thiruvananthapuram,Kerala,India",
  },
  {
    slug: "ac-service-pattom-kowdiar",
    name: "Pattom, Kowdiar & Central Trivandrum",
    shortName: "Pattom & Kowdiar",
    taluk: "Central Thiruvananthapuram City",
    seoTitle: "AC Service & Repair in Pattom, Kowdiar & Medical College | Cool Care",
    metaDescription:
      "24/7 AC repair, split & window AC cleaning, gas filling, installation & commercial AMC in Pattom, Kowdiar, Medical College, Ulloor, Peroorkada & Thampanoor. Call +91 99475 05260.",
    h1: "AC Service & Repair in Pattom, Kowdiar & Central Thiruvananthapuram",
    heroSummary:
      "Trusted doorstep AC repair, allergen-removal deep cleaning, gas filling, copper piping, and commercial HVAC maintenance across Pattom, Kowdiar, Medical College, Ulloor, Kesavadasapuram, Peroorkada, Palayam, and Thampanoor.",
    keywords: [
      "AC service in Pattom",
      "AC repair Kowdiar",
      "AC service Medical College Trivandrum",
      "AC repair Ulloor",
      "AC service Kesavadasapuram",
      "AC repair Peroorkada",
      "AC service Thampanoor",
      "AC repair Palayam",
      "AC service Sasthamangalam",
    ],
    localContextTitle:
      "Clean, Quiet AC Service for Central Trivandrum Homes, Clinics & Showrooms",
    localContextBody:
      "Central Thiruvananthapuram combines dense residential neighborhoods (Pattom, Kowdiar, Kuravankonam, Nalanchira, Sasthamangalam) with major hospitals around Medical College and busy commercial hubs in Palayam, Vazhuthacaud, and Thampanoor. Traffic dust clogs indoor filters and outdoor condensers rapidly here—causing weak airflow, musty odours, and allergy flare-ups. Cool Care keeps residential split ACs and commercial cassette/ductable systems running cleanly 24/7.",
    localHighlights: [
      "Prompt technician coverage across Pattom, Kowdiar, Medical College & Thampanoor",
      "Deep coil & blower jet cleaning to remove road dust, mould & allergy triggers",
      "Multi-brand Inverter, Split, Window, Cassette & Tower AC troubleshooting",
      "Commercial AC AMC for hospitals, dental clinics, offices & retail showrooms",
    ],
    primaryAreas: [
      "Pattom",
      "Kowdiar",
      "Kuravankonam",
      "Medical College",
      "Ulloor",
      "Kesavadasapuram",
      "Peroorkada",
      "Nalanchira",
      "Palayam",
      "Thampanoor",
      "Vazhuthacaud",
      "Sasthamangalam",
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
      "Pettah",
      "Kannammoola",
      "Thycaud",
      "Jagathy",
      "Sreevaraham",
      "Sreekanteswaram",
      "Statue",
      "Bakery Junction",
      "Plamoodu",
      "PMG",
      "Vellayambalam",
      "Museum",
      "Kumarapuram",
      "Pattoor",
    ],
    topDemandServices: [
      {
        title: "AC Deep Cleaning for Road Dust & Allergies",
        detail:
          "Thorough evaporator coil, blower wheel, and drain tray sanitization for homes in Pattom, Kowdiar, and Ulloor.",
        serviceAnchor: "ac-servicing-cleaning",
      },
      {
        title: "24/7 Emergency AC Repair & Water Leak Fix",
        detail:
          "Rapid diagnosis for indoor water dripping, inverter PCB faults, capacitor failures, and cooling breakdowns.",
        serviceAnchor: "ac-repair",
      },
      {
        title: "Showroom, Clinic & Office Commercial AMC",
        detail:
          "Scheduled Cassette, Ductable, Tower, and Split AC maintenance across Palayam, Thampanoor, and Medical College.",
        serviceAnchor: "commercial-ac-service",
      },
      {
        title: "Concealed Copper Piping for Renovations",
        detail:
          "Pressure-tested copper piping and sloped drainage lines for new flats and home renovations across central Trivandrum.",
        serviceAnchor: "ac-piping-services",
      },
    ],
    faqs: [
      {
        question: "Do you provide 24/7 home AC repair in Pattom, Kowdiar, and Ulloor?",
        answer:
          "Yes. Cool Care provides round-the-clock doorstep AC troubleshooting, water leakage repair, deep cleaning, and gas filling across Pattom, Kowdiar, Medical College, Ulloor, Kesavadasapuram, and Peroorkada.",
      },
      {
        question: "Do you service Cassette and Tower ACs for shops and clinics in Thampanoor & Palayam?",
        answer:
          "Yes. We service Split, Window, Cassette, Ductable, Centralised, and Tower AC systems across all companies, including Annual Maintenance Contracts (AMC).",
      },
      {
        question: "പട്ടം, കവടിയാർ, മെഡിക്കൽ കോളേജ് ഭാഗങ്ങളിൽ AC സർവീസ് ലഭിക്കുമോ?",
        answer:
          "അതെ. പട്ടം, കവടിയാർ, മെഡിക്കൽ കോളേജ്, ഉള്ളൂർ, കേശവദാസപുരം, പേരൂർക്കട, പാളയം, തമ്പാനൂർ എന്നിവിടങ്ങളിൽ Cool Care 24/7 AC റിപ്പയറും ക്ലീനിംഗും നൽകുന്നു.",
      },
    ],
    nearbySlugs: [
      "ac-service-kazhakkoottam",
      "ac-service-karamana-poojappura",
      "ac-service-venjaramoodu-nedumangad",
    ],
    mapQuery: "Pattom,Thiruvananthapuram,Kerala,India",
  },
  {
    slug: "ac-service-karamana-poojappura",
    name: "Karamana, Poojappura & Vattiyoorkavu",
    shortName: "Karamana & East-South",
    taluk: "East & South Thiruvananthapuram City",
    seoTitle: "AC Service & Repair in Karamana, Poojappura & Vattiyoorkavu | Cool Care",
    metaDescription:
      "Book 24/7 AC repair, split AC cleaning, gas filling, shifting & piping in Karamana, Poojappura, Vattiyoorkavu, Thirumala, Nemom, Pappanamcode & Manacaud. Call +91 99475 05260.",
    h1: "AC Service & Repair in Karamana, Poojappura, Vattiyoorkavu & Nemom",
    heroSummary:
      "Reliable 24/7 home AC repair, deep cleaning, leak-checked gas filling, installation, and AC shifting across Karamana, Poojappura, Vattiyoorkavu, Thirumala, Nemom, Pappanamcode, Manacaud, and Ambalathara.",
    keywords: [
      "AC repair in Karamana",
      "AC service Poojappura",
      "AC service Vattiyoorkavu",
      "AC repair Thirumala",
      "AC gas filling Nemom",
      "AC cleaning Pappanamcode",
      "AC installation Manacaud",
      "AC repair Nettayam",
    ],
    localContextTitle:
      "Complete Home & Shop AC Care Across East & South Trivandrum",
    localContextBody:
      "From independent family homes in Poojappura, Thirumala, and Vattiyoorkavu to busy retail establishments along Karamana, Chalai, Manacaud, and Pappanamcode Industrial Estate, Cool Care delivers honest, transparent AC servicing for all brands. Whether an indoor unit starts leaking water at night or an older Split/Window AC stops cooling, our technicians explain the exact fault and cost before starting work.",
    localHighlights: [
      "Full coverage across Karamana, Poojappura, Vattiyoorkavu, Nemom & Manacaud",
      "Transparent inspection & repair for both older Non-Inverter and modern Inverter ACs",
      "Leak-tested R32, R410A & R22 refrigerant gas refilling",
      "Safe AC uninstallation, room-to-room shifting & commercial shop maintenance",
    ],
    primaryAreas: [
      "Karamana",
      "Poojappura",
      "Vattiyoorkavu",
      "Nettayam",
      "Thirumala",
      "Nemom",
      "Pappanamcode",
      "Manacaud",
      "Attukal",
      "Ambalathara",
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
      "East Fort",
      "Kalippankulam",
      "Kamaleswaram",
      "Valiyasala",
      "Perunthanni",
      "Thuruthummoola",
      "Vazhottukonam",
      "Kodunganoor",
      "Punchakkari",
      "Pravachambalam",
    ],
    topDemandServices: [
      {
        title: "AC Not Cooling & Water Leakage Repair",
        detail:
          "Quick clearing of blocked drain pipes, capacitor/compressor troubleshooting, and indoor airflow restoration.",
        serviceAnchor: "ac-repair",
      },
      {
        title: "Leak-Checked AC Gas Filling (R32 / R410A / R22)",
        detail:
          "Pressure testing and flare-joint leak sealing before refilling refrigerant so cooling stays strong.",
        serviceAnchor: "ac-gas-filling",
      },
      {
        title: "Split & Window AC Seasonal Deep Cleaning",
        detail:
          "Full coil wash and outdoor condenser cleaning before summer peak across Poojappura, Vattiyoorkavu, and Nemom.",
        serviceAnchor: "ac-servicing-cleaning",
      },
      {
        title: "Shop & Commercial Establishment AC Maintenance",
        detail:
          "Dependable repair and AMC for shops, showrooms, and offices along Karamana, Chalai, and Pappanamcode.",
        serviceAnchor: "commercial-ac-service",
      },
    ],
    faqs: [
      {
        question: "Do you provide doorstep AC repair in Karamana, Nemom, and Vattiyoorkavu?",
        answer:
          "Yes. Cool Care provides 24/7 home and commercial AC repair, cleaning, gas filling, installation, and shifting across Karamana, Poojappura, Vattiyoorkavu, Thirumala, Nemom, Pappanamcode, and Manacaud.",
      },
      {
        question: "Why is water dripping from my indoor split AC unit?",
        answer:
          "Indoor AC water leakage is most commonly caused by a clogged drain pipe, dirty drain tray, or iced-up evaporator coil. Our technicians flush the drainage line and clean the coils cleanly at your home.",
      },
      {
        question: "കരമന, പൂജപ്പുര, വട്ടിയൂർക്കാവ്, നേമം ഭാഗങ്ങളിൽ AC ഗ്യാസ് ഫില്ലിംഗ് ലഭ്യമാണോ?",
        answer:
          "അതെ. ലീക്ക് പരിശോധിച്ച ശേഷമുള്ള R32, R410A, R22 AC ഗ്യാസ് ഫില്ലിംഗും റിപ്പയറും ക്ലീനിംഗും കരമന, പൂജപ്പുര, വട്ടിയൂർക്കാവ്, നേമം, പാപ്പനംകോട് ഭാഗങ്ങളിൽ 24/7 ലഭ്യമാണ്.",
      },
    ],
    nearbySlugs: [
      "ac-service-pattom-kowdiar",
      "ac-service-kovalam-vizhinjam",
      "ac-service-kattakada",
      "ac-service-neyyattinkara-parassala",
    ],
    mapQuery: "Karamana,Thiruvananthapuram,Kerala,India",
  },
  {
    slug: "ac-service-kovalam-vizhinjam",
    name: "Kovalam, Vizhinjam & Coastal Trivandrum",
    shortName: "Kovalam & Vizhinjam",
    taluk: "Coastal Thiruvananthapuram",
    seoTitle: "AC Service & Repair in Kovalam, Vizhinjam & Thiruvallam | Cool Care",
    metaDescription:
      "Coastal AC repair, salt-air coil cleaning, gas leak repair, resort & villa AC AMC in Kovalam, Vizhinjam, Thiruvallam, Venganoor & Poonthura. Call +91 99475 05260.",
    h1: "AC Service & Repair in Kovalam, Vizhinjam & Coastal Thiruvananthapuram",
    heroSummary:
      "Specialized coastal AC repair, deep condenser wash, refrigerant leak fixing, copper piping, and resort/homestay AMC across Kovalam, Vizhinjam, Thiruvallam, Venganoor, Poonthura, and Valiyathura.",
    keywords: [
      "AC service in Kovalam",
      "AC repair Vizhinjam",
      "AC service Thiruvallam",
      "AC gas filling Kovalam",
      "Resort AC maintenance Kovalam",
      "AC repair Venganoor",
      "AC cleaning Poonthura",
      "AC technician Valiyathura",
    ],
    localContextTitle:
      "Built for Coastal Salt-Air Corrosion, Resorts, Homestays & Seaside Homes",
    localContextBody:
      "Along the Kovalam, Vizhinjam, Vellar, and Shanghumugham coastline, salty sea breeze accelerates corrosion on outdoor condenser fins, copper U-bends, and flare joints—causing frequent refrigerant leaks and weak cooling. Cool Care provides thorough salt-residue condenser rinsing, pressure-tested leak repair, and reliable multi-room AMC plans for coastal homes, beach resorts, and homestays.",
    localHighlights: [
      "Salt-air condenser wash & coil leak tracing for coastal Trivandrum properties",
      "Multi-room Split, Cassette & Tower AC maintenance for Kovalam resorts & homestays",
      "24/7 emergency breakdown repair for guest rooms and seaside residences",
      "Quality insulated copper piping and corrosion-conscious outdoor unit installation",
    ],
    primaryAreas: [
      "Kovalam",
      "Vizhinjam",
      "Thiruvallam",
      "Venganoor",
      "Vellar",
      "Poonthura",
      "Valiyathura",
      "Shanghumugham",
      "Kalliyoor",
      "Vellayani",
    ],
    subLocalities: [
      "Light House Beach Road",
      "Hawah Beach Area",
      "Samudra Beach Area",
      "Harbour",
      "Poonkulam",
      "Puthenppalli",
      "Vallakkadavu",
      "Vettukadu",
      "Beemapalli",
      "Kuzhivila",
      "Muttathara",
      "Panathura",
      "Kottukal",
      "Chowara",
    ],
    topDemandServices: [
      {
        title: "Coastal Gas Leak Tracing & Refilling",
        detail:
          "Detecting salt-corroded pinhole leaks on coils and flare joints before pressure-tested gas charging.",
        serviceAnchor: "ac-gas-filling",
      },
      {
        title: "Resort, Hotel & Homestay AC AMC",
        detail:
          "Periodic preventive servicing for hospitality properties across Kovalam, Chowara, and Vizhinjam.",
        serviceAnchor: "ac-amc-services",
      },
      {
        title: "Outdoor Condenser Salt-Residue Deep Wash",
        detail:
          "Removing salt crust and coastal dust from outdoor units to prevent compressor overheating.",
        serviceAnchor: "ac-servicing-cleaning",
      },
      {
        title: "24/7 Cooling Breakdown & PCB Repair",
        detail:
          "Fast troubleshooting for coastal humidity-induced PCB faults, sensor errors, and outdoor fan issues.",
        serviceAnchor: "ac-repair",
      },
    ],
    faqs: [
      {
        question: "Why do ACs near Kovalam and Vizhinjam lose gas faster?",
        answer:
          "Salty coastal air corrodes outdoor condenser coils and copper flare connections over time. Regular condenser washing and proper leak testing before gas refilling significantly extend AC life.",
      },
      {
        question: "Do you offer AC AMC for resorts and homestays in Kovalam?",
        answer:
          "Yes. Cool Care provides scheduled Annual Maintenance Contracts and 24/7 breakdown support for resorts, hotels, homestays, and commercial buildings across Kovalam and Vizhinjam.",
      },
      {
        question: "കോവളം, വിഴിഞ്ഞം, തിരുവല്ലം പ്രദേശങ്ങളിൽ AC റിപ്പയറും ഗ്യാസ് ഫില്ലിംഗും ലഭിക്കുമോ?",
        answer:
          "അതെ. കോവളം, വിഴിഞ്ഞം, തിരുവല്ലം, വെങ്ങാനൂർ, പൂന്തുറ പ്രദേശങ്ങളിലെ വീടുകൾക്കും റിസോർട്ടുകൾക്കും 24/7 AC റിപ്പയർ, ക്ലീനിംഗ്, ഗ്യാസ് ഫില്ലിംഗ്, AMC സേവനങ്ങൾ Cool Care നൽകുന്നു.",
      },
    ],
    nearbySlugs: [
      "ac-service-karamana-poojappura",
      "ac-service-neyyattinkara-parassala",
      "ac-service-pattom-kowdiar",
    ],
    mapQuery: "Kovalam,Thiruvananthapuram,Kerala,India",
  },
  {
    slug: "ac-service-attingal",
    name: "Attingal & Chirayinkeezhu",
    shortName: "Attingal",
    taluk: "Chirayinkeezhu Taluk (North District)",
    seoTitle: "AC Service & Repair in Attingal & Chirayinkeezhu | Cool Care",
    metaDescription:
      "24/7 home AC repair, split AC cleaning, gas filling, copper piping, installation & AMC in Attingal, Alamcode, Chirayinkeezhu, Kadakkavoor & Vakkom. Call +91 99475 05260.",
    h1: "AC Service & Repair in Attingal, Alamcode & Chirayinkeezhu",
    heroSummary:
      "Dependable 24/7 doorstep AC repair, deep jet cleaning, gas filling, new-house copper piping, installation, and shifting across Attingal, Alamcode, Avanavanchery, Chirayinkeezhu, Kadakkavoor, and Vakkom.",
    keywords: [
      "AC service in Attingal",
      "AC repair Attingal",
      "AC gas filling Attingal",
      "AC installation Attingal",
      "AC cleaning Alamcode",
      "AC service Chirayinkeezhu",
      "AC repair Kadakkavoor",
      "AC service Vakkom",
      "AC technician Attingal",
    ],
    localContextTitle:
      "Reliable Home, Villa & New-Build AC Service Across Attingal",
    localContextBody:
      "Homeowners in Attingal, Alamcode, Avanavanchery, and Chirayinkeezhu often struggle to find experienced technicians for inverter PCB faults, proper leak-tested gas charging, or concealed copper piping during house construction. Cool Care serves Attingal town and all surrounding panchayats with the same transparent, warranty-backed service trusted by 5,000+ Trivandrum clients.",
    localHighlights: [
      "Doorstep technicians serving Attingal municipality & all Chirayinkeezhu panchayats",
      "Concealed AC copper piping & drainage layout for new houses and renovations",
      "All-brand Inverter, Split, Window, Cassette & Tower AC repair & deep cleaning",
      "Transparent inspection & leak-first R32/R410A/R22 refrigerant refilling",
    ],
    primaryAreas: [
      "Attingal",
      "Alamcode",
      "Avanavanchery",
      "Chirayinkeezhu",
      "Kadakkavoor",
      "Vakkom",
      "Keezhattingal",
      "Mudakkal",
      "Kizhuvilam",
      "Anchuthengu",
    ],
    subLocalities: [
      "Elamba",
      "Edakkodu",
      "Azhoor",
      "Manamboor",
      "Mamom",
      "Koonthalloor",
      "Korani",
      "Valiyakunnu",
      "Poovanpara",
      "Kallambalam Road",
      "Kavalayoor",
      "Perunguzhi",
      "Sarkara",
    ],
    topDemandServices: [
      {
        title: "Home Split & Inverter AC Repair in Attingal",
        detail:
          "Troubleshooting cooling loss, water leaks, voltage-triggered PCB errors, and noisy blowers at your doorstep.",
        serviceAnchor: "ac-repair",
      },
      {
        title: "New House Concealed AC Copper Piping",
        detail:
          "Pre-plastering copper line chasing, insulated tubing, drain piping, and nitrogen leak testing.",
        serviceAnchor: "ac-piping-services",
      },
      {
        title: "AC Installation, Uninstallation & Shifting",
        detail:
          "Neat spirit-level mounting, outdoor bracket fitting, and safe relocation across Attingal and Alamcode.",
        serviceAnchor: "ac-installation",
      },
      {
        title: "Pre-Summer AC Deep Cleaning & Gas Check",
        detail:
          "Jet-wash coil cleaning and pressure inspection to keep electricity bills low in peak heat.",
        serviceAnchor: "ac-servicing-cleaning",
      },
    ],
    faqs: [
      {
        question: "Do you provide doorstep AC repair and cleaning in Attingal and Alamcode?",
        answer:
          "Yes. Cool Care sends technicians directly to homes and shops across Attingal, Alamcode, Avanavanchery, Keezhattingal, Chirayinkeezhu, Kadakkavoor, and Vakkom.",
      },
      {
        question: "Can Cool Care lay concealed AC copper piping for my new house in Attingal?",
        answer:
          "Yes. We lay insulated copper pipes and sloped condensate drain lines before wall plastering and pressure-test every joint to prevent future leaks.",
      },
      {
        question: "ആറ്റിങ്ങൽ, ആലംകോട്, ചിറയിൻകീഴ് ഭാഗങ്ങളിൽ വീട്ടിൽ AC സർവീസ് ലഭിക്കുമോ?",
        answer:
          "അതെ. ആറ്റിങ്ങൽ, ആലംകോട്, അവനവഞ്ചേരി, ചിറയിൻകീഴ്, കടയ്ക്കാവൂർ, വക്കം പ്രദേശങ്ങളിൽ Cool Care 24/7 AC റിപ്പയർ, ക്ലീനിംഗ്, ഗ്യാസ് ഫില്ലിംഗ്, കോപ്പർ പൈപ്പിംഗ് സേവനങ്ങൾ നൽകുന്നു.",
      },
    ],
    nearbySlugs: [
      "ac-service-varkala",
      "ac-service-killimanoor",
      "ac-service-kazhakkoottam",
      "ac-service-venjaramoodu-nedumangad",
    ],
    mapQuery: "Attingal,Thiruvananthapuram,Kerala,India",
  },
  {
    slug: "ac-service-varkala",
    name: "Varkala & Sivagiri",
    shortName: "Varkala",
    taluk: "Varkala Taluk (North Coastal District)",
    seoTitle: "AC Service & Repair in Varkala, Sivagiri & Edava | Cool Care",
    metaDescription:
      "24/7 AC repair, coastal deep cleaning, gas filling, installation & resort AMC in Varkala, Sivagiri, Maithanam, Edava, Kappil & Kallambalam. Call +91 99475 05260.",
    h1: "AC Service & Repair in Varkala, Sivagiri, Edava & Kappil",
    heroSummary:
      "Complete 24/7 doorstep AC repair, coastal coil cleaning, leak-checked gas filling, installation, and resort/homestay AMC across Varkala, Sivagiri, Maithanam, Edava, Kappil, Vettoor, and Kallambalam.",
    keywords: [
      "AC service in Varkala",
      "AC repair Varkala",
      "AC service Sivagiri",
      "AC gas filling Varkala",
      "AC installation Varkala",
      "AC repair Edava",
      "AC service Kappil",
      "Resort AC maintenance Varkala",
      "AC repair Kallambalam",
    ],
    localContextTitle:
      "Coastal AC Care for Varkala Homes, Cliff Resorts, Cafes & Homestays",
    localContextBody:
      "Varkala's sea-facing climate puts heavy stress on Split, Inverter, and Cassette AC units—salt air corrodes outdoor condenser coils and humid monsoons clog indoor drain trays. Cool Care supports both residential families across Sivagiri, Maithanam, and Edava as well as resorts, boutique hotels, and cafes along Varkala Cliff and Kappil with reliable repair, deep cleaning, and year-round AMC.",
    localHighlights: [
      "Full coverage across Varkala town, Cliff resorts, Sivagiri, Edava & Kallambalam",
      "Coastal salt-deposit condenser wash & leak-checked gas refilling",
      "Priority breakdown repair & multi-unit AMC for Varkala resorts & homestays",
      "All-brand Split, Window, Cassette, Ductable & Tower AC service & installation",
    ],
    primaryAreas: [
      "Varkala",
      "Sivagiri",
      "Maithanam",
      "Edava",
      "Kappil",
      "Vettoor",
      "Odayam",
      "Navaikulam",
      "Kallambalam",
      "Cherunniyoor",
    ],
    subLocalities: [
      "Varkala Cliff",
      "Papanasam",
      "Helipad Area",
      "Ottoor",
      "Kudavoor",
      "Chemmaruthy",
      "Ilakamon",
      "Ayiroor",
      "Varkala Railway Station Area",
      "Janardhanapuram",
      "Manamboor",
      "Karavaram",
    ],
    topDemandServices: [
      {
        title: "Resort, Homestay & Cafe AC Servicing & AMC",
        detail:
          "Scheduled cleaning and fast cooling repairs for hospitality rooms across Varkala Cliff, Odayam, and Kappil.",
        serviceAnchor: "ac-amc-services",
      },
      {
        title: "Coastal Leak Detection & Gas Filling",
        detail:
          "Pressure testing coils and flare joints damaged by sea breeze before R32/R410A refrigerant refilling.",
        serviceAnchor: "ac-gas-filling",
      },
      {
        title: "Home Split & Window AC Deep Cleaning",
        detail:
          "Full jet wash, blower sanitization, and drain pipe clearing for homes in Sivagiri, Maithanam, and Edava.",
        serviceAnchor: "ac-servicing-cleaning",
      },
      {
        title: "New AC Installation & Concealed Piping",
        detail:
          "Neat mounting and insulated copper piping for new coastal homes, villas, and guest rooms.",
        serviceAnchor: "ac-installation",
      },
    ],
    faqs: [
      {
        question: "Do you service resort and homestay ACs near Varkala Cliff and Kappil?",
        answer:
          "Yes. Cool Care handles both single-unit residential visits and multi-room AC servicing, gas refilling, and Annual Maintenance Contracts (AMC) for resorts and homestays in Varkala.",
      },
      {
        question: "How often should ACs in coastal Varkala be deep cleaned?",
        answer:
          "Because sea breeze carries salt and humidity, deep cleaning indoor and outdoor coils every 4–6 months helps prevent corrosion, water leaks, and cooling drop.",
      },
      {
        question: "വർക്കല, ശിവഗിരി, ഇടവ, കാപ്പിൽ ഭാഗങ്ങളിൽ AC സർവീസ് ലഭിക്കുമോ?",
        answer:
          "അതെ. വർക്കല, ശിവഗിരി, മൈതാനം, ഇടവ, കാപ്പിൽ, വെട്ടൂർ, കല്ലമ്പലം പ്രദേശങ്ങളിൽ വീടുകൾക്കും റിസോർട്ടുകൾക്കും Cool Care 24/7 AC റിപ്പയറും ക്ലീനിംഗും നൽകുന്നു.",
      },
    ],
    nearbySlugs: [
      "ac-service-attingal",
      "ac-service-killimanoor",
      "ac-service-kazhakkoottam",
    ],
    mapQuery: "Varkala,Thiruvananthapuram,Kerala,India",
  },
  {
    slug: "ac-service-killimanoor",
    name: "Killimanoor & Northern Trivandrum",
    shortName: "Killimanoor",
    taluk: "Chirayinkeezhu & Varkala Belt (North District)",
    seoTitle: "AC Service & Repair in Killimanoor, Madavoor & Nagaroor | Cool Care",
    metaDescription:
      "24/7 doorstep AC repair, deep cleaning, gas filling, copper piping & installation in Killimanoor, Pazhayakunnummel, Nagaroor, Madavoor & Pallikkal. Call +91 99475 05260.",
    h1: "AC Service & Repair in Killimanoor, Nagaroor & Madavoor",
    heroSummary:
      "Trusted doorstep AC repair, split & window AC deep cleaning, gas filling, concealed copper piping, and installation across Killimanoor, Pazhayakunnummel, Nagaroor, Madavoor, Pallikkal, Pulimath, and Thattathumala.",
    keywords: [
      "AC service in Killimanoor",
      "AC repair Killimanoor",
      "AC gas filling Killimanoor",
      "AC service Nagaroor",
      "AC repair Madavoor",
      "AC cleaning Pazhayakunnummel",
      "AC installation Pallikkal",
      "AC technician Killimanoor",
    ],
    localContextTitle:
      "Dependable Doorstep AC Technicians Across Killimanoor & MC Road",
    localContextBody:
      "Residents along MC Road in Killimanoor, Pazhayakunnummel, Nagaroor, and Madavoor often face summer voltage fluctuations that trigger inverter AC PCB errors, capacitor failures, or compressor tripping. Cool Care brings experienced all-brand diagnostics, genuine repair transparency, and pre-construction AC copper piping right to your doorstep.",
    localHighlights: [
      "Full coverage across Killimanoor town, MC Road belt & surrounding panchayats",
      "Inverter PCB, stabilizer-input & outdoor compressor troubleshooting",
      "New-home concealed AC copper piping, mounting & shifting support",
      "All-brand Split, Window, Cassette & Tower AC cleaning and gas refilling",
    ],
    primaryAreas: [
      "Killimanoor",
      "Pazhayakunnummel",
      "Nagaroor",
      "Madavoor",
      "Pallikkal",
      "Pulimath",
      "Vellalloor",
      "Koduvazhannoor",
      "Thattathumala",
      "Karavaram",
    ],
    subLocalities: [
      "Karette",
      "Ponganadu",
      "Adavoor",
      "Kallara Road",
      "Nilamel Border",
      "Navayikulam",
      "Kudavoor",
      "Mottalummoodu",
      "Kummil Road",
      "Vamanapuram Road",
    ],
    topDemandServices: [
      {
        title: "Inverter AC Power, PCB & Cooling Repair",
        detail:
          "Accurate fault-finding for power-on failures, error codes, and outdoor condenser trips across Killimanoor.",
        serviceAnchor: "ac-repair",
      },
      {
        title: "Split AC Deep Jet Cleaning & Filter Wash",
        detail:
          "Restoring crisp cooling and removing dusty smells before peak summer temperatures hit.",
        serviceAnchor: "ac-servicing-cleaning",
      },
      {
        title: "New-Home Concealed AC Copper Piping",
        detail:
          "Insulated copper line and drain pipe setup for newly built houses across Nagaroor, Madavoor, and Pallikkal.",
        serviceAnchor: "ac-piping-services",
      },
      {
        title: "Leak-Checked AC Gas Refilling",
        detail:
          "Manifold gauge pressure check and leak sealing before R32/R410A/R22 refrigerant charging.",
        serviceAnchor: "ac-gas-filling",
      },
    ],
    faqs: [
      {
        question: "Do Cool Care technicians visit homes in Killimanoor, Nagaroor, and Madavoor?",
        answer:
          "Yes. We provide doorstep AC repair, cleaning, gas filling, copper piping, and installation across Killimanoor, Pazhayakunnummel, Nagaroor, Madavoor, Pallikkal, Pulimath, and nearby junctions.",
      },
      {
        question: "My inverter AC shows an error code after a power cut—can you repair it?",
        answer:
          "Yes. We inspect stabilizer output, communication wiring, sensors, and inverter PCB boards to diagnose and fix startup and error-code faults across all brands.",
      },
      {
        question: "കിളിമാനൂർ, നഗരൂർ, മടവൂർ, പള്ളിക്കൽ ഭാഗങ്ങളിൽ AC റിപ്പയർ ലഭിക്കുമോ?",
        answer:
          "അതെ. കിളിമാനൂർ, പഴയകുന്നുമ്മൽ, നഗരൂർ, മടവൂർ, പള്ളിക്കൽ, പുളിമാത്ത് പ്രദേശങ്ങളിൽ Cool Care വീട്ടിലെത്തി AC റിപ്പയർ, ക്ലീനിംഗ്, ഗ്യാസ് ഫില്ലിംഗ്, ഇൻസ്റ്റാളേഷൻ സേവനങ്ങൾ നൽകുന്നു.",
      },
    ],
    nearbySlugs: [
      "ac-service-attingal",
      "ac-service-varkala",
      "ac-service-venjaramoodu-nedumangad",
    ],
    mapQuery: "Kilimanoor,Thiruvananthapuram,Kerala,India",
  },
  {
    slug: "ac-service-venjaramoodu-nedumangad",
    name: "Venjaramoodu & Nedumangad",
    shortName: "Nedumangad & Venjaramoodu",
    taluk: "Nedumangad Taluk (East & Foothills)",
    seoTitle: "AC Service & Repair in Nedumangad & Venjaramoodu | Cool Care",
    metaDescription:
      "24/7 doorstep AC repair, split AC cleaning, gas filling, piping & installation in Nedumangad, Venjaramoodu, Vattappara, Karakulam, Aryanad, Vithura & Palode. Call +91 99475 05260.",
    h1: "AC Service & Repair in Nedumangad, Venjaramoodu, Vithura & Palode",
    heroSummary:
      "Complete 24/7 doorstep AC repair, deep cleaning, gas filling, installation, copper piping, and shifting across Nedumangad, Venjaramoodu, Vattappara, Karakulam, Vamanapuram, Kallara, Aryanad, Vithura, and Palode.",
    keywords: [
      "AC service in Nedumangad",
      "AC repair Venjaramoodu",
      "AC service Vattappara",
      "AC repair Karakulam",
      "AC service Vamanapuram",
      "AC repair Aryanad",
      "AC service Vithura",
      "AC repair Palode",
      "AC gas filling Nedumangad",
    ],
    localContextTitle:
      "Full Nedumangad Taluk Coverage — From MC Road to Ponmudi Foothills",
    localContextBody:
      "Nedumangad taluk spans rapidly growing residential hubs (Venjaramoodu, Vattappara, Karakulam, Nedumangad town) as well as greener foothill panchayats like Aryanad, Vithura, and Palode where monsoon dampness often causes musty AC odours, mould on indoor blower wheels, and blocked drainage. Cool Care delivers complete doorstep servicing, water-leakage clearing, and all-brand AC repair across the entire taluk.",
    localHighlights: [
      "Every town & panchayat across Nedumangad taluk covered 24/7",
      "Anti-odour deep jet cleaning & drain flushing for humid foothill homes",
      "Split, Window, Inverter, Cassette & Tower AC troubleshooting for all brands",
      "New-home concealed copper piping, installation & AC shifting",
    ],
    primaryAreas: [
      "Nedumangad",
      "Venjaramoodu",
      "Vattappara",
      "Karakulam",
      "Vamanapuram",
      "Kallara",
      "Aryanad",
      "Vithura",
      "Palode",
      "Aruvikkara",
    ],
    subLocalities: [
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
      "Chullimanoor",
      "Kanyakulangara",
      "Pirappancode",
      "Kachani",
    ],
    topDemandServices: [
      {
        title: "Musty Smell & Mould Deep Jet Cleaning",
        detail:
          "Sanitizing indoor coils, blower fans, and drain trays affected by monsoon humidity across Nedumangad and Vithura.",
        serviceAnchor: "ac-servicing-cleaning",
      },
      {
        title: "24/7 Home AC Repair & Water Leakage Fix",
        detail:
          "Prompt diagnosis for cooling failures, indoor wall dripping, and electrical/PCB issues across Venjaramoodu and Karakulam.",
        serviceAnchor: "ac-repair",
      },
      {
        title: "New AC Installation & Concealed Piping",
        detail:
          "Spirit-level mounting and pressure-tested copper piping for new houses along MC Road and Nedumangad town.",
        serviceAnchor: "ac-installation",
      },
      {
        title: "Leak-Checked AC Gas Refilling",
        detail:
          "Manifold gauge inspection and flare-nut leak sealing before R32/R410A/R22 gas filling.",
        serviceAnchor: "ac-gas-filling",
      },
    ],
    faqs: [
      {
        question: "Do you serve both Nedumangad town and Venjaramoodu / Vattappara?",
        answer:
          "Yes. Cool Care covers all of Nedumangad taluk including Nedumangad town, Venjaramoodu, Vattappara, Karakulam, Vamanapuram, Kallara, Aruvikkara, Aryanad, Vithura, and Palode.",
      },
      {
        question: "Why does my AC give off a damp smell during monsoon season?",
        answer:
          "High humidity allows dust and moisture to collect on evaporator coils and blower wheels. Professional deep jet cleaning removes the buildup and restores fresh airflow.",
      },
      {
        question: "നെടുമങ്ങാട്, വെഞ്ഞാറമൂട്, വട്ടപ്പാറ, വിതുര ഭാഗങ്ങളിൽ AC സർവീസ് ലഭിക്കുമോ?",
        answer:
          "അതെ. നെടുമങ്ങാട്, വെഞ്ഞാറമൂട്, വട്ടപ്പാറ, കരകുളം, ആര്യനാട്, വിതുര, പാലോട്, കല്ലറ ഉൾപ്പെടെ നെടുമങ്ങാട് താലൂക്കിലെ എല്ലാ സ്ഥലങ്ങളിലും Cool Care 24/7 AC സർവീസ് നൽകുന്നു.",
      },
    ],
    nearbySlugs: [
      "ac-service-kattakada",
      "ac-service-pattom-kowdiar",
      "ac-service-killimanoor",
      "ac-service-attingal",
    ],
    mapQuery: "Nedumangad,Thiruvananthapuram,Kerala,India",
  },
  {
    slug: "ac-service-kattakada",
    name: "Kattakada, Peyad & Malayinkeezhu",
    shortName: "Kattakada & Peyad",
    taluk: "Kattakada Taluk (Eastern District)",
    seoTitle: "AC Service & Repair in Kattakada, Peyad & Malayinkeezhu | Cool Care",
    metaDescription:
      "24/7 doorstep AC repair, split AC deep cleaning, gas filling, piping & installation in Kattakada, Peyad, Malayinkeezhu, Vilappilsala, Pallichal & Maranalloor. Call +91 99475 05260.",
    h1: "AC Service & Repair in Kattakada, Peyad & Malayinkeezhu",
    heroSummary:
      "Fast 24/7 doorstep AC repair, deep jet cleaning, leak-checked gas filling, installation, copper piping, and shifting across Kattakada, Peyad, Malayinkeezhu, Vilappilsala, Vilavoorkkal, Pallichal, Maranalloor, and Kuttichal.",
    keywords: [
      "AC service in Kattakada",
      "AC repair Kattakada",
      "AC service Peyad",
      "AC repair Malayinkeezhu",
      "AC gas filling Kattakada",
      "AC cleaning Vilappilsala",
      "AC installation Pallichal",
      "AC repair Maranalloor",
    ],
    localContextTitle:
      "Complete Doorstep AC Service Across Fast-Growing Kattakada Taluk",
    localContextBody:
      "Peyad, Malayinkeezhu, Vilavoorkkal, and Kattakada have seen rapid residential villa and new-home growth over recent years. Cool Care brings dependable, transparent AC installation, pre-plastering concealed copper piping, inverter AC repair, and periodic deep cleaning to every town and panchayat across Kattakada taluk—without needing to bring technicians from far away.",
    localHighlights: [
      "Complete coverage across Kattakada, Peyad, Malayinkeezhu & all taluk panchayats",
      "New-villa concealed AC copper piping & neat multi-room split AC installation",
      "24/7 troubleshooting for cooling loss, water leaks & outdoor compressor faults",
      "All-brand servicing & Annual Maintenance Contracts for homes, shops & clinics",
    ],
    primaryAreas: [
      "Kattakada",
      "Peyad",
      "Malayinkeezhu",
      "Vilappilsala",
      "Vilavoorkkal",
      "Pallichal",
      "Maranalloor",
      "Poovachal",
      "Kuttichal",
      "Kallikkad",
    ],
    subLocalities: [
      "Amboori",
      "Ottasekharamangalam",
      "Vazhichal",
      "Veeranakavu",
      "Kundamonkadavu",
      "Pottayil",
      "Kandala",
      "Ooruttambalam Road",
      "Kattakada Town",
      "Malayinkeezhu Junction",
      "Peyad Junction",
      "Karipoor",
    ],
    topDemandServices: [
      {
        title: "New Villa AC Installation & Copper Piping",
        detail:
          "Concealed piping during construction and neat split AC fitting across Peyad, Malayinkeezhu, and Kattakada.",
        serviceAnchor: "ac-piping-services",
      },
      {
        title: "Split & Inverter AC Not Cooling Repair",
        detail:
          "Diagnosing weak cooling, capacitor issues, inverter PCB faults, and outdoor fan stoppages.",
        serviceAnchor: "ac-repair",
      },
      {
        title: "AC Deep Jet Cleaning & Odour Removal",
        detail:
          "Complete filter, evaporator coil, blower, and drain pipe wash for cleaner, colder air.",
        serviceAnchor: "ac-servicing-cleaning",
      },
      {
        title: "Leak-Checked AC Gas Refilling",
        detail:
          "Pressure testing with manifold gauges and sealing leaks before topping up refrigerant.",
        serviceAnchor: "ac-gas-filling",
      },
    ],
    faqs: [
      {
        question: "Do you cover Peyad, Malayinkeezhu, Vilappilsala, and Kattakada?",
        answer:
          "Yes. Cool Care serves every town and panchayat in Kattakada taluk including Kattakada, Peyad, Malayinkeezhu, Vilappilsala, Vilavoorkkal, Pallichal, Maranalloor, Poovachal, Kuttichal, and Amboori.",
      },
      {
        question: "Can I book AC installation and shifting in Peyad or Malayinkeezhu?",
        answer:
          "Yes. We provide complete new AC installation, safe uninstallation with refrigerant pump-down, and reinstallation across Kattakada taluk.",
      },
      {
        question: "കാട്ടാക്കട, പേയാട്, മലയിൻകീഴ്, വിളപ്പിൽശാല ഭാഗങ്ങളിൽ AC സർവീസ് ലഭിക്കുമോ?",
        answer:
          "അതെ. കാട്ടാക്കട, പേയാട്, മലയിൻകീഴ്, വിളപ്പിൽശാല, പള്ളിച്ചൽ, മാറനല്ലൂർ ഉൾപ്പെടെ കാട്ടാക്കട താലൂക്കിലെ എല്ലാ പ്രദേശങ്ങളിലും Cool Care 24/7 AC റിപ്പയറും ക്ലീനിംഗും നൽകുന്നു.",
      },
    ],
    nearbySlugs: [
      "ac-service-karamana-poojappura",
      "ac-service-neyyattinkara-parassala",
      "ac-service-venjaramoodu-nedumangad",
    ],
    mapQuery: "Kattakada,Thiruvananthapuram,Kerala,India",
  },
  {
    slug: "ac-service-neyyattinkara-parassala",
    name: "Neyyattinkara, Balaramapuram & Parassala",
    shortName: "Neyyattinkara & Parassala",
    taluk: "Neyyattinkara Taluk (South District)",
    seoTitle: "AC Service & Repair in Neyyattinkara, Balaramapuram & Parassala | Cool Care",
    metaDescription:
      "24/7 doorstep AC repair, split AC cleaning, gas filling, copper piping & installation in Neyyattinkara, Balaramapuram, Poovar, Parassala & Vellarada. Call +91 99475 05260.",
    h1: "AC Service & Repair in Neyyattinkara, Balaramapuram & Parassala",
    heroSummary:
      "Complete 24/7 doorstep AC repair, deep jet cleaning, leak-checked gas filling, installation, copper piping, and AMC across Neyyattinkara, Balaramapuram, Parassala, Poovar, Kanjiramkulam, Amaravila, and Vellarada.",
    keywords: [
      "AC service in Neyyattinkara",
      "AC repair Neyyattinkara",
      "AC service Balaramapuram",
      "AC repair Parassala",
      "AC gas filling Neyyattinkara",
      "AC cleaning Poovar",
      "AC installation Kanjiramkulam",
      "AC technician Neyyattinkara",
      "AC repair Vellarada",
    ],
    localContextTitle:
      "Complete South Thiruvananthapuram AC Care — NH66, Poovar & Parassala",
    localContextBody:
      "Covering all of Neyyattinkara taluk—from Balaramapuram and Neyyattinkara town down to Poovar backwater resorts, Kanjiramkulam, Vellarada, and the Parassala–Kaliyikkavila highway belt—Cool Care delivers transparent, warranty-backed AC repair and servicing for all brands. From split AC deep cleaning and coastal resort maintenance to new-house concealed copper piping, our team handles every residential and commercial requirement.",
    localHighlights: [
      "Every municipality & panchayat across Neyyattinkara taluk covered 24/7",
      "Home & commercial Split, Window, Cassette, Ductable & Tower AC repair",
      "Poovar resort, showroom & hospital AC maintenance and AMC plans",
      "Leak-tested R32/R410A/R22 gas filling & concealed AC copper piping",
    ],
    primaryAreas: [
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
    ],
    subLocalities: [
      "Kottukal",
      "Thirupuram",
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
    topDemandServices: [
      {
        title: "Home Split & Window AC Repair in Neyyattinkara",
        detail:
          "Prompt diagnosis for cooling loss, water leaks, compressor faults, and inverter PCB errors across all brands.",
        serviceAnchor: "ac-repair",
      },
      {
        title: "AC Deep Jet Cleaning & Gas Check",
        detail:
          "Thorough coil wash, drain flushing, and manifold refrigerant pressure checks across Balaramapuram and Parassala.",
        serviceAnchor: "ac-servicing-cleaning",
      },
      {
        title: "Poovar Resort & Commercial AC AMC",
        detail:
          "Periodic servicing and breakdown support for hotels, resorts, clinics, and showrooms along NH66 and Poovar.",
        serviceAnchor: "ac-amc-services",
      },
      {
        title: "New-Home Copper Piping & AC Installation",
        detail:
          "Insulated concealed copper piping and secure split/window AC mounting across southern Thiruvananthapuram.",
        serviceAnchor: "ac-piping-services",
      },
    ],
    faqs: [
      {
        question: "Do you provide doorstep AC service in Neyyattinkara, Balaramapuram, and Parassala?",
        answer:
          "Yes. Cool Care provides 24/7 doorstep AC repair, deep cleaning, gas filling, installation, shifting, and copper piping across Neyyattinkara, Balaramapuram, Parassala, Poovar, Kanjiramkulam, Amaravila, and Vellarada.",
      },
      {
        question: "Which AC companies do you repair in Neyyattinkara?",
        answer:
          "We service and repair all major AC brands including Daikin, LG, Voltas, Blue Star, Samsung, Carrier, Panasonic, Godrej, Haier, Lloyd, Whirlpool, and more.",
      },
      {
        question: "നെയ്യാറ്റിൻകര, ബാലരാമപുരം, പാറശ്ശാല, പൂവാർ ഭാഗങ്ങളിൽ AC സർവീസ് ലഭിക്കുമോ?",
        answer:
          "അതെ. നെയ്യാറ്റിൻകര, ബാലരാമപുരം, പാറശ്ശാല, പൂവാർ, കാഞ്ഞിരംകുളം, അമരവിള, വെള്ളറട ഉൾപ്പെടെ നെയ്യാറ്റിൻകര താലൂക്കിലെ എല്ലാ പ്രദേശങ്ങളിലും Cool Care 24/7 AC റിപ്പയറും ക്ലീനിംഗും നൽകുന്നു.",
      },
    ],
    nearbySlugs: [
      "ac-service-kovalam-vizhinjam",
      "ac-service-karamana-poojappura",
      "ac-service-kattakada",
    ],
    mapQuery: "Neyyattinkara,Thiruvananthapuram,Kerala,India",
  },
];

export function getLocationHubBySlug(slug: string): LocationHub | undefined {
  return LOCATION_HUBS.find((loc) => loc.slug === slug);
}
