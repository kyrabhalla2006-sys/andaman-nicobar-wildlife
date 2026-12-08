/* ==========================================================================
   ANDAMAN & NICOBAR ARCHIPELAGO — GENERALISED ECOLOGICAL REGIONS
   Used by both the Illustrated Island Explorer (Discover Wildlife)
   and The Sighting Explorer (Wildlife Watch).
   NOTE: Never stores exact sensitive wildlife or nesting coordinates.
   ========================================================================== */

export const ISLAND_REGIONS = [
  {
    id: "north-andaman",
    name: "North Andaman",
    group: "Andaman Group",
    habitats: ["Tropical forests", "Mangroves", "Beaches", "Coral reefs", "Coastal waters"],
    summary:
      "Home to Saddle Peak evergreen forests, remote coral fringes, tidal mangrove creeks, and seasonal sea turtle nesting beaches under Forest Department protection.",
    accessStatus: "OPEN",
    accessNote:
      "Designated trails and coastal zones open for responsible guided observation; remote nesting beaches remain strictly regulated.",
    mapAnchor: { x: 255, y: 118 },
  },
  {
    id: "narcondam",
    name: "Narcondam Island",
    group: "Andaman Group",
    habitats: ["Tropical forests", "Open ocean"],
    summary:
      "A tiny volcanic island sanctuary east of North Andaman — the sole global habitat of the endemic Narcondam Hornbill.",
    accessStatus: "PERMANENTLY_UNAVAILABLE",
    accessNote:
      "Strictly protected wildlife sanctuary. No public visitor landings permitted to safeguard the endemic Narcondam Hornbill population.",
    mapAnchor: { x: 382, y: 128 },
  },
  {
    id: "middle-andaman",
    name: "Middle Andaman",
    group: "Andaman Group",
    habitats: ["Tropical forests", "Mangroves", "Freshwater habitats", "Coastal waters"],
    summary:
      "Extensive lowland Dipterocarpus rainforests, freshwater wetlands, and quiet mangrove channels supporting endemic birds, water monitors, and coastal seagrass beds.",
    accessStatus: "OPEN",
    accessNote:
      "Approved forest roads and guided eco-zones open; tribal reserve buffer boundaries are strictly off-limits.",
    mapAnchor: { x: 242, y: 215 },
  },
  {
    id: "baratang",
    name: "Baratang & Mangrove Creeks",
    group: "Andaman Group",
    habitats: ["Mangroves", "Tropical forests", "Coastal waters"],
    summary:
      "Dense intertidal Rhizophora mangrove labyrinths and limestone caves supporting bats, estuarine reptiles, and mangrove birdlife.",
    accessStatus: "RESTRICTED",
    accessNote:
      "Boat passage restricted to designated channels with zero bank landing; strict saltwater crocodile safety and cave-roost noise rules apply.",
    mapAnchor: { x: 238, y: 292 },
  },
  {
    id: "ritchies-archipelago",
    name: "Ritchie's Archipelago",
    group: "Andaman Group",
    habitats: ["Coral reefs", "Coastal waters", "Open ocean", "Beaches", "Tropical forests"],
    summary:
      "Fringing coral reefs, seagrass meadows critical for foraging Dugongs and Green Sea Turtles, and deep reef drop-offs frequented by dolphins and reef fish.",
    accessStatus: "OPEN",
    accessNote:
      "Open for responsible, small-group marine observation following no-chase and seagrass-anchor-free protocols.",
    mapAnchor: { x: 325, y: 318 },
  },
  {
    id: "south-andaman",
    name: "South Andaman & Wandoor Marine Park",
    group: "Andaman Group",
    habitats: ["Coral reefs", "Tropical forests", "Mangroves", "Beaches", "Coastal waters", "Freshwater habitats"],
    summary:
      "Encompasses Mount Manipur rainforest trails, Chidiya Tapu coastal forests, and Mahatma Gandhi Marine National Park — a living mosaic of island ecosystems.",
    accessStatus: "OPEN",
    accessNote:
      "Designated marine park islands and guided forest walks open under Forest Department permits; core sanctuary islands closed to tourism.",
    mapAnchor: { x: 230, y: 372 },
  },
  {
    id: "little-andaman",
    name: "Little Andaman",
    group: "Andaman Group",
    habitats: ["Beaches", "Tropical forests", "Coastal waters", "Open ocean", "Freshwater habitats"],
    summary:
      "Separated by Duncan Passage, featuring vast primary rainforests and globally significant Leatherback Sea Turtle nesting shores monitored by research teams.",
    accessStatus: "TEMPORARILY_CLOSED",
    accessNote:
      "Sensitive coastal nesting sectors temporarily closed to public visitation during peak sea turtle monitoring season; authorised research access only.",
    mapAnchor: { x: 216, y: 492 },
  },
  {
    id: "car-nicobar",
    name: "Car Nicobar",
    group: "Nicobar Group",
    habitats: ["Coastal waters", "Beaches", "Tropical forests"],
    summary:
      "Northernmost Nicobar island with raised coral terraces, littoral forests, and distinctive Nicobar biogeography south of the Ten Degree Channel.",
    accessStatus: "PERMANENTLY_UNAVAILABLE",
    accessNote:
      "Protected tribal area under the Andaman & Nicobar Protection of Aboriginal Tribes Regulation (PATR). Not open for public tourism.",
    mapAnchor: { x: 242, y: 632 },
  },
  {
    id: "nancowry",
    name: "Central Nicobar (Nancowry Group)",
    group: "Nicobar Group",
    habitats: ["Coral reefs", "Tropical forests", "Mangroves", "Beaches"],
    summary:
      "Sheltered coral bays, island forests, and littoral habitats supporting Nicobar Megapodes and endemic island fauna.",
    accessStatus: "PERMANENTLY_UNAVAILABLE",
    accessNote:
      "Protected tribal reserve. Public tourist visitation is not permitted; shown for biodiversity education only.",
    mapAnchor: { x: 282, y: 724 },
  },
  {
    id: "great-nicobar",
    name: "Great Nicobar Biosphere",
    group: "Nicobar Group",
    habitats: ["Tropical forests", "Beaches", "Mangroves", "Freshwater habitats", "Open ocean"],
    summary:
      "UNESCO Biosphere Reserve harbouring Nicobar endemic mammals, Nicobar Megapodes, and one of the Indian Ocean's most important Leatherback Sea Turtle nesting coasts.",
    accessStatus: "RESTRICTED",
    accessNote:
      "Highly restricted biosphere & tribal reserve zone. Wildlife observation is limited to authorised scientific and conservation personnel.",
    mapAnchor: { x: 316, y: 836 },
  },
];

export const HABITAT_LIST = [
  "Coral reefs",
  "Open ocean",
  "Coastal waters",
  "Beaches",
  "Mangroves",
  "Tropical forests",
  "Freshwater habitats",
];

export const ACCESS_STATUS_META = {
  OPEN: {
    label: "Open for Responsible Observation",
    shortLabel: "Open",
    allowsPublicViewing: true,
    description:
      "Designated public zones accessible under responsible distance, small-group, and local guide protocols.",
  },
  RESTRICTED: {
    label: "Restricted Observation Zone",
    shortLabel: "Restricted",
    allowsPublicViewing: false,
    description:
      "Special permits, conservation supervision, or strict channel/distance limits apply. Independent entry prohibited.",
  },
  TEMPORARILY_CLOSED: {
    label: "Temporarily Closed for Wildlife Protection",
    shortLabel: "Temporarily Closed",
    allowsPublicViewing: false,
    description:
      "Closed by conservation guidance to protect sensitive seasonal nesting, breeding, or habitat recovery.",
  },
  PERMANENTLY_UNAVAILABLE: {
    label: "Permanently Unavailable for Public Access",
    shortLabel: "Protected / Closed",
    allowsPublicViewing: false,
    description:
      "Protected sanctuary or tribal reserve area. Displayed solely for ecological education and verified research awareness.",
  },
};

export function getIslandById(id) {
  return ISLAND_REGIONS.find((r) => r.id === id) || null;
}
