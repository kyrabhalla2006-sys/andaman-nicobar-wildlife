/* ==========================================================================
   VERIFIED CONSERVATION ORGANISATIONS DIRECTORY
   Single shared source of truth used identically across:
   - /contribute & /contribute/:slug (Curated Financial Support Directory)
   - /conservation & /conservation/... (Conservation Initiatives)
   - /experiences/... (Verified Organisers & Partners)

   NOTE: All 6 organisations below are real, established Indian conservation
   organisations with documented work relevant to the Andaman & Nicobar Islands
   or Indian marine & wildlife ecosystems. External links go strictly to each
   organisation's own official website.
   ========================================================================== */

export const ORGANISATIONS = [
  {
    id: "anet",
    slug: "andaman-nicobar-environment-team",
    name: "Andaman & Nicobar Environment Team (ANET)",
    shortName: "ANET",
    verified: true,
    verificationNote:
      "Established field research station in Wandoor, South Andaman, operated collaboratively by Dakshin Foundation and Madras Crocodile Bank Trust (MCBT).",
    mediaKey: "turtleMonitoring",
    tagline:
      "Long-term ecological research, sea turtle monitoring, and island conservation education from Wandoor, South Andaman.",
    mission:
      "ANET conducts sustained field research, environmental education, and community-centred conservation across the Andaman and Nicobar Islands, operating a dedicated ecological research base in South Andaman.",
    specificActivities: [
      "Long-term Leatherback Sea Turtle nesting beach monitoring and satellite telemetry in Little Andaman and Great Nicobar.",
      "Coral reef, mangrove, and island amphibian/reptile biodiversity monitoring and peer-reviewed ecological research.",
      "Environmental education programmes with local Andaman schools, coastal communities, and island educators.",
      "Capacity building and field station support for visiting marine and terrestrial conservation scientists.",
    ],
    speciesIds: [
      "leatherback-sea-turtle",
      "green-sea-turtle",
      "hawksbill-sea-turtle",
      "saltwater-crocodile",
      "andaman-day-gecko",
    ],
    habitats: ["Beaches", "Coral reefs", "Mangroves", "Tropical forests"],
    geographicArea:
      "South Andaman (Wandoor Research Base), Little Andaman, and Great Nicobar, Andaman & Nicobar Islands",
    credentials: [
      "Joint field research initiative of Dakshin Foundation and Madras Crocodile Bank Trust",
      "Over three decades of continuous field ecology work in the Andaman & Nicobar Islands",
      "Collaborates with the Andaman & Nicobar Department of Environment and Forests",
    ],
    officialWebsite: "https://www.anetindia.org/",
    supportUrl: "https://www.dakshin.org/support-us/",
    supportNote:
      "Financial support for ANET's Andaman & Nicobar programmes is handled directly via partner Dakshin Foundation's official support page.",
    sourceReference: "Official ANET & Dakshin Foundation published programme documentation",
    lastUpdated: "2026-11-01",
  },
  {
    id: "dakshin-foundation",
    slug: "dakshin-foundation",
    name: "Dakshin Foundation",
    shortName: "Dakshin Foundation",
    verified: true,
    verificationNote:
      "Registered non-profit charitable trust in India (Bengaluru) with active marine and island conservation programmes in the Andaman & Nicobar Islands.",
    mediaKey: "conservationHero",
    tagline:
      "Marine megafauna conservation, sustainable island fisheries, and coastal ecosystem stewardship across India's islands.",
    mission:
      "Dakshin Foundation works to inform and advocate conservation and natural resource management while promoting sustainable livelihoods and community-led coastal stewardship in India, with deep long-term programmes in the Andaman & Nicobar Islands.",
    specificActivities: [
      "Co-leads long-term Leatherback Sea Turtle monitoring and island coastal ecology research through the ANET field base.",
      "Conducts seagrass, coral reef resilience, and marine megafauna conservation assessments.",
      "Works directly with small-scale fishing communities on sustainable fisheries and marine habitat co-management.",
      "Publishes open-access conservation reports, marine field guides, and policy research.",
    ],
    speciesIds: [
      "leatherback-sea-turtle",
      "dugong",
      "green-sea-turtle",
      "humphead-wrasse",
    ],
    habitats: ["Beaches", "Coral reefs", "Coastal waters", "Mangroves"],
    geographicArea:
      "Andaman & Nicobar Islands, Lakshadweep, and mainland Indian coastlines",
    credentials: [
      "Registered Charitable Trust (India) with published annual financial & impact reports",
      "Founding partner of ANET (Wandoor, South Andaman)",
      "Collaborator with Indian Institute of Science (IISc) and Forest Departments",
    ],
    officialWebsite: "https://www.dakshin.org/",
    supportUrl: "https://www.dakshin.org/support-us/",
    supportNote:
      "Directed to Dakshin Foundation's official external support page.",
    sourceReference: "Dakshin Foundation official website & published annual reports",
    lastUpdated: "2026-11-01",
  },
  {
    id: "reefwatch-marine",
    slug: "reefwatch-marine-conservation",
    name: "ReefWatch Marine Conservation",
    shortName: "ReefWatch",
    verified: true,
    verificationNote:
      "Registered Indian non-profit marine conservation trust operating coral restoration and marine awareness programmes in the Andaman Islands.",
    mediaKey: "ghostGearCleanup",
    tagline:
      "Coral reef restoration, marine biodiversity monitoring, and ghost fishing gear awareness in the Andaman Islands.",
    mission:
      "ReefWatch Marine Conservation is a non-profit dedicated to protecting India's coral reefs and marine ecosystems through science-based reef restoration, marine monitoring, and public marine literacy.",
    specificActivities: [
      "Active coral reef restoration ('Re(ef)Build') and reef health monitoring in the Andaman Islands.",
      "Documenting and raising awareness on marine debris, discarded fishing gear, and reef-safe tourism practices.",
      "Conducting marine ecology workshops, citizen marine literacy, and responsible diver/snorkeller guidelines.",
      "Supporting reef biodiversity surveys and coastal ecosystem protection.",
    ],
    speciesIds: [
      "hawksbill-sea-turtle",
      "green-sea-turtle",
      "reef-manta-ray",
      "humphead-wrasse",
      "indo-pacific-bottlenose-dolphin",
    ],
    habitats: ["Coral reefs", "Coastal waters", "Open ocean"],
    geographicArea:
      "Andaman Islands (including Ritchie's Archipelago / Swaraj Dweep) and coastal Karnataka",
    credentials: [
      "Registered Indian Charitable Trust founded in 1993",
      "Recognised coral restoration initiatives in the Andaman Islands",
      "Transparent annual reports and marine education resources available on official website",
    ],
    officialWebsite: "https://reefwatchindia.org/",
    supportUrl: "https://reefwatchindia.org/donate/",
    supportNote:
      "Directed to ReefWatch Marine Conservation's official external donation page.",
    sourceReference: "ReefWatch Marine Conservation official website & public programme records",
    lastUpdated: "2026-11-01",
  },
  {
    id: "wildlife-trust-india",
    slug: "wildlife-trust-of-india",
    name: "Wildlife Trust of India (WTI)",
    shortName: "WTI",
    verified: true,
    verificationNote:
      "Registered Indian conservation non-profit working across India on marine megafauna, wildlife rescue, and endangered species recovery.",
    mediaKey: "marineRescue",
    tagline:
      "Emergency wildlife rescue, marine megafauna protection, and rapid conservation action across Indian ecosystems.",
    mission:
      "Wildlife Trust of India works to conserve wildlife and its habitat and to work for the welfare of individual wild animals across India, including marine species conservation, dugong awareness, and emergency rescue networks.",
    specificActivities: [
      "Operates trained veterinary wildlife rescue and rehabilitation centres across India.",
      "Supports marine species protection initiatives including whale shark, coral, and dugong/seagrass conservation awareness.",
      "Partners with state forest departments on rapid response for injured or stranded wildlife.",
      "Works with coastal communities to reduce accidental entanglement and bycatch.",
    ],
    speciesIds: ["dugong", "leatherback-sea-turtle", "indo-pacific-bottlenose-dolphin"],
    habitats: ["Coastal waters", "Coral reefs", "Tropical forests"],
    geographicArea:
      "Pan-India including coastal marine ecosystems and island conservation partnerships",
    credentials: [
      "Registered Non-Profit Trust (established 1998) with 80G/12A compliance in India",
      "Published annual reports and audited financial statements on official website",
      "Long-standing partner of state Forest Departments and IUCN specialist networks",
    ],
    officialWebsite: "https://www.wti.org.in/",
    supportUrl: "https://www.wti.org.in/donate/",
    supportNote:
      "Directed to Wildlife Trust of India's official external donation portal.",
    sourceReference: "Wildlife Trust of India official website & published annual reports",
    lastUpdated: "2026-11-01",
  },
  {
    id: "mcbt",
    slug: "madras-crocodile-bank-trust",
    name: "Madras Crocodile Bank Trust (MCBT)",
    shortName: "MCBT",
    verified: true,
    verificationNote:
      "Established Indian reptile conservation & research trust and founding partner of the ANET field research station in the Andaman Islands.",
    mediaKey: "waterMonitor",
    tagline:
      "Reptile and island herpetofauna research, saltwater crocodile ecology, and founding stewardship of ANET.",
    mission:
      "Madras Crocodile Bank Trust and Centre for Herpetology promotes the conservation of reptiles and amphibians through scientific research, habitat protection, and conservation education — including decades of fieldwork in the Andaman & Nicobar Islands.",
    specificActivities: [
      "Founding partner supporting the Andaman & Nicobar Environment Team (ANET) research station.",
      "Scientific research on Saltwater Crocodiles, sea turtles, monitor lizards, and endemic island reptiles.",
      "Human-crocodile coexistence research and safety education in Andaman coastal communities.",
      "Herpetological conservation training and peer-reviewed publications.",
    ],
    speciesIds: [
      "saltwater-crocodile",
      "andaman-water-monitor",
      "andaman-day-gecko",
      "leatherback-sea-turtle",
    ],
    habitats: ["Mangroves", "Beaches", "Tropical forests", "Freshwater habitats"],
    geographicArea:
      "Tamil Nadu headquarters with long-standing field research in the Andaman & Nicobar Islands",
    credentials: [
      "Registered public charitable trust founded in 1976",
      "Founding institution behind the ANET Wandoor field station",
      "Recognised zoo & centre for herpetological research in India",
    ],
    officialWebsite: "https://madrascrocodilebank.org/",
    supportUrl: "https://madrascrocodilebank.org/web/support-us",
    supportNote:
      "Directed to Madras Crocodile Bank Trust's official external support page.",
    sourceReference: "Madras Crocodile Bank Trust official website",
    lastUpdated: "2026-11-01",
  },
  {
    id: "bnhs",
    slug: "bombay-natural-history-society",
    name: "Bombay Natural History Society (BNHS)",
    shortName: "BNHS",
    verified: true,
    verificationNote:
      "One of India's oldest wildlife research organisations (founded 1883), actively documenting Important Bird Areas and endemic island birds of Andaman & Nicobar.",
    mediaKey: "narcondamHornbill",
    tagline:
      "Ornithological research, endemic island bird monitoring, and Important Bird Area conservation across India.",
    mission:
      "Bombay Natural History Society advances nature conservation through scientific research, biodiversity monitoring, and education, including long-term studies of India's endemic island birds and migratory flyways.",
    specificActivities: [
      "Identifies and monitors Important Bird and Biodiversity Areas (IBAs), including key habitats across Andaman & Nicobar.",
      "Conducts bird ringing, migratory shorebird tracking, and endemic species status assessments.",
      "Publishes peer-reviewed ornithological research and biodiversity field guides.",
      "Advises government agencies on wetland, mangrove, and island forest bird protection.",
    ],
    speciesIds: [
      "narcondam-hornbill",
      "nicobar-megapode",
      "andaman-woodpecker",
      "andaman-teal",
      "pacific-golden-plover",
    ],
    habitats: ["Tropical forests", "Mangroves", "Beaches", "Freshwater habitats"],
    geographicArea:
      "Pan-India including Important Bird Areas in the Andaman & Nicobar Islands",
    credentials: [
      "Founded 1883; designated Scientific and Industrial Research Organisation (SIRO) in India",
      "BirdLife International partner in India",
      "Published audited annual reports and conservation publications",
    ],
    officialWebsite: "https://www.bnhs.org/",
    supportUrl: "https://www.bnhs.org/donate",
    supportNote:
      "Directed to Bombay Natural History Society's official external donation page.",
    sourceReference: "BNHS official website & BirdLife International IBA directory",
    lastUpdated: "2026-11-01",
  },
];

export function getOrganisationById(id) {
  return ORGANISATIONS.find((o) => o.id === id) || null;
}

export function getOrganisationBySlug(slug) {
  return ORGANISATIONS.find((o) => o.slug === slug) || null;
}
