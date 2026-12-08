/* ==========================================================================
   CENTRALISED MEDIA & BRAND ASSET REGISTRY
   Every logo and photograph on the platform is registered here.
   To replace any image across the entire site:
   1. Open the relevant subfolder inside /images/ and replace the file using
      the exact same filename, OR
   2. Replace /logo/logo.svg with your own SVG logo file.
   ========================================================================== */

export const BRAND_ASSETS = {
  /* LOGO SLOT: PRIMARY WHITE BRAND LOGO (TRANSPARENT / DARK HERO NAVBAR)
     Replace: /logo/logo.svg */
  logoWhite: {
    slot: "LOGO_PRIMARY_WHITE",
    src: "/logo/logo.svg",
    alt: "Andaman & Nicobar Wildlife-First Ecotourism Platform Logo",
    purpose: "Primary white SVG logo displayed on transparent/dark hero navigation bar",
  },

  /* LOGO SLOT: SECONDARY BLUE BRAND LOGO (SCROLLED WHITE NAVBAR, MOBILE DRAWER, FOOTER)
     Replace: /logo/logo_S.svg */
  logoBlue: {
    slot: "LOGO_SECONDARY_BLUE",
    src: "/logo/logo_S.svg",
    alt: "Andaman & Nicobar Wildlife-First Ecotourism Platform Logo",
    purpose: "Secondary blue SVG logo displayed on scrolled white navigation bar, mobile drawer, and footer",
  },

  logoDefault: {
    slot: "LOGO_SECONDARY_BLUE",
    src: "/logo/logo_S.svg",
    alt: "Andaman & Nicobar Wildlife-First Ecotourism Platform Logo",
    purpose: "Default blue SVG logo for light backgrounds",
  },
};

export const MEDIA_REGISTRY = {
  /* ---------------- HOME (images/home/) ---------------- */
  homepageHero: {
    slot: "HOMEPAGE_HERO",
    src: "/images/home/homepage-hero-andaman-islands.jpg",
    alt: "Pristine uninhabited Andaman island surrounded by turquoise coral reefs and primary rainforest",
    crop: "center 45%",
    purpose: "Main homepage full-viewport hero photograph",
    isPlaceholder: false,
  },

  /* ---------------- DISCOVER WILDLIFE — HERO & HABITATS (images/discover-wildlife/) ---------------- */
  discoverHero: {
    slot: "DISCOVER_WILDLIFE_HERO",
    src: "/images/discover-wildlife/discover-wildlife-hero-coral-reef-turtle.jpg",
    alt: "Underwater sunbeams illuminating a thriving Andaman coral reef and distant gliding sea turtle",
    crop: "center center",
    purpose: "Discover Wildlife page hero photograph",
    isPlaceholder: false,
  },
  coralReef: {
    slot: "LANDSCAPE_CORAL_REEF",
    src: "/images/discover-wildlife/habitat-coral-reef.jpg",
    alt: "Thriving shallow coral reef ecosystem in the Andaman Islands",
    crop: "center center",
    purpose: "Coral reef habitat & marine storytelling",
    isPlaceholder: false,
  },
  mangroves: {
    slot: "LANDSCAPE_MANGROVES",
    src: "/images/discover-wildlife/habitat-mangroves-placeholder.svg",
    alt: "Andaman mangrove tidal forest placeholder plate",
    crop: "center center",
    purpose: "Mangrove habitat photography slot (replace with authentic mangrove photo)",
    isPlaceholder: true,
  },
  tropicalForest: {
    slot: "LANDSCAPE_TROPICAL_FOREST",
    src: "/images/discover-wildlife/habitat-tropical-rainforest-placeholder.svg",
    alt: "Primary Andaman & Nicobar tropical evergreen forest placeholder plate",
    crop: "center center",
    purpose: "Tropical evergreen forest slot (replace with authentic rainforest photo)",
    isPlaceholder: true,
  },

  /* ---------------- DISCOVER WILDLIFE — MARINE SPECIES (images/discover-wildlife/) ---------------- */
  dugong: {
    slot: "SPECIES_DUGONG",
    src: "/images/discover-wildlife/dugong.jpg",
    alt: "Wild Dugong (Dugong dugon) swimming in Ritchie's Archipelago near Neil Island, Andaman",
    crop: "center center",
    purpose: "Dugong species profile, philosophy feature, and cards (Real photo: Neil Island, Andaman, CC BY-SA 4.0)",
    isPlaceholder: false,
  },
  bottlenoseDolphin: {
    slot: "SPECIES_BOTTLENOSE_DOLPHIN",
    src: "/images/discover-wildlife/indo-pacific-bottlenose-dolphin.jpg",
    alt: "Wild Indo-Pacific Bottlenose Dolphin (Tursiops aduncus) surfacing in Nicobar Islands waters, Andaman & Nicobar",
    crop: "center center",
    purpose: "Indo-Pacific Bottlenose Dolphin profile and sightings (Real photo: Nicobar Islands, India, iNaturalist CC-BY, Rama Narayanan)",
    isPlaceholder: false,
  },
  spinnerDolphin: {
    slot: "SPECIES_SPINNER_DOLPHIN",
    src: "/images/discover-wildlife/spinner-dolphin.jpg",
    alt: "Wild Spinner Dolphins (Stenella longirostris) swimming underwater in clear tropical blue waters",
    crop: "center center",
    purpose: "Spinner Dolphin profile and cards (Temporary real species photo pending A&N geographic review: iNaturalist Research-Grade CC BY-SA, Robert Webster)",
    isPlaceholder: false,
  },
  leatherbackTurtle: {
    slot: "SPECIES_LEATHERBACK_TURTLE",
    src: "/images/discover-wildlife/leatherback-sea-turtle.jpg",
    alt: "Wild Leatherback Sea Turtle (Dermochelys coriacea) hatchling moving across coastal beach sand",
    crop: "center 55%",
    purpose: "Leatherback Sea Turtle profile and cards (Temporary real species photo pending A&N geographic review: iNaturalist Research-Grade CC BY, Bill Levine)",
    isPlaceholder: false,
  },
  greenTurtle: {
    slot: "SPECIES_GREEN_TURTLE",
    src: "/images/discover-wildlife/green-sea-turtle.jpg",
    alt: "Wild Green Sea Turtle (Chelonia mydas) resting peacefully along a shallow coral reef ledge",
    crop: "center center",
    purpose: "Green Sea Turtle profile and cards (Temporary real species photo pending A&N geographic review: iNaturalist Research-Grade CC0, Alicia Sersic)",
    isPlaceholder: false,
  },
  hawksbillTurtle: {
    slot: "SPECIES_HAWKSBILL_TURTLE",
    src: "/images/discover-wildlife/hawksbill-sea-turtle.jpg",
    alt: "Wild Hawksbill Sea Turtle (Eretmochelys imbricata) swimming over an Andaman & Nicobar coral reef",
    crop: "center center",
    purpose: "Hawksbill Sea Turtle profile and cards (Real photo: Andaman & Nicobar Islands, Dec 2014, NCF / Vardhan Patankar, CC BY 4.0)",
    isPlaceholder: false,
  },
  mantaRay: {
    slot: "SPECIES_MANTA_RAY",
    src: "/images/discover-wildlife/reef-manta-ray.jpg",
    alt: "Wild Reef Manta Ray (Mobula alfredi) gliding gracefully underwater in clear turquoise tropical water",
    crop: "center center",
    purpose: "Reef Manta Ray profile and cards (Temporary real species photo pending A&N geographic review: iNaturalist Research-Grade CC BY, Ioannis Magouras)",
    isPlaceholder: false,
  },
  humpheadWrasse: {
    slot: "SPECIES_HUMPHEAD_WRASSE",
    src: "/images/discover-wildlife/humphead-wrasse.jpg",
    alt: "Wild Humphead Wrasse (Cheilinus undulatus) swimming over a tropical coral reef",
    crop: "center center",
    purpose: "Humphead Wrasse profile and cards (Temporary real species photo pending A&N geographic review: iNaturalist Research-Grade CC BY, Ioannis Magouras)",
    isPlaceholder: false,
  },

  /* ---------------- DISCOVER WILDLIFE — MAMMALS (images/discover-wildlife/) ---------------- */
  andamanWildPig: {
    slot: "SPECIES_ANDAMAN_WILD_PIG",
    src: "/images/discover-wildlife/andaman-wild-pig.jpg",
    alt: "Wild Andaman Wild Pig (Sus scrofa andamanensis) foraging on rainforest floor in Andaman & Nicobar Islands",
    crop: "center 55%",
    purpose: "Andaman Wild Pig profile and cards (Real photo: Andaman & Nicobar Islands, India, iNaturalist CC-BY, Jigu)",
    isPlaceholder: false,
  },
  nicobarMacaque: {
    slot: "SPECIES_NICOBAR_MACAQUE",
    src: "/images/discover-wildlife/nicobar-long-tailed-macaque.jpg",
    alt: "Wild pair of Nicobar Long-tailed Macaques (Macaca fascicularis umbrosus) in Andaman & Nicobar forest undergrowth",
    crop: "center 40%",
    purpose: "Nicobar Long-tailed Macaque profile and cards (Real photo: Andaman & Nicobar Islands, iNaturalist CC0, Subash Jeyan)",
    isPlaceholder: false,
  },
  nicobarTreeshrew: {
    slot: "SPECIES_NICOBAR_TREESHREW",
    src: "/images/discover-wildlife/nicobar-treeshrew.jpg",
    alt: "Wild Nicobar Treeshrew (Tupaia nicobarica) perched on a forest vine near Campbell Bay, Great Nicobar",
    crop: "center 45%",
    purpose: "Nicobar Treeshrew profile and cards (Real photo: Campbell Bay, Great Nicobar, Wikimedia Commons CC BY-SA 4.0)",
    isPlaceholder: false,
  },
  andamanHorseshoeBat: {
    slot: "SPECIES_ANDAMAN_HORSESHOE_BAT",
    src: "/images/discover-wildlife/andaman-horseshoe-bat.jpg",
    alt: "Endemic Andaman Horseshoe Bat (Rhinolophus cognatus) photographed during field survey in Baratang, Andaman Islands",
    crop: "center 40%",
    purpose: "Andaman Horseshoe Bat profile and cards (Real photo: Baratang, Andaman Islands, Rohit Chakravarty / Saw Isaac, CC BY 4.0)",
    isPlaceholder: false,
  },

  /* ---------------- DISCOVER WILDLIFE — REPTILES (images/discover-wildlife/) ---------------- */
  saltwaterCrocodile: {
    slot: "SPECIES_SALTWATER_CROCODILE",
    src: "/images/discover-wildlife/saltwater-crocodile.jpg",
    alt: "Wild Saltwater Crocodile (Crocodylus porosus) swimming in a mangrove creek at Magarnala, Great Nicobar",
    crop: "center 48%",
    purpose: "Saltwater Crocodile profile and cards (Real photo: Magarnala, Great Nicobar, iNaturalist CC-BY, Jigu)",
    isPlaceholder: false,
  },
  waterMonitor: {
    slot: "SPECIES_WATER_MONITOR",
    src: "/images/discover-wildlife/andaman-water-monitor.jpg",
    alt: "Wild Andaman Water Monitor (Varanus salvator andamanensis) climbing a forest tree on Narcondam Island, Andaman",
    crop: "center 22%",
    purpose: "Andaman Water Monitor profile and cards (Real photo: Narcondam Island, Andaman, iNaturalist CC-BY, Rohit Naniwadekar)",
    isPlaceholder: false,
  },
  andamanDayGecko: {
    slot: "SPECIES_ANDAMAN_DAY_GECKO",
    src: "/images/discover-wildlife/andaman-day-gecko.jpg",
    alt: "Wild endemic Andaman Day Gecko (Phelsuma andamanensis) on a green palm stem at Shoal Bay 19, Andaman Islands",
    crop: "center 48%",
    purpose: "Andaman Day Gecko profile and cards (Real photo: Shoal Bay 19, Andaman, iNaturalist CC-BY, Ramesh Shenai)",
    isPlaceholder: false,
  },

  /* ---------------- DISCOVER WILDLIFE — BIRDS (images/discover-wildlife/) ---------------- */
  nicobarMegapode: {
    slot: "SPECIES_NICOBAR_MEGAPODE",
    src: "/images/discover-wildlife/nicobar-megapode.jpg",
    alt: "Wild pair of Nicobar Megapodes (Megapodius nicobariensis) on a coastal nest mound in the Nicobar Islands",
    crop: "center 35%",
    purpose: "Nicobar Megapode profile and cards (Real photo: Nicobar Islands, CC BY 4.0)",
    isPlaceholder: false,
  },
  narcondamHornbill: {
    slot: "SPECIES_NARCONDAM_HORNBILL",
    src: "/images/discover-wildlife/narcondam-hornbill.jpg",
    alt: "Wild male Narcondam Hornbill (Rhyticeros narcondami) perched in canopy on Narcondam Island, Andaman",
    crop: "center 30%",
    purpose: "Narcondam Hornbill profile and cards (Real photo: Narcondam Island, Andaman, CC BY 4.0)",
    isPlaceholder: false,
  },
  andamanWoodpecker: {
    slot: "SPECIES_ANDAMAN_WOODPECKER",
    src: "/images/discover-wildlife/andaman-woodpecker.jpg",
    alt: "Wild endemic Andaman Woodpecker (Dryocopus hodgei) perched in tropical forest canopy in South Andaman",
    crop: "center 52%",
    purpose: "Andaman Woodpecker profile and cards (Real photo: South Andaman, Dec 2019, iNaturalist CC-BY, Rohit Naniwadekar)",
    isPlaceholder: false,
  },
  andamanTeal: {
    slot: "SPECIES_ANDAMAN_TEAL",
    src: "/images/discover-wildlife/andaman-teal.jpg",
    alt: "Wild flock of endemic Andaman Teals (Anas albogularis) in Andaman Islands wetlands",
    crop: "center center",
    purpose: "Andaman Teal profile and cards (Real photo: Andaman Islands, CC BY-SA 4.0)",
    isPlaceholder: false,
  },
  pacificGoldenPlover: {
    slot: "SPECIES_PACIFIC_GOLDEN_PLOVER",
    src: "/images/discover-wildlife/pacific-golden-plover.jpg",
    alt: "Wild Pacific Golden Plover (Pluvialis fulva) foraging at Kalipur Beach, Diglipur, North Andaman",
    crop: "center 40%",
    purpose: "Pacific Golden Plover profile and cards (Real photo: Kalipur Beach, North Andaman, CC BY 4.0)",
    isPlaceholder: false,
  },

  /* ---------------- WILDLIFE WATCH & EXPERIENCES (images/wildlife-watch-experiences/) ---------------- */
  wildlifeWatchHero: {
    slot: "WILDLIFE_WATCH_HERO",
    src: "/images/wildlife-watch-experiences/wildlife-watch-hero-dolphins.jpg",
    alt: "Wild Indo-Pacific bottlenose dolphins swimming freely in clear Andaman waters",
    crop: "center 40%",
    purpose: "Wildlife Watch page hero photograph",
    isPlaceholder: false,
  },
  experiencesHero: {
    slot: "EXPERIENCES_HERO",
    src: "/images/wildlife-watch-experiences/experiences-hero-andaman-bays.jpg",
    alt: "Untouched forested islands and tranquil turquoise bays of the Andaman & Nicobar Archipelago",
    crop: "center 50%",
    purpose: "Experiences page hero photograph",
    isPlaceholder: false,
  },
  guidedMarineWatch: {
    slot: "EXPERIENCE_GUIDED_MARINE",
    src: "/images/wildlife-watch-experiences/experience-guided-marine-watch.jpg",
    alt: "Responsible low-impact marine observation vessel scanning Andaman coastal waters",
    crop: "center 40%",
    purpose: "Guided marine wildlife experience photography",
    isPlaceholder: false,
  },
  turtleObservation: {
    slot: "EXPERIENCE_TURTLE_OBSERVATION",
    src: "/images/wildlife-watch-experiences/experience-turtle-conservation-observation.jpg",
    alt: "Guided dawn beach monitoring and sea turtle habitat briefing in the Andaman Islands",
    crop: "center 38%",
    purpose: "Turtle conservation programme experience photography",
    isPlaceholder: false,
  },
  beachCleanup: {
    slot: "EXPERIENCE_BEACH_CLEANUP",
    src: "/images/wildlife-watch-experiences/experience-beach-cleanup-marine-debris.jpg",
    alt: "Marine debris and discarded fishing gear removal activity",
    crop: "center center",
    purpose: "Beach cleanup & marine debris experience photography",
    isPlaceholder: false,
  },
  forestWalk: {
    slot: "EXPERIENCE_FOREST_WALK",
    src: "/images/wildlife-watch-experiences/experience-forest-biodiversity-walk-placeholder.svg",
    alt: "Guided forest biodiversity walk replaceable field photograph slot",
    crop: "center center",
    purpose: "Forest biodiversity walk experience photography slot",
    isPlaceholder: true,
  },

  /* ---------------- CONTRIBUTE & CONSERVATION (images/contribute-conservation/) ---------------- */
  contributeHero: {
    slot: "CONTRIBUTE_HERO",
    src: "/images/contribute-conservation/contribute-hero-coral-ecosystem.jpg",
    alt: "Healthy sunlit Andaman coral reef ecosystem protected by local conservation organisations",
    crop: "center center",
    purpose: "Contribute directory hero photograph",
    isPlaceholder: false,
  },
  conservationHero: {
    slot: "CONSERVATION_HERO",
    src: "/images/contribute-conservation/conservation-hero-dawn-turtle-beach.jpg",
    alt: "Conservation researchers documenting sea turtle tracks quietly on an Andaman dawn beach",
    crop: "center 35%",
    purpose: "Conservation page hero & homepage closing manifesto photograph",
    isPlaceholder: false,
  },
  turtleMonitoring: {
    slot: "CONSERVATION_TURTLE_MONITORING",
    src: "/images/contribute-conservation/conservation-sea-turtle-monitoring.jpg",
    alt: "Conservation researchers documenting sea turtle crawl tracks on a quiet dawn beach",
    crop: "center 38%",
    purpose: "Sea turtle conservation programme & monitoring photography",
    isPlaceholder: false,
  },
  marineRescue: {
    slot: "CONSERVATION_MARINE_RESCUE",
    src: "/images/contribute-conservation/conservation-marine-wildlife-rescue.jpg",
    alt: "Marine conservation rangers scanning clear turquoise Andaman waters from a patrol vessel",
    crop: "center 40%",
    purpose: "Marine wildlife rescue and conservation patrol photography",
    isPlaceholder: false,
  },
  ghostGearCleanup: {
    slot: "CONSERVATION_GHOST_GEAR",
    src: "/images/contribute-conservation/conservation-ghost-gear-cleanup.jpg",
    alt: "Conservation divers removing discarded nylon fishing nets from a shallow reef",
    crop: "center center",
    purpose: "Marine conservation & ghost fishing gear removal photography",
    isPlaceholder: false,
  },
  mangroveRestoration: {
    slot: "CONSERVATION_MANGROVE_RESTORATION",
    src: "/images/contribute-conservation/conservation-mangrove-restoration-placeholder.svg",
    alt: "Mangrove habitat restoration replaceable field photograph slot",
    crop: "center center",
    purpose: "Mangrove restoration initiative photography slot",
    isPlaceholder: true,
  },
  biodiversitySurvey: {
    slot: "CONSERVATION_BIODIVERSITY_SURVEY",
    src: "/images/contribute-conservation/conservation-biodiversity-survey-placeholder.svg",
    alt: "Island biodiversity monitoring replaceable field photograph slot",
    crop: "center center",
    purpose: "Research & monitoring initiative photography slot",
    isPlaceholder: true,
  },
};

/**
 * Helper to resolve any media key with optional overrides from Admin Content Store
 */
export function getMedia(key, overrides = {}) {
  const base = MEDIA_REGISTRY[key] || {
    slot: "FALLBACK_PLACEHOLDER",
    src: "/images/home/fallback-image-placeholder.svg",
    alt: "Replaceable wildlife photograph placeholder",
    crop: "center center",
    purpose: "Fallback placeholder",
    isPlaceholder: true,
  };
  if (overrides && overrides[key]) {
    return { ...base, ...overrides[key] };
  }
  return base;
}

/**
 * Generates HTML comment annotation required for every replaceable image
 */
export function imageSlotComment(mediaKey) {
  const m = getMedia(mediaKey);
  return `<!-- IMAGE SLOT: ${m.slot} | Replace: ${m.src} | Purpose: ${m.purpose} -->`;
}
