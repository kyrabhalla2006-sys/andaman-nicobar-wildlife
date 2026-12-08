/* ==========================================================================
   CENTRAL UNIFIED SPECIES DATABASE — ANDAMAN & NICOBAR ISLANDS
   Single source of truth used across:
   - /discover-wildlife & /discover-wildlife/:slug
   - /wildlife-watch (filters, map highlights, seasonal calendars, guidelines)
   - /experiences & /conservation & /contribute cross-links

   SCIENTIFIC INTEGRITY:
   All taxonomy, endemicity, IUCN status, and seasonal notes are based on
   verified IUCN Red List, Zoological Survey of India (ZSI), Wildlife Institute
   of India (WII), BNHS, and ANET/Dakshin literature. Where seasonal detail is
   uncertain, this is stated explicitly rather than fabricated.
   ========================================================================== */

export const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function buildMonthlyCalendar(config) {
  // config maps month index (0-11) or ranges to structured status entries
  return MONTHS.map((month, idx) => {
    const entry = config(idx);
    return {
      month,
      index: idx,
      present: Boolean(entry.present),
      primaryActivity: entry.primaryActivity || "Documented presence",
      activityTypes: entry.activityTypes || [],
      advisoryNote: entry.advisoryNote || "",
      publicViewingNote: entry.publicViewingNote || "",
    };
  });
}

export const SPECIES = [
  /* ===================== 1. DUGONG ===================== */
  {
    id: "dugong",
    slug: "dugong",
    commonName: "Dugong",
    scientificName: "Dugong dugon",
    alternativeNames: ["Sea Cow", "State Animal of Andaman & Nicobar Islands"],
    categories: ["Marine Life", "Mammals"],
    distribution: "Native",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Vulnerable",
    assessmentSource: "IUCN Red List (Marsh & Sobtzick) / Wildlife Institute of India CAMPA Dugong Recovery Programme",
    assessmentDate: "2019 (Global IUCN); WII Andaman surveys ongoing",
    habitats: ["Coastal waters", "Coral reefs"],
    islands: ["ritchies-archipelago", "north-andaman", "middle-andaman", "little-andaman", "south-andaman"],
    observationAvailability: "Restricted observation",
    mediaKey: "dugong",
    galleryKeys: ["dugong", "coralReef"],
    cardAspect: "featured",
    shortDescription:
      "The shy, seagrass-grazing marine mammal and State Animal of the Andaman & Nicobar Islands, now persisting in a small, highly vulnerable island population.",
    about: [
      "The Dugong (Dugong dugon) is the only strictly herbivorous marine mammal in the Indian Ocean and holds official status as the State Animal of the Andaman & Nicobar Islands. Unlike dolphins, dugongs belong to the order Sirenia and are more closely related to elephants than to whales.",
      "Across the archipelago, dugongs rely entirely on healthy shallow seagrass meadows—particularly species such as Halophila and Halodule—found in sheltered bays around Ritchie's Archipelago, North and Middle Andaman, and parts of the Nicobar group. Surveys by the Wildlife Institute of India indicate that only a small, scattered population persists in Andaman & Nicobar waters.",
      "Because dugongs reproduce very slowly—females carry a single calf for over a year and nurse it for up to 18 months—even minor disturbance, boat strikes, or accidental gillnet entanglement can have lasting impacts on the islands' population."
    ],
    uniqueFacts: [
      { title: "Seagrass Gardeners", detail: "Dugongs graze along seagrass beds leaving distinctive feeding trails that stimulate nutrient cycling and fresh seagrass regrowth." },
      { title: "Slowest Marine Reproduction", detail: "Females typically do not breed until around 10 years of age and have calves only once every 3 to 7 years." },
      { title: "Acoustic Sensitivity", detail: "Low-frequency boat engine noise easily disrupts dugong grazing and mother-calf communication in shallow lagoons." }
    ],
    habitatAndDistribution:
      "Associated closely with sheltered coastal seagrass meadows in Ritchie's Archipelago, North Andaman, Middle Andaman, South Andaman, and parts of Nicobar. Exact active grazing sites are intentionally generalised to prevent boat crowding.",
    behaviour: {
      feeding: "Strictly herbivorous; uproots and consumes coastal seagrasses along sandy seabed meadows.",
      social: "Usually solitary or seen as a mother-and-calf pair; occasionally forms small loose foraging groups.",
      activity: "Forages across tidal cycles, frequently moving into shallower seagrass meadows during rising tides.",
      reproduction: "Long gestation (~13–14 months) with strong maternal care; calves remain beside their mothers for over a year."
    },
    threats: [
      "Accidental entanglement in coastal gillnets and discarded fishing gear.",
      "Speedboat collisions and propeller injuries in shallow seagrass channels.",
      "Degradation and siltation of coastal seagrass meadows.",
      "Historical hunting pressures and small, fragmented population size."
    ],
    observationGuidelines: [
      "Never swim toward, chase, or attempt to touch a dugong.",
      "Vessels in known seagrass zones must maintain slow no-wake speeds and avoid anchoring on seagrass beds.",
      "If a dugong is unexpectedly encountered while snorkelling or boating, remain completely passive and give the animal clear open water.",
      "Do not publish exact real-time GPS coordinates of grazing dugongs."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "Moderate — Year-round resident; sea conditions affect detectability",
      source: "Wildlife Institute of India (WII) Dugong Monitoring & ANET coastal observations",
      months: buildMonthlyCalendar((m) => ({
        present: true,
        primaryActivity: m >= 10 || m <= 3 ? "Resident · Calm sea period" : "Resident · Monsoon swell period",
        activityTypes: m >= 10 || m <= 3 ? ["Resident", "Calm Waters"] : ["Resident"],
        advisoryNote: "Present year-round in seagrass habitats. Calmer dry-season waters (Nov–Apr) increase accidental vessel traffic—extra speed caution required.",
        publicViewingNote: "No guaranteed or targeted viewing tours permitted; strictly incidental non-intrusive awareness only."
      }))
    },
    relatedConservationIds: ["demo-marine-rescue-support", "demo-marine-debris-removal"],
    relatedOrganisationIds: ["wildlife-trust-india", "dakshin-foundation"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 2. INDO-PACIFIC BOTTLENOSE DOLPHIN ===================== */
  {
    id: "indo-pacific-bottlenose-dolphin",
    slug: "indo-pacific-bottlenose-dolphin",
    commonName: "Indo-Pacific Bottlenose Dolphin",
    scientificName: "Tursiops aduncus",
    alternativeNames: ["Coastal Bottlenose Dolphin"],
    categories: ["Marine Life", "Mammals"],
    distribution: "Native",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Near Threatened",
    assessmentSource: "IUCN Red List (Braulik et al.)",
    assessmentDate: "2019",
    habitats: ["Coastal waters", "Coral reefs", "Open ocean"],
    islands: ["south-andaman", "ritchies-archipelago", "north-andaman", "middle-andaman", "little-andaman"],
    observationAvailability: "Responsible observation opportunities available",
    mediaKey: "bottlenoseDolphin",
    galleryKeys: ["bottlenoseDolphin", "guidedMarineWatch"],
    cardAspect: "featured",
    shortDescription:
      "Social coastal dolphins with slender beaks and speckled bellies often seen travelling naturally along Andaman reef channels and inter-island straits.",
    about: [
      "The Indo-Pacific Bottlenose Dolphin (Tursiops aduncus) is slightly smaller and more slender than the common oceanic bottlenose dolphin, often developing subtle dark speckling on its belly as it matures. In the Andaman Islands, small pods move fluidly between outer reef drop-offs, inter-island passages, and sandy coastal shelves.",
      "Highly intelligent and vocally communicative, these dolphins coordinate foraging along tidal currents where reef fish and cephalopods congregate. Pods frequently include juveniles learning hunting strategies from adults.",
      "Because coastal dolphins share waterways with passenger ferries and fishing vessels, responsible wildlife-first tourism relies on maintaining parallel distance, cutting engine speed, and never pursuing pods that dive or turn away."
    ],
    uniqueFacts: [
      { title: "Signature Whistles", detail: "Individuals develop unique vocal whistles used to maintain contact with pod members across turbid or deep channels." },
      { title: "Reef-Edge Foragers", detail: "Regularly patrol outer coral reef slopes and current lines where baitfish aggregate during early morning hours." },
      { title: "Ventral Speckling", detail: "Adult Tursiops aduncus develop characteristic dark belly spots that help marine researchers distinguish them from T. truncatus." }
    ],
    habitatAndDistribution:
      "Documented across coastal waters and inter-island channels of South Andaman, Ritchie's Archipelago, North Andaman, and Little Andaman.",
    behaviour: {
      feeding: "Feeds on reef-associated fishes, squids, and coastal schooling prey using echolocation.",
      social: "Lives in fission-fusion pods typically ranging from 4 to 20 individuals.",
      activity: "Frequently observed travelling and foraging during calm morning hours, though movement is unpredictable.",
      reproduction: "Calves stay closely associated with their mothers for 3–5 years."
    },
    threats: [
      "Vessel disturbance and irresponsible boat chasing.",
      "Underwater acoustic pollution from motorised marine traffic.",
      "Incidental fisheries bycatch and marine debris."
    ],
    observationGuidelines: [
      "Maintain a minimum horizontal distance of 100 metres; shift engines to neutral if dolphins approach the vessel voluntarily.",
      "Never circle, cut across the path of, or separate mothers from calves.",
      "Limit observation duration to 20 minutes and depart immediately if pods repeatedly dive or change direction.",
      "Never enter the water to swim with wild dolphins."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "Moderate-High — Year-round coastal presence; dry season offers calmer observation conditions",
      source: "Published Indian Ocean cetacean records & local marine naturalist logs",
      months: buildMonthlyCalendar((m) => ({
        present: true,
        primaryActivity: m >= 10 || m <= 4 ? "Resident · Calm sea observation window" : "Resident · Rough monsoon seas",
        activityTypes: m >= 10 || m <= 4 ? ["Resident", "Responsible Viewing Window"] : ["Resident"],
        advisoryNote: "Dolphins inhabit Andaman waters year-round; sightings are never guaranteed and depend on natural foraging movements.",
        publicViewingNote: m >= 10 || m <= 4 ? "Calm morning sea states generally permit low-impact boat observation under distance rules." : "Monsoon swells generally suspend non-essential coastal boat trips."
      }))
    },
    relatedConservationIds: ["demo-marine-rescue-support", "demo-marine-debris-removal"],
    relatedOrganisationIds: ["reefwatch-marine", "wildlife-trust-india"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 3. SPINNER DOLPHIN ===================== */
  {
    id: "spinner-dolphin",
    slug: "spinner-dolphin",
    commonName: "Spinner Dolphin",
    scientificName: "Stenella longirostris",
    alternativeNames: ["Long-snouted Spinner Dolphin"],
    categories: ["Marine Life", "Mammals"],
    distribution: "Native",
    residencyStatus: "Resident",
    seasonalPresence: "Seasonal occurrence documented",
    conservationStatus: "Least Concern",
    assessmentSource: "IUCN Red List (Braulik & Reeves)",
    assessmentDate: "2018",
    habitats: ["Open ocean", "Coastal waters"],
    islands: ["ritchies-archipelago", "south-andaman", "little-andaman", "great-nicobar"],
    observationAvailability: "Seasonal viewing opportunities",
    mediaKey: "spinnerDolphin",
    galleryKeys: ["spinnerDolphin"],
    cardAspect: "standard",
    shortDescription:
      "Slender pelagic dolphins famous for acrobatic aerial spins above deep offshore channels around the Andaman & Nicobar shelf.",
    about: [
      "Spinner Dolphins (Stenella longirostris) are slender, tri-toned oceanic dolphins distinguished by their long, narrow beaks and extraordinary rotational leaps above the water surface. Around the Andaman & Nicobar Archipelago, they inhabit deeper offshore passages and drop-offs bordering island shelves.",
      "Unlike coastal bottlenose dolphins, spinner dolphins typically feed at night on mesopelagic fish and squid rising toward the surface, and rely on quieter daytime periods to rest and socialise in tight pods.",
      "Interrupting resting pods with high-speed vessels drains critical energy reserves. Respecting distance and keeping noise minimal ensures these wild pods remain undisturbed."
    ],
    uniqueFacts: [
      { title: "Aerial Spins", detail: "Can rotate up to seven times in a single leap—behaviour linked to communication, parasite removal, and social bonding." },
      { title: "Nocturnal Hunters", detail: "Forage at night along deep scattering layers of lanternfish and squid beyond the reef shelf." }
    ],
    habitatAndDistribution:
      "Deep offshore channels and shelf edges bordering Ritchie's Archipelago, South Andaman, Little Andaman, and the Nicobar islands.",
    behaviour: {
      feeding: "Nocturnal offshore cooperative foragers targeting small mesopelagic fish and squid.",
      social: "Forms cohesive pods sometimes numbering dozens of individuals.",
      activity: "Often travels through outer passages at dawn and rests calmly during midday."
    },
    threats: [
      "Disturbance to daytime resting pods by fast vessels.",
      "Offshore driftnet and longline fisheries entanglement."
    ],
    observationGuidelines: [
      "Observe exclusively from slow, non-pursuing vessels maintaining wide parallel buffers.",
      "Never chase spinning or travelling pods to provoke leaps for photographs.",
      "Avoid approaching tightly grouped, slow-moving pods which are likely resting."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "Moderate — Offshore presence year-round; documented more often in calm inter-monsoon & dry months",
      source: "Indian Ocean cetacean surveys (ZSI / marine naturalist reports)",
      months: buildMonthlyCalendar((m) => ({
        present: true,
        primaryActivity: m >= 10 || m <= 3 ? "Offshore passage · Calmer seas" : "Offshore pelagic presence",
        activityTypes: m >= 10 || m <= 3 ? ["Present", "Seasonal Viewing"] : ["Present"],
        advisoryNote: "Offshore sightings are highly unpredictable and governed by prey availability and sea state.",
        publicViewingNote: m >= 10 || m <= 3 ? "Occasional responsible sightings during approved offshore marine transects." : "Rough sea conditions limit offshore passage."
      }))
    },
    relatedConservationIds: ["demo-marine-rescue-support"],
    relatedOrganisationIds: ["wildlife-trust-india", "reefwatch-marine"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 4. LEATHERBACK SEA TURTLE ===================== */
  {
    id: "leatherback-sea-turtle",
    slug: "leatherback-sea-turtle",
    commonName: "Leatherback Sea Turtle",
    scientificName: "Dermochelys coriacea",
    alternativeNames: ["Lute Turtle"],
    categories: ["Marine Life", "Reptiles"],
    distribution: "Migratory visitor",
    residencyStatus: "Seasonal visitor",
    seasonalPresence: "Migratory",
    conservationStatus: "Vulnerable",
    assessmentSource: "IUCN Red List (Wallace et al.) & ANET/Dakshin Long-Term Monitoring",
    assessmentDate: "2013 (Global); Ongoing Andaman-Nicobar monitoring",
    habitats: ["Open ocean", "Beaches"],
    islands: ["great-nicobar", "little-andaman"],
    observationAvailability: "Restricted observation",
    mediaKey: "leatherbackTurtle",
    galleryKeys: ["leatherbackTurtle", "turtleMonitoring"],
    cardAspect: "featured",
    shortDescription:
      "The largest sea turtle on Earth, undertaking trans-oceanic migrations to nest on remote, undisturbed beaches of Great Nicobar and Little Andaman.",
    about: [
      "Weighing up to 500 kilograms and clad in a flexible, leathery ridged carapace rather than bony scutes, the Leatherback Sea Turtle (Dermochelys coriacea) is an ancient pelagic voyager. The Andaman & Nicobar Islands host one of the most important Leatherback nesting populations in the entire northern Indian Ocean.",
      "Long-term satellite telemetry and beach monitoring by ANET and Dakshin Foundation have shown that females nesting on Little Andaman and Great Nicobar migrate thousands of kilometres across the Indian Ocean toward Australia and Africa to forage on jellyfish before returning to island shores.",
      "Because nesting females are exquisitely sensitive to artificial light, footsteps, and human silhouettes, exact nesting beaches are never published publicly, and any conservation participation must remain strictly controlled by authorised researchers."
    ],
    uniqueFacts: [
      { title: "Deepest Diving Reptile", detail: "Capable of diving over 1,000 metres into cold pelagic waters to hunt gelatinous prey, aided by counter-current heat exchange." },
      { title: "Indian Ocean Stronghold", detail: "Great Nicobar and Little Andaman represent the primary nesting sanctuaries for Leatherbacks in India." },
      { title: "Dark-Sky Navigators", detail: "Both nesting females and emerging hatchlings rely on natural horizon light; a single flashlight can disorient an entire clutch." }
    ],
    habitatAndDistribution:
      "Pelagic open ocean waters; seasonal nesting restricted to remote undisturbed beaches in Great Nicobar and Little Andaman. Exact nesting coordinates are strictly confidential.",
    behaviour: {
      feeding: "Feeds almost exclusively on jellyfish and gelatinous marine invertebrates.",
      social: "Solitary pelagic migrants; females return to specific sandy nesting beaches at night.",
      activity: "Nocturnal nesting typically occurs between November and March; hatchlings emerge roughly 60–70 days later.",
      reproduction: "Females lay multiple clutches per nesting season and return every 2–3 years."
    },
    threats: [
      "Coastal infrastructure development and shoreline lighting on nesting beaches.",
      "Ingestion of drifting ocean plastics mistaken for jellyfish.",
      "Incidental capture in pelagic longline and gillnet fisheries.",
      "Beach erosion and extreme weather events impacting nest survival."
    ],
    observationGuidelines: [
      "NEVER visit nesting beaches independently or shine white lights, phone screens, or camera flashes.",
      "NEVER touch nesting turtles, excavate nests, or handle hatchlings.",
      "Exact nesting beaches are not disclosed publicly; participate only in authorised daytime conservation education or approved monitoring briefings.",
      "Accept immediately that conservation teams will cancel or halt access whenever turtle welfare requires it."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "High — Based on multi-decade ANET / Dakshin Foundation & Forest Department beach monitoring",
      source: "ANET / Dakshin Foundation Sea Turtle Monitoring Programme",
      months: buildMonthlyCalendar((m) => {
        const nesting = m === 10 || m === 11 || m === 0 || m === 1 || m === 2;
        const hatching = m >= 0 && m <= 4;
        if (nesting && hatching) {
          return {
            present: true,
            primaryActivity: "Peak Nesting & Early Hatching Season",
            activityTypes: ["Nesting", "Hatching", "Restricted Protection"],
            advisoryNote: "Historical peak nocturnal nesting and emergence period on protected Great Nicobar & Little Andaman coasts.",
            publicViewingNote: "Nesting beaches strictly protected; educational daytime briefings only via authorised partners."
          };
        }
        if (nesting) {
          return {
            present: true,
            primaryActivity: "Nesting Season Arrival",
            activityTypes: ["Arrival", "Nesting"],
            advisoryNote: "Females begin arriving offshore and laying clutches on dark undisturbed beaches.",
            publicViewingNote: "Strict dark-beach and no-disturbance protocols in force."
          };
        }
        if (hatching) {
          return {
            present: true,
            primaryActivity: "Late Hatching & Departure",
            activityTypes: ["Hatching"],
            advisoryNote: "Final clutches hatch and enter the ocean; adults depart on pelagic foraging migrations.",
            publicViewingNote: "Beach monitoring & post-nesting habitat cleanups conducted under guidance."
          };
        }
        return {
          present: false,
          primaryActivity: "Pelagic Foraging Migration (Offshore)",
          activityTypes: [],
          advisoryNote: "Adults typically disperse across wide Indian Ocean foraging grounds outside nesting months.",
          publicViewingNote: "No nesting beach activity expected during southwest monsoon months."
        };
      })
    },
    relatedConservationIds: ["demo-sea-turtle-monitoring", "demo-marine-debris-removal"],
    relatedOrganisationIds: ["anet", "dakshin-foundation", "mcbt"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 5. HAWKSBILL SEA TURTLE ===================== */
  {
    id: "hawksbill-sea-turtle",
    slug: "hawksbill-sea-turtle",
    commonName: "Hawksbill Sea Turtle",
    scientificName: "Eretmochelys imbricata",
    alternativeNames: ["Reef Turtle"],
    categories: ["Marine Life", "Reptiles"],
    distribution: "Native",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Critically Endangered",
    assessmentSource: "IUCN Red List (Mortimer & Donnelly)",
    assessmentDate: "2008 (Critically Endangered globally)",
    habitats: ["Coral reefs", "Coastal waters", "Beaches"],
    islands: ["south-andaman", "ritchies-archipelago", "north-andaman", "nancowry", "great-nicobar"],
    observationAvailability: "Restricted observation",
    mediaKey: "hawksbillTurtle",
    galleryKeys: ["hawksbillTurtle", "coralReef"],
    cardAspect: "standard",
    shortDescription:
      "A Critically Endangered coral-reef specialist whose narrow bird-like beak keeps toxic sponges from overgrowing Andaman coral reefs.",
    about: [
      "Recognisable by its overlapping amber-and-mahogany carapace scutes and slender pointed beak, the Hawksbill Sea Turtle (Eretmochelys imbricata) is one of the most ecologically indispensable guardians of Andaman & Nicobar coral reefs.",
      "Hawksbills specialise in feeding on reef sponges—many of which are chemically toxic to other animals—preventing fast-growing sponges from smothering slow-growing stony corals. Healthy Hawksbill populations directly underpin coral reef resilience.",
      "Listed as Critically Endangered globally due to centuries of tortoiseshell trade and reef degradation, Hawksbills require calm, hands-off observation whenever encountered by divers or snorkellers."
    ],
    uniqueFacts: [
      { title: "Coral Reef Architects", detail: "By grazing competitive sponges off coral heads, Hawksbills open space for young coral polyps to settle and grow." },
      { title: "Biofluorescent Shell", detail: "Scientists have documented biofluorescence on Hawksbill shells and scales under blue marine light." }
    ],
    habitatAndDistribution:
      "Fringing coral reefs across South Andaman (Wandoor Marine Park), Ritchie's Archipelago, North Andaman, and Nicobar coral lagoons; nests on secluded sandy coves.",
    behaviour: {
      feeding: "Spongivore; extracts marine sponges from narrow reef crevices using its narrow beak.",
      social: "Primarily solitary reef residents that rest beneath coral overhangs.",
      activity: "Diurnal reef foragers; females come ashore quietly at night during nesting months."
    },
    threats: [
      "Coral bleaching and reef habitat degradation.",
      "Discarded ghost nets and reef fishing gear entanglement.",
      "Illegal wildlife trade historically and coastal nesting beach disturbance."
    ],
    observationGuidelines: [
      "Keep at least 3–5 metres away underwater; never hover directly above a turtle trying to surface for air.",
      "Never touch, ride, block, or chase a sea turtle for underwater selfies.",
      "Use reef-safe sun protection and maintain neutral buoyancy so fins never strike surrounding coral."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "Moderate-High — Year-round reef resident; nesting documented mostly dry-to-early-monsoon months",
      source: "IUCN Marine Turtle Specialist Group & ANET reef records",
      months: buildMonthlyCalendar((m) => ({
        present: true,
        primaryActivity: m >= 3 && m <= 7 ? "Reef resident · Documented nesting period" : "Year-round coral reef foraging",
        activityTypes: m >= 3 && m <= 7 ? ["Resident", "Nesting"] : ["Resident"],
        advisoryNote: "Foraging turtles inhabit Andaman coral reefs throughout the year; nesting beaches remain undisclosed.",
        publicViewingNote: "Passive incidental encounters possible while diving/snorkelling responsibly on approved reef sites."
      }))
    },
    relatedConservationIds: ["demo-sea-turtle-monitoring", "demo-marine-debris-removal"],
    relatedOrganisationIds: ["anet", "reefwatch-marine", "dakshin-foundation"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 6. GREEN SEA TURTLE ===================== */
  {
    id: "green-sea-turtle",
    slug: "green-sea-turtle",
    commonName: "Green Sea Turtle",
    scientificName: "Chelonia mydas",
    alternativeNames: ["Green Turtle"],
    categories: ["Marine Life", "Reptiles"],
    distribution: "Native",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Endangered",
    assessmentSource: "IUCN Red List (Seminoff)",
    assessmentDate: "2004 (Global Endangered)",
    habitats: ["Coral reefs", "Coastal waters", "Beaches"],
    islands: ["north-andaman", "south-andaman", "ritchies-archipelago", "little-andaman", "great-nicobar"],
    observationAvailability: "Seasonal viewing opportunities",
    mediaKey: "greenTurtle",
    galleryKeys: ["greenTurtle", "coralReef"],
    cardAspect: "standard",
    shortDescription:
      "An Endangered herbivorous sea turtle that maintains healthy Andaman seagrass meadows and nests on quiet outer island shores.",
    about: [
      "Named not for the colour of its shell but for the greenish tint of its body fat derived from a seagrass-and-algae diet, the Green Sea Turtle (Chelonia mydas) is among the most widespread sea turtles foraging in Andaman & Nicobar coastal waters.",
      "Adults play a vital ecological role by cropping seagrass blades short, improving meadow productivity and supporting nursery habitats for juvenile reef fish and crustaceans.",
      "Protected under Schedule I of India's Wildlife (Protection) Act, Green Turtles nest on select undisturbed beaches across North Andaman, South Andaman outer islands, and Nicobar."
    ],
    uniqueFacts: [
      { title: "Dietary Shift", detail: "Juveniles are omnivorous in the open ocean, transitioning to a nearly pure seagrass and marine algae diet as adults." },
      { title: "Natal Homing", detail: "Females navigate across ocean basins using geomagnetic cues to nest near the beaches where they hatched." }
    ],
    habitatAndDistribution:
      "Shallow seagrass beds, lagoons, and reef margins throughout the Andaman & Nicobar Archipelago; exact nesting locations kept confidential.",
    behaviour: {
      feeding: "Grazes calmly on seagrasses and marine macroalgae during daylight hours.",
      social: "Solitary except during mating and shared grazing over productive seagrass flats.",
      activity: "Diurnal grazing; nocturnal nesting primarily across dry-season months."
    },
    threats: [
      "Seagrass loss, anchor scarring, and coastal runoff.",
      "Boat strikes in shallow coastal bays.",
      "Entanglement in discarded nets and plastic ingestion."
    ],
    observationGuidelines: [
      "Float calmly at a respectful distance of at least 4 metres; never dive down onto resting turtles.",
      "Never block a turtle's path to the water surface to breathe.",
      "Strictly avoid flash underwater photography near resting eyes."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "Moderate-High — Year-round foraging; nesting documented primarily Nov–Apr",
      source: "ANET / Forest Department coastal turtle surveys",
      months: buildMonthlyCalendar((m) => ({
        present: true,
        primaryActivity: m >= 10 || m <= 3 ? "Foraging & Seasonal Nesting Window" : "Year-round seagrass & reef foraging",
        activityTypes: m >= 10 || m <= 3 ? ["Resident", "Nesting"] : ["Resident"],
        advisoryNote: "Foraging turtles may be observed passively in approved clear coastal waters; nesting sites remain strictly protected.",
        publicViewingNote: "Responsible passive observation possible during approved reef/seagrass briefings."
      }))
    },
    relatedConservationIds: ["demo-sea-turtle-monitoring"],
    relatedOrganisationIds: ["anet", "dakshin-foundation"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 7. REEF MANTA RAY ===================== */
  {
    id: "reef-manta-ray",
    slug: "reef-manta-ray",
    commonName: "Reef Manta Ray",
    scientificName: "Mobula alfredi",
    alternativeNames: ["Coastal Manta Ray"],
    categories: ["Marine Life"],
    distribution: "Seasonal visitor",
    residencyStatus: "Seasonal visitor",
    seasonalPresence: "Seasonal visitor",
    conservationStatus: "Vulnerable",
    assessmentSource: "IUCN Red List (Marshall et al.)",
    assessmentDate: "2019",
    habitats: ["Coral reefs", "Open ocean"],
    islands: ["ritchies-archipelago", "south-andaman", "little-andaman"],
    observationAvailability: "Seasonal viewing opportunities",
    mediaKey: "mantaRay",
    galleryKeys: ["mantaRay", "coralReef"],
    cardAspect: "standard",
    shortDescription:
      "Graceful filter-feeding rays with wingspans over three metres visiting Andaman reef cleaning stations and plankton-rich currents.",
    about: [
      "Gliding effortlessly through plankton-rich currents along Andaman reef walls and offshore pinnacles, the Reef Manta Ray (Mobula alfredi) possesses one of the largest brain-to-body-size ratios of any fish.",
      "Mantas visit specific coral cleaning stations where cleaner wrasses remove parasites, and congregate where upwellings concentrate zooplankton. Every individual carries a unique pattern of ventral belly spots, enabling non-invasive photo-identification by researchers.",
      "Because mantas produce only a single pup every two to five years, their populations recover slowly and depend heavily on responsible, non-intrusive marine etiquette."
    ],
    uniqueFacts: [
      { title: "Unique Belly Fingerprints", detail: "Ventral spot patterns remain unchanged throughout a manta's life, allowing researchers to track individuals non-invasively." },
      { title: "Gentle Filter Feeders", detail: "Unfurl cephalic fins to funnel microscopic zooplankton through specialised gill plates—completely harmless to humans." }
    ],
    habitatAndDistribution:
      "Outer coral reef slopes, submerged seamounts, and current-swept channels around Ritchie's Archipelago, South Andaman, and offshore reefs.",
    behaviour: {
      feeding: "Filter-feeds on zooplankton along current lines and lunar tidal upwellings.",
      social: "Usually solitary or in loose feeding/cleaning aggregations.",
      activity: "Encounters are seasonal and highly dependent on plankton blooms and current clarity."
    },
    threats: [
      "Targeted gill-plate fisheries in regional waters and accidental bycatch.",
      "Entanglement in drifting monofilament lines and ghost nets.",
      "Disturbance at reef cleaning stations by crowding divers."
    ],
    observationGuidelines: [
      "Remain stationary to the side of cleaning stations; never swim directly over or chase a manta ray.",
      "Never touch a manta—human contact removes its protective mucus layer.",
      "Keep bubbles and flash strobe photography restrained so the ray does not abandon cleaning behaviour."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "Moderate — Documented primarily during dry-season nutrient upwellings (Dec–Apr)",
      source: "Regional Indian Ocean Mobulid research & Andaman dive-ecologist logs",
      months: buildMonthlyCalendar((m) => {
        const peak = m === 11 || m <= 3;
        return {
          present: peak || m === 10 || m === 4,
          primaryActivity: peak ? "Documented seasonal reef sightings" : "Infrequent / Monsoon offshore dispersal",
          activityTypes: peak ? ["Seasonal Presence", "Responsible Viewing"] : [],
          advisoryNote: "Sightings are completely natural and unpredictable; plankton availability drives presence.",
          publicViewingNote: peak ? "Passive observation possible on approved dive/reef excursions following strict manta etiquette." : "Monsoon sea states limit reef access."
        };
      })
    },
    relatedConservationIds: ["demo-marine-debris-removal", "demo-marine-rescue-support"],
    relatedOrganisationIds: ["reefwatch-marine", "wildlife-trust-india"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 8. HUMPHEAD WRASSE ===================== */
  {
    id: "humphead-wrasse",
    slug: "humphead-wrasse",
    commonName: "Humphead Wrasse",
    scientificName: "Cheilinus undulatus",
    alternativeNames: ["Napoleon Wrasse", "Maori Wrasse"],
    categories: ["Marine Life"],
    distribution: "Native",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Endangered",
    assessmentSource: "IUCN Red List (Russell)",
    assessmentDate: "2004 (Endangered globally)",
    habitats: ["Coral reefs"],
    islands: ["ritchies-archipelago", "south-andaman", "north-andaman", "nancowry"],
    observationAvailability: "Responsible observation opportunities available",
    mediaKey: "humpheadWrasse",
    galleryKeys: ["humpheadWrasse", "coralReef"],
    cardAspect: "standard",
    shortDescription:
      "An Endangered giant reef fish that helps keep Andaman coral reefs healthy by preying on coral-eating Crown-of-Thorns starfish.",
    about: [
      "Growing over 1.5 metres in length with intricate turquoise labyrinthine markings and a pronounced forehead hump in mature adults, the Humphead Wrasse (Cheilinus undulatus) is one of the largest coral reef fishes in the Andaman & Nicobar Islands.",
      "It is one of the very few predators capable of consuming toxic Crown-of-Thorns starfish and hard-shelled invertebrates, serving as a natural reef protector against coral outbreaks.",
      "Slow-growing and long-lived (over 30 years), Humphead Wrasse are protected globally under CITES Appendix II and depend on healthy undisturbed reef drop-offs."
    ],
    uniqueFacts: [
      { title: "Crown-of-Thorns Predator", detail: "Helps prevent coral-devouring starfish outbreaks on intact reef slopes." },
      { title: "Protogynous Hermaphrodite", detail: "Individuals mature first as females, with select larger adults transitioning into dominant males later in life." }
    ],
    habitatAndDistribution:
      "Steep outer coral reef slopes, drop-offs, and protected lagoon channels across Ritchie's Archipelago, South Andaman, and North Andaman.",
    behaviour: {
      feeding: "Diurnal predator of molluscs, crustaceans, sea urchins, and Crown-of-Thorns starfish.",
      social: "Generally solitary patrolling wide reef home ranges; rests inside reef caves at night.",
      activity: "Active by day along outer coral ledges."
    },
    threats: [
      "Overfishing and illegal live-reef food fish trade regionally.",
      "Coral reef loss from thermal bleaching and physical damage."
    ],
    observationGuidelines: [
      "Never feed reef fish—feeding alters natural hunting behaviour and causes aggression.",
      "Observe calmly from open water beside the reef slope without cornering fish inside caves."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "High — Year-round coral reef resident",
      source: "IUCN Grouper & Wrasse Specialist Group / ReefWatch reef surveys",
      months: buildMonthlyCalendar((m) => ({
        present: true,
        primaryActivity: m >= 10 || m <= 4 ? "Resident · Clear reef visibility period" : "Resident · Monsoon swell",
        activityTypes: ["Resident"],
        advisoryNote: "Sedentary reef residents present year-round on healthy outer coral reefs.",
        publicViewingNote: m >= 10 || m <= 4 ? "Calm conditions allow non-intrusive reef observation with certified eco-guides." : "Monsoon marine conditions restrict access."
      }))
    },
    relatedConservationIds: ["demo-marine-debris-removal", "demo-island-biodiversity-monitoring"],
    relatedOrganisationIds: ["reefwatch-marine", "dakshin-foundation"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 9. ANDAMAN WILD PIG ===================== */
  {
    id: "andaman-wild-pig",
    slug: "andaman-wild-pig",
    commonName: "Andaman Wild Pig",
    scientificName: "Sus scrofa andamanensis",
    alternativeNames: ["Andaman Wild Boar"],
    categories: ["Mammals"],
    distribution: "Andaman endemic",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Least Concern",
    assessmentSource: "IUCN Red List (species level Sus scrofa: LC); ZSI recognises Sus scrofa andamanensis as a distinct insular Andaman subspecies",
    assessmentDate: "2019 (Species level); Protected locally under Wildlife (Protection) Act",
    habitats: ["Tropical forests", "Mangroves", "Beaches"],
    islands: ["north-andaman", "middle-andaman", "south-andaman", "little-andaman"],
    observationAvailability: "Restricted observation",
    mediaKey: "andamanWildPig",
    galleryKeys: ["andamanWildPig"],
    cardAspect: "standard",
    shortDescription:
      "A compact, dark-bristled endemic island wild pig adapted to Andaman rainforests and coastal edges, vital to island forest soil ecology.",
    about: [
      "Smaller and stockier than mainland wild boars, the Andaman Wild Pig (Sus scrofa andamanensis) is a distinctive endemic subspecies that evolved in isolation across the Andaman island chain. Its rooting behaviour turns over forest leaf litter, aerates soil, and influences tropical seed germination.",
      "Deeply embedded in both the island forest food web and the traditional ecological history of the islands, Andaman Wild Pigs move quietly between evergreen forests, coastal bamboo thickets, and mangrove margins.",
      "Habitat fragmentation near settlements and illegal snaring pose serious pressures on island populations, making forest corridor protection vital."
    ],
    uniqueFacts: [
      { title: "Island Dwarfism", detail: "Noticeably smaller and shorter-legged than mainland Indian wild boar—a classic example of insular island evolution." },
      { title: "Forest Soil Engineers", detail: "Rooting for tubers and fallen fruit turns tropical topsoil and aids nutrient turnover." }
    ],
    habitatAndDistribution:
      "Tropical evergreen, semi-evergreen, and littoral forests across North, Middle, South, and Little Andaman.",
    behaviour: {
      feeding: "Omnivorous; roots for wild tubers, fallen rainforest fruits, roots, and soil invertebrates.",
      social: "Moves in small family sounders (females and piglets) or solitary adult boars.",
      activity: "Primarily crepuscular and nocturnal; shy and quick to retreat into dense cover."
    },
    threats: [
      "Habitat fragmentation and road traffic along forest corridors.",
      "Illegal poaching and wire snares."
    ],
    observationGuidelines: [
      "Never feed wild pigs or leave food waste near forest trails or beaches.",
      "Keep a wide calm distance, especially if piglets are present; never corner or pursue wildlife off marked trails."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "Moderate — Year-round resident; exact seasonal breeding peaks vary with fruiting cycles",
      source: "Zoological Survey of India (ZSI) Mammalian Fauna of Andaman & Nicobar",
      months: buildMonthlyCalendar(() => ({
        present: true,
        primaryActivity: "Year-round forest resident",
        activityTypes: ["Resident"],
        advisoryNote: "Present across forested Andaman islands year-round; naturally elusive.",
        publicViewingNote: "Occasionally glimpsed quietly along approved dawn/dusk forest edges; never guaranteed."
      }))
    },
    relatedConservationIds: ["demo-island-biodiversity-monitoring"],
    relatedOrganisationIds: ["anet"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 10. NICOBAR LONG-TAILED MACAQUE ===================== */
  {
    id: "nicobar-long-tailed-macaque",
    slug: "nicobar-long-tailed-macaque",
    commonName: "Nicobar Long-tailed Macaque",
    scientificName: "Macaca fascicularis umbrosus",
    alternativeNames: ["Nicobar Crab-eating Macaque"],
    categories: ["Mammals"],
    distribution: "Nicobar endemic",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Endangered",
    assessmentSource: "IUCN Red List (Hansen et al., 2022 species Endangered; umbrosus subspecies Vulnerable)",
    assessmentDate: "2022",
    habitats: ["Tropical forests", "Mangroves", "Beaches"],
    islands: ["great-nicobar", "nancowry"],
    observationAvailability: "No approved public viewing opportunity",
    mediaKey: "nicobarMacaque",
    galleryKeys: ["nicobarMacaque"],
    cardAspect: "featured",
    shortDescription:
      "A rare endemic primate restricted solely to three southern Nicobar islands—Great Nicobar, Little Nicobar, and Katchal.",
    about: [
      "Found nowhere else on Earth outside Great Nicobar, Little Nicobar, and Katchal Island, the Nicobar Long-tailed Macaque (Macaca fascicularis umbrosus) is India's only long-tailed macaque subspecies. Its tail often exceeds the length of its head and body combined.",
      "Troops forage across coastal pandanus forests, tidal mangroves, and inland tropical rainforest canopies, eating wild fruits, flowers, insects, and coastal crabs. The 2004 Indian Ocean tsunami destroyed large tracts of its coastal habitat, prompting sustained population research by Indian primatologists.",
      "Because its range lies within protected Nicobar tribal and biosphere reserves, public wildlife tourism is not permitted—protecting both indigenous communities and this fragile primate."
    ],
    uniqueFacts: [
      { title: "Three-Island Range", detail: "Restricted globally to just Great Nicobar, Little Nicobar, and Katchal Island in the southern Nicobar group." },
      { title: "Coastal Foragers", detail: "Skilled swimmers that forage for wild Pandanus fruit and intertidal crustaceans along mangrove margins." }
    ],
    habitatAndDistribution:
      "Restricted strictly to Great Nicobar, Little Nicobar, and Katchal Island (southern Nicobar archipelago). Protected tribal & biosphere reserve territory.",
    behaviour: {
      feeding: "Omnivorous frugivore feeding on wild Pandanus, Ficus figs, leaves, insects, and coastal invertebrates.",
      social: "Multi-male, multi-female forest troops with strong social grooming hierarchies.",
      activity: "Diurnal, moving between coastal forests and canopy sleeping trees."
    },
    threats: [
      "Habitat loss and coastal forest conversion.",
      "Human-wildlife conflict around agricultural clearings and road mortality.",
      "Vulnerability to extreme coastal storms and tsunamis."
    ],
    observationGuidelines: [
      "No approved public tourist viewing exists; Nicobar tribal reserve entry is restricted by law.",
      "Learn about and support verified conservation research rather than seeking access to restricted island habitats."
    ],
    seasonalCalendar: {
      available: false,
      confidence: "Seasonal viewing unavailable — Protected non-public habitat",
      source: "IUCN Red List / Salim Ali Centre for Ornithology and Natural History (SACON) research",
      months: []
    },
    relatedConservationIds: ["demo-island-biodiversity-monitoring"],
    relatedOrganisationIds: ["anet", "wildlife-trust-india"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 11. NICOBAR TREESHREW ===================== */
  {
    id: "nicobar-treeshrew",
    slug: "nicobar-treeshrew",
    commonName: "Nicobar Treeshrew",
    scientificName: "Tupaia nicobarica",
    alternativeNames: ["Nicobar Island Treeshrew"],
    categories: ["Mammals"],
    distribution: "Nicobar endemic",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Endangered",
    assessmentSource: "IUCN Red List (Laginha Pinto Correia)",
    assessmentDate: "2016",
    habitats: ["Tropical forests"],
    islands: ["great-nicobar"],
    observationAvailability: "No approved public viewing opportunity",
    mediaKey: "nicobarTreeshrew",
    galleryKeys: ["nicobarTreeshrew"],
    cardAspect: "standard",
    shortDescription:
      "An Endangered, agile, arboreal mammal endemic exclusively to the undisturbed rainforest canopies of Great and Little Nicobar.",
    about: [
      "The Nicobar Treeshrew (Tupaia nicobarica) is a small, diurnal, squirrel-like mammal belonging to the order Scandentia—not a true shrew or rodent, but a distant evolutionary relative of primates. It occurs solely on Great Nicobar and Little Nicobar islands.",
      "Unlike many mainland treeshrews that forage on the forest floor, the Nicobar Treeshrew is remarkably arboreal, darting swiftly along rainforest lianas and canopy branches in search of insects and small forest fruits.",
      "Its extremely narrow island range makes intact primary lowland rainforest on Great Nicobar essential for its long-term survival."
    ],
    uniqueFacts: [
      { title: "Strictly Insular Endemic", detail: "Found only on two islands—Great Nicobar and Little Nicobar—within an area of less than 1,100 sq km." },
      { title: "Canopy Specialist", detail: "More arboreal than most Asian treeshrews, relying on unbroken rainforest canopy connectivity." }
    ],
    habitatAndDistribution:
      "Primary tropical evergreen rainforests of Great Nicobar and Little Nicobar (UNESCO Biosphere Reserve).",
    behaviour: {
      feeding: "Feeds primarily on forest arthropods, insects, and seasonal wild fruits.",
      social: "Solitary or loose territorial pairs.",
      activity: "Active by day in shaded mid-to-upper rainforest strata."
    },
    threats: [
      "Clearing or fragmentation of primary lowland Nicobar rainforests.",
      "Extremely small global geographic range."
    ],
    observationGuidelines: [
      "No approved public wildlife viewing opportunity; Great Nicobar interior habitats are protected biosphere & tribal zones."
    ],
    seasonalCalendar: {
      available: false,
      confidence: "Detailed seasonal breeding calendar currently unavailable in published literature",
      source: "IUCN Red List & ZSI",
      months: []
    },
    relatedConservationIds: ["demo-island-biodiversity-monitoring"],
    relatedOrganisationIds: ["anet"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 12. ANDAMAN HORSESHOE BAT ===================== */
  {
    id: "andaman-horseshoe-bat",
    slug: "andaman-horseshoe-bat",
    commonName: "Andaman Horseshoe Bat",
    scientificName: "Rhinolophus cognatus",
    alternativeNames: ["Andaman Leaf-nosed Horseshoe Bat"],
    categories: ["Mammals"],
    distribution: "Andaman endemic",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Endangered",
    assessmentSource: "IUCN Red List (Chakravarty, Aul & Srinivasulu)",
    assessmentDate: "2020",
    habitats: ["Tropical forests", "Mangroves"],
    islands: ["north-andaman", "middle-andaman", "baratang", "south-andaman"],
    observationAvailability: "Restricted observation",
    mediaKey: "andamanHorseshoeBat",
    galleryKeys: ["andamanHorseshoeBat"],
    cardAspect: "standard",
    shortDescription:
      "An Endangered endemic insectivorous bat roosting in Andaman limestone caves and hollow rainforest trees, playing a crucial role in nocturnal insect control.",
    about: [
      "Endemic exclusively to the Andaman Islands, the Andaman Horseshoe Bat (Rhinolophus cognatus) is named for the intricate horseshoe-shaped noseleaf that focuses its ultrasonic echolocation calls through dense tropical foliage.",
      "It roosts inside humid limestone caves—such as those hidden within Baratang and North Andaman—as well as tree hollows in primary rainforest, emerging after dusk to hunt moths and forest insects.",
      "Because roosting bats are extremely sensitive to noise, torch beams, and human disturbance inside caves, conservation guidelines strictly prohibit flash photography or loud voices near any cave roost."
    ],
    uniqueFacts: [
      { title: "Ultrasonic Precision", detail: "Uses constant-frequency echolocation beams focused via its horseshoe noseleaf to detect fluttering insects in dense rainforest." },
      { title: "Cave Roost Fidelity", detail: "Colonies depend on stable microclimates inside undisturbed limestone caverns; repeated tourist disturbance can cause roost abandonment." }
    ],
    habitatAndDistribution:
      "Limestone caverns, mangrove-fringed forests, and tropical evergreen canopies across North, Middle, Baratang, and South Andaman.",
    behaviour: {
      feeding: "Nocturnal insectivore hunting forest moths, beetles, and flies.",
      social: "Roosts in small to moderate colonies inside dark, quiet caves and forest hollows.",
      activity: "Strictly nocturnal; rests undisturbed during daylight hours."
    },
    threats: [
      "Disturbance of cave roosts by unregulated tourism, noise, and torchlight.",
      "Deforestation and loss of primary forest foraging corridors."
    ],
    observationGuidelines: [
      "Never shine flashlights or camera flashes at roosting bats inside limestone caves.",
      "Maintain complete silence near cave entrances and never enter non-designated caverns."
    ],
    seasonalCalendar: {
      available: false,
      confidence: "Seasonal breeding data currently incomplete — Year-round resident",
      source: "IUCN Red List (2020) & Indian Chiroptera field studies",
      months: []
    },
    relatedConservationIds: ["demo-island-biodiversity-monitoring"],
    relatedOrganisationIds: ["anet"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 13. SALTWATER CROCODILE ===================== */
  {
    id: "saltwater-crocodile",
    slug: "saltwater-crocodile",
    commonName: "Saltwater Crocodile",
    scientificName: "Crocodylus porosus",
    alternativeNames: ["Estuarine Crocodile"],
    categories: ["Reptiles", "Marine Life"],
    distribution: "Native",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Least Concern",
    assessmentSource: "IUCN Red List (Webb et al.) & Andaman Forest Department / MCBT",
    assessmentDate: "2021 (Global LC; Schedule I protected in India)",
    habitats: ["Mangroves", "Coastal waters", "Freshwater habitats"],
    islands: ["north-andaman", "middle-andaman", "baratang", "south-andaman", "little-andaman", "great-nicobar"],
    observationAvailability: "Restricted observation",
    mediaKey: "saltwaterCrocodile",
    galleryKeys: ["saltwaterCrocodile", "mangroves"],
    cardAspect: "standard",
    shortDescription:
      "The apex predator of Andaman & Nicobar mangrove creeks and estuaries—essential to wetland health and commanding absolute safety respect.",
    about: [
      "The Saltwater Crocodile (Crocodylus porosus) is Earth's largest living reptile and a keystone apex predator across the tidal mangrove creeks, estuaries, and coastal lagoons of the Andaman & Nicobar Islands.",
      "Following near-extirpation in the mid-20th century, strict legal protection under India's Wildlife (Protection) Act enabled Andaman crocodile populations to recover—a conservation success that also makes responsible human-crocodile coexistence essential.",
      "Females construct mound nests of mangrove vegetation during the wet monsoon months and guard their eggs fiercely. Respecting warning signage and staying strictly out of mangrove creeks keeps both visitors and crocodiles safe."
    ],
    uniqueFacts: [
      { title: "Salt-Gland Voyagers", detail: "Specialised lingual salt glands allow Saltwater Crocodiles to traverse open ocean channels between islands." },
      { title: "Devoted Nest Guardians", detail: "Females guard vegetation mound nests for roughly 80–90 days and gently carry newly hatched young to water in their jaws." }
    ],
    habitatAndDistribution:
      "Tidal mangrove creeks, estuaries, freshwater marshes, and coastal channels throughout North, Middle, Baratang, South, and Little Andaman as well as Great Nicobar.",
    behaviour: {
      feeding: "Apex ambush predator feeding on fish, crabs, mudskippers, birds, and medium-sized vertebrates.",
      social: "Solitary and strongly territorial, especially adult males and nesting females.",
      activity: "Basks quietly on tidal mudbanks during low tide; actively hunts around dusk and high-tide transitions."
    },
    threats: [
      "Mangrove clearance and encroachment into estuarine nesting marshes.",
      "Human-crocodile conflict driven by unsafe swimming or fishing in mangrove waters."
    ],
    observationGuidelines: [
      "NEVER swim, wade, or stand at the water's edge in mangrove creeks, estuaries, or beaches with crocodile advisories.",
      "Observe exclusively from authorised closed-hull vessels or elevated official boardwalks at a wide safe distance.",
      "Never discard fish scraps or food near water edges; obey all Forest Department advisories immediately."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "High — Year-round resident; monsoon nesting documented by MCBT & Forest Dept.",
      source: "Madras Crocodile Bank Trust (MCBT) / ANET Crocodile Ecology Reports",
      months: buildMonthlyCalendar((m) => {
        const nesting = m >= 4 && m <= 8;
        return {
          present: true,
          primaryActivity: nesting ? "Monsoon Nesting & Guarding Period" : "Dry-Season Estuarine Basking & Territory",
          activityTypes: nesting ? ["Resident", "Nesting"] : ["Resident"],
          advisoryNote: nesting ? "Females build and fiercely defend vegetation nests near mangrove creeks—heightened vigilance required." : "Frequently basks along calm tidal mangrove mudbanks; maintain full vessel safety distance.",
          publicViewingNote: "Restricted to authorised boat channels only; zero water entry permitted."
        };
      })
    },
    relatedConservationIds: ["demo-mangrove-restoration", "demo-island-biodiversity-monitoring"],
    relatedOrganisationIds: ["mcbt", "anet"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 14. ANDAMAN WATER MONITOR ===================== */
  {
    id: "andaman-water-monitor",
    slug: "andaman-water-monitor",
    commonName: "Andaman Water Monitor",
    scientificName: "Varanus salvator andamanensis",
    alternativeNames: ["Andaman Water Monitor Lizard"],
    categories: ["Reptiles"],
    distribution: "Andaman endemic",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Least Concern",
    assessmentSource: "IUCN Red List (species Varanus salvator LC); distinct Andaman endemic subspecies (ZSI)",
    assessmentDate: "2021 (Species level; Schedule I protected in India)",
    habitats: ["Mangroves", "Tropical forests", "Beaches", "Freshwater habitats"],
    islands: ["north-andaman", "middle-andaman", "baratang", "south-andaman", "ritchies-archipelago", "little-andaman"],
    observationAvailability: "Responsible observation opportunities available",
    mediaKey: "waterMonitor",
    galleryKeys: ["waterMonitor", "mangroves"],
    cardAspect: "standard",
    shortDescription:
      "A sleek dark-scaled endemic monitor lizard patrolling Andaman beaches, mangroves, and streams as one of the islands' vital natural scavengers.",
    about: [
      "Unlike the boldly banded Asian water monitors of mainland Asia, the endemic Andaman Water Monitor (Varanus salvator andamanensis) wears a distinctive dark slate-black coat dusted with subtle pale speckles.",
      "Equally adept at swimming tidal creeks, climbing forest trunks, and striding across coastal sands, it acts as a crucial ecological cleanup crew—consuming carrion, crabs, fish, and insects.",
      "Protected under Schedule I of India's Wildlife (Protection) Act, water monitors are shy around humans when respected and given unblocked passage."
    ],
    uniqueFacts: [
      { title: "Forked-Tongue Navigators", detail: "Flicks its deeply forked tongue to sample airborne chemical trails, detecting food from hundreds of metres away." },
      { title: "Strong Swimmers", detail: "Flattens its long muscular tail laterally like a rudder to glide swiftly through mangrove creeks and coastal bays." }
    ],
    habitatAndDistribution:
      "Widespread across coastal mangroves, forest streams, littoral woodlands, and beaches of the Andaman Islands.",
    behaviour: {
      feeding: "Opportunistic carnivore and scavenger feeding on crabs, fish, amphibians, and carrion.",
      social: "Solitary and diurnal.",
      activity: "Most active mid-morning through afternoon along sunlit stream banks and coastal edges."
    },
    threats: [
      "Road collisions along coastal highways.",
      "Illegal trapping and dogs attacking juveniles near settlements."
    ],
    observationGuidelines: [
      "Give monitor lizards at least 8–10 metres of open space and never block their retreat into vegetation or water.",
      "Never feed them or attempt to provoke defensive tail-whipping for photographs."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "High — Year-round diurnal resident",
      source: "Zoological Survey of India & MCBT Herpetology Records",
      months: buildMonthlyCalendar(() => ({
        present: true,
        primaryActivity: "Year-round coastal & mangrove resident",
        activityTypes: ["Resident"],
        advisoryNote: "Active year-round during warm daylight hours along forest margins and tidal creeks.",
        publicViewingNote: "Responsible distant sightings often occur naturally along guided mangrove boardwalks and trails."
      }))
    },
    relatedConservationIds: ["demo-mangrove-restoration"],
    relatedOrganisationIds: ["mcbt", "anet"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 15. ANDAMAN DAY GECKO ===================== */
  {
    id: "andaman-day-gecko",
    slug: "andaman-day-gecko",
    commonName: "Andaman Day Gecko",
    scientificName: "Phelsuma andamanensis",
    alternativeNames: ["Andaman Emerald Day Gecko"],
    categories: ["Reptiles"],
    distribution: "Andaman endemic",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Least Concern",
    assessmentSource: "IUCN Red List (Srinivasulu & Srinivasulu)",
    assessmentDate: "2013",
    habitats: ["Tropical forests", "Coastal waters"],
    islands: ["south-andaman", "middle-andaman", "north-andaman", "ritchies-archipelago", "little-andaman"],
    observationAvailability: "Responsible observation opportunities available",
    mediaKey: "andamanDayGecko",
    galleryKeys: ["andamanDayGecko"],
    cardAspect: "standard",
    shortDescription:
      "A jewel-bright emerald diurnal gecko endemic to the Andaman Islands—the only member of the Madagascan-Oceanic genus Phelsuma found in Asia.",
    about: [
      "Glowing vivid emerald green accented with bright vermilion-red markings along its back and flanks, the Andaman Day Gecko (Phelsuma andamanensis) is a biogeographical marvel. Almost every other species in the genus Phelsuma lives thousands of kilometres away in Madagascar and the western Indian Ocean.",
      "Unlike nocturnal house geckos, the Andaman Day Gecko thrives in warm tropical sunlight, darting up coconut palms, Pandanus leaves, and rainforest trunks to sip flower nectar and snap up tiny insects.",
      "Its survival highlights the extraordinary evolutionary isolation of the Andaman archipelago."
    ],
    uniqueFacts: [
      { title: "Biogeographical Mystery", detail: "The sole Asian representative of the genus Phelsuma, thought to have arrived via ancient oceanic rafting across the Indian Ocean." },
      { title: "Pollinator & Insect Hunter", detail: "Laps sweet nectar from palm blossoms alongside hunting small flies and ants, assisting coastal plant pollination." }
    ],
    habitatAndDistribution:
      "Endemic to the Andaman Islands; inhabits sunlit coastal palm groves, littoral woodlands, and forest canopy edges.",
    behaviour: {
      feeding: "Feeds on small insects, spiders, and floral nectar.",
      social: "Territorial diurnal lizards communicating with subtle head bobs and colour brightness.",
      activity: "Active throughout daylight hours, retreating into palm fronds at dusk."
    },
    threats: [
      "Pesticide use in coastal orchards and habitat loss.",
      "Potential illegal exotic pet trade pressure."
    ],
    observationGuidelines: [
      "Observe quietly from 1–2 metres with zoom lenses; never attempt to catch, handle, or shake branches.",
      "Avoid flash photography at close range."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "High — Year-round diurnal resident",
      source: "IUCN Red List / ANET Herpetological Guides",
      months: buildMonthlyCalendar(() => ({
        present: true,
        primaryActivity: "Year-round diurnal canopy & palm resident",
        activityTypes: ["Resident"],
        advisoryNote: "Active during sunny daytime hours throughout the year.",
        publicViewingNote: "Readily observed respectfully along guided nature walks and coastal palm trails."
      }))
    },
    relatedConservationIds: ["demo-island-biodiversity-monitoring"],
    relatedOrganisationIds: ["mcbt", "anet"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 16. NICOBAR MEGAPODE ===================== */
  {
    id: "nicobar-megapode",
    slug: "nicobar-megapode",
    commonName: "Nicobar Megapode",
    scientificName: "Megapodius nicobariensis",
    alternativeNames: ["Nicobar Scrubfowl"],
    categories: ["Birds"],
    distribution: "Nicobar endemic",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Vulnerable",
    assessmentSource: "IUCN Red List (BirdLife International)",
    assessmentDate: "2021",
    habitats: ["Tropical forests", "Beaches"],
    islands: ["great-nicobar", "nancowry"],
    observationAvailability: "No approved public viewing opportunity",
    mediaKey: "nicobarMegapode",
    galleryKeys: ["nicobarMegapode"],
    cardAspect: "featured",
    shortDescription:
      "A remarkable Vulnerable mound-building bird endemic to the Nicobar Islands that incubates its eggs inside giant composting mounds of forest sand and leaves.",
    about: [
      "The Nicobar Megapode (Megapodius nicobariensis) is one of India's most extraordinary endemic birds. Rather than sitting on eggs with body heat, pairs rake together towering communal incubation mounds—sometimes over two metres high and several metres wide—out of coastal sand, rotting leaves, and forest humus.",
      "Microbial decomposition and solar warmth gently regulate the temperature inside the mound. Astonishingly, chicks hatch fully feathered, dig themselves out of the mound, and can run and flutter independently on their very first day of life.",
      "Because the species nests predominantly within narrow coastal littoral forest belts within a few hundred metres of the shore, the 2004 tsunami wiped out much of its nesting habitat. Subsequent monitoring by SACON and ornithologists documented gradual recovery where coastal forests remained undisturbed."
    ],
    uniqueFacts: [
      { title: "Natural Compost Incubators", detail: "Pairs continually monitor mound temperature with their sensitive bills, adding or scraping away organic mulch to maintain ~32–35°C." },
      { title: "Super-Precocial Chicks", detail: "Hatchlings emerge independently from deep inside the mound with flight feathers already developed—requiring zero parental feeding." },
      { title: "Littoral Forest Specialist", detail: "Almost all active nesting mounds lie within narrow strips of intact coastal woodland just inland of beaches." }
    ],
    habitatAndDistribution:
      "Endemic exclusively to the Nicobar archipelago (including Great Nicobar, Little Nicobar, and Nancowry group islands). Restricted protected tribal & biosphere territory.",
    behaviour: {
      feeding: "Scratches coastal forest leaf litter for fallen seeds, snails, insects, and small reptiles.",
      social: "Monogamous pairs defend nesting mounds and duet with loud resonant calls at dawn and dusk.",
      activity: "Active on the forest floor from early morning through dusk.",
      reproduction: "Mound construction and egg-laying peak primarily during the drier months (Feb–May), though activity can span longer periods."
    },
    threats: [
      "Loss or conversion of narrow coastal littoral forests.",
      "Coastal storm surges, sea-level rise, and historical tsunami impacts.",
      "Predation by feral dogs and cats near settlements."
    ],
    observationGuidelines: [
      "No approved public visitor viewing opportunity—Nicobar habitats are legally protected tribal reserves and biosphere zones.",
      "Never approach or disturb active incubation mounds where scientific access is permitted."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "Moderate — Year-round resident; peak mound-tending documented mostly Feb–May",
      source: "BirdLife International / SACON Nicobar Megapode Monitoring Studies",
      months: buildMonthlyCalendar((m) => {
        const breeding = m >= 1 && m <= 4;
        return {
          present: true,
          primaryActivity: breeding ? "Resident · Peak Mound-Building & Incubation" : "Year-round littoral forest resident",
          activityTypes: breeding ? ["Resident", "Breeding"] : ["Resident"],
          advisoryNote: "Historical scientific monitoring shows heightened mound tending in dry coastal months.",
          publicViewingNote: "Not open to public wildlife tourism; protected Nicobar reserve."
        };
      })
    },
    relatedConservationIds: ["demo-island-biodiversity-monitoring"],
    relatedOrganisationIds: ["bnhs", "anet"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 17. NARCONDAM HORNBILL ===================== */
  {
    id: "narcondam-hornbill",
    slug: "narcondam-hornbill",
    commonName: "Narcondam Hornbill",
    scientificName: "Rhyticeros narcondami",
    alternativeNames: ["Narcondam Island Hornbill"],
    categories: ["Birds"],
    distribution: "Andaman endemic",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Vulnerable",
    assessmentSource: "IUCN Red List (BirdLife International)",
    assessmentDate: "2020 (Vulnerable — single-island global range ~6.8 sq km)",
    habitats: ["Tropical forests"],
    islands: ["narcondam"],
    observationAvailability: "No approved public viewing opportunity",
    mediaKey: "narcondamHornbill",
    galleryKeys: ["narcondamHornbill"],
    cardAspect: "portrait",
    shortDescription:
      "One of the world's most range-restricted birds—the entire global population lives solely on tiny 6.8 sq km volcanic Narcondam Island.",
    about: [
      "With its blazing rufous-orange head (in males), glossy black wings, pale white tail, and ribbed ivory bill, the Narcondam Hornbill (Rhyticeros narcondami) has one of the smallest natural distributions of any hornbill on Earth. Its entire global population—estimated at a few hundred individuals—exists exclusively on remote volcanic Narcondam Island.",
      "As large forest frugivores, these hornbills act as vital seed dispersers for giant island fig and tropical canopy trees, literally regenerating the forest that shelters them.",
      "Because a single cyclone, invasive species introduction, or habitat disturbance could threaten the entire species, Narcondam Island Wildlife Sanctuary remains strictly closed to tourism—an inspiring example of wildlife coming unconditionally first."
    ],
    uniqueFacts: [
      { title: "One Tiny Volcano", detail: "The entire species lives on a single 6.8 square kilometre volcanic island rising out of the Andaman Sea." },
      { title: "Sealed Tree-Cavity Nests", detail: "During nesting, the female seals herself inside a tall rainforest tree hollow while the male delivers regurgitated wild figs through a narrow slit." }
    ],
    habitatAndDistribution:
      "Strictly endemic to Narcondam Island Wildlife Sanctuary, east of North Andaman. Zero public tourism access permitted.",
    behaviour: {
      feeding: "Primarily frugivorous (wild figs and rainforest canopy fruits), supplemented by insects and small reptiles.",
      social: "Seen in pairs or small noisy flocks flying between fruiting fig trees.",
      reproduction: "Cavity-nester breeding mainly from February to May in large mature rainforest trees."
    },
    threats: [
      "Extreme vulnerability due to single-island geographic range.",
      "Risk of invasive species, cyclones, or infrastructure encroachment on Narcondam Island."
    ],
    observationGuidelines: [
      "Narcondam Island is a strictly protected wildlife sanctuary closed to public tourism.",
      "Respecting its protected status and supporting avian conservation research is the most meaningful way to protect this species."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "High — Based on BNHS / WII / NCF Narcondam ecological surveys",
      source: "BirdLife International / BNHS & Wildlife Institute of India surveys",
      months: buildMonthlyCalendar((m) => {
        const breeding = m >= 1 && m <= 4;
        return {
          present: true,
          primaryActivity: breeding ? "Resident · Cavity Nesting Season" : "Year-round single-island resident",
          activityTypes: breeding ? ["Resident", "Breeding"] : ["Resident"],
          advisoryNote: "Breeding pairs occupy tall canopy tree cavities between February and May.",
          publicViewingNote: "Permanently closed to public visitation for species protection."
        };
      })
    },
    relatedConservationIds: ["demo-island-biodiversity-monitoring"],
    relatedOrganisationIds: ["bnhs"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 18. ANDAMAN WOODPECKER ===================== */
  {
    id: "andaman-woodpecker",
    slug: "andaman-woodpecker",
    commonName: "Andaman Woodpecker",
    scientificName: "Dryocopus hodgei",
    alternativeNames: ["Andaman Black Woodpecker"],
    categories: ["Birds"],
    distribution: "Andaman endemic",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Vulnerable",
    assessmentSource: "IUCN Red List (BirdLife International)",
    assessmentDate: "2017",
    habitats: ["Tropical forests"],
    islands: ["north-andaman", "middle-andaman", "baratang", "south-andaman", "ritchies-archipelago"],
    observationAvailability: "Responsible observation opportunities available",
    mediaKey: "andamanWoodpecker",
    galleryKeys: ["andamanWoodpecker", "tropicalForest"],
    cardAspect: "standard",
    shortDescription:
      "A striking matte-black endemic woodpecker crowned with crimson, excavating nest cavities in tall old-growth Andaman rainforest trees.",
    about: [
      "Unmistakable in its charcoal-black plumage and vivid crimson crest, the Andaman Woodpecker (Dryocopus hodgei) is an endemic keystone species of mature evergreen and semi-evergreen forests across the Andaman Islands.",
      "By chiselling spacious nesting cavities into tall aging rainforest trunks, these woodpeckers unintentionally create essential homes for secondary cavity-nesters such as endemic Andaman owls, parakeets, and forest mynas.",
      "Listed as Vulnerable due to historical logging of large old-growth trees, it can be responsibly observed with binoculars along approved quiet rainforest trails in South Andaman such as Mount Manipur and Chidiya Tapu."
    ],
    uniqueFacts: [
      { title: "Rainforest Home-Builders", detail: "Abandoned nest hollows excavated by Andaman Woodpeckers provide nesting shelters for endemic owls and parakeets." },
      { title: "Resonant Calls", detail: "Pairs stay in touch across dense evergreen canopy with loud ringing 'kuk-kuk-kuk' calls and crisp drumming." }
    ],
    habitatAndDistribution:
      "Primary evergreen and tall deciduous forests across North, Middle, Baratang, South Andaman, and Ritchie's Archipelago.",
    behaviour: {
      feeding: "Forages high on massive tree trunks and dead snags for carpenter ants, wood-boring beetle larvae, and termites.",
      social: "Usually in quiet pairs or small family groups.",
      reproduction: "Excavates tree-trunk cavities mainly during dry season (January–April)."
    },
    threats: [
      "Loss of tall mature and dead-standing nesting trees.",
      "Forest fragmentation and noisy off-trail disturbance."
    ],
    observationGuidelines: [
      "Walk silently on marked trails with binoculars; NEVER play recorded bird calls (playback) to lure birds closer.",
      "Maintain a respectful distance from active nest cavities during January–April."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "High — Year-round resident; dry season vocalisations & breeding documented",
      source: "BirdLife International / BNHS Andaman Bird Atlas",
      months: buildMonthlyCalendar((m) => {
        const breeding = m >= 0 && m <= 3;
        return {
          present: true,
          primaryActivity: breeding ? "Resident · Cavity Nesting & Active Drumming" : "Year-round rainforest resident",
          activityTypes: breeding ? ["Resident", "Breeding", "Responsible Viewing"] : ["Resident"],
          advisoryNote: "Dry-season mornings offer clear acoustic detection along approved trails without playback.",
          publicViewingNote: m >= 10 || m <= 3 ? "Responsible guided rainforest bird walks available in South Andaman." : "Heavy monsoon rains limit trail access."
        };
      })
    },
    relatedConservationIds: ["demo-island-biodiversity-monitoring"],
    relatedOrganisationIds: ["bnhs", "anet"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 19. ANDAMAN TEAL ===================== */
  {
    id: "andaman-teal",
    slug: "andaman-teal",
    commonName: "Andaman Teal",
    scientificName: "Anas albogularis",
    alternativeNames: ["Andaman Grey Teal"],
    categories: ["Birds"],
    distribution: "Andaman endemic",
    residencyStatus: "Resident",
    seasonalPresence: "Resident throughout the year",
    conservationStatus: "Vulnerable",
    assessmentSource: "IUCN Red List (BirdLife International)",
    assessmentDate: "2017",
    habitats: ["Mangroves", "Freshwater habitats"],
    islands: ["north-andaman", "middle-andaman", "south-andaman", "little-andaman"],
    observationAvailability: "Seasonal viewing opportunities",
    mediaKey: "andamanTeal",
    galleryKeys: ["andamanTeal", "mangroves"],
    cardAspect: "standard",
    shortDescription:
      "A chocolate-brown endemic island duck wearing a crisp white eye-ring, dependent on freshwater marshes and tidal mangrove creeks across the Andamans.",
    about: [
      "The Andaman Teal (Anas albogularis) is a charismatic endemic waterfowl found exclusively across the Andaman archipelago (with historical records from nearby Coco Islands). Distinguished by its dark chestnut-brown plumage and conspicuous white facial patch and eye-ring, it moves seasonally between freshwater wetlands during the rains and sheltered mangrove lagoons in the dry season.",
      "With a small global population estimated in the low hundreds to around one thousand individuals, the Andaman Teal faces ongoing wetland drainage and habitat encroachment pressures.",
      "Calm, distant observation from wetland hides or quiet mangrove margins allows visitors to appreciate this rare endemic without flushing resting flocks."
    ],
    uniqueFacts: [
      { title: "Dual-Habitat Duck", detail: "Shifts seamlessly between inland freshwater marshes during monsoon breeding and coastal tidal mangroves during dry months." },
      { title: "Tree-Perching Waterfowl", detail: "Frequently roosts on low overhanging mangrove branches above calm tidal creeks." }
    ],
    habitatAndDistribution:
      "Freshwater marshes, paddy-edge wetlands, and tidal mangrove creeks across North, Middle, South, and Little Andaman.",
    behaviour: {
      feeding: "Dabbles for aquatic vegetation, seeds, and small wetland invertebrates primarily at dawn and dusk.",
      social: "Forms small flocks during the dry season; pairs disperse into freshwater marshes to breed.",
      reproduction: "Breeds predominantly during the southwest monsoon (July–October) in sheltered wetland reeds or tree hollows."
    },
    threats: [
      "Drainage and conversion of freshwater inland wetlands.",
      "Mangrove disturbance and wetland pollution."
    ],
    observationGuidelines: [
      "Use binoculars or spotting scopes from wetland margins; never approach close enough to flush swimming flocks.",
      "Avoid visiting freshwater nesting marshes during peak monsoon breeding months."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "Moderate-High — Year-round endemic; seasonal wetland movements documented by SACON/BNHS",
      source: "BirdLife International / SACON Andaman Teal Conservation Research",
      months: buildMonthlyCalendar((m) => {
        const breeding = m >= 6 && m <= 9;
        return {
          present: true,
          primaryActivity: breeding ? "Resident · Monsoon Freshwater Breeding" : "Resident · Dry-Season Mangrove & Wetland Flocks",
          activityTypes: breeding ? ["Resident", "Breeding"] : ["Resident", "Seasonal Viewing"],
          advisoryNote: breeding ? "Pairs disperse into quiet monsoon marshes to nest." : "Small flocks gather in calmer mangrove lagoons and wetlands.",
          publicViewingNote: !breeding ? "Responsible distant observation possible with licensed birding guides." : "Avoid disturbing breeding wetlands."
        };
      })
    },
    relatedConservationIds: ["demo-mangrove-restoration", "demo-island-biodiversity-monitoring"],
    relatedOrganisationIds: ["bnhs", "anet"],
    lastUpdated: "2026-11-01"
  },

  /* ===================== 20. PACIFIC GOLDEN PLOVER ===================== */
  {
    id: "pacific-golden-plover",
    slug: "pacific-golden-plover",
    commonName: "Pacific Golden Plover",
    scientificName: "Pluvialis fulva",
    alternativeNames: ["Eastern Golden Plover"],
    categories: ["Birds"],
    distribution: "Migratory visitor",
    residencyStatus: "Migratory",
    seasonalPresence: "Migratory",
    conservationStatus: "Least Concern",
    assessmentSource: "IUCN Red List (BirdLife International)",
    assessmentDate: "2019",
    habitats: ["Beaches", "Mangroves", "Coastal waters"],
    islands: ["south-andaman", "north-andaman", "middle-andaman", "ritchies-archipelago", "car-nicobar"],
    observationAvailability: "Seasonal viewing opportunities",
    mediaKey: "pacificGoldenPlover",
    galleryKeys: ["pacificGoldenPlover"],
    cardAspect: "standard",
    shortDescription:
      "A remarkable long-distance Arctic migrant flying thousands of kilometres from Siberian tundra to spend the winter on Andaman & Nicobar tidal sandflats.",
    about: [
      "Every autumn, Pacific Golden Plovers (Pluvialis fulva) undertake one of nature's most breathtaking migrations—departing Arctic tundra breeding grounds in Siberia and Alaska to fly thousands of kilometres south along the East Asian–Australasian and Central Asian Flyways to winter along the quiet beaches and tidal mudflats of the Andaman & Nicobar Islands.",
      "During their winter stay from October through April, these slender golden-speckled shorebirds spend low tides probing wet sand for marine worms and small crustaceans, rebuilding vital fat reserves needed for their return journey north.",
      "Allowing wintering shorebirds to rest undisturbed at high-tide roosts is critical—repeatedly flushing them wastes energy needed to survive trans-continental flight."
    ],
    uniqueFacts: [
      { title: "Arctic-to-Tropics Flyer", detail: "Capable of sustained non-stop over-ocean flights spanning thousands of kilometres." },
      { title: "Spring Plumage Transformation", detail: "Before departing in April, many individuals begin moulting into their striking jet-black and spangled-gold breeding plumage." }
    ],
    habitatAndDistribution:
      "Wintering visitor across intertidal sandflats, mangrove mudflats, and coastal grasslands throughout the Andaman & Nicobar Islands.",
    behaviour: {
      feeding: "Runs in short brisk bursts, pausing upright to spot and peck intertidal worms, insects, and tiny crabs.",
      social: "Forages in loose scattered flocks along quiet low-tide flats.",
      migration: "Arrives primarily September–October; departs northward March–April."
    },
    threats: [
      "Disturbance at high-tide coastal roosting sites by beach crowds and unleashed dogs.",
      "Loss of coastal intertidal mudflats and stopover wetlands along migration flyways."
    ],
    observationGuidelines: [
      "Walk calmly along upper beach lines without jogging toward feeding or roosting shorebird flocks.",
      "If birds stretch necks upright or begin walking rapidly away, pause and step back."
    ],
    seasonalCalendar: {
      available: true,
      confidence: "High — Documented winter shorebird migration window (Oct–Apr)",
      source: "BNHS / eBird India & BirdLife Flyway Records",
      months: buildMonthlyCalendar((m) => {
        if (m === 8 || m === 9) {
          return {
            present: true,
            primaryActivity: "Autumn Arrival from Arctic Tundra",
            activityTypes: ["Migration", "Arrival"],
            advisoryNote: "Tired long-distance migrants arrive along quiet island coasts—minimise roost disturbance.",
            publicViewingNote: "Distant binocular viewing along open intertidal flats."
          };
        }
        if (m === 10 || m === 11 || m === 0 || m === 1) {
          return {
            present: true,
            primaryActivity: "Wintering Residency on Tidal Flats",
            activityTypes: ["Present", "Seasonal Viewing"],
            advisoryNote: "Present across quiet sandflats and mangrove edges throughout winter months.",
            publicViewingNote: "Calm morning low tides offer responsible shorebird observation."
          };
        }
        if (m === 2 || m === 3) {
          return {
            present: true,
            primaryActivity: "Pre-Migratory Fuelling & Northward Departure",
            activityTypes: ["Migration", "Departure"],
            advisoryNote: "Birds build critical fat reserves and begin moulting before flying north.",
            publicViewingNote: "Give foraging flocks extra space during peak fuelling weeks."
          };
        }
        return {
          present: false,
          primaryActivity: "Breeding in Arctic Tundra (Absent from Islands)",
          activityTypes: [],
          advisoryNote: "Species migrates north to Arctic breeding grounds between May and August.",
          publicViewingNote: "Not expected in the islands during summer monsoon months."
        };
      })
    },
    relatedConservationIds: ["demo-mangrove-restoration", "demo-island-biodiversity-monitoring"],
    relatedOrganisationIds: ["bnhs"],
    lastUpdated: "2026-11-01"
  },
];

export const WILDLIFE_CATEGORIES = [
  "All Wildlife",
  "Marine Life",
  "Mammals",
  "Reptiles",
  "Birds",
];

export const DISTRIBUTION_FILTERS = [
  "Andaman endemic",
  "Nicobar endemic",
  "Native",
  "Migratory visitor",
  "Seasonal visitor",
];

export const IUCN_STATUS_FILTERS = [
  "Critically Endangered",
  "Endangered",
  "Vulnerable",
  "Near Threatened",
  "Least Concern",
];

export const SEASONAL_PRESENCE_FILTERS = [
  "Resident throughout the year",
  "Seasonal visitor",
  "Migratory",
  "Seasonal occurrence documented",
];

export const OBSERVATION_FILTERS = [
  "Responsible observation opportunities available",
  "Seasonal viewing opportunities",
  "Restricted observation",
  "No approved public viewing opportunity",
];

export function getSpeciesBySlug(slug) {
  return SPECIES.find((s) => s.slug === slug || s.id === slug) || null;
}

export function getSpeciesById(id) {
  return SPECIES.find((s) => s.id === id || s.slug === id) || null;
}
