/* ==========================================================================
   CONSERVATION INITIATIVES DATABASE (INITIATIVE-FIRST ARCHITECTURE)
   Implements 06 — CONSERVATION PAGE specification:
   - 5 Primary Conservation Categories
   - Detailed Individual Initiatives (explicitly labelled DEMO / ILLUSTRATIVE
     where demonstration volunteer openings are provided)
   - Linked via shared organisationId to src/data/organisations.js
   - Linked via shared speciesIds to src/data/species.js
   ========================================================================== */

export const CONSERVATION_CATEGORIES = [
  {
    slug: "species-protection",
    number: "01",
    title: "Species Protection",
    mediaKey: "turtleMonitoring",
    description:
      "Programmes dedicated to safeguarding threatened, endemic, and migratory species including sea turtles, dugongs, Nicobar Megapodes, and island endemics.",
    issueExplanation:
      "Island species evolve in isolation with small population sizes and specialised habitat needs. Protecting nesting beaches, seagrass pastures, and old-growth forest hollows is critical to preventing irreversible extinctions.",
  },
  {
    slug: "marine-conservation",
    number: "02",
    title: "Marine Conservation",
    mediaKey: "ghostGearCleanup",
    description:
      "Initiatives protecting coral reefs and coastal waters through ghost fishing gear removal, reef health monitoring, and marine debris management.",
    issueExplanation:
      "Discarded fishing nets, monofilament lines, warming seas, and anchor damage place intense stress on coral reefs and marine megafauna across the Andaman Sea.",
  },
  {
    slug: "habitat-restoration",
    number: "03",
    title: "Habitat Restoration",
    mediaKey: "mangroveRestoration",
    description:
      "Long-term projects protecting, monitoring, and assisting natural recovery of tidal mangroves, littoral coastal forests, and seagrass ecosystems.",
    issueExplanation:
      "Healthy mangroves and coastal forests act as natural storm buffers, nurseries for marine life, and indispensable corridors for endemic island wildlife.",
  },
  {
    slug: "rescue-rehabilitation",
    number: "04",
    title: "Rescue & Rehabilitation",
    mediaKey: "marineRescue",
    description:
      "Authorised specialist response supporting injured or entangled marine wildlife, stranded animals, and veterinary conservation teams.",
    issueExplanation:
      "Direct animal handling and veterinary treatment must ONLY be performed by trained, licensed specialists. Public participation is strictly limited to approved non-clinical logistical and awareness support.",
  },
  {
    slug: "research-monitoring",
    number: "05",
    title: "Research & Monitoring",
    mediaKey: "biodiversitySurvey",
    description:
      "Science-led biodiversity surveys, avian monitoring, coral transects, and long-term ecological data collection informing wildlife protection policy.",
    issueExplanation:
      "Sound conservation decisions depend on continuous, peer-reviewed ecological monitoring rather than short-term guesswork.",
  },
];

export const CONSERVATION_INITIATIVES = [
  {
    id: "demo-sea-turtle-monitoring",
    slug: "sea-turtle-monitoring-programme",
    categorySlug: "species-protection",
    isDemo: true,
    demoLabel: "DEMO / ILLUSTRATIVE PROGRAMME",
    title: "Sea Turtle Nesting Habitat Monitoring Programme (Demo)",
    mediaKey: "turtleMonitoring",
    generalLocation: "South Andaman Orientation Base & Designated Coastal Monitoring Sectors (Exact nesting beaches confidential)",
    islandIds: ["south-andaman", "little-andaman"],
    speciesIds: ["leatherback-sea-turtle", "green-sea-turtle", "hawksbill-sea-turtle"],
    habitats: ["Beaches", "Coastal waters", "Open ocean"],
    organisationId: "anet",
    statusLabel: "Open for Applications (Demo)",
    acceptsApplications: true,
    shortDescription:
      "Illustrative demonstration initiative showcasing supervised sea turtle track monitoring, coastal habitat assessment, and dark-beach conservation education.",
    about: [
      "The Andaman & Nicobar Archipelago hosts globally significant nesting populations of Leatherback, Green, and Hawksbill Sea Turtles. Long-term monitoring—pioneered in the islands by teams such as ANET and Dakshin Foundation—provides vital population data needed to protect nesting beaches from lighting, erosion, and disturbance.",
      "This prototype demonstration initiative illustrates how a conservation organisation structures supervised seasonal participation while ensuring that nesting females and hatchlings are never approached, illuminated, or handled by volunteers.",
      "Note: This specific volunteer opening is a clearly marked prototype demonstration programme designed to showcase the platform's conservation application workflow. For real-world field announcements, visit the partner organisation's official website."
    ],
    conservationWork: [
      "Morning non-invasive crawl-track documentation along approved study stretches under researcher supervision.",
      "Recording beach profile changes, high-tide debris accumulation, and coastal lighting levels.",
      "Supporting community awareness workshops on dark-sky coastal practices.",
      "Entering anonymised monitoring sheets into research databases without publishing sensitive beach coordinates."
    ],
    organisationRole:
      "Referenced partner profile (ANET) shown to demonstrate shared organisation continuity with Contribute; volunteer slots below are illustrative prototype examples.",
    opportunity: {
      title: "Supervised Beach Habitat Monitoring Assistant (Illustrative Demo)",
      type: "Supervised Fieldwork Assistance (Prototype Demo)",
      places: "6 illustrative demo placements per seasonal cycle",
      duration: "2 to 4 weeks (Nov–Mar seasonal window — illustrative)",
      generalLocation: "Wandoor / South Andaman field base (illustrative)",
      expectedActivities: "Early morning non-invasive beach transects, data logging, debris clearance, conservation outreach.",
      eligibility: "Adults 18+ with strong respect for wildlife protocols and ability to walk 5 km on coastal sand.",
      ageRequirement: "18 years and above",
      skillsRequired: "Attention to detail, patience, basic English/Hindi communication; biology background helpful but not mandatory.",
      physicalRequirements: "Comfortable walking early mornings in humid coastal conditions.",
      supervision: "100% supervised by qualified field biologists; mandatory 2-day conservation ethics induction.",
      equipment: "Reusable water bottle, muted field clothing, closed sandals, sun protection (red-filter headlamp provided if night orientation occurs).",
      accommodationInfo: "Illustrative field-station dormitory guidance provided upon review.",
      costsInfo: "Illustrative prototype listing — no real fee collected on this website.",
      deadline: "Demonstration prototype (rolling sample submission)",
      applicationStatus: "Open for Applications (Demo)",
    },
    responsibleParticipation: {
      permitted: [
        "Walk quietly behind lead researchers during approved daytime track surveys.",
        "Log environmental observations and remove washed-up plastic debris.",
        "Assist with educational briefings for island visitors and schools."
      ],
      prohibited: [
        "Never touch nesting sea turtles, excavate nests, or pick up hatchlings.",
        "Never use flash photography, white torches, or geotag nesting beaches on social media.",
        "Never enter protected nesting sectors unaccompanied."
      ],
      directContactProhibited: true,
      specialistSupervisionMandatory: true,
      permitsRequired: "Research & protected area permits managed exclusively by authorised conservation institutions and Forest Department.",
    },
    relatedExperienceSlug: "turtle-conservation/leatherback-turtle-conservation-monitoring-briefing",
    sourceReference: "Illustrative prototype programme informed by ANET / Dakshin published sea turtle monitoring principles",
    lastUpdated: "2026-11-01",
  },
  {
    id: "demo-marine-debris-removal",
    slug: "marine-debris-fishing-gear-removal",
    categorySlug: "marine-conservation",
    isDemo: true,
    demoLabel: "DEMO / ILLUSTRATIVE PROGRAMME",
    title: "Marine Debris & Discarded Fishing Gear Removal (Demo)",
    mediaKey: "ghostGearCleanup",
    generalLocation: "Ritchie's Archipelago & South Andaman Approved Coastal Reefs",
    islandIds: ["ritchies-archipelago", "south-andaman"],
    speciesIds: ["hawksbill-sea-turtle", "reef-manta-ray", "humphead-wrasse", "indo-pacific-bottlenose-dolphin"],
    habitats: ["Coral reefs", "Coastal waters", "Beaches"],
    organisationId: "reefwatch-marine",
    statusLabel: "Open for Applications (Demo)",
    acceptsApplications: true,
    shortDescription:
      "Illustrative marine conservation programme documenting and removing discarded fishing lines, ghost nets, and coastal plastics under trained marine leadership.",
    about: [
      "Abandoned, lost, or discarded fishing gear ('ghost gear') continues trapping sea turtles, rays, dolphins, and reef fish long after leaving a vessel, while abrading fragile coral colonies during monsoon swells.",
      "This demonstration initiative models a structured, science-backed reef and shoreline debris removal programme where certified divers handle submerged ghost-net extraction and non-diving volunteers coordinate shore sorting, weighing, and pollution data logging."
    ],
    conservationWork: [
      "Supervised shoreline and shallow-zone marine debris collection and categorisation.",
      "Specialist-led underwater extraction of entangled monofilament lines and ghost nets (certified divers only).",
      "Logging debris composition to support marine pollution prevention advocacy."
    ],
    organisationRole:
      "Linked to ReefWatch Marine Conservation's verified profile on Contribute; openings shown are illustrative prototype examples.",
    opportunity: {
      title: "Coastal Debris & Reef Monitoring Support Volunteer (Illustrative Demo)",
      type: "Supervised Conservation Cleanup & Documentation (Demo)",
      places: "8 illustrative demo spots per month",
      duration: "1 to 2 weeks (Dec–Apr — illustrative)",
      generalLocation: "Swaraj Dweep / South Andaman (illustrative)",
      expectedActivities: "Shore debris sorting, citizen data logging, pre-dive gear prep (submerged net lifts restricted to certified advanced divers).",
      eligibility: "Ages 18+; shore track open to non-divers; underwater track requires valid diving certification & buoyancy check.",
      ageRequirement: "18 years and above",
      skillsRequired: "Teamwork, environmental stewardship; Rescue/Advanced Open Water certification for underwater roles only.",
      physicalRequirements: "Moderate outdoor coastal activity.",
      supervision: "Directed by certified marine conservation dive leads and coastal coordinators.",
      equipment: "Reef-safe rash guard, reusable gloves (provided), closed beach footwear.",
      accommodationInfo: "Not included in demo listing; local eco-homestay guidance only.",
      costsInfo: "Illustrative prototype listing — no real payment taken.",
      deadline: "Demonstration prototype",
      applicationStatus: "Open for Applications (Demo)",
    },
    responsibleParticipation: {
      permitted: [
        "Collect and sort washed-up coastal marine debris along approved non-nesting shores.",
        "Record debris counts and assist conservation briefings."
      ],
      prohibited: [
        "Never cut or pull nets attached to live coral without a trained specialist assessing coral breakage risk.",
        "Never approach or attempt to disentangle a live marine animal yourself."
      ],
      directContactProhibited: true,
      specialistSupervisionMandatory: true,
      permitsRequired: "Marine National Park clearances handled exclusively by organising authorities.",
    },
    relatedExperienceSlug: "beach-cleanups/chidiya-tapu-coastal-marine-debris-cleanup",
    sourceReference: "Illustrative prototype programme reflecting real Indian marine debris conservation standards",
    lastUpdated: "2026-11-01",
  },
  {
    id: "demo-mangrove-restoration",
    slug: "mangrove-habitat-restoration-monitoring",
    categorySlug: "habitat-restoration",
    isDemo: true,
    demoLabel: "DEMO / ILLUSTRATIVE PROGRAMME",
    title: "Mangrove Habitat Restoration & Creek Monitoring (Demo)",
    mediaKey: "mangroveRestoration",
    generalLocation: "Middle & South Andaman Designated Intertidal Nursery Sites",
    islandIds: ["middle-andaman", "south-andaman", "baratang"],
    speciesIds: ["andaman-teal", "andaman-water-monitor", "saltwater-crocodile"],
    habitats: ["Mangroves", "Freshwater habitats"],
    organisationId: "dakshin-foundation",
    statusLabel: "Open for Applications (Demo)",
    acceptsApplications: true,
    shortDescription:
      "Illustrative habitat recovery initiative focused on native mangrove sapling nurseries, tidal hydrology monitoring, and wetland bird habitat protection.",
    about: [
      "The Andaman & Nicobar Islands harbour some of India's most intact mangrove forests—shielding coastlines from storm surges while providing crucial nursery creeks for reef fish, crabs, endemic Andaman Teal, and monitor lizards.",
      "Rather than planting monocultures on unsuitable mudflats, scientifically sound mangrove restoration focuses on restoring natural tidal hydrology and nurturing native Rhizophora and Avicennia propagules in degraded zones."
    ],
    conservationWork: [
      "Maintaining community-run native mangrove sapling nurseries away from deep creek channels.",
      "Measuring sapling survival rates, tidal salinity, and sediment stability.",
      "Supporting community wetland education and human-crocodile safety signage."
    ],
    organisationRole:
      "Linked to Dakshin Foundation's verified profile on Contribute; volunteer listing is a clearly marked prototype demonstration.",
    opportunity: {
      title: "Mangrove Nursery & Habitat Monitoring Volunteer (Illustrative Demo)",
      type: "Supervised Restoration Assistance (Demo)",
      places: "10 illustrative demo spots",
      duration: "1 to 3 weeks (illustrative)",
      generalLocation: "Middle & South Andaman nursery sites (illustrative)",
      expectedActivities: "Nursery potting, sapling survival tallies, boardwalk wetland bird counts.",
      eligibility: "Ages 18+; strict adherence to estuarine safety boundaries.",
      ageRequirement: "18 years and above",
      skillsRequired: "Willingness to assist outdoors; ecology/botany interest welcome.",
      physicalRequirements: "Light to moderate outdoor nursery work in tropical humidity.",
      supervision: "Supervised continuously by local mangrove ecologists.",
      equipment: "Long sleeves, sun hat, muddy-ground closed shoes, reusable water bottle.",
      accommodationInfo: "Illustrative local village partner guesthouse information.",
      costsInfo: "Prototype demo — no real charges.",
      deadline: "Demonstration prototype",
      applicationStatus: "Open for Applications (Demo)",
    },
    responsibleParticipation: {
      permitted: [
        "Assist in designated dry-land mangrove nurseries and elevated boardwalk surveys.",
        "Document flora recovery metrics under ecologist guidance."
      ],
      prohibited: [
        "NEVER wade into mangrove creeks or estuarine waters (strict Saltwater Crocodile safety rule).",
        "Never plant non-native species or alter natural mudflats without ecological survey approval."
      ],
      directContactProhibited: true,
      specialistSupervisionMandatory: true,
      permitsRequired: "Conducted strictly in coordination with local coastal authorities.",
    },
    relatedExperienceSlug: "volunteer-programmes/middle-andaman-mangrove-wetland-ecology-session",
    sourceReference: "Illustrative prototype programme aligned with ecological mangrove restoration principles",
    lastUpdated: "2026-11-01",
  },
  {
    id: "demo-marine-rescue-support",
    slug: "marine-wildlife-rescue-response-support",
    categorySlug: "rescue-rehabilitation",
    isDemo: true,
    demoLabel: "DEMO / ILLUSTRATIVE PROGRAMME",
    title: "Marine Wildlife Rescue & Stranding Response Support (Demo)",
    mediaKey: "marineRescue",
    generalLocation: "South Andaman & Ritchie's Archipelago Coastal Response Network",
    islandIds: ["south-andaman", "ritchies-archipelago"],
    speciesIds: ["dugong", "indo-pacific-bottlenose-dolphin", "spinner-dolphin", "leatherback-sea-turtle", "reef-manta-ray"],
    habitats: ["Coastal waters", "Coral reefs", "Open ocean"],
    organisationId: "wildlife-trust-india",
    statusLabel: "Limited Availability (Demo)",
    acceptsApplications: true,
    shortDescription:
      "Illustrative non-clinical support programme assisting trained marine rescue networks with logistics, coastal awareness, and stranding hotline documentation.",
    about: [
      "When a sea turtle becomes entangled in drifting nylon line or a marine mammal strands along an island shore, rapid response by trained wildlife veterinarians and Forest Department officers can mean the difference between survival and tragedy.",
      "Critically, untrained volunteers must NEVER handle, push back, or treat wild animals. This demonstration initiative illustrates how non-clinical volunteers support rescue teams safely through equipment logistics, stranding report triage, and fisherfolk awareness."
    ],
    conservationWork: [
      "Non-clinical equipment preparation, first-aid kit inventory, and communications logkeeping.",
      "Assisting community workshops teaching boat operators how to report marine entanglements safely.",
      "Documenting stranding patterns in coordination with authorised veterinary specialists."
    ],
    organisationRole:
      "Linked to Wildlife Trust of India's verified profile on Contribute; programme slot is an illustrative prototype demonstration.",
    opportunity: {
      title: "Rescue Network Logistics & Awareness Support (Non-Clinical Demo)",
      type: "Supervised Non-Clinical Support (Demo)",
      places: "4 illustrative demo placements",
      duration: "2 to 4 weeks (illustrative)",
      generalLocation: "South Andaman coastal station (illustrative)",
      expectedActivities: "Equipment logistics, community outreach, data entry—strictly zero direct animal handling.",
      eligibility: "Ages 21+; veterinary/marine biology students or experienced logistics volunteers preferred.",
      ageRequirement: "21 years and above",
      skillsRequired: "Calm communication, documentation accuracy, strict compliance with veterinary protocols.",
      physicalRequirements: "Light outdoor coastal travel.",
      supervision: "Direct supervision by authorised wildlife rescue coordinators.",
      equipment: "Field notebook, sun protection, closed shoes.",
      accommodationInfo: "Self-arranged with verified local options (illustrative).",
      costsInfo: "Prototype demo — no real charges.",
      deadline: "Demonstration prototype",
      applicationStatus: "Limited Availability (Demo)",
    },
    responsibleParticipation: {
      permitted: [
        "Support logistics, communications, and community reporting outreach under supervision."
      ],
      prohibited: [
        "Direct wildlife handling, veterinary treatment, or attempting to disentangle animals without licence is strictly prohibited.",
        "Never share graphic rescue photographs or exact stranding coordinates publicly."
      ],
      directContactProhibited: true,
      specialistSupervisionMandatory: true,
      permitsRequired: "All rescue interventions are legally controlled by the Forest Department and licensed veterinary officers.",
    },
    relatedExperienceSlug: "guided-observation/calm-seas-dolphin-marine-observation",
    sourceReference: "Illustrative prototype programme reflecting ethical marine stranding response protocols",
    lastUpdated: "2026-11-01",
  },
  {
    id: "demo-island-biodiversity-monitoring",
    slug: "island-biodiversity-avian-forest-monitoring",
    categorySlug: "research-monitoring",
    isDemo: true,
    demoLabel: "DEMO / ILLUSTRATIVE PROGRAMME",
    title: "Island Biodiversity & Endemic Avian Monitoring (Demo)",
    mediaKey: "biodiversitySurvey",
    generalLocation: "South & Middle Andaman Approved Forest Transects (Nicobar & Narcondam sites restricted to authorised scientists only)",
    islandIds: ["south-andaman", "middle-andaman", "north-andaman"],
    speciesIds: ["andaman-woodpecker", "andaman-teal", "andaman-day-gecko", "andaman-wild-pig", "pacific-golden-plover"],
    habitats: ["Tropical forests", "Mangroves", "Freshwater habitats"],
    organisationId: "bnhs",
    statusLabel: "Open for Applications (Demo)",
    acceptsApplications: true,
    shortDescription:
      "Illustrative scientific monitoring programme supporting point-count avian surveys, acoustic biodiversity logging, and endemic species documentation.",
    about: [
      "The Andaman & Nicobar Islands represent one of India's richest Endemic Bird Areas, alongside extraordinary insular mammals and reptiles. Systematic population monitoring is the foundation for detecting habitat shifts early.",
      "This demonstration initiative highlights how trained field volunteers assist ornithologists and ecologists with structured trail observations—while respecting that highly sensitive sanctuaries such as Narcondam Island and Nicobar tribal reserves remain closed to public participation."
    ],
    conservationWork: [
      "Assisting early-morning silent point-count bird transects on approved Andaman forest trails.",
      "Logging flowering/fruiting phenology of canopy trees important to endemic frugivores.",
      "Transcribing acoustic biodiversity recordings and verifying field metadata."
    ],
    organisationRole:
      "Linked to Bombay Natural History Society's verified profile on Contribute; volunteer slot is a prototype demonstration.",
    opportunity: {
      title: "Field Biodiversity Monitoring Assistant (Illustrative Demo)",
      type: "Approved Ecological Research Assistance (Demo)",
      places: "4 illustrative demo placements",
      duration: "2 to 6 weeks (illustrative)",
      generalLocation: "South & Middle Andaman approved forest zones (illustrative)",
      expectedActivities: "Dawn silent bird surveys, phenology data entry, acoustic log sorting.",
      eligibility: "Ages 18+; prior birding or ecology fieldwork experience recommended.",
      ageRequirement: "18 years and above",
      skillsRequired: "Familiarity with binocular observation, patient field note-taking, zero-playback ethics.",
      physicalRequirements: "Ability to hike 6–8 km along humid forested trails.",
      supervision: "Led by senior ornithologists and local naturalists.",
      equipment: "8x42 binoculars, neutral forest clothing, leech socks, waterproof notebook.",
      accommodationInfo: "Illustrative field-station accommodation details provided upon selection.",
      costsInfo: "Prototype demo — no real charges.",
      deadline: "Demonstration prototype",
      applicationStatus: "Open for Applications (Demo)",
    },
    responsibleParticipation: {
      permitted: [
        "Walk quietly on designated trails recording visual and acoustic observations.",
        "Assist ecologists with spreadsheet verification and habitat phenology logs."
      ],
      prohibited: [
        "Never use audio playback to attract endemic birds.",
        "Never enter tribal reserves, Narcondam Wildlife Sanctuary, or off-trail core zones."
      ],
      directContactProhibited: true,
      specialistSupervisionMandatory: true,
      permitsRequired: "Forest Department research permits apply to all formal transect work.",
    },
    relatedExperienceSlug: "forest-walks/south-andaman-endemic-rainforest-bird-walk",
    sourceReference: "Illustrative prototype programme informed by BNHS / IBA monitoring standards",
    lastUpdated: "2026-11-01",
  },
  {
    id: "ref-nicobar-endemic-protection",
    slug: "nicobar-endemic-species-sanctuary-awareness",
    categorySlug: "species-protection",
    isDemo: false,
    demoLabel: "INFORMATION ONLY · RESTRICTED HABITAT",
    title: "Nicobar Megapode & Narcondam Hornbill Protected Sanctuary Conservation",
    mediaKey: "nicobarMegapode",
    generalLocation: "Nicobar Archipelago & Narcondam Wildlife Sanctuary (Closed to Public Tourism)",
    islandIds: ["great-nicobar", "nancowry", "narcondam"],
    speciesIds: ["nicobar-megapode", "narcondam-hornbill", "nicobar-long-tailed-macaque", "nicobar-treeshrew"],
    habitats: ["Tropical forests", "Beaches"],
    organisationId: "bnhs",
    statusLabel: "Not Open to Public Participation",
    acceptsApplications: false,
    shortDescription:
      "Informational profile highlighting why strict non-visitation and scientific sanctuary protection are essential for the islands' most range-restricted endemics.",
    about: [
      "Not every conservation initiative should—or can—involve visiting tourists or public volunteers. For species with tiny, fragile ranges such as the Narcondam Hornbill (restricted to a single 6.8 sq km island) and the Nicobar Megapode and Nicobar Long-tailed Macaque (inhabiting protected Nicobar tribal and biosphere reserves), the greatest act of conservation is keeping public foot traffic out.",
      "Monitoring in these sanctuaries is carried out solely by authorised government wildlife authorities and permitted research institutions. Visitors can play a meaningful role by respecting these boundaries and financially supporting verified conservation research organisations via Contribute."
    ],
    conservationWork: [
      "Long-term population census by authorised wildlife agencies and research institutions.",
      "Strict prevention of invasive species introduction and unauthorised landings.",
      "Protection of littoral nesting forests and giant fruiting fig canopies."
    ],
    organisationRole:
      "Informational conservation awareness profile linked to verified ornithological research partners on Contribute.",
    opportunity: null,
    responsibleParticipation: {
      permitted: [
        "Learn about endemic island ecology and share conservation awareness.",
        "Financially support verified research organisations via the Contribute directory."
      ],
      prohibited: [
        "Public tourism, volunteering, or boat landings in Narcondam Sanctuary and Nicobar tribal reserves are strictly prohibited."
      ],
      directContactProhibited: true,
      specialistSupervisionMandatory: true,
      permitsRequired: "Permanently closed to public tourism under Indian wildlife & tribal protection regulations.",
    },
    relatedExperienceSlug: null,
    sourceReference: "IUCN Red List / BirdLife International / Andaman & Nicobar Wildlife Protection Regulations",
    lastUpdated: "2026-11-01",
  },
];

export function getConservationCategory(slug) {
  return CONSERVATION_CATEGORIES.find((c) => c.slug === slug) || null;
}

export function getConservationInitiative(slug) {
  return CONSERVATION_INITIATIVES.find((i) => i.slug === slug || i.id === slug) || null;
}
