/* AUTO-GENERATED STANDALONE BUNDLE FOR DIRECT DOUBLE-CLICK (file://) & HTTP SUPPORT */
/* Source modules live in /src/. Re-run `python3 build_bundle.py` after editing /src/. */
(function () {
  'use strict';
  const __mods = {};
  const __cache = {};
  function __req(id) {
    if (__cache[id]) return __cache[id];
    if (!__mods[id]) throw new Error('Module not found in bundle: ' + id);
    const exp = {};
    __cache[id] = exp;
    __mods[id](exp, __req);
    return exp;
  }

  __mods["src/components/Footer.js"] = function (__exp, __req) {
/* ==========================================================================
   SHARED GLOBAL FOOTER
   ========================================================================== */

const { buildHref } = __req("src/services/router.js");
const { renderLogo } = __req("src/utils/helpers.js");

function renderFooter() {
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="${buildHref("/")}" data-link data-route="/" class="brand-logo-link" style="margin-bottom:1.25rem;">
            ${renderLogo("blue", "SITE FOOTER")}
          </a>
          <p class="lead" style="font-size:1rem;max-width:340px;margin:0 0 1.25rem;">
            The islands belong to their wildlife. We are simply visitors.
          </p>
          <p class="meta-text" style="max-width:360px;line-height:1.7;">
            A wildlife-first ecotourism, biodiversity discovery, and conservation stewardship platform dedicated to the Andaman &amp; Nicobar Archipelago.
          </p>
        </div>

        <div>
          <h4 class="footer-heading">Explore the Islands</h4>
          <ul class="footer-links">
            <li><a href="${buildHref("/")}" data-link data-route="/">Home</a></li>
            <li><a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife">Discover Wildlife</a></li>
            <li><a href="${buildHref("/wildlife-watch")}" data-link data-route="/wildlife-watch">Wildlife Watch</a></li>
            <li><a href="${buildHref("/experiences")}" data-link data-route="/experiences">Responsible Experiences</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-heading">Protect &amp; Support</h4>
          <ul class="footer-links">
            <li><a href="${buildHref("/conservation")}" data-link data-route="/conservation">Conservation Initiatives</a></li>
            <li><a href="${buildHref("/conservation/species-protection")}" data-link data-route="/conservation/species-protection">Species Protection</a></li>
            <li><a href="${buildHref("/conservation/marine-conservation")}" data-link data-route="/conservation/marine-conservation">Marine Conservation</a></li>
            <li><a href="${buildHref("/contribute")}" data-link data-route="/contribute">Contribute to Organisations</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-heading">Platform &amp; Safeguards</h4>
          <ul class="footer-links">
            <li><a href="${buildHref("/account")}" data-link data-route="/account">Observer Account &amp; Roles</a></li>
            <li><a href="${buildHref("/experiences/turtle-conservation/leatherback-turtle-conservation-monitoring-briefing")}" data-link data-route="/experiences/turtle-conservation/leatherback-turtle-conservation-monitoring-briefing">Sea Turtle Protection Rules</a></li>
            <li><a href="${buildHref("/wildlife-watch")}" data-link data-route="/wildlife-watch">Observation Ethics</a></li>
            <li><a href="${buildHref("/admin")}" data-link data-route="/admin">Partner &amp; Admin Portal</a></li>
          </ul>
        </div>
      </div>

      <div class="notice-box" style="margin-bottom:2rem;">
        <p class="meta-text" style="margin:0;color:var(--color-ink);line-height:1.7;">
          <strong>WILDLIFE PROTECTION SAFEGUARD:</strong> Exact coordinates of nesting beaches, breeding grounds, roosting caves, and restricted Nicobar or Narcondam habitats are never published on this platform. Wild animal sightings are natural events and are never guaranteed.
        </p>
      </div>

      <div class="footer-bottom">
        <span>ANDAMAN &amp; NICOBAR WILDLIFE-FIRST ECOTOURISM PLATFORM</span>
        <span>SCIENTIFIC REFERENCES: IUCN RED LIST · ZSI · WII · BNHS · ANET / DAKSHIN FOUNDATION</span>
      </div>
    </div>
  </footer>
  `;
}

  __exp.renderFooter = renderFooter;

  };

  __mods["src/components/IllustratedMap.js"] = function (__exp, __req) {
/* ==========================================================================
   INTERACTIVE ILLUSTRATED FIELD-GUIDE VECTOR MAP — ANDAMAN & NICOBAR ISLANDS
   Modular natural-history SVG architecture used by:
   - Discover Wildlife (Interactive Illustrated Island Explorer & Species Profiles)
   - Wildlife Watch (The Sighting Explorer — Map + Sightings Feed)

   Modular layers (each independently editable or replaceable):
   1. layer-ocean-texture (fine stippled field-guide paper & ocean waves)
   2. layer-bathymetry (organic depth contour lines)
   3. layer-coral-reefs (illustrated reef stipple halos)
   4. layer-islands (10 clickable vector island silhouettes)
   5. layer-habitats (forest canopy marks, mangrove roots, coastal sands)
   6. layer-wildlife-vignettes (small illustrated natural-history silhouettes)
   7. layer-sighting-markers (generalised regional pins — NEVER exact coordinates)
   8. layer-labels & layer-compass
   ========================================================================== */

const { ISLAND_REGIONS, HABITAT_LIST, ACCESS_STATUS_META } = __req("src/data/islands.js");
const { getIslandStatus } = __req("src/services/store.js");
const { esc } = __req("src/utils/helpers.js");

const ISLAND_PATHS = {
  "north-andaman":
    "M240 62 C256 54 275 68 278 92 C280 118 270 144 260 162 C250 174 235 168 232 146 C228 118 228 74 240 62 Z",
  narcondam:
    "M374 120 C382 114 393 118 394 128 C395 137 385 142 376 138 C369 134 368 124 374 120 Z",
  "middle-andaman":
    "M232 174 C248 168 266 178 268 202 C270 228 260 256 248 268 C236 274 222 262 220 238 C218 212 220 182 232 174 Z",
  baratang:
    "M228 272 C240 268 254 278 255 294 C256 308 246 318 235 316 C224 314 220 302 221 288 C222 278 223 274 228 272 Z",
  "ritchies-archipelago":
    "M308 286 C322 280 338 292 336 310 C334 322 320 326 312 318 C302 310 300 294 308 286 Z M322 328 C332 325 344 334 342 346 C339 355 326 356 320 347 C316 340 316 330 322 328 Z M294 336 C304 332 312 342 308 352 C303 359 292 356 290 347 C288 342 290 338 294 336 Z",
  "south-andaman":
    "M220 322 C238 318 256 332 254 362 C252 390 242 414 228 424 C214 428 205 410 206 384 C208 356 208 326 220 322 Z",
  "little-andaman":
    "M204 462 C222 456 238 470 238 494 C238 518 224 532 208 528 C194 524 190 506 192 486 C194 472 197 464 204 462 Z",
  "car-nicobar":
    "M232 618 C245 612 258 620 258 634 C258 648 246 654 234 650 C224 646 222 626 232 618 Z",
  nancowry:
    "M266 696 C278 690 292 700 289 714 C286 724 274 726 266 718 C260 710 260 700 266 696 Z M292 716 C304 712 314 724 310 738 C306 746 292 746 287 736 C284 728 286 718 292 716 Z M264 734 C274 730 284 740 280 752 C276 760 264 758 260 748 C258 742 260 736 264 734 Z",
  "great-nicobar":
    "M294 786 C314 778 338 794 342 828 C346 862 332 894 314 904 C298 908 284 888 282 856 C280 824 282 794 294 786 Z",
};

const GROUP_VIEWBOX = {
  ALL: "0 0 540 960",
  ANDAMAN: "70 20 390 540",
  NICOBAR: "120 570 330 375",
};

function renderIllustratedMap({
  mode = "discover", // "discover" | "watch" | "species-profile"
  selectedIsland = "",
  selectedHabitat = "",
  highlightedIslands = [],
  groupView = "ALL",
  sightings = [],
  selectedSightingId = "",
  showControls = true,
  mapId = "andaman-illustrated-map",
} = {}) {
  const viewBox = GROUP_VIEWBOX[groupView] || GROUP_VIEWBOX.ALL;

  // Group sightings by generalised island zone for Wildlife Watch pins
  const sightingsByIsland = {};
  if (mode === "watch") {
    sightings.forEach((s) => {
      if (!sightingsByIsland[s.islandId]) sightingsByIsland[s.islandId] = [];
      sightingsByIsland[s.islandId].push(s);
    });
  }

  return `
  <div class="map-canvas-shell" id="${esc(mapId)}-shell" data-map-id="${esc(mapId)}">
    ${
      showControls
        ? `
      <div class="map-toolbar">
        <div class="map-group-tabs" role="group" aria-label="Island group view">
          <button type="button" class="map-tab js-map-group ${groupView === "ALL" ? "map-tab--active" : ""}" data-group="ALL">All Islands</button>
          <button type="button" class="map-tab js-map-group ${groupView === "ANDAMAN" ? "map-tab--active" : ""}" data-group="ANDAMAN">Andaman Group</button>
          <button type="button" class="map-tab js-map-group ${groupView === "NICOBAR" ? "map-tab--active" : ""}" data-group="NICOBAR">Nicobar Group</button>
        </div>
        <button type="button" class="btn btn--subtle btn--sm js-map-reset">Reset Map</button>
      </div>

      <div style="padding:0.75rem 1.25rem;background:var(--color-white);border-bottom:1px solid var(--color-secondary-hairline);display:flex;flex-wrap:wrap;align-items:center;gap:0.4rem;">
        <span class="meta-text" style="font-weight:600;text-transform:uppercase;margin-right:0.35rem;">Habitats:</span>
        <button type="button" class="map-tab js-map-habitat ${selectedHabitat === "" ? "map-tab--active" : ""}" data-habitat="">All</button>
        ${HABITAT_LIST.map(
          (h) => `
          <button type="button" class="map-tab js-map-habitat ${selectedHabitat === h ? "map-tab--active" : ""}" data-habitat="${esc(
            h
          )}">${esc(h)}</button>
        `
        ).join("")}
      </div>
    `
        : ""
    }

    <div style="position:relative;background:#F3FAFC;">
      <svg
        id="${esc(mapId)}"
        class="illustrated-map-svg"
        viewBox="${viewBox}"
        role="img"
        aria-label="Interactive illustrated field-guide map of the Andaman and Nicobar Islands"
      >
        <defs>
          <!-- Field-guide ocean stipple pattern -->
          <pattern id="ocean-stipple-${esc(mapId)}" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="6" r="0.8" fill="#00ADD7" opacity="0.22"/>
            <circle cx="16" cy="18" r="0.7" fill="#C0B3B1" opacity="0.28"/>
            <path d="M8 12 Q12 10 16 12" fill="none" stroke="#00ADD7" stroke-width="0.55" opacity="0.18"/>
          </pattern>

          <!-- Organic forest canopy stipple for islands -->
          <pattern id="forest-hatch-${esc(mapId)}" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.2" fill="#00ADD7" opacity="0.18"/>
            <circle cx="8" cy="7" r="1.0" fill="#00ADD7" opacity="0.13"/>
          </pattern>

          <!-- Coral reef dotted halo pattern -->
          <filter id="soft-glow-${esc(mapId)}" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <!-- LAYER 1: OCEAN TEXTURE & FIELD-GUIDE FRAME -->
        <g id="layer-ocean-texture">
          <rect x="0" y="0" width="540" height="960" fill="#F2FAFC"/>
          <rect x="0" y="0" width="540" height="960" fill="url(#ocean-stipple-${esc(mapId)})"/>
          <rect x="14" y="14" width="512" height="932" fill="none" stroke="#00ADD7" stroke-width="1" opacity="0.35"/>
          <rect x="20" y="20" width="500" height="920" fill="none" stroke="#C0B3B1" stroke-width="0.8" stroke-dasharray="4 4" opacity="0.7"/>
        </g>

        <!-- LAYER 2: ORGANIC BATHYMETRY CONTOURS & SEA LABELS -->
        <g id="layer-bathymetry" fill="none" stroke="#00ADD7" opacity="0.22">
          <path d="M185 48 C155 150 152 340 164 475 C172 560 190 660 225 770 C248 840 278 915 335 925" stroke-width="1.1" stroke-dasharray="6 5"/>
          <path d="M312 48 C355 150 385 280 355 410 C320 515 296 600 335 715 C365 805 390 880 352 930" stroke-width="1.1" stroke-dasharray="6 5"/>
          <path d="M128 110 C105 260 112 435 142 565" stroke-width="0.8"/>
          <path d="M418 195 C438 335 422 505 395 655" stroke-width="0.8"/>
          <!-- Ten Degree Channel wave divider -->
          <path d="M68 574 Q120 562 172 574 T276 574 T380 574 T472 574" stroke-width="1.3" opacity="0.75"/>
          <path d="M88 584 Q140 572 192 584 T296 584 T400 584 T452 584" stroke-width="0.9" opacity="0.55"/>
        </g>

        <!-- LAYER 3: ILLUSTRATED CORAL REEF HALOS & MARINE HABITAT ARCS -->
        <g id="layer-coral-reefs" opacity="${selectedHabitat && selectedHabitat !== "Coral reefs" ? "0.25" : "0.75"}">
          <ellipse cx="322" cy="322" rx="44" ry="50" fill="none" stroke="#00ADD7" stroke-width="2" stroke-dasharray="2 5"/>
          <ellipse cx="222" cy="378" rx="38" ry="64" fill="none" stroke="#00ADD7" stroke-width="1.8" stroke-dasharray="2 5"/>
          <ellipse cx="252" cy="112" rx="42" ry="62" fill="none" stroke="#00ADD7" stroke-width="1.6" stroke-dasharray="2 6"/>
          <ellipse cx="285" cy="726" rx="38" ry="44" fill="none" stroke="#00ADD7" stroke-width="1.6" stroke-dasharray="2 5"/>
        </g>

        <!-- LAYER 4: INTERACTIVE ILLUSTRATED ISLAND SILHOUETTES -->
        <g id="layer-islands">
          ${ISLAND_REGIONS.map((island) => {
            const path = ISLAND_PATHS[island.id];
            const isSelected = selectedIsland === island.id;
            const isHighlighted =
              highlightedIslands.includes(island.id) ||
              (selectedHabitat && island.habitats.includes(selectedHabitat));
            const islandState = getIslandStatus(island.id);
            const isClosed =
              islandState.status === "TEMPORARILY_CLOSED" ||
              islandState.status === "PERMANENTLY_UNAVAILABLE";

            let fill = "#FFFFFF";
            let stroke = "#00ADD7";
            let strokeWidth = "1.7";

            if (isSelected) {
              fill = "#00ADD7";
              stroke = "#102026";
              strokeWidth = "2.2";
            } else if (isHighlighted) {
              fill = "rgba(0, 173, 215, 0.28)";
              stroke = "#00ADD7";
              strokeWidth = "2";
            } else if (isClosed && mode === "watch") {
              fill = "rgba(192, 179, 177, 0.34)";
              stroke = "#455961";
              strokeWidth = "1.5";
            }

            return `
            <g
              class="map-island js-map-island ${isSelected ? "map-island--active" : ""} ${
              isHighlighted ? "map-island--highlighted" : ""
            }"
              data-island-id="${esc(island.id)}"
              tabindex="0"
              role="button"
              aria-label="${esc(island.name)} — ${esc(ACCESS_STATUS_META[islandState.status]?.label || "")}"
            >
              <path d="${path}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>
              <path d="${path}" fill="url(#forest-hatch-${esc(mapId)})" pointer-events="none" opacity="${isSelected ? "0.18" : "0.75"}"/>
            </g>
            `;
          }).join("")}
        </g>

        <!-- LAYER 5: ILLUSTRATED NATURAL-HISTORY WILDLIFE VIGNETTES (DECORATIVE FIELD-GUIDE LINE ART) -->
        <g id="layer-wildlife-vignettes" fill="none" stroke="#00ADD7" stroke-width="1.2" opacity="0.48" pointer-events="none">
          <!-- Dolphin vignette near Ritchie's Archipelago -->
          <g transform="translate(388, 286) scale(0.52)">
            <path d="M10 38 Q36 10 68 24 Q92 34 110 20 Q98 34 114 44 Q86 44 62 48 Q34 52 10 38 Z"/>
            <path d="M48 18 Q54 6 62 21"/>
          </g>
          <!-- Sea turtle vignette near Little Andaman / Great Nicobar -->
          <g transform="translate(115, 488) scale(0.45)">
            <ellipse cx="45" cy="36" rx="26" ry="18"/>
            <path d="M71 36 Q84 32 88 36 Q84 40 71 36"/>
            <path d="M52 20 Q65 4 74 10 Q66 22 56 24"/>
            <path d="M52 52 Q65 68 74 62 Q66 50 56 48"/>
          </g>
          <!-- Hornbill silhouette vignette near Narcondam -->
          <g transform="translate(418, 92) scale(0.42)">
            <path d="M10 42 Q32 22 58 26 Q72 28 84 18 Q72 34 62 42 Q44 54 10 42 Z"/>
            <path d="M80 20 L102 18 L82 28"/>
          </g>
          <!-- Mangrove root vignette near Baratang -->
          <g transform="translate(132, 274) scale(0.55)">
            <path d="M30 8 L30 34 M30 22 Q20 30 14 42 M30 24 Q24 32 22 42 M30 22 Q40 30 46 42 M30 24 Q36 32 38 42"/>
            <path d="M16 14 Q30 2 44 14 Z"/>
          </g>
        </g>

        <!-- LAYER 6: GENERALISED SIGHTING MARKERS (WILDLIFE WATCH MODE ONLY — ZERO EXACT COORDS) -->
        ${
          mode === "watch"
            ? `
          <g id="layer-sighting-markers">
            ${ISLAND_REGIONS.map((island) => {
              const items = sightingsByIsland[island.id] || [];
              if (items.length === 0) return "";
              const hasSelected = items.some((s) => s.id === selectedSightingId);
              const hasRecentVerified = items.some(
                (s) => s.verificationStatus === "VERIFIED" && s.recency === "RECENT"
              );
              const { x, y } = island.mapAnchor;
              return `
              <g class="map-sighting-pin js-map-island" data-island-id="${esc(island.id)}" transform="translate(${x}, ${y})">
                <circle r="${hasSelected ? 18 : 13}" fill="#00ADD7" opacity="${hasSelected ? "0.35" : "0.18"}"/>
                <circle r="${hasSelected ? 11 : 9}" fill="${hasRecentVerified ? "#00ADD7" : "#455961"}" stroke="#FFFFFF" stroke-width="2"/>
                <text y="3.5" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">${items.length}</text>
              </g>
              `;
            }).join("")}
          </g>
        `
            : ""
        }

        <!-- LAYER 7: ISLAND LABELS & SEA INSCRIPTIONS -->
        <g id="layer-labels" font-family="Montserrat, sans-serif" pointer-events="none">
          <text x="64" y="64" font-size="9.5" font-weight="600" letter-spacing="2.8" fill="#00ADD7">BAY OF BENGAL</text>
          <text x="476" y="468" text-anchor="end" font-size="9.5" font-weight="600" letter-spacing="2.8" fill="#00ADD7">ANDAMAN SEA</text>
          <text x="270" y="564" text-anchor="middle" font-size="8.5" font-weight="600" letter-spacing="3.2" fill="#455961">TEN DEGREE CHANNEL</text>

          ${ISLAND_REGIONS.map((island) => {
            const SHORT_MAP_LABELS = {
              "north-andaman": "NORTH ANDAMAN",
              narcondam: "NARCONDAM ISLAND",
              "middle-andaman": "MIDDLE ANDAMAN",
              baratang: "BARATANG CREEKS",
              "ritchies-archipelago": "RITCHIE'S ARCHIPELAGO",
              "south-andaman": "SOUTH ANDAMAN",
              "little-andaman": "LITTLE ANDAMAN",
              "car-nicobar": "CAR NICOBAR",
              nancowry: "NANCOWRY GROUP",
              "great-nicobar": "GREAT NICOBAR",
            };
            const { x, y } = island.mapAnchor;
            const isRight = ["narcondam", "ritchies-archipelago", "nancowry", "great-nicobar"].includes(island.id);
            const lx = isRight ? x + 22 : x - 24;
            const anchor = isRight ? "start" : "end";
            const isSelected = selectedIsland === island.id;
            const st = getIslandStatus(island.id).status;
            const statusTag =
              st === "PERMANENTLY_UNAVAILABLE"
                ? "Protected"
                : st === "TEMPORARILY_CLOSED"
                ? "Closed"
                : st === "RESTRICTED"
                ? "Restricted"
                : "";
            return `
            <g>
              <line x1="${x}" y1="${y}" x2="${isRight ? lx - 4 : lx + 4}" y2="${y}" stroke="#C0B3B1" stroke-width="0.9"/>
              <text x="${lx}" y="${y + 3}" text-anchor="${anchor}" font-size="9.2" font-weight="${isSelected ? "700" : "600"}" letter-spacing="0.85" fill="${
              isSelected ? "#00ADD7" : "#102026"
            }">${esc(SHORT_MAP_LABELS[island.id] || island.name.toUpperCase())}</text>
              ${
                statusTag
                  ? `<text x="${lx}" y="${y + 14}" text-anchor="${anchor}" font-size="7.4" font-weight="600" letter-spacing="1.1" fill="#455961">[${esc(
                      statusTag.toUpperCase()
                    )}]</text>`
                  : ""
              }
            </g>
            `;
          }).join("")}
        </g>

        <!-- LAYER 8: NATURAL-HISTORY COMPASS ROSE -->
        <g id="layer-compass" transform="translate(465, 882)" pointer-events="none">
          <circle r="26" fill="#FFFFFF" fill-opacity="0.85" stroke="#00ADD7" stroke-width="1"/>
          <path d="M0 -20 L5 0 L0 20 L-5 0 Z" fill="#00ADD7" opacity="0.85"/>
          <path d="M-20 0 L0 -5 L20 0 L0 5 Z" fill="#C0B3B1"/>
          <text y="-29" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="9" font-weight="700" fill="#102026">N</text>
        </g>
      </svg>
    </div>

    <div class="map-legend">
      <span class="map-legend__item"><span class="map-legend__swatch" style="background:var(--color-primary);"></span> Selected / Active Zone</span>
      <span class="map-legend__item"><span class="map-legend__swatch" style="background:rgba(0,173,215,0.28);border:1px solid var(--color-primary);"></span> Matching Habitat / Range</span>
      ${
        mode === "watch"
          ? `<span class="map-legend__item"><span class="map-legend__swatch" style="background:var(--color-ink-muted);"></span> Historical / Protected Zone</span>`
          : ""
      }
      <span class="map-legend__item" style="margin-left:auto;color:var(--color-ink);">Generalised Ecological Zones Only · No Exact Nesting Coordinates</span>
    </div>
  </div>
  `;
}

  __exp.renderIllustratedMap = renderIllustratedMap;

  };

  __mods["src/components/Navbar.js"] = function (__exp, __req) {
/* ==========================================================================
   SHARED GLOBAL HEADER & RESPONSIVE MOBILE NAVIGATION
   Consistent across every page of the platform.
   ========================================================================== */

const { buildHref } = __req("src/services/router.js");
const { getState, permissions } = __req("src/services/store.js");
const { esc, renderLogo } = __req("src/utils/helpers.js");

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "Discover Wildlife", path: "/discover-wildlife" },
  { label: "Wildlife Watch", path: "/wildlife-watch" },
  { label: "Experiences", path: "/experiences" },
  { label: "Contribute", path: "/contribute" },
  { label: "Conservation", path: "/conservation" },
];

function renderNavbar(currentPath, hasHero = true) {
  const state = getState();
  const perms = permissions();
  const unreadCount = (state.notifications || []).filter((n) => !n.read).length;

  const isActive = (itemPath) => {
    if (itemPath === "/") return currentPath === "/";
    return currentPath === itemPath || currentPath.startsWith(itemPath + "/");
  };

  return `
  <header class="site-header ${hasHero ? "site-header--transparent" : "site-header--scrolled"}" id="site-header" data-has-hero="${hasHero}">
    <div class="container site-header__inner">
      <a href="${buildHref("/")}" data-link data-route="/" class="brand-logo-link" aria-label="Andaman & Nicobar Wildlife Platform Home">
        <span class="logo-variant-white">
          ${renderLogo("white", "MAIN HEADER TRANSPARENT HERO")}
        </span>
        <span class="logo-variant-blue">
          ${renderLogo("blue", "MAIN HEADER SCROLLED WHITE")}
        </span>
      </a>

      <nav class="primary-nav" aria-label="Main navigation">
        ${NAV_ITEMS.map(
          (item) => `
          <a href="${buildHref(item.path)}" data-link data-route="${item.path}" class="primary-nav__link ${
            isActive(item.path) ? "primary-nav__link--active" : ""
          }">${esc(item.label)}</a>
        `
        ).join("")}
      </nav>

      <div class="header-actions">
        <button type="button" class="icon-btn" id="open-search-btn" aria-label="Search platform" title="Search species, sightings, experiences, organisations">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <line x1="20" y1="20" x2="16.2" y2="16.2"></line>
          </svg>
        </button>

        ${
          perms.canAccessAdmin
            ? `<a href="${buildHref("/admin")}" data-link data-route="/admin" class="btn btn--sm ${
                currentPath === "/admin" ? "btn--primary" : "btn--outline"
              }" style="padding:0.48rem 0.9rem;">Dashboard</a>`
            : ""
        }

        <a href="${buildHref("/account")}" data-link data-route="/account" class="icon-btn" aria-label="Account and Notifications" title="${
    perms.isSignedIn ? `${esc(state.currentUser.name)} (${esc(perms.role)})` : "Sign In / Register"
  }">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          ${unreadCount > 0 ? `<span class="notif-dot" aria-label="${unreadCount} unread notifications"></span>` : ""}
        </a>

        <button type="button" class="icon-btn mobile-menu-toggle" id="mobile-menu-open" aria-label="Open navigation menu">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <a href="${buildHref("/")}" data-link data-route="/" class="brand-logo-link">
          ${renderLogo("blue", "MOBILE NAVIGATION DRAWER")}
        </a>
        <button type="button" class="icon-btn" id="mobile-menu-close" aria-label="Close navigation menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="mobile-drawer__links">
        ${NAV_ITEMS.map(
          (item) => `
          <a href="${buildHref(item.path)}" data-link data-route="${item.path}" class="mobile-drawer__link ${
            isActive(item.path) ? "mobile-drawer__link--active" : ""
          }">${esc(item.label)}</a>
        `
        ).join("")}
        <div class="divider-line" style="margin-block:0.75rem;"></div>
        <a href="${buildHref("/account")}" data-link data-route="/account" class="mobile-drawer__link" style="font-size:1.1rem;">
          ${perms.isSignedIn ? `Account (${esc(perms.role.replace("_", " "))})` : "Sign In / Register"}
        </a>
        ${
          perms.canAccessAdmin
            ? `<a href="${buildHref("/admin")}" data-link data-route="/admin" class="mobile-drawer__link" style="font-size:1.1rem;color:var(--color-primary);">Admin &amp; Conservation Dashboard</a>`
            : ""
        }
      </div>
    </div>
    <p class="meta-text">THE ISLANDS BELONG TO THEIR WILDLIFE. WE ARE SIMPLY VISITORS.</p>
  </div>
  `;
}

function bindNavbarEvents(onOpenSearch) {
  const header = document.getElementById("site-header");
  if (header && header.dataset.hasHero === "true") {
    const updateScroll = () => {
      const scrolled = window.scrollY > 48;
      header.classList.toggle("site-header--scrolled", scrolled);
    };
    window.removeEventListener("scroll", window.__navScrollHandler);
    window.__navScrollHandler = updateScroll;
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
  }

  const drawer = document.getElementById("mobile-drawer");
  const openBtn = document.getElementById("mobile-menu-open");
  const closeBtn = document.getElementById("mobile-menu-close");

  if (openBtn && drawer) {
    openBtn.addEventListener("click", () => {
      drawer.classList.add("mobile-drawer--open");
      drawer.setAttribute("aria-hidden", "false");
    });
  }
  if (closeBtn && drawer) {
    closeBtn.addEventListener("click", () => {
      drawer.classList.remove("mobile-drawer--open");
      drawer.setAttribute("aria-hidden", "true");
    });
  }
  if (drawer) {
    drawer.querySelectorAll("a[data-link]").forEach((a) => {
      a.addEventListener("click", () => drawer.classList.remove("mobile-drawer--open"));
    });
  }

  const searchBtn = document.getElementById("open-search-btn");
  if (searchBtn && onOpenSearch) {
    searchBtn.addEventListener("click", onOpenSearch);
  }
}

  __exp.renderNavbar = renderNavbar;
  __exp.bindNavbarEvents = bindNavbarEvents;

  };

  __mods["src/components/SearchModal.js"] = function (__exp, __req) {
/* ==========================================================================
   GLOBAL IMAGE-LED SEARCH OVERLAY
   Searches across Species, Wildlife Sightings, Experiences, Conservation
   Initiatives, Islands/Locations, and Verified Organisations.
   ========================================================================== */

const { ISLAND_REGIONS } = __req("src/data/islands.js");
const { ORGANISATIONS } = __req("src/data/organisations.js");
const { CONSERVATION_INITIATIVES } = __req("src/data/conservation.js");
const { getAllSpecies, getState } = __req("src/services/store.js");
const { buildHref } = __req("src/services/router.js");
const { esc, renderPhoto } = __req("src/utils/helpers.js");

function renderSearchModalShell() {
  return `
  <div class="search-overlay" id="global-search-overlay" role="dialog" aria-modal="true" aria-label="Search platform">
    <div class="search-modal">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1.25rem;">
        <div>
          <span class="eyebrow">Platform Search</span>
          <h2 class="display-sm" style="margin-top:0.35rem;">Search Species, Sightings, Experiences &amp; Conservation</h2>
        </div>
        <button type="button" class="icon-btn" id="close-search-btn" aria-label="Close search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      <input
        type="search"
        id="global-search-input"
        class="input"
        placeholder="Search e.g. Dugong, Megapode, Leatherback, Wandoor, ReefWatch, mangrove..."
        autocomplete="off"
        style="font-size:1.08rem;padding:1rem 1.15rem;"
      />

      <div id="global-search-results" style="margin-top:1.5rem;max-height:62vh;overflow-y:auto;"></div>
    </div>
  </div>
  `;
}

function bindSearchModalEvents() {
  const overlay = document.getElementById("global-search-overlay");
  const closeBtn = document.getElementById("close-search-btn");
  const input = document.getElementById("global-search-input");
  const resultsEl = document.getElementById("global-search-results");
  if (!overlay || !input || !resultsEl) return;

  const close = () => overlay.classList.remove("search-overlay--open");
  const open = () => {
    overlay.classList.add("search-overlay--open");
    renderResults(input.value);
    setTimeout(() => input.focus(), 60);
  };

  window.__openGlobalSearch = open;

  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("search-overlay--open")) close();
  });

  function renderResults(rawQuery) {
    const q = (rawQuery || "").trim().toLowerCase();
    const state = getState();
    const allSpecies = getAllSpecies();

    if (!q) {
      resultsEl.innerHTML = `
        <p class="meta-text" style="margin:0 0 1rem;">POPULAR SEARCH DESTINATIONS</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
          ${["Dugong", "Leatherback", "Nicobar Megapode", "Dolphin", "Mangrove", "ReefWatch", "ANET", "Wandoor"]
            .map(
              (term) =>
                `<button type="button" class="btn btn--subtle btn--sm js-quick-search" data-term="${esc(term)}">${esc(
                  term
                )}</button>`
            )
            .join("")}
        </div>
      `;
      resultsEl.querySelectorAll(".js-quick-search").forEach((btn) => {
        btn.addEventListener("click", () => {
          input.value = btn.dataset.term;
          renderResults(btn.dataset.term);
        });
      });
      return;
    }

    const matchedSpecies = allSpecies.filter((s) =>
      [s.commonName, s.scientificName, ...(s.alternativeNames || []), ...s.habitats, s.distribution]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
    const matchedSightings = state.sightings.filter(
      (s) =>
        s.verificationStatus === "VERIFIED" &&
        [s.speciesName, s.scientificName, s.generalisedLocation, s.habitat, s.notes].join(" ").toLowerCase().includes(q)
    );
    const matchedExperiences = state.experiences.filter((e) =>
      [e.title, e.description, e.generalMeetingLocation, ...e.habitats].join(" ").toLowerCase().includes(q)
    );
    const matchedInitiatives = CONSERVATION_INITIATIVES.filter((i) =>
      [i.title, i.shortDescription, i.generalLocation, ...i.habitats].join(" ").toLowerCase().includes(q)
    );
    const matchedOrgs = ORGANISATIONS.filter((o) =>
      [o.name, o.tagline, o.mission, o.geographicArea].join(" ").toLowerCase().includes(q)
    );
    const matchedIslands = ISLAND_REGIONS.filter((r) =>
      [r.name, r.group, r.summary, ...r.habitats].join(" ").toLowerCase().includes(q)
    );

    const total =
      matchedSpecies.length +
      matchedSightings.length +
      matchedExperiences.length +
      matchedInitiatives.length +
      matchedOrgs.length +
      matchedIslands.length;

    if (total === 0) {
      resultsEl.innerHTML = `<div class="notice-box"><p style="margin:0;">No species, sightings, experiences, or organisations matched "<strong>${esc(
        rawQuery
      )}</strong>". Try searching by species common name, scientific name, habitat, or island region.</p></div>`;
      return;
    }

    const row = (imgKey, badge, title, subtitle, route) => `
      <a href="${buildHref(route)}" data-link data-route="${esc(route)}" class="js-search-nav" style="display:grid;grid-template-columns:84px 1fr;gap:1rem;align-items:center;padding:0.7rem;border:1px solid var(--color-secondary-hairline);margin-bottom:0.65rem;color:var(--color-ink);">
        <div style="width:84px;height:62px;overflow:hidden;background:var(--color-surface-subtle);">
          ${renderPhoto(imgKey, { className: "w-full h-full", overrides: state.mediaOverrides })}
        </div>
        <div>
          <span class="meta-text" style="color:var(--color-primary);font-weight:600;text-transform:uppercase;">${esc(badge)}</span>
          <div style="font-family:var(--font-aquatico);letter-spacing:0.04em;text-transform:uppercase;font-size:0.95rem;">${esc(title)}</div>
          <div class="meta-text">${esc(subtitle)}</div>
        </div>
      </a>
    `;

    let html = `<p class="meta-text" style="margin:0 0 1rem;">${total} MATCHING RESULT${total === 1 ? "" : "S"}</p>`;
    matchedSpecies.slice(0, 5).forEach((s) => {
      html += row(s.mediaKey, `Species · ${s.conservationStatus}`, s.commonName, s.scientificName, `/discover-wildlife/${s.slug}`);
    });
    matchedExperiences.slice(0, 4).forEach((e) => {
      html += row(e.mediaKey, `Experience · ${e.date}`, e.title, e.generalMeetingLocation, `/experiences/${e.categorySlug}/${e.slug}`);
    });
    matchedInitiatives.slice(0, 4).forEach((i) => {
      html += row(i.mediaKey, `Conservation · ${i.statusLabel}`, i.title, i.generalLocation, `/conservation/${i.categorySlug}/${i.slug}`);
    });
    matchedOrgs.slice(0, 4).forEach((o) => {
      html += row(o.mediaKey, "Verified Organisation", o.name, o.geographicArea, `/contribute/${o.slug}`);
    });
    matchedSightings.slice(0, 3).forEach((s) => {
      html += row(s.mediaKey, `Verified Sighting · ${s.observedDate}`, s.speciesName, s.generalisedLocation, `/wildlife-watch/sighting/${s.id}`);
    });
    matchedIslands.slice(0, 3).forEach((r) => {
      html += row("homepageHero", `Island Region · ${r.group}`, r.name, r.habitats.join(" · "), `/discover-wildlife?island=${r.id}`);
    });

    resultsEl.innerHTML = html;
    resultsEl.querySelectorAll(".js-search-nav").forEach((a) => a.addEventListener("click", close));
  }

  input.addEventListener("input", () => renderResults(input.value));
}

  __exp.renderSearchModalShell = renderSearchModalShell;
  __exp.bindSearchModalEvents = bindSearchModalEvents;

  };

  __mods["src/components/SeasonalCalendar.js"] = function (__exp, __req) {
/* ==========================================================================
   INTERACTIVE 12-MONTH SEASONAL WILDLIFE CALENDAR
   Shared by Discover Wildlife species profiles & Wildlife Watch (When To Watch).
   Explicitly separates Historical Seasonal Patterns, Current Verified Sightings,
   and Potential Responsible Observation Advisories.
   ========================================================================== */

const { esc, formatDate } = __req("src/utils/helpers.js");

function renderSeasonalCalendar(species, { selectedMonth = 11, verifiedSightings = [], containerId = "seasonal-calendar" } = {}) {
  const cal = species.seasonalCalendar;

  if (!cal || !cal.available || !cal.months || cal.months.length === 0) {
    return `
    <div class="calendar-card" id="${esc(containerId)}">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
        <div>
          <span class="eyebrow">Seasonal Presence &amp; Activity</span>
          <h3 class="display-sm" style="margin-top:0.5rem;">${esc(species.commonName)} — 12-Month Calendar</h3>
        </div>
        <span class="tag tag--muted">Data Transparency</span>
      </div>
      <div class="notice-box notice-box--restricted" style="margin-top:1.25rem;">
        <p style="margin:0 0 0.5rem;font-weight:600;">Seasonal information currently unavailable.</p>
        <p class="meta-text" style="margin:0;line-height:1.65;">
          ${esc(
            cal && cal.confidence
              ? cal.confidence
              : "Reliable month-by-month seasonal activity data is not published for this species. We do not invent seasonal schedules."
          )}
          ${cal && cal.source ? ` Source: ${esc(cal.source)}.` : ""}
        </p>
      </div>
    </div>
    `;
  }

  const active = cal.months[selectedMonth] || cal.months[0];
  const recentVerified = verifiedSightings.filter(
    (s) => s.speciesId === species.id && s.verificationStatus === "VERIFIED" && s.recency === "RECENT"
  );

  return `
  <div class="calendar-card" id="${esc(containerId)}" data-species-id="${esc(species.id)}">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem;">
      <div>
        <span class="eyebrow">Historical Seasonal Patterns (Advisory Only)</span>
        <h3 class="display-sm" style="margin-top:0.45rem;">${esc(species.commonName)} — 12-Month Activity Calendar</h3>
      </div>
      <span class="tag">${esc(species.residencyStatus)}</span>
    </div>

    <p class="meta-text" style="margin:0.85rem 0 0;line-height:1.6;">
      Select any month below to inspect documented natural activity patterns. Wildlife behaviour is wild and unpredictable—historical presence never guarantees a current sighting.
    </p>

    <div class="calendar-months" role="tablist" aria-label="12-month seasonal activity selector">
      ${cal.months
        .map((m) => {
          const isSelected = m.index === selectedMonth;
          const hasBreedingOrNesting = m.activityTypes.some((t) =>
            /nesting|breeding|hatching|migration|arrival|departure/i.test(t)
          );
          const hasViewing = m.activityTypes.some((t) => /viewing/i.test(t));
          return `
          <button
            type="button"
            role="tab"
            aria-selected="${isSelected}"
            class="month-cell ${isSelected ? "month-cell--selected" : ""} js-calendar-month"
            data-month-index="${m.index}"
          >
            <span class="month-cell__name">${esc(m.month)}</span>
            <span class="month-cell__dots" aria-hidden="true">
              ${m.present ? '<span class="month-dot month-dot--present" title="Documented Presence"></span>' : ""}
              ${hasBreedingOrNesting ? '<span class="month-dot month-dot--breeding" title="Breeding / Nesting / Migration"></span>' : ""}
              ${hasViewing ? '<span class="month-dot month-dot--peak" title="Advisory Viewing Window"></span>' : ""}
            </span>
          </button>
        `;
        })
        .join("")}
    </div>

    <div style="display:flex;flex-wrap:wrap;gap:1.25rem;margin-bottom:1.25rem;" class="meta-text">
      <span class="map-legend__item"><span class="month-dot month-dot--present"></span> Documented Presence</span>
      <span class="map-legend__item"><span class="month-dot month-dot--breeding"></span> Breeding / Nesting / Migration</span>
      <span class="map-legend__item"><span class="month-dot month-dot--peak"></span> Advisory Responsible Viewing Window</span>
    </div>

    <div class="calendar-detail-box">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.75rem;">
        <strong style="font-family:var(--font-aquatico);letter-spacing:0.06em;text-transform:uppercase;font-size:1.05rem;">
          ${esc(active.month)} — ${esc(active.primaryActivity)}
        </strong>
        <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
          ${
            active.activityTypes.length
              ? active.activityTypes.map((t) => `<span class="tag">${esc(t)}</span>`).join("")
              : '<span class="tag tag--muted">Low / Offshore Activity</span>'
          }
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;margin-top:0.85rem;">
        <div>
          <div class="field-label" style="color:var(--color-primary);">1. Historical Seasonal Pattern</div>
          <p style="margin:0;font-size:0.94rem;">${esc(active.advisoryNote)}</p>
        </div>
        <div>
          <div class="field-label" style="color:var(--color-primary);">2. Responsible Observation Advisory</div>
          <p style="margin:0;font-size:0.94rem;">${esc(active.publicViewingNote)}</p>
        </div>
        <div>
          <div class="field-label" style="color:var(--color-primary);">3. Current Verified Observations</div>
          <p style="margin:0;font-size:0.94rem;">
            ${
              recentVerified.length > 0
                ? `${recentVerified.length} recent verified demonstration record(s). Latest: ${formatDate(
                    recentVerified[0].observedDate
                  )} (${esc(recentVerified[0].generalisedLocation)}).`
                : "No live/recent verified public sightings logged for the current period."
            }
          </p>
        </div>
      </div>

      <div class="divider-line" style="margin-block:1rem;"></div>
      <div class="meta-text" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.5rem;">
        <span><strong>Source:</strong> ${esc(cal.source)}</span>
        <span><strong>Confidence:</strong> ${esc(cal.confidence)} · Updated ${esc(species.lastUpdated)}</span>
      </div>
    </div>
  </div>
  `;
}

  __exp.renderSeasonalCalendar = renderSeasonalCalendar;

  };

  __mods["src/components/SpeciesCard.js"] = function (__exp, __req) {
/* ==========================================================================
   EDITORIAL SPECIES CARD COMPONENT
   Used across Homepage Wildlife of the Season & Discover Wildlife Explorer.
   ========================================================================== */

const { buildHref } = __req("src/services/router.js");
const { getMedia } = __req("src/data/mediaRegistry.js");
const { getState } = __req("src/services/store.js");
const { esc, renderPhoto } = __req("src/utils/helpers.js");

function renderSpeciesCard(species, { layout = "standard", showMapButton = false, isHighlighted = false } = {}) {
  const { mediaOverrides } = getState();
  const media = getMedia(species.mediaKey, mediaOverrides);
  const statusTagClass = media.isPlaceholder ? "tag--dark" : "tag--white";
  const cardMod =
    layout === "featured"
      ? "species-card--featured"
      : layout === "portrait"
      ? "species-card--portrait"
      : "";

  return `
  <article class="species-card ${cardMod}" data-species-id="${esc(species.id)}" style="${
    isHighlighted ? "outline:2px solid var(--color-primary);outline-offset:6px;" : ""
  }">
    <a href="${buildHref(`/discover-wildlife/${species.slug}`)}" data-link data-route="/discover-wildlife/${esc(
    species.slug
  )}" class="species-card__media" aria-label="View profile of ${esc(species.commonName)}">
      ${renderPhoto(species.mediaKey, { overrides: mediaOverrides })}
      <div class="species-card__overlay-tags">
        <span class="tag tag--solid">${esc(species.distribution)}</span>
        <span class="tag ${statusTagClass}">${esc(species.conservationStatus)}</span>
      </div>
    </a>

    <div class="species-card__body">
      <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.35rem;">
        ${species.categories.map((cat) => `<span class="meta-text" style="color:var(--color-primary);font-weight:600;text-transform:uppercase;">${esc(cat)}</span>`).join('<span class="meta-text">·</span>')}
        <span class="meta-text">· ${esc(species.residencyStatus)}</span>
      </div>

      <a href="${buildHref(`/discover-wildlife/${species.slug}`)}" data-link data-route="/discover-wildlife/${esc(
    species.slug
  )}">
        <h3 class="species-card__title">${esc(species.commonName)}</h3>
      </a>
      <div class="scientific-name">${esc(species.scientificName)}</div>

      <p class="species-card__excerpt">${esc(species.shortDescription)}</p>

      <div class="species-card__footer">
        <a href="${buildHref(`/discover-wildlife/${species.slug}`)}" data-link data-route="/discover-wildlife/${esc(
    species.slug
  )}" class="text-link">View Details &rarr;</a>

        ${
          showMapButton
            ? `<button type="button" class="btn btn--subtle btn--sm js-highlight-species-map" data-species-id="${esc(
                species.id
              )}">${isHighlighted ? "On Map" : "Locate Range"}</button>`
            : `<a href="${buildHref(`/wildlife-watch?species=${species.slug}`)}" data-link data-route="/wildlife-watch?species=${esc(
                species.slug
              )}" class="meta-text" style="font-weight:600;color:var(--color-primary);text-transform:uppercase;">Watch &rarr;</a>`
        }
      </div>
    </div>
  </article>
  `;
}

  __exp.renderSpeciesCard = renderSpeciesCard;

  };

  __mods["src/data/conservation.js"] = function (__exp, __req) {
/* ==========================================================================
   CONSERVATION INITIATIVES DATABASE (INITIATIVE-FIRST ARCHITECTURE)
   Implements 06 — CONSERVATION PAGE specification:
   - 5 Primary Conservation Categories
   - Detailed Individual Initiatives (explicitly labelled DEMO / ILLUSTRATIVE
     where demonstration volunteer openings are provided)
   - Linked via shared organisationId to src/data/organisations.js
   - Linked via shared speciesIds to src/data/species.js
   ========================================================================== */

const CONSERVATION_CATEGORIES = [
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

const CONSERVATION_INITIATIVES = [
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

function getConservationCategory(slug) {
  return CONSERVATION_CATEGORIES.find((c) => c.slug === slug) || null;
}

function getConservationInitiative(slug) {
  return CONSERVATION_INITIATIVES.find((i) => i.slug === slug || i.id === slug) || null;
}

  __exp.getConservationCategory = getConservationCategory;
  __exp.getConservationInitiative = getConservationInitiative;
  __exp.CONSERVATION_CATEGORIES = CONSERVATION_CATEGORIES;
  __exp.CONSERVATION_INITIATIVES = CONSERVATION_INITIATIVES;

  };

  __mods["src/data/experiences.js"] = function (__exp, __req) {
/* ==========================================================================
   RESPONSIBLE WILDLIFE EXPERIENCES DATABASE
   Small-group, conservation-first experiences managed with configurable
   ecological capacity limits and strict non-guarantee wildlife policies.
   NOTE: Prototype demonstration dates and schedules are clearly labelled.
   ========================================================================== */

const EXPERIENCE_CATEGORIES = [
  {
    slug: "turtle-conservation",
    title: "Turtle Conservation Programmes",
    shortTitle: "Turtle Conservation",
    mediaKey: "turtleObservation",
    description:
      "Authorised daytime nesting-habitat education, beach monitoring briefings, and non-intrusive sea turtle conservation programmes led by qualified conservation personnel.",
    ecologicalNote:
      "Zero contact with turtles, eggs, or hatchlings. No flash photography. Exact nesting beaches are never published.",
  },
  {
    slug: "marine-biodiversity",
    title: "Marine Biodiversity Experiences",
    shortTitle: "Marine Biodiversity",
    mediaKey: "coralReef",
    description:
      "Small-group passive coral reef briefings, seagrass ecology sessions, and low-impact coastal marine observation led by certified marine naturalists.",
    ecologicalNote:
      "Reef-safe sun protection, neutral buoyancy, zero coral contact, and anchor-free mooring strictly required.",
  },
  {
    slug: "guided-observation",
    title: "Guided Wildlife Observation",
    shortTitle: "Guided Observation",
    mediaKey: "guidedMarineWatch",
    description:
      "Respectful vessel-based marine mammal observation and coastal shorebird viewing operating strictly under wildlife-first distance and duration protocols.",
    ecologicalNote:
      "Wild animals are never pursued, circled, or guaranteed. Observation ends immediately if animals show stress.",
  },
  {
    slug: "forest-walks",
    title: "Forest Biodiversity Walks",
    shortTitle: "Forest Walks",
    mediaKey: "forestWalk",
    description:
      "Quiet dawn walks along approved Andaman evergreen forest trails and mangrove boardwalks to discover endemic birds, reptiles, and island canopy ecology.",
    ecologicalNote:
      "No bird-call playback, small silent groups on designated trails only.",
  },
  {
    slug: "beach-cleanups",
    title: "Beach Clean-ups & Marine Debris Action",
    shortTitle: "Beach Clean-ups",
    mediaKey: "beachCleanup",
    description:
      "Organised coastal debris clean-ups and ghost-gear documentation initiatives removing washed-up plastics from critical marine and coastal habitats.",
    ecologicalNote:
      "Conducted outside active nesting hours with full waste-sorting and safe disposal protocols.",
  },
  {
    slug: "volunteer-programmes",
    title: "Educational & Volunteer Conservation",
    shortTitle: "Volunteer & Education",
    mediaKey: "biodiversitySurvey",
    description:
      "Structured conservation field workshops, coastal citizen documentation, and mangrove awareness sessions connecting visitors with local conservation teams.",
    ecologicalNote:
      "All activities are supervised by qualified personnel and prioritise habitat welfare.",
  },
];

const INITIAL_EXPERIENCES = [
  {
    id: "exp-leatherback-turtle-programme",
    slug: "leatherback-turtle-conservation-monitoring-briefing",
    categorySlug: "turtle-conservation",
    title: "Leatherback Sea Turtle Conservation & Beach Monitoring Programme",
    isDemo: true,
    mediaKey: "turtleObservation",
    date: "2026-12-06",
    startTime: "05:30 AM",
    duration: "3.5 Hours",
    generalMeetingLocation: "Wandoor Conservation Orientation Centre, South Andaman (Generalised Meeting Point)",
    islandId: "south-andaman",
    habitats: ["Beaches", "Coastal waters"],
    speciesIds: ["leatherback-sea-turtle", "green-sea-turtle", "hawksbill-sea-turtle"],
    organisationId: "anet",
    guideName: "Dr. Meera Subramanian (Demo Verified Marine Biologist)",
    guideCredentials: "Sea Turtle Ecology Researcher · 11 Years Andaman Field Monitoring",
    maxCapacity: 10,
    status: "SCHEDULED",
    conservationObjective:
      "Educate visitors on Indian Ocean Leatherback and Green Sea Turtle nesting ecology, non-invasive track identification, and dark-beach habitat protection without disturbing nesting females or hatchlings.",
    description:
      "Designed strictly around sea turtle protection protocols, this dawn educational monitoring walk introduces a maximum of ten participants to non-invasive beach monitoring methods. Guided by qualified conservation personnel, participants learn how researchers record crawl tracks, assess beach erosion, remove washed-up debris obstacles, and monitor coastal lighting impacts.",
    turtleProtectionRules: [
      "Strictly zero touching of nesting turtles, eggs, or emerging hatchlings.",
      "Zero flash photography, torch beams, or bright phone screens on or near coastal beaches.",
      "Exact active nesting beach coordinates are never disclosed publicly.",
      "Observation is controlled exclusively by qualified conservation personnel; if conditions are unsuitable for turtles, the organiser may postpone, modify, or cancel the activity.",
      "Participation does NOT guarantee a sea turtle sighting."
    ],
    safetyRequirements: "Moderate early-morning walking over soft coastal sand (3 km total). Follow guide instructions continuously.",
    eligibility: "Minimum age 12 years (minors accompanied by an adult guardian). Mandatory pre-walk conservation pledge.",
    equipmentRequired: "Refillable water bottle, muted earth-tone clothing, sun cap, closed-toe walking sandals, binoculars optional.",
    observationGuidelines: [
      "Remain behind the conservation lead at all times.",
      "Speak in quiet tones; leave all shells, driftwood, and natural beach features untouched.",
      "Pack out every item brought onto the shore."
    ],
    cancellationPolicy:
      "Free participant cancellation up to 48 hours prior. Organisers reserve unconditional authority to cancel or reschedule immediately if weather, tide, or sensitive wildlife activity makes human presence unsuitable.",
    relatedConservationId: "demo-sea-turtle-monitoring",
    initialRegistrations: [
      {
        registrationId: "AN-EXP-1041",
        name: "Aarav Menon",
        email: "aarav.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-12",
        groupAssignment: "Group A",
        attendance: "EXPECTED",
        publicConsent: true,
        emergencyContact: "+91 98000 00001 (Demo)",
        specialRequirements: "None",
      },
      {
        registrationId: "AN-EXP-1042",
        name: "Priya Nair",
        email: "priya.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-14",
        groupAssignment: "Group A",
        attendance: "EXPECTED",
        publicConsent: false,
        emergencyContact: "+91 98000 00002 (Demo)",
        specialRequirements: "Vegetarian refreshments if provided",
      },
      {
        registrationId: "AN-EXP-1043",
        name: "Rohan Deshmukh",
        email: "rohan.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-15",
        groupAssignment: "Group A",
        attendance: "EXPECTED",
        publicConsent: true,
        emergencyContact: "+91 98000 00003 (Demo)",
        specialRequirements: "None",
      },
      {
        registrationId: "AN-EXP-1044",
        name: "Elena Rostova",
        email: "elena.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-16",
        groupAssignment: "Group A",
        attendance: "EXPECTED",
        publicConsent: false,
        emergencyContact: "+44 7700 900004 (Demo)",
        specialRequirements: "None",
      },
      {
        registrationId: "AN-EXP-1045",
        name: "Kabir Sen",
        email: "kabir.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-17",
        groupAssignment: "Group A",
        attendance: "EXPECTED",
        publicConsent: true,
        emergencyContact: "+91 98000 00005 (Demo)",
        specialRequirements: "None",
      },
      {
        registrationId: "AN-EXP-1046",
        name: "Ananya Iyer",
        email: "ananya.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-18",
        groupAssignment: "Group A",
        attendance: "EXPECTED",
        publicConsent: false,
        emergencyContact: "+91 98000 00006 (Demo)",
        specialRequirements: "None",
      },
      {
        registrationId: "AN-EXP-1047",
        name: "Devika Rao",
        email: "devika.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-19",
        groupAssignment: "Group A",
        attendance: "EXPECTED",
        publicConsent: true,
        emergencyContact: "+91 98000 00007 (Demo)",
        specialRequirements: "None",
      },
    ],
  },
  {
    id: "exp-dolphin-distance-watch",
    slug: "calm-seas-dolphin-marine-observation",
    categorySlug: "guided-observation",
    title: "Calm-Seas Coastal Dolphin & Marine Megafauna Observation",
    isDemo: true,
    mediaKey: "guidedMarineWatch",
    date: "2026-12-09",
    startTime: "06:15 AM",
    duration: "3 Hours",
    generalMeetingLocation: "Swaraj Dweep Eco-Jetty Briefing Point, Ritchie's Archipelago",
    islandId: "ritchies-archipelago",
    habitats: ["Coastal waters", "Open ocean", "Coral reefs"],
    speciesIds: ["indo-pacific-bottlenose-dolphin", "spinner-dolphin", "dugong"],
    organisationId: "reefwatch-marine",
    guideName: "Vikramaditya Roy (Demo Certified Marine Naturalist)",
    guideCredentials: "Licensed Marine Wildlife Observer · Cetacean Acoustics Specialist",
    maxCapacity: 12,
    status: "SCHEDULED",
    conservationObjective:
      "Demonstrate non-pursuing, idle-engine cetacean viewing standards while educating visitors on seagrass protection and underwater noise reduction.",
    description:
      "Aback a low-noise vessel capped strictly at 12 guests, this early morning marine transect travels slowly along outer reef passages of Ritchie's Archipelago. If wild dolphins are naturally spotted, the vessel maintains a 100-metre parallel buffer and shifts to idle—allowing wildlife to move strictly on their own terms.",
    safetyRequirements: "Life jackets mandatory during transit; basic comfort aboard a calm-water vessel.",
    eligibility: "Minimum age 8 years. Not suitable for severe motion sickness.",
    equipmentRequired: "Binoculars, polarised sunglasses, reef-safe sun protection, windbreaker, reusable bottle.",
    observationGuidelines: [
      "Zero vessel pursuit, circling, or swimming with dolphins.",
      "Engines shift to neutral if animals approach voluntarily.",
      "Wild sightings are natural occurrences and are never guaranteed."
    ],
    cancellationPolicy:
      "Cancelled automatically with full notice if swell exceeds safe observation limits or if coastal conservation advisories restrict marine transit.",
    relatedConservationId: "demo-marine-rescue-support",
    initialRegistrations: [
      {
        registrationId: "AN-EXP-2011",
        name: "Siddharth Verma",
        email: "sid.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-15",
        groupAssignment: "Vessel 1",
        attendance: "EXPECTED",
        publicConsent: true,
        emergencyContact: "+91 98000 00011 (Demo)",
        specialRequirements: "None",
      },
      {
        registrationId: "AN-EXP-2012",
        name: "Maya Krishnan",
        email: "maya.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-16",
        groupAssignment: "Vessel 1",
        attendance: "EXPECTED",
        publicConsent: false,
        emergencyContact: "+91 98000 00012 (Demo)",
        specialRequirements: "None",
      },
      {
        registrationId: "AN-EXP-2013",
        name: "Nikhil Joshi",
        email: "nikhil.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-17",
        groupAssignment: "Vessel 1",
        attendance: "EXPECTED",
        publicConsent: true,
        emergencyContact: "+91 98000 00013 (Demo)",
        specialRequirements: "None",
      },
    ],
  },
  {
    id: "exp-south-andaman-bird-walk",
    slug: "south-andaman-endemic-rainforest-bird-walk",
    categorySlug: "forest-walks",
    title: "Mount Manipur Endemic Rainforest Biodiversity Walk",
    isDemo: true,
    mediaKey: "forestWalk",
    date: "2026-12-12",
    startTime: "05:45 AM",
    duration: "3 Hours",
    generalMeetingLocation: "Mount Manipur Trailhead Orientation Gate, South Andaman",
    islandId: "south-andaman",
    habitats: ["Tropical forests"],
    speciesIds: ["andaman-woodpecker", "andaman-day-gecko", "andaman-wild-pig"],
    organisationId: "bnhs",
    guideName: "Tapan Halder (Demo Local Ornithologist Guide)",
    guideCredentials: "Andaman Naturalist · 14 Years Island Avian Field Guiding",
    maxCapacity: 10,
    status: "SCHEDULED",
    conservationObjective:
      "Promote silent, playback-free observation of endemic Andaman canopy birds and highlight the ecological role of old-growth evergreen trees.",
    description:
      "Step quietly into primary tropical evergreen forest at first light with an experienced Andaman naturalist. Moving slowly in a small group capped at ten participants, listen for the resonant calls of the endemic Andaman Woodpecker, spot jewel-green Andaman Day Geckos on sunlit palms, and explore towering Dipterocarpus trees.",
    safetyRequirements: "3.5 km trail with gentle elevation; sturdy closed walking shoes required.",
    eligibility: "Minimum age 10 years. Able to walk quietly for 2.5–3 hours.",
    equipmentRequired: "Binoculars (recommended 8x42), muted earth-tone attire, closed shoes, reusable water bottle.",
    observationGuidelines: [
      "Zero audio playback or call imitation.",
      "Remain strictly on marked forest trails; never pick plants or handle reptiles/insects."
    ],
    cancellationPolicy: "Cancelled or postponed in case of heavy forest rainstorms or Forest Department trail advisories.",
    relatedConservationId: "demo-island-biodiversity-monitoring",
    initialRegistrations: [
      {
        registrationId: "AN-EXP-3001",
        name: "Farhan Ali",
        email: "farhan.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-18",
        groupAssignment: "Trail Group 1",
        attendance: "EXPECTED",
        publicConsent: true,
        emergencyContact: "+91 98000 00021 (Demo)",
        specialRequirements: "None",
      },
      {
        registrationId: "AN-EXP-3002",
        name: "Claire Dubois",
        email: "claire.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-19",
        groupAssignment: "Trail Group 1",
        attendance: "EXPECTED",
        publicConsent: true,
        emergencyContact: "+33 6 00 00 00 22 (Demo)",
        specialRequirements: "None",
      },
    ],
  },
  {
    id: "exp-wandoor-coral-reef-briefing",
    slug: "wandoor-coral-reef-ecological-snorkel",
    categorySlug: "marine-biodiversity",
    title: "Wandoor Marine Park Coral Ecology Briefing & Passive Snorkel",
    isDemo: true,
    mediaKey: "coralReef",
    date: "2026-12-14",
    startTime: "08:00 AM",
    duration: "4 Hours",
    generalMeetingLocation: "Wandoor Marine Park Eco-Interpretation Jetty, South Andaman",
    islandId: "south-andaman",
    habitats: ["Coral reefs", "Coastal waters"],
    speciesIds: ["hawksbill-sea-turtle", "green-sea-turtle", "humphead-wrasse", "reef-manta-ray"],
    organisationId: "reefwatch-marine",
    guideName: "Nandini Das (Demo Marine Ecologist)",
    guideCredentials: "Reef Ecology Educator · Certified Dive & Marine Safety Lead",
    maxCapacity: 12,
    status: "SCHEDULED",
    conservationObjective:
      "Foster deep understanding of stony coral resilience, sponge-grazing Hawksbill Sea Turtles, and zero-contact reef snorkelling ethics.",
    description:
      "Begin with a 45-minute onshore reef ecology briefing before drifting quietly above shallow fringing corals within approved zones of Mahatma Gandhi Marine National Park. Participants learn to recognise coral growth forms, reef indicator fish, and how zero-touch buoyancy protects centuries-old coral colonies.",
    safetyRequirements: "Basic swimming confidence required; flotation vests provided for all participants.",
    eligibility: "Minimum age 10 years. Mandatory zero-coral-touch and reef-safe sunscreen briefing.",
    equipmentRequired: "Long-sleeve UV rash guard (replaces sunscreen), mask/snorkel (provided sanitised), reusable bottle.",
    observationGuidelines: [
      "Never stand on coral, touch marine life, or collect shells or sand.",
      "Keep at least 4 metres from any sea turtle encountered; never block its path to the surface."
    ],
    cancellationPolicy: "Subject to Marine National Park permits, tide clarity, and weather advisories.",
    relatedConservationId: "demo-marine-debris-removal",
    initialRegistrations: [
      {
        registrationId: "AN-EXP-4001",
        name: "Rhea Kapoor",
        email: "rhea.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-14",
        groupAssignment: "Reef Pod A",
        attendance: "EXPECTED",
        publicConsent: true,
        emergencyContact: "+91 98000 00031 (Demo)",
        specialRequirements: "None",
      },
    ],
  },
  {
    id: "exp-chidiya-tapu-cleanup",
    slug: "chidiya-tapu-coastal-marine-debris-cleanup",
    categorySlug: "beach-cleanups",
    title: "Chidiya Tapu Coastal Marine Debris & Ghost-Line Clean-up",
    isDemo: true,
    mediaKey: "beachCleanup",
    date: "2026-12-16",
    startTime: "06:30 AM",
    duration: "3 Hours",
    generalMeetingLocation: "Chidiya Tapu Coastal Eco-Station, South Andaman",
    islandId: "south-andaman",
    habitats: ["Beaches", "Mangroves", "Coastal waters"],
    speciesIds: ["pacific-golden-plover", "andaman-water-monitor", "green-sea-turtle"],
    organisationId: "dakshin-foundation",
    guideName: "Arjun Pillai (Demo Coastal Conservation Coordinator)",
    guideCredentials: "Coastal Waste & Marine Debris Data Coordinator",
    maxCapacity: 18,
    status: "SCHEDULED",
    conservationObjective:
      "Remove washed-up plastic debris and tangled synthetic fishing line before tides return it to foraging reefs and shorebird habitats, while cataloguing debris sources.",
    description:
      "Join local island conservation coordinators for a structured, scientifically logged shoreline clean-up. Beyond removing plastics and discarded fishing lines, participants help categorise debris types so conservation partners can track marine pollution sources—all while respecting resting migratory shorebirds.",
    safetyRequirements: "Protective reusable gloves and sorting sacks provided; closed footwear required.",
    eligibility: "Open to ages 10+; minors accompanied by a guardian.",
    equipmentRequired: "Closed shoes, sun hat, full reusable water bottle (single-use plastic strictly discouraged).",
    observationGuidelines: [
      "Give wide berth to any foraging shorebirds or monitor lizards along coastal edges.",
      "Report any entangled or stranded marine wildlife immediately to the coordinator—never handle animals directly."
    ],
    cancellationPolicy: "Rescheduled in severe coastal squalls or high-tide advisories.",
    relatedConservationId: "demo-marine-debris-removal",
    initialRegistrations: [
      {
        registrationId: "AN-EXP-5001",
        name: "Tanvi Kulkarni",
        email: "tanvi.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-17",
        groupAssignment: "Sector North",
        attendance: "EXPECTED",
        publicConsent: true,
        emergencyContact: "+91 98000 00041 (Demo)",
        specialRequirements: "None",
      },
      {
        registrationId: "AN-EXP-5002",
        name: "Arnav Chatterjee",
        email: "arnav.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-18",
        groupAssignment: "Sector North",
        attendance: "EXPECTED",
        publicConsent: false,
        emergencyContact: "+91 98000 00042 (Demo)",
        specialRequirements: "None",
      },
    ],
  },
  {
    id: "exp-mangrove-wetland-workshop",
    slug: "middle-andaman-mangrove-wetland-ecology-session",
    categorySlug: "volunteer-programmes",
    title: "Andaman Mangrove Nursery & Wetland Biodiversity Workshop",
    isDemo: true,
    mediaKey: "mangroveRestoration",
    date: "2026-12-19",
    startTime: "07:00 AM",
    duration: "4 Hours",
    generalMeetingLocation: "Middle Andaman Coastal Mangrove Interpretation Point",
    islandId: "middle-andaman",
    habitats: ["Mangroves", "Freshwater habitats"],
    speciesIds: ["andaman-teal", "andaman-water-monitor", "saltwater-crocodile"],
    organisationId: "anet",
    guideName: "Sujata Biswas (Demo Wetland & Mangrove Ecologist)",
    guideCredentials: "Mangrove Restoration Researcher · Coastal Ecology Educator",
    maxCapacity: 14,
    status: "SCHEDULED",
    conservationObjective:
      "Demonstrate how Andaman tidal mangroves buffer islands against cyclones, sequester carbon, and shelter endemic Andaman Teal and estuarine biodiversity.",
    description:
      "Conducted strictly from safe elevated boardwalks and nursery stations (zero creek water entry), this interactive conservation workshop introduces participants to mangrove propagule ecology, wetland bird observation with spotting scopes, and human-crocodile safety awareness.",
    safetyRequirements: "Strict adherence to elevated walkways and supervised nursery zones; zero water entry.",
    eligibility: "Minimum age 12 years.",
    equipmentRequired: "Binoculars, light long-sleeved shirt, closed footwear, sun protection, refillable water bottle.",
    observationGuidelines: [
      "Observe mangrove creeks strictly from designated elevated boardwalks.",
      "Maintain quiet voices to avoid flushing roosting Andaman Teal."
    ],
    cancellationPolicy: "Adjusted or cancelled during tidal surge warnings or heavy monsoon rain.",
    relatedConservationId: "demo-mangrove-restoration",
    initialRegistrations: [
      {
        registrationId: "AN-EXP-6001",
        name: "Ishaan Sharma",
        email: "ishaan.demo@example.org",
        status: "CONFIRMED",
        registeredAt: "2026-11-19",
        groupAssignment: "Nursery Team",
        attendance: "EXPECTED",
        publicConsent: true,
        emergencyContact: "+91 98000 00051 (Demo)",
        specialRequirements: "None",
      },
    ],
  },
];

function getExperienceCategory(slug) {
  return EXPERIENCE_CATEGORIES.find((c) => c.slug === slug) || null;
}

  __exp.getExperienceCategory = getExperienceCategory;
  __exp.EXPERIENCE_CATEGORIES = EXPERIENCE_CATEGORIES;
  __exp.INITIAL_EXPERIENCES = INITIAL_EXPERIENCES;

  };

  __mods["src/data/initialSightings.js"] = function (__exp, __req) {
/* ==========================================================================
   INITIAL DEMONSTRATION WILDLIFE SIGHTINGS DATASET
   IMPORTANT TRANSPARENCY NOTICE:
   These records are clearly labelled DEMONSTRATION records created to showcase
   the Wildlife Watch explorer, moderation queue, and historical vs. current
   distinction. They are NOT live wildlife tracking data.
   PRIVACY & ECOLOGICAL SAFEGUARD:
   All locations are strictly generalised to island/habitat zones—never exact
   nesting beaches, breeding sites, or precise GPS coordinates.
   ========================================================================== */

const INITIAL_SIGHTINGS = [
  {
    id: "SGT-2026-001",
    speciesId: "indo-pacific-bottlenose-dolphin",
    speciesName: "Indo-Pacific Bottlenose Dolphin",
    scientificName: "Tursiops aduncus",
    mediaKey: "bottlenoseDolphin",
    observedDate: "2026-11-18",
    approximateTime: "07:20 AM",
    islandId: "ritchies-archipelago",
    generalisedLocation: "Ritchie's Archipelago — Outer Coastal Channel (Generalised)",
    habitat: "Coastal waters",
    observer: "Verified Marine Naturalist Guide (Demo Record)",
    submissionSource: "Verified Guide",
    verificationStatus: "VERIFIED",
    recency: "RECENT",
    isDemo: true,
    notes:
      "A small pod of approximately six individuals observed travelling calmly along the outer current line. Vessel shifted to neutral at >120 m distance; pod continued undisturbed.",
    reviewerNotes: "Verified by Marine Conservation Partner. Location appropriately generalised to outer channel.",
    sourceReference: "Demonstration Sighting Record — Wildlife Watch Prototype",
    lastUpdated: "2026-11-18",
  },
  {
    id: "SGT-2026-002",
    speciesId: "hawksbill-sea-turtle",
    speciesName: "Hawksbill Sea Turtle",
    scientificName: "Eretmochelys imbricata",
    mediaKey: "hawksbillTurtle",
    observedDate: "2026-11-16",
    approximateTime: "09:45 AM",
    islandId: "south-andaman",
    generalisedLocation: "South Andaman — Wandoor Approved Coral Reef Sector (Generalised)",
    habitat: "Coral reefs",
    observer: "Reef Ecology Partner (Demo Record)",
    submissionSource: "Conservation Partner",
    verificationStatus: "VERIFIED",
    recency: "RECENT",
    isDemo: true,
    notes:
      "Adult Hawksbill Sea Turtle observed peacefully grazing on reef sponges along an approved reef edge. Group remained passive >5 m away without flash.",
    reviewerNotes: "Verified species ID from carapace scute pattern; location generalised.",
    sourceReference: "Demonstration Sighting Record — Wildlife Watch Prototype",
    lastUpdated: "2026-11-16",
  },
  {
    id: "SGT-2026-003",
    speciesId: "andaman-woodpecker",
    speciesName: "Andaman Woodpecker",
    scientificName: "Dryocopus hodgei",
    mediaKey: "andamanWoodpecker",
    observedDate: "2026-11-14",
    approximateTime: "06:10 AM",
    islandId: "south-andaman",
    generalisedLocation: "South Andaman — Primary Evergreen Trail Corridor (Generalised)",
    habitat: "Tropical forests",
    observer: "Tapan Halder · Verified Guide (Demo Record)",
    submissionSource: "Verified Guide",
    verificationStatus: "VERIFIED",
    recency: "RECENT",
    isDemo: true,
    notes:
      "Pair heard calling and observed high on a dead-standing rainforest snag via binoculars. No playback used; group continued quietly down the trail.",
    reviewerNotes: "Verified endemic sighting along approved forest route.",
    sourceReference: "Demonstration Sighting Record — Wildlife Watch Prototype",
    lastUpdated: "2026-11-14",
  },
  {
    id: "SGT-2026-004",
    speciesId: "andaman-wild-pig",
    speciesName: "Andaman Wild Pig",
    scientificName: "Sus scrofa andamanensis",
    mediaKey: "andamanWildPig",
    observedDate: "2026-11-11",
    approximateTime: "06:40 AM",
    islandId: "middle-andaman",
    generalisedLocation: "Middle Andaman — Forest Margin Corridor (Generalised)",
    habitat: "Tropical forests",
    observer: "Registered Community Contributor (Demo Record)",
    submissionSource: "Community Submission",
    verificationStatus: "VERIFIED",
    recency: "RECENT",
    isDemo: true,
    notes:
      "Single adult foraging naturally in shaded forest leaf litter at a wide distance from the road edge. Disappeared calmly into undergrowth.",
    reviewerNotes: "Verified by moderator. Exact km marker removed for wildlife protection.",
    sourceReference: "Demonstration Sighting Record — Wildlife Watch Prototype",
    lastUpdated: "2026-11-12",
  },
  {
    id: "SGT-2026-005",
    speciesId: "dugong",
    speciesName: "Dugong",
    scientificName: "Dugong dugon",
    mediaKey: "dugong",
    observedDate: "2026-03-19",
    approximateTime: "08:05 AM",
    islandId: "ritchies-archipelago",
    generalisedLocation: "Ritchie's Archipelago — Sheltered Seagrass Region (Broadly Generalised)",
    habitat: "Coastal waters",
    observer: "Authorised Marine Monitoring Team (Demo Historical Record)",
    submissionSource: "Conservation Partner",
    verificationStatus: "VERIFIED",
    recency: "HISTORICAL",
    isDemo: true,
    notes:
      "Historical verified dry-season observation of an adult surfacing briefly over a shallow seagrass meadow. Published with broad island-group generalisation and delay to prevent vessel crowding.",
    reviewerNotes: "Historical educational record only. Do not interpret as current animal presence.",
    sourceReference: "Demonstration Historical Record — Wildlife Watch Prototype",
    lastUpdated: "2026-04-02",
  },
  {
    id: "SGT-2026-006",
    speciesId: "leatherback-sea-turtle",
    speciesName: "Leatherback Sea Turtle",
    scientificName: "Dermochelys coriacea",
    mediaKey: "turtleMonitoring",
    observedDate: "2026-01-24",
    approximateTime: "Delayed / Confidential",
    islandId: "little-andaman",
    generalisedLocation: "Little Andaman — Protected Nesting Sector (Exact Beach Confidential)",
    habitat: "Beaches",
    observer: "Authorised Sea Turtle Monitoring Team (Demo Historical Record)",
    submissionSource: "Conservation Partner",
    verificationStatus: "VERIFIED",
    recency: "HISTORICAL",
    isDemo: true,
    notes:
      "Historical seasonal nesting track documented during authorised conservation beach survey. Exact beach name, coordinates, and time permanently withheld to protect nesting females and eggs.",
    reviewerNotes: "Published only after seasonal delay with strict location generalisation.",
    sourceReference: "Demonstration Historical Record — Wildlife Watch Prototype",
    lastUpdated: "2026-03-15",
  },
  {
    id: "SGT-2026-007",
    speciesId: "nicobar-megapode",
    speciesName: "Nicobar Megapode",
    scientificName: "Megapodius nicobariensis",
    mediaKey: "nicobarMegapode",
    observedDate: "2025-12-08",
    approximateTime: "Morning Survey",
    islandId: "great-nicobar",
    generalisedLocation: "Great Nicobar Biosphere — Restricted Littoral Forest (Non-Public Area)",
    habitat: "Tropical forests",
    observer: "Permitted Avian Survey Team (Demo Historical Record)",
    submissionSource: "Conservation Partner",
    verificationStatus: "VERIFIED",
    recency: "HISTORICAL",
    isDemo: true,
    notes:
      "Historical scientific documentation of a pair foraging in undisturbed littoral forest. Displayed purely for biodiversity education; Great Nicobar reserve is closed to tourist visitation.",
    reviewerNotes: "Historical protected-zone record. Public access unavailable.",
    sourceReference: "Demonstration Historical Record — Wildlife Watch Prototype",
    lastUpdated: "2026-01-10",
  },
  {
    id: "SGT-2026-008",
    speciesId: "pacific-golden-plover",
    speciesName: "Pacific Golden Plover",
    scientificName: "Pluvialis fulva",
    mediaKey: "pacificGoldenPlover",
    observedDate: "2026-11-19",
    approximateTime: "07:00 AM",
    islandId: "south-andaman",
    generalisedLocation: "South Andaman — Intertidal Sandflat (Generalised)",
    habitat: "Beaches",
    observer: "Community Visitor (Demo Pending Submission)",
    submissionSource: "Community Submission",
    verificationStatus: "PENDING_REVIEW",
    recency: "RECENT",
    isDemo: true,
    notes:
      "Small flock of about eight speckled shorebirds foraging at low tide along the wet sandflat. Observed through binoculars from the upper beach edge.",
    reviewerNotes: "Awaiting conservation moderator review.",
    sourceReference: "Community Submission Queue (Demo)",
    lastUpdated: "2026-11-19",
  },
  {
    id: "SGT-2026-009",
    speciesId: "andaman-water-monitor",
    speciesName: "Andaman Water Monitor",
    scientificName: "Varanus salvator andamanensis",
    mediaKey: "waterMonitor",
    observedDate: "2026-11-19",
    approximateTime: "10:15 AM",
    islandId: "baratang",
    generalisedLocation: "Baratang — Mangrove Creek Edge (Generalised)",
    habitat: "Mangroves",
    observer: "Community Visitor (Demo Pending Submission)",
    submissionSource: "Community Submission",
    verificationStatus: "PENDING_REVIEW",
    recency: "RECENT",
    isDemo: true,
    notes:
      "Large dark monitor lizard basking quietly near mangrove roots, observed from an authorised channel boat.",
    reviewerNotes: "Awaiting moderator check of species ID and location generalisation.",
    sourceReference: "Community Submission Queue (Demo)",
    lastUpdated: "2026-11-19",
  },
];

  __exp.INITIAL_SIGHTINGS = INITIAL_SIGHTINGS;

  };

  __mods["src/data/islands.js"] = function (__exp, __req) {
/* ==========================================================================
   ANDAMAN & NICOBAR ARCHIPELAGO — GENERALISED ECOLOGICAL REGIONS
   Used by both the Illustrated Island Explorer (Discover Wildlife)
   and The Sighting Explorer (Wildlife Watch).
   NOTE: Never stores exact sensitive wildlife or nesting coordinates.
   ========================================================================== */

const ISLAND_REGIONS = [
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

const HABITAT_LIST = [
  "Coral reefs",
  "Open ocean",
  "Coastal waters",
  "Beaches",
  "Mangroves",
  "Tropical forests",
  "Freshwater habitats",
];

const ACCESS_STATUS_META = {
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

function getIslandById(id) {
  return ISLAND_REGIONS.find((r) => r.id === id) || null;
}

  __exp.getIslandById = getIslandById;
  __exp.ISLAND_REGIONS = ISLAND_REGIONS;
  __exp.HABITAT_LIST = HABITAT_LIST;
  __exp.ACCESS_STATUS_META = ACCESS_STATUS_META;

  };

  __mods["src/data/mediaRegistry.js"] = function (__exp, __req) {
/* ==========================================================================
   CENTRALISED MEDIA & BRAND ASSET REGISTRY
   Every logo and photograph on the platform is registered here.
   To replace any image across the entire site:
   1. Open the relevant subfolder inside /images/ and replace the file using
      the exact same filename, OR
   2. Replace /logo/logo.svg with your own SVG logo file.
   ========================================================================== */

const BRAND_ASSETS = {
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

const MEDIA_REGISTRY = {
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
function getMedia(key, overrides = {}) {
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
function imageSlotComment(mediaKey) {
  const m = getMedia(mediaKey);
  return `<!-- IMAGE SLOT: ${m.slot} | Replace: ${m.src} | Purpose: ${m.purpose} -->`;
}

  __exp.getMedia = getMedia;
  __exp.imageSlotComment = imageSlotComment;
  __exp.BRAND_ASSETS = BRAND_ASSETS;
  __exp.MEDIA_REGISTRY = MEDIA_REGISTRY;

  };

  __mods["src/data/organisations.js"] = function (__exp, __req) {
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

const ORGANISATIONS = [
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

function getOrganisationById(id) {
  return ORGANISATIONS.find((o) => o.id === id) || null;
}

function getOrganisationBySlug(slug) {
  return ORGANISATIONS.find((o) => o.slug === slug) || null;
}

  __exp.getOrganisationById = getOrganisationById;
  __exp.getOrganisationBySlug = getOrganisationBySlug;
  __exp.ORGANISATIONS = ORGANISATIONS;

  };

  __mods["src/data/species.js"] = function (__exp, __req) {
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

const MONTHS = [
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

const SPECIES = [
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

const WILDLIFE_CATEGORIES = [
  "All Wildlife",
  "Marine Life",
  "Mammals",
  "Reptiles",
  "Birds",
];

const DISTRIBUTION_FILTERS = [
  "Andaman endemic",
  "Nicobar endemic",
  "Native",
  "Migratory visitor",
  "Seasonal visitor",
];

const IUCN_STATUS_FILTERS = [
  "Critically Endangered",
  "Endangered",
  "Vulnerable",
  "Near Threatened",
  "Least Concern",
];

const SEASONAL_PRESENCE_FILTERS = [
  "Resident throughout the year",
  "Seasonal visitor",
  "Migratory",
  "Seasonal occurrence documented",
];

const OBSERVATION_FILTERS = [
  "Responsible observation opportunities available",
  "Seasonal viewing opportunities",
  "Restricted observation",
  "No approved public viewing opportunity",
];

function getSpeciesBySlug(slug) {
  return SPECIES.find((s) => s.slug === slug || s.id === slug) || null;
}

function getSpeciesById(id) {
  return SPECIES.find((s) => s.id === id || s.slug === id) || null;
}

  __exp.getSpeciesBySlug = getSpeciesBySlug;
  __exp.getSpeciesById = getSpeciesById;
  __exp.MONTHS = MONTHS;
  __exp.SPECIES = SPECIES;
  __exp.WILDLIFE_CATEGORIES = WILDLIFE_CATEGORIES;
  __exp.DISTRIBUTION_FILTERS = DISTRIBUTION_FILTERS;
  __exp.IUCN_STATUS_FILTERS = IUCN_STATUS_FILTERS;
  __exp.SEASONAL_PRESENCE_FILTERS = SEASONAL_PRESENCE_FILTERS;
  __exp.OBSERVATION_FILTERS = OBSERVATION_FILTERS;

  };

  __mods["src/main.js"] = function (__exp, __req) {
/* ==========================================================================
   MAIN APPLICATION ENTRYPOINT & ROUTE DISPATCHER
   Connects all genuinely independent multi-page routes, shared header/footer,
   global search modal, and persistent state store.
   ========================================================================== */

const { initRouter, getCurrentLocation, buildHref } = __req("src/services/router.js");
const { initStore } = __req("src/services/store.js");
const { renderNavbar, bindNavbarEvents } = __req("src/components/Navbar.js");
const { renderFooter } = __req("src/components/Footer.js");
const { renderSearchModalShell, bindSearchModalEvents } = __req("src/components/SearchModal.js");

const { renderHomePage } = __req("src/pages/HomePage.js");
const { initDiscoverFromParams, renderDiscoverWildlifePage, bindDiscoverWildlifeEvents } = __req("src/pages/DiscoverWildlifePage.js");
const { renderSpeciesProfilePage, bindSpeciesProfileEvents } = __req("src/pages/SpeciesProfilePage.js");
const { initWildlifeWatchFromParams, renderWildlifeWatchPage, bindWildlifeWatchEvents, renderSightingDetailPage } = __req("src/pages/WildlifeWatchPage.js");
const { renderExperiencesLandingPage, bindExperiencesLandingEvents, renderExperienceCategoryPage, renderExperienceDetailPage, bindExperienceDetailEvents } = __req("src/pages/ExperiencesPage.js");
const { renderContributePage, renderOrganisationDetailPage } = __req("src/pages/ContributePage.js");
const { renderConservationLandingPage, renderConservationCategoryPage, renderConservationInitiativePage, renderConservationApplyPage, bindConservationApplyEvents } = __req("src/pages/ConservationPage.js");
const { renderAccountPage, bindAccountEvents } = __req("src/pages/AccountPage.js");
const { renderAdminPage, bindAdminEvents } = __req("src/pages/AdminPage.js");

const appRoot = document.getElementById("app");
const modalHost = document.getElementById("modal-host");

function resolveRoute({ pathname, params }) {
  const parts = pathname.split("/").filter(Boolean);

  // 1. Homepage: /
  if (parts.length === 0) {
    return {
      title: "Andaman & Nicobar Islands — Wildlife-First Ecotourism Platform",
      hasHero: true,
      render: () => renderHomePage(),
      bind: () => {},
    };
  }

  // 2. Discover Wildlife: /discover-wildlife & /discover-wildlife/:slug
  if (parts[0] === "discover-wildlife") {
    if (parts.length === 1) {
      initDiscoverFromParams(params);
      return {
        title: "Discover Wildlife — Andaman & Nicobar Field Guide",
        hasHero: true,
        render: () => renderDiscoverWildlifePage(),
        bind: (rerender) => bindDiscoverWildlifeEvents(rerender),
      };
    }
    const slug = parts[1];
    return {
      title: `Species Profile — Discover Wildlife`,
      hasHero: true,
      render: () => renderSpeciesProfilePage(slug),
      bind: (rerender) => bindSpeciesProfileEvents(slug, rerender),
    };
  }

  // 3. Wildlife Watch: /wildlife-watch & /wildlife-watch/sighting/:id
  if (parts[0] === "wildlife-watch") {
    if (parts[1] === "sighting" && parts[2]) {
      const id = parts[2];
      return {
        title: `Sighting ${id} — Wildlife Watch`,
        hasHero: false,
        render: () => renderSightingDetailPage(id),
        bind: () => {},
      };
    }
    initWildlifeWatchFromParams(params);
    return {
      title: "Wildlife Watch — Responsible Sighting Explorer",
      hasHero: true,
      render: () => renderWildlifeWatchPage(),
      bind: (rerender) => bindWildlifeWatchEvents(rerender),
    };
  }

  // 4. Experiences: /experiences, /experiences/:category, /experiences/:category/:slug
  if (parts[0] === "experiences") {
    if (parts.length === 1) {
      return {
        title: "Responsible Wildlife Experiences — Andaman & Nicobar",
        hasHero: true,
        render: () => renderExperiencesLandingPage(),
        bind: (rerender) => bindExperiencesLandingEvents(rerender),
      };
    }
    if (parts.length === 2) {
      return {
        title: `${parts[1].replace(/-/g, " ")} — Experiences`,
        hasHero: true,
        render: () => renderExperienceCategoryPage(parts[1]),
        bind: () => {},
      };
    }
    return {
      title: `Experience Details — Andaman & Nicobar`,
      hasHero: true,
      render: () => renderExperienceDetailPage(parts[1], parts[2]),
      bind: (rerender) => bindExperienceDetailEvents(parts[2], rerender),
    };
  }

  // 5. Contribute: /contribute & /contribute/:slug
  if (parts[0] === "contribute") {
    if (parts.length === 1) {
      return {
        title: "Contribute — Support Verified Conservation Organisations",
        hasHero: true,
        render: () => renderContributePage(),
        bind: () => {},
      };
    }
    return {
      title: `Organisation Profile — Contribute`,
      hasHero: true,
      render: () => renderOrganisationDetailPage(parts[1]),
      bind: () => {},
    };
  }

  // 6. Conservation: /conservation, /conservation/:category, /conservation/:category/:slug, /conservation/:category/:slug/apply
  if (parts[0] === "conservation") {
    if (parts.length === 1) {
      return {
        title: "Conservation — Protect the Home You Visit",
        hasHero: true,
        render: () => renderConservationLandingPage(),
        bind: () => {},
      };
    }
    if (parts.length === 2) {
      return {
        title: `${parts[1].replace(/-/g, " ")} — Conservation`,
        hasHero: true,
        render: () => renderConservationCategoryPage(parts[1]),
        bind: () => {},
      };
    }
    if (parts.length === 4 && parts[3] === "apply") {
      return {
        title: "Apply to Participate — Conservation",
        hasHero: false,
        render: () => renderConservationApplyPage(parts[1], parts[2]),
        bind: (rerender) => bindConservationApplyEvents(parts[2], rerender),
      };
    }
    return {
      title: "Conservation Initiative — Andaman & Nicobar",
      hasHero: true,
      render: () => renderConservationInitiativePage(parts[1], parts[2]),
      bind: () => {},
    };
  }

  // 7. Account & Notifications: /account
  if (parts[0] === "account") {
    return {
      title: "Observer Account & Notifications — Andaman & Nicobar",
      hasHero: false,
      render: () => renderAccountPage(),
      bind: (rerender) => bindAccountEvents(rerender),
    };
  }

  // 8. Admin & Partner Dashboard: /admin
  if (parts[0] === "admin") {
    return {
      title: "Administration & Conservation Dashboard — Andaman & Nicobar",
      hasHero: false,
      render: () => renderAdminPage(),
      bind: (rerender) => bindAdminEvents(rerender),
    };
  }

  // 404 Fallback
  return {
    title: "Page Not Found — Andaman & Nicobar",
    hasHero: false,
    render: () => `
      <section class="section" style="padding-top:calc(var(--nav-height) + 4rem);">
        <div class="container">
          <span class="eyebrow">404 · Route Not Found</span>
          <h1 class="display-lg" style="margin-top:0.65rem;">This Island Path Does Not Exist</h1>
          <p class="lead">Return to the Andaman &amp; Nicobar wildlife-first platform homepage or explore Discover Wildlife.</p>
          <div style="display:flex;gap:1rem;margin-top:1.5rem;">
            <a href="${buildHref("/")}" data-link data-route="/" class="btn btn--primary">Return Home</a>
            <a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife" class="btn btn--outline">Discover Wildlife</a>
          </div>
        </div>
      </section>
    `,
    bind: () => {},
  };
}

let activeRoute = null;

function renderCurrentView(location = getCurrentLocation(), isInitialNavigation = false) {
  if (isInitialNavigation || !activeRoute) {
    activeRoute = resolveRoute(location);
  }
  document.title = activeRoute.title;

  appRoot.innerHTML = `
    ${renderNavbar(location.pathname, activeRoute.hasHero)}
    <main id="main-content">
      ${activeRoute.render()}
    </main>
    ${renderFooter()}
  `;

  bindNavbarEvents(() => {
    if (window.__openGlobalSearch) window.__openGlobalSearch();
  });

  activeRoute.bind(() => renderCurrentView(getCurrentLocation(), false));
}

async function bootstrap() {
  modalHost.innerHTML = renderSearchModalShell();
  bindSearchModalEvents();

  await initStore();
  initRouter((loc) => {
    renderCurrentView(loc, true);
  });
}

bootstrap();



  };

  __mods["src/pages/AccountPage.js"] = function (__exp, __req) {
/* ==========================================================================
   USER ACCOUNT, ROLE-BASED ACCESS CONTROL (RBAC) & NOTIFICATIONS (/account)
   ========================================================================== */

const { USER_ROLES, cancelRegistration, getState, markAllNotificationsRead, permissions, registerOrSignIn, setUserRole } = __req("src/services/store.js");
const { buildHref } = __req("src/services/router.js");
const { esc, formatDate, showToast } = __req("src/utils/helpers.js");

function renderAccountPage() {
  const state = getState();
  const perms = permissions();
  const user = state.currentUser;

  // Gather bookings matching current user email (or all recent user bookings)
  const myBookings = [];
  state.experiences.forEach((exp) => {
    exp.initialRegistrations.forEach((reg) => {
      if (user.email && reg.email.toLowerCase() === user.email.toLowerCase()) {
        myBookings.push({ exp, reg });
      }
    });
  });

  const mySightings = state.sightings.filter(
    (s) => s.observerEmail && user.email && s.observerEmail.toLowerCase() === user.email.toLowerCase()
  );

  const myApps = state.conservationApplications.filter(
    (a) => a.email && user.email && a.email.toLowerCase() === user.email.toLowerCase()
  );

  return `
  <section class="section" style="padding-top:calc(var(--nav-height) + 3rem);">
    <div class="container">
      <span class="eyebrow">Observer Account &amp; Role-Based Permissions</span>
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem;margin-top:0.5rem;">
        <div>
          <h1 class="display-lg">${perms.isSignedIn ? esc(user.name) : "GUEST VISITOR"}</h1>
          <p class="meta-text" style="margin-top:0.35rem;">
            Active Role: <strong style="color:var(--color-primary);text-transform:uppercase;">${esc(USER_ROLES[perms.role]?.label)}</strong>
            ${user.email ? ` · ${esc(user.email)}` : ""}
          </p>
        </div>
        ${
          perms.canAccessAdmin
            ? `<a href="${buildHref("/admin")}" data-link data-route="/admin" class="btn btn--primary">Open Admin &amp; Partner Dashboard &rarr;</a>`
            : ""
        }
      </div>

      <div class="divider-line"></div>

      <!-- ROLE SWITCHER + SIGN IN / REGISTER -->
      <div class="map-explorer" style="margin-bottom:3rem;">
        <div class="wizard-shell">
          <span class="eyebrow">RBAC Permission Verification</span>
          <h2 class="display-sm" style="margin:0.45rem 0 0.75rem;">Switch Active Role (Prototype Testing)</h2>
          <p class="meta-text" style="margin:0 0 1.25rem;line-height:1.6;">
            Role-Based Access Control is actively enforced across the platform. Switch roles below to verify how permissions change for Visitors, Participants, Verified Guides, Conservation Partners, and Administrators.
          </p>
          <div style="display:grid;gap:0.65rem;">
            ${Object.values(USER_ROLES)
              .map(
                (r) => `
              <button type="button" class="js-switch-role" data-role="${esc(r.id)}" style="text-align:left;padding:0.9rem 1.1rem;border:1.5px solid ${
                  perms.role === r.id ? "var(--color-primary)" : "var(--color-secondary-hairline)"
                };background:${perms.role === r.id ? "var(--color-primary-tint)" : "var(--color-white)"};cursor:pointer;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-family:var(--font-detail);font-size:0.78rem;letter-spacing:0.12em;text-transform:uppercase;color:${
                    perms.role === r.id ? "var(--color-primary)" : "var(--color-ink)"
                  };">${esc(r.label)}</strong>
                  ${perms.role === r.id ? '<span class="tag tag--solid">Active</span>' : ""}
                </div>
                <p class="meta-text" style="margin:0.35rem 0 0;">${esc(r.description)}</p>
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        <form class="wizard-shell" id="register-account-form">
          <span class="eyebrow">Create / Sign In Observer Account</span>
          <h2 class="display-sm" style="margin:0.45rem 0 1rem;">Register as Responsible Participant</h2>
          <div style="display:grid;gap:1rem;">
            <div>
              <label class="field-label" for="acc-name">Full Name *</label>
              <input type="text" id="acc-name" class="input" placeholder="Your full name" required />
            </div>
            <div>
              <label class="field-label" for="acc-email">Email Address *</label>
              <input type="email" id="acc-email" class="input" placeholder="you@example.com" required />
            </div>
            <button type="submit" class="btn btn--primary">Create / Sign In Account</button>
          </div>

          <div class="divider-line"></div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.85rem;">
            <span class="eyebrow">Notifications (${state.notifications.filter((n) => !n.read).length} Unread)</span>
            <button type="button" class="btn btn--subtle btn--sm" id="mark-all-read-btn">Mark All Read</button>
          </div>
          <div style="display:grid;gap:0.75rem;max-height:280px;overflow-y:auto;">
            ${state.notifications
              .map(
                (n) => `
              <div style="padding:0.85rem 1rem;border-left:3px solid ${
                  n.read ? "var(--color-secondary)" : "var(--color-primary)"
                };background:var(--color-surface-subtle);">
                <div class="meta-text" style="display:flex;justify-content:space-between;">
                  <strong style="color:var(--color-primary);">${esc(n.category)}</strong>
                  <span>${esc(formatDate(n.date))}</span>
                </div>
                <div style="font-weight:600;margin:0.2rem 0;">${esc(n.title)}</div>
                <div class="meta-text" style="line-height:1.5;">${esc(n.message)}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </form>
      </div>

      <!-- MY EXPERIENCE BOOKINGS -->
      <div style="margin-bottom:3rem;">
        <h2 class="display-md" style="margin-bottom:1rem;">My Experience Registrations (${myBookings.length})</h2>
        ${
          myBookings.length > 0
            ? `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Registration ID</th><th>Experience</th><th>Date</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                ${myBookings
                  .map(
                    ({ exp, reg }) => `
                  <tr>
                    <td class="meta-text"><strong>${esc(reg.registrationId)}</strong></td>
                    <td><a href="${buildHref(`/experiences/${exp.categorySlug}/${exp.slug}`)}" data-link data-route="/experiences/${esc(
                      exp.categorySlug
                    )}/${esc(exp.slug)}">${esc(exp.title)}</a></td>
                    <td class="meta-text">${esc(formatDate(exp.date))} · ${esc(exp.startTime)}</td>
                    <td><span class="tag ${reg.status === "CONFIRMED" ? "tag--solid" : "tag--muted"}">${esc(reg.status)}</span></td>
                    <td>
                      ${
                        reg.status !== "CANCELLED"
                          ? `<button type="button" class="btn btn--subtle btn--sm js-cancel-booking" data-exp-id="${esc(
                              exp.id
                            )}" data-reg-id="${esc(reg.registrationId)}">Cancel Booking</button>`
                          : `<span class="meta-text">Cancelled</span>`
                      }
                    </td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `
            : `<p class="meta-text">No experience bookings yet for this email. <a href="${buildHref("/experiences")}" data-link data-route="/experiences">Explore responsible experiences &rarr;</a></p>`
        }
      </div>

      <!-- MY CONSERVATION APPLICATIONS & SIGHTINGS -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:2rem;">
        <div>
          <h2 class="display-sm" style="margin-bottom:1rem;">My Conservation Applications (${myApps.length})</h2>
          ${
            myApps.length > 0
              ? myApps
                  .map(
                    (a) => `
              <div style="border:1px solid var(--color-secondary-hairline);padding:1.1rem;margin-bottom:0.85rem;">
                <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                  <strong>${esc(a.applicationId)}</strong>
                  <span class="tag tag--solid">${esc(a.status)}</span>
                </div>
                <div style="margin:0.35rem 0;">${esc(a.initiativeTitle)}</div>
                <div class="meta-text">Preferred: ${esc(a.preferredPeriod)} (${esc(a.duration)}) · Demo Application</div>
              </div>
            `
                  )
                  .join("")
              : `<p class="meta-text">No conservation applications submitted yet.</p>`
          }
        </div>

        <div>
          <h2 class="display-sm" style="margin-bottom:1rem;">My Submitted Sightings (${mySightings.length})</h2>
          ${
            mySightings.length > 0
              ? mySightings
                  .map(
                    (s) => `
              <div style="border:1px solid var(--color-secondary-hairline);padding:1.1rem;margin-bottom:0.85rem;">
                <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                  <strong>${esc(s.speciesName)}</strong>
                  <span class="tag ${s.verificationStatus === "VERIFIED" ? "tag--solid" : "tag--muted"}">${esc(
                      s.verificationStatus.replace("_", " ")
                    )}</span>
                </div>
                <div class="meta-text" style="margin-top:0.35rem;">${esc(s.generalisedLocation)} · ${esc(formatDate(s.observedDate))}</div>
              </div>
            `
                  )
                  .join("")
              : `<p class="meta-text">No sightings submitted from this account yet. <a href="${buildHref("/wildlife-watch")}" data-link data-route="/wildlife-watch">Submit via Wildlife Watch &rarr;</a></p>`
          }
        </div>
      </div>
    </div>
  </section>
  `;
}

function bindAccountEvents(rerender) {
  document.querySelectorAll(".js-switch-role").forEach((btn) => {
    btn.addEventListener("click", () => {
      setUserRole(btn.dataset.role);
      showToast(`Switched active role to ${USER_ROLES[btn.dataset.role].label}.`);
      rerender();
    });
  });

  document.getElementById("register-account-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("acc-name").value.trim();
    const email = document.getElementById("acc-email").value.trim();
    if (!name || !email.includes("@")) return;
    registerOrSignIn({ name, email, role: "participant" });
    showToast(`Signed in as ${name}.`);
    rerender();
  });

  document.getElementById("mark-all-read-btn")?.addEventListener("click", () => {
    markAllNotificationsRead();
    rerender();
  });

  document.querySelectorAll(".js-cancel-booking").forEach((btn) => {
    btn.addEventListener("click", () => {
      cancelRegistration(btn.dataset.expId, btn.dataset.regId);
      showToast(`Booking ${btn.dataset.regId} cancelled. Capacity updated automatically.`);
      rerender();
    });
  });
}

  __exp.renderAccountPage = renderAccountPage;
  __exp.bindAccountEvents = bindAccountEvents;

  };

  __mods["src/pages/AdminPage.js"] = function (__exp, __req) {
/* ==========================================================================
   ADMINISTRATIVE & CONSERVATION PARTNER DASHBOARD (/admin)
   RBAC-protected: inaccessible to ordinary Visitors & Participants.
   Includes:
   - Live Overview KPIs
   - Sighting Moderation Queue (Approve / Reject / Edit Location Precision / Flag)
   - Conservation Area Closures & Restrictions Manager
   - Experience Capacity & Cancellation Management
   - Conservation Volunteer Application Status Reviewer
   - Live Homepage CMS Content Editor & Media Asset Registry Inspector
   - Organisation Verification Manager (Admin Only)
   ========================================================================== */

const { ISLAND_REGIONS, ACCESS_STATUS_META } = __req("src/data/islands.js");
const { ORGANISATIONS } = __req("src/data/organisations.js");
const { CONSERVATION_INITIATIVES } = __req("src/data/conservation.js");
const { MEDIA_REGISTRY } = __req("src/data/mediaRegistry.js");
const { getExperienceCapacity, getIslandStatus, getState, moderateSighting, permissions, resetDemoData, toggleOrganisationVerification, updateApplicationStatus, updateCmsContent, updateExperienceAdmin, updateIslandAccess, updateMediaOverride } = __req("src/services/store.js");
const { buildHref } = __req("src/services/router.js");
const { assetUrl, esc, formatDate, showToast } = __req("src/utils/helpers.js");

let adminTab = "sightings"; // sightings | closures | experiences | applications | content | media | organisations

function renderAdminPage() {
  const state = getState();
  const perms = permissions();

  if (!perms.canAccessAdmin) {
    return `
    <section class="section" style="padding-top:calc(var(--nav-height) + 4rem);">
      <div class="container" style="max-width:720px;">
        <div class="notice-box notice-box--restricted" style="padding:2.5rem;">
          <span class="eyebrow">Role-Based Access Control Enforced</span>
          <h1 class="display-md" style="margin:0.6rem 0 0.85rem;">Restricted Administrative &amp; Partner Area</h1>
          <p style="margin:0 0 1.5rem;">
            Administrative, moderation, and conservation closure controls are never exposed to ordinary visitors or participants. To evaluate this dashboard, switch to a <strong>Verified Guide</strong>, <strong>Conservation Partner</strong>, or <strong>Administrator</strong> role on the Account page.
          </p>
          <a href="${buildHref("/account")}" data-link data-route="/account" class="btn btn--primary">Switch Role on Account Page &rarr;</a>
        </div>
      </div>
    </section>
    `;
  }

  const confirmedTotal = state.experiences.reduce((acc, e) => acc + getExperienceCapacity(e).confirmed, 0);
  const waitlistedTotal = state.experiences.reduce((acc, e) => acc + getExperienceCapacity(e).waitlisted, 0);
  const pendingSightings = state.sightings.filter((s) => s.verificationStatus === "PENDING_REVIEW").length;
  const verifiedSightings = state.sightings.filter((s) => s.verificationStatus === "VERIFIED").length;

  return `
  <section class="section" style="padding-top:calc(var(--nav-height) + 3rem);">
    <div class="container">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem;margin-bottom:2rem;">
        <div>
          <span class="eyebrow">Role: ${esc(perms.role.replace("_", " ").toUpperCase())}</span>
          <h1 class="display-lg" style="margin-top:0.45rem;">PLATFORM ADMINISTRATION DASHBOARD</h1>
        </div>
        <button type="button" class="btn btn--subtle btn--sm" id="admin-reset-demo">Reset Demo Data</button>
      </div>

      <!-- KPI OVERVIEW -->
      <div class="kpi-grid" style="margin-bottom:2.25rem;">
        <div class="kpi-card"><div class="field-label">Registered Users</div><div class="kpi-card__value">${state.usersCount}</div></div>
        <div class="kpi-card"><div class="field-label">Upcoming Experiences</div><div class="kpi-card__value">${state.experiences.filter((e) => e.status !== "CANCELLED").length}</div></div>
        <div class="kpi-card"><div class="field-label">Confirmed Participants</div><div class="kpi-card__value">${confirmedTotal}</div></div>
        <div class="kpi-card"><div class="field-label">Waitlisted Spots</div><div class="kpi-card__value">${waitlistedTotal}</div></div>
        <div class="kpi-card"><div class="field-label">Pending Sightings</div><div class="kpi-card__value">${pendingSightings}</div></div>
        <div class="kpi-card"><div class="field-label">Verified Sightings</div><div class="kpi-card__value">${verifiedSightings}</div></div>
        <div class="kpi-card"><div class="field-label">Active Conservation Initiatives</div><div class="kpi-card__value">${CONSERVATION_INITIATIVES.length}</div></div>
      </div>

      <!-- DASHBOARD TABS -->
      <div class="category-strip">
        ${[
          ["sightings", `Sighting Moderation (${pendingSightings})`],
          ["closures", "Conservation Closures"],
          ["experiences", "Experiences & Participants"],
          ["applications", `Volunteer Applications (${state.conservationApplications.length})`],
          ["content", "Homepage CMS Content"],
          ["media", "Replaceable Media Registry"],
          ["organisations", "Organisation Verification"],
        ]
          .map(
            ([id, label]) => `
          <button type="button" class="category-pill js-admin-tab ${adminTab === id ? "category-pill--active" : ""}" data-tab="${id}">${esc(label)}</button>
        `
          )
          .join("")}
      </div>

      ${renderAdminTabPanel(state, perms)}
    </div>
  </section>
  `;
}

function renderAdminTabPanel(state, perms) {
  if (adminTab === "sightings") {
    return `
      <div>
        <h2 class="display-sm" style="margin-bottom:0.75rem;">Wildlife Sighting Moderation Queue</h2>
        <p class="meta-text" style="margin:0 0 1.25rem;">
          Approve verified observations, reject inaccurate submissions, flag harmful approaches, or further generalise public location precision before publication.
        </p>
        ${
          !perms.canModerateSightings
            ? `<div class="notice-box notice-box--restricted">Only Conservation Partners or Administrators can moderate sightings.</div>`
            : `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>ID &amp; Date</th><th>Species &amp; Notes</th><th>Public Location Precision</th><th>Status</th><th>Moderation Actions</th></tr>
              </thead>
              <tbody>
                ${state.sightings
                  .map(
                    (s) => `
                  <tr>
                    <td class="meta-text"><strong>${esc(s.id)}</strong><br/>${esc(formatDate(s.observedDate))}</td>
                    <td>
                      <strong>${esc(s.speciesName)}</strong><br/>
                      <span class="meta-text">${esc(s.observer)}</span>
                      <p style="margin:0.4rem 0 0;font-size:0.86rem;">${esc(s.notes)}</p>
                    </td>
                    <td>
                      <input type="text" class="input js-mod-location" data-id="${esc(s.id)}" value="${esc(
                      s.generalisedLocation
                    )}" style="font-size:0.84rem;min-width:220px;" />
                    </td>
                    <td><span class="tag ${s.verificationStatus === "VERIFIED" ? "tag--solid" : "tag--muted"}">${esc(
                      s.verificationStatus.replace("_", " ")
                    )}</span></td>
                    <td>
                      <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
                        <button type="button" class="btn btn--primary btn--sm js-mod-action" data-id="${esc(s.id)}" data-status="VERIFIED">Approve</button>
                        <button type="button" class="btn btn--subtle btn--sm js-mod-action" data-id="${esc(s.id)}" data-status="PENDING_REVIEW">Hold</button>
                        <button type="button" class="btn btn--subtle btn--sm js-mod-action" data-id="${esc(s.id)}" data-status="REJECTED">Reject</button>
                        <button type="button" class="btn btn--subtle btn--sm js-mod-action" data-id="${esc(s.id)}" data-status="FLAGGED">Flag Harmful</button>
                      </div>
                    </td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `
        }
      </div>
    `;
  }

  if (adminTab === "closures") {
    return `
      <div>
        <h2 class="display-sm" style="margin-bottom:0.75rem;">Conservation Area Access &amp; Closures Control</h2>
        <p class="meta-text" style="margin:0 0 1.25rem;">
          Changes here immediately override public Wildlife Watch viewing recommendations across the illustrated map and notices.
        </p>
        ${
          !perms.canManageClosures
            ? `<div class="notice-box notice-box--restricted">Only Conservation Partners or Administrators can manage closures.</div>`
            : `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>Island Region</th><th>Current Access Status</th><th>Public Advisory Notice</th><th>Save</th></tr></thead>
              <tbody>
                ${ISLAND_REGIONS.map((r) => {
                  const st = getIslandStatus(r.id);
                  return `
                  <tr>
                    <td><strong>${esc(r.name)}</strong><br/><span class="meta-text">${esc(r.group)}</span></td>
                    <td>
                      <select class="select js-closure-status" data-island="${esc(r.id)}" style="min-width:210px;">
                        ${Object.entries(ACCESS_STATUS_META)
                          .map(
                            ([k, meta]) =>
                              `<option value="${k}" ${st.status === k ? "selected" : ""}>${esc(meta.label)}</option>`
                          )
                          .join("")}
                      </select>
                    </td>
                    <td>
                      <input type="text" class="input js-closure-note" data-island="${esc(r.id)}" value="${esc(st.note)}" style="min-width:260px;" />
                    </td>
                    <td>
                      <button type="button" class="btn btn--primary btn--sm js-save-closure" data-island="${esc(r.id)}">Update</button>
                    </td>
                  </tr>
                `;
                }).join("")}
              </tbody>
            </table>
          </div>
        `
        }
      </div>
    `;
  }

  if (adminTab === "experiences") {
    return `
      <div>
        <h2 class="display-sm" style="margin-bottom:0.75rem;">Experience Capacity &amp; Wildlife-First Cancellation Control</h2>
        <p class="meta-text" style="margin:0 0 1.25rem;">
          Configure ecologically approved group sizes or cancel sessions immediately if wildlife or marine conditions become unsuitable.
        </p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Experience</th><th>Date</th><th>Confirmed / Cap</th><th>Status</th><th>Controls</th></tr></thead>
            <tbody>
              ${state.experiences
                .map((e) => {
                  const cap = getExperienceCapacity(e);
                  return `
                <tr>
                  <td>
                    <a href="${buildHref(`/experiences/${e.categorySlug}/${e.slug}`)}" data-link data-route="/experiences/${esc(
                    e.categorySlug
                  )}/${esc(e.slug)}"><strong>${esc(e.title)}</strong></a>
                    <div class="meta-text">${esc(e.guideName)}</div>
                  </td>
                  <td class="meta-text">${esc(formatDate(e.date))}</td>
                  <td>
                    <input type="number" min="4" max="20" class="input js-exp-cap" data-id="${esc(e.id)}" value="${e.maxCapacity}" style="width:76px;display:inline-block;" />
                    <span class="meta-text" style="margin-left:0.4rem;">(${cap.confirmed} confirmed)</span>
                  </td>
                  <td><span class="tag ${e.status === "CANCELLED" ? "tag--restricted" : "tag--solid"}">${esc(e.status)}</span></td>
                  <td>
                    <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                      <button type="button" class="btn btn--outline btn--sm js-save-exp-cap" data-id="${esc(e.id)}">Save Cap</button>
                      <button type="button" class="btn btn--subtle btn--sm js-toggle-exp-cancel" data-id="${esc(e.id)}" data-next="${
                    e.status === "CANCELLED" ? "SCHEDULED" : "CANCELLED"
                  }">${e.status === "CANCELLED" ? "Reopen" : "Cancel for Wildlife"}</button>
                    </div>
                  </td>
                </tr>
              `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  if (adminTab === "applications") {
    const statuses = [
      "Draft",
      "Submitted",
      "Under Review",
      "Additional Information Required",
      "Accepted",
      "Not Selected",
    ];
    return `
      <div>
        <h2 class="display-sm" style="margin-bottom:0.75rem;">Conservation Volunteer Applications (Prototype Queue)</h2>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>App ID</th><th>Initiative</th><th>Applicant</th><th>Period</th><th>Illustrative Status</th></tr></thead>
            <tbody>
              ${state.conservationApplications
                .map(
                  (a) => `
                <tr>
                  <td class="meta-text"><strong>${esc(a.applicationId)}</strong></td>
                  <td>${esc(a.initiativeTitle)}</td>
                  <td>${esc(a.applicantName)}<br/><span class="meta-text">${esc(a.email)}</span></td>
                  <td class="meta-text">${esc(a.preferredPeriod)} (${esc(a.duration)})</td>
                  <td>
                    <select class="select js-app-status" data-id="${esc(a.applicationId)}">
                      ${statuses
                        .map((st) => `<option value="${st}" ${a.status === st ? "selected" : ""}>${st}</option>`)
                        .join("")}
                    </select>
                  </td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  if (adminTab === "content") {
    return `
      <form class="wizard-shell" id="cms-content-form" style="max-width:820px;display:grid;gap:1.15rem;">
        <h2 class="display-sm">Live Content Management (Updates Homepage &amp; Discover Intro)</h2>
        ${
          !perms.isFullAdmin
            ? `<div class="notice-box notice-box--restricted">Full Administrator role required to publish CMS content changes.</div>`
            : ""
        }
        <div>
          <label class="field-label" for="cms-hero-h1">Homepage Hero Headline</label>
          <input type="text" id="cms-hero-h1" class="input" value="${esc(state.cmsContent.heroHeadline)}" />
        </div>
        <div>
          <label class="field-label" for="cms-hero-sub">Homepage Hero Subheadline (Blue Accent)</label>
          <input type="text" id="cms-hero-sub" class="input" value="${esc(state.cmsContent.heroSubheadline)}" />
        </div>
        <div>
          <label class="field-label" for="cms-hero-intro">Homepage Hero Intro Statement</label>
          <textarea id="cms-hero-intro" class="textarea">${esc(state.cmsContent.heroIntro)}</textarea>
        </div>
        <div>
          <label class="field-label" for="cms-discover-intro">Discover Wildlife Intro Copy</label>
          <textarea id="cms-discover-intro" class="textarea">${esc(state.cmsContent.discoverIntro)}</textarea>
        </div>
        <button type="submit" class="btn btn--primary" style="justify-self:start;" ${!perms.isFullAdmin ? "disabled" : ""}>Publish Content Updates</button>
      </form>
    `;
  }

  if (adminTab === "media") {
    return `
      <div>
        <h2 class="display-sm" style="margin-bottom:0.75rem;">Centralised Replaceable Image &amp; Asset Registry</h2>
        <p class="meta-text" style="margin:0 0 1.25rem;">
          Replace any image directly inside <code>images/</code> (using the exact subfolder and filename below) or replace your SVG brand logos at <code>logo/logo.svg</code> (white) and <code>logo/logo_S.svg</code> (blue)—or test a live path override right here.
        </p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Preview</th><th>Slot ID &amp; Purpose</th><th>Asset File Path (Replaceable)</th><th>Override</th></tr></thead>
            <tbody>
              ${Object.entries(MEDIA_REGISTRY)
                .map(([key, item]) => {
                  const activeSrc = state.mediaOverrides[key]?.src || item.src;
                  return `
                <tr>
                  <td style="width:96px;"><img src="${esc(assetUrl(activeSrc))}" alt="${esc(item.alt)}" style="width:84px;height:56px;object-fit:cover;"/></td>
                  <td>
                    <strong class="meta-text" style="color:var(--color-primary);">${esc(item.slot)}</strong><br/>
                    <span class="meta-text">${esc(item.purpose)}</span>
                  </td>
                  <td>
                    <input type="text" class="input js-media-src" data-key="${esc(key)}" value="${esc(activeSrc)}" style="font-family:monospace;font-size:0.8rem;min-width:260px;" />
                  </td>
                  <td>
                    <button type="button" class="btn btn--outline btn--sm js-save-media" data-key="${esc(key)}" ${
                    !perms.isFullAdmin ? "disabled" : ""
                  }>Apply</button>
                  </td>
                </tr>
              `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  return `
    <div>
      <h2 class="display-sm" style="margin-bottom:0.75rem;">Organisation Verification Management</h2>
      <p class="meta-text" style="margin:0 0 1.25rem;">Only Administrators can assign or revoke verified status for organisations displayed on Contribute and Conservation.</p>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead><tr><th>Organisation</th><th>Official Website</th><th>Status</th><th>Admin Control</th></tr></thead>
          <tbody>
            ${ORGANISATIONS.map((org) => {
              const verified = state.orgVerification[org.id] ? state.orgVerification[org.id].verified : org.verified;
              return `
              <tr>
                <td><strong>${esc(org.name)}</strong><br/><span class="meta-text">${esc(org.geographicArea)}</span></td>
                <td><a href="${esc(org.officialWebsite)}" target="_blank" rel="noopener noreferrer">${esc(org.officialWebsite)} &#8599;</a></td>
                <td><span class="tag ${verified ? "tag--solid" : "tag--muted"}">${verified ? "Verified" : "Unverified"}</span></td>
                <td>
                  <button type="button" class="btn btn--outline btn--sm js-toggle-org-verify" data-org-id="${esc(
                    org.id
                  )}" data-next="${!verified}" ${!perms.isFullAdmin ? "disabled" : ""}>
                    ${verified ? "Revoke Verification" : "Mark Verified"}
                  </button>
                </td>
              </tr>
            `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function bindAdminEvents(rerender) {
  document.querySelectorAll(".js-admin-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      adminTab = btn.dataset.tab;
      rerender();
    });
  });

  document.getElementById("admin-reset-demo")?.addEventListener("click", () => {
    resetDemoData();
    showToast("Demo platform state reset to initial defaults.");
    rerender();
  });

  document.querySelectorAll(".js-mod-action").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const status = btn.dataset.status;
      const locInput = document.querySelector(`.js-mod-location[data-id="${id}"]`);
      moderateSighting(id, {
        status,
        generalisedLocation: locInput ? locInput.value : undefined,
        reviewerNotes: `Updated to ${status} via moderation dashboard.`,
      });
      showToast(`Sighting ${id} updated to ${status}.`);
      rerender();
    });
  });

  document.querySelectorAll(".js-save-closure").forEach((btn) => {
    btn.addEventListener("click", () => {
      const isl = btn.dataset.island;
      const statusSel = document.querySelector(`.js-closure-status[data-island="${isl}"]`);
      const noteInp = document.querySelector(`.js-closure-note[data-island="${isl}"]`);
      updateIslandAccess(isl, statusSel.value, noteInp.value);
      showToast(`Access status for ${isl} updated and synced to Wildlife Watch.`);
      rerender();
    });
  });

  document.querySelectorAll(".js-save-exp-cap").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const val = Number(document.querySelector(`.js-exp-cap[data-id="${id}"]`).value);
      if (val >= 4 && val <= 20) {
        updateExperienceAdmin(id, { maxCapacity: val });
        showToast(`Ecological group cap updated to ${val}.`);
        rerender();
      }
    });
  });

  document.querySelectorAll(".js-toggle-exp-cancel").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const next = btn.dataset.next;
      updateExperienceAdmin(id, {
        status: next,
        announcement:
          next === "CANCELLED"
            ? "Experience cancelled by conservation organiser to protect wildlife conditions."
            : "Experience schedule reopened by organiser.",
      });
      showToast(`Experience status set to ${next}.`);
      rerender();
    });
  });

  document.querySelectorAll(".js-app-status").forEach((sel) => {
    sel.addEventListener("change", () => {
      updateApplicationStatus(sel.dataset.id, sel.value);
      showToast(`Application ${sel.dataset.id} moved to ${sel.value}.`);
      rerender();
    });
  });

  document.getElementById("cms-content-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    updateCmsContent({
      heroHeadline: document.getElementById("cms-hero-h1").value.trim(),
      heroSubheadline: document.getElementById("cms-hero-sub").value.trim(),
      heroIntro: document.getElementById("cms-hero-intro").value.trim(),
      discoverIntro: document.getElementById("cms-discover-intro").value.trim(),
    });
    showToast("Homepage and Discover Wildlife content published live.");
    rerender();
  });

  document.querySelectorAll(".js-save-media").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.key;
      const src = document.querySelector(`.js-media-src[data-key="${key}"]`).value;
      updateMediaOverride(key, src);
      showToast(`Media slot ${key} updated.`);
      rerender();
    });
  });

  document.querySelectorAll(".js-toggle-org-verify").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleOrganisationVerification(btn.dataset.orgId, btn.dataset.next === "true");
      showToast("Organisation verification status updated.");
      rerender();
    });
  });
}

  __exp.renderAdminPage = renderAdminPage;
  __exp.bindAdminEvents = bindAdminEvents;

  };

  __mods["src/pages/ConservationPage.js"] = function (__exp, __req) {
/* ==========================================================================
   PAGE 06 — CONSERVATION (INITIATIVE-FIRST ARCHITECTURE)
   Routes:
   - /conservation
   - /conservation/:category
   - /conservation/:category/:slug
   - /conservation/:category/:slug/apply
   Strictly follows 06 — CONSERVATION PAGE specification.
   ========================================================================== */

const { CONSERVATION_CATEGORIES, CONSERVATION_INITIATIVES, getConservationCategory, getConservationInitiative } = __req("src/data/conservation.js");
const { getOrganisationById, ORGANISATIONS } = __req("src/data/organisations.js");
const { getAllSpecies, getState, submitConservationApplication } = __req("src/services/store.js");
const { buildHref } = __req("src/services/router.js");
const { esc, renderPhoto, showToast } = __req("src/utils/helpers.js");

const applyFormState = {
  initiativeSlug: "",
  step: 1, // 1: Form | 2: Review | 3: Confirmation
  fullName: "",
  email: "",
  phone: "",
  age: "",
  country: "",
  preferredPeriod: "January – February 2027",
  availability: "Flexible within dry season",
  preferredDuration: "2 weeks",
  prevVolunteering: "",
  background: "",
  skills: "",
  wildlifeExp: "",
  motivation: "",
  emergencyContact: "",
  consentRead: false,
  consentRules: false,
  consentApproval: false,
  submittedApp: null,
};

function renderInitiativeCard(init, mediaOverrides) {
  const org = getOrganisationById(init.organisationId);
  const cat = getConservationCategory(init.categorySlug);
  return `
  <article class="editorial-card">
    <a href="${buildHref(`/conservation/${init.categorySlug}/${init.slug}`)}" data-link data-route="/conservation/${esc(
    init.categorySlug
  )}/${esc(init.slug)}" class="editorial-card__media">
      ${renderPhoto(init.mediaKey, { overrides: mediaOverrides })}
      <div class="species-card__overlay-tags">
        <span class="tag tag--demo">${esc(init.demoLabel)}</span>
        <span class="tag ${init.acceptsApplications ? "tag--solid" : "tag--restricted"}">${esc(init.statusLabel)}</span>
      </div>
    </a>

    <div class="meta-text" style="color:var(--color-primary);font-weight:600;text-transform:uppercase;">
      ${esc(cat ? cat.title : init.categorySlug)} · ${esc(org ? org.shortName : "")}
    </div>

    <h3 class="display-sm" style="margin:0.4rem 0 0.55rem;">
      <a href="${buildHref(`/conservation/${init.categorySlug}/${init.slug}`)}" data-link data-route="/conservation/${esc(
    init.categorySlug
  )}/${esc(init.slug)}" style="color:var(--color-ink);">${esc(init.title)}</a>
    </h3>

    <p class="meta-text" style="margin:0 0 0.6rem;"><strong>General Area:</strong> ${esc(init.generalLocation)}</p>
    <p style="margin:0 0 1.25rem;font-size:0.95rem;color:var(--color-ink-muted);flex:1;">${esc(init.shortDescription)}</p>

    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;">
      <a href="${buildHref(`/conservation/${init.categorySlug}/${init.slug}`)}" data-link data-route="/conservation/${esc(
    init.categorySlug
  )}/${esc(init.slug)}" class="btn btn--primary btn--sm">View Initiative &rarr;</a>
      ${
        org
          ? `<a href="${buildHref(`/contribute/${org.slug}`)}" data-link data-route="/contribute/${esc(
              org.slug
            )}" class="text-link">Support ${esc(org.shortName)}</a>`
          : ""
      }
    </div>
  </article>
  `;
}

/* ==================== LANDING PAGE (/conservation) ==================== */

function renderConservationLandingPage() {
  const { mediaOverrides } = getState();
  const volunteerInitiatives = CONSERVATION_INITIATIVES.filter((i) => i.acceptsApplications).slice(0, 3);

  return `
  <!-- SECTION 01: INTRODUCTION -->
  <section class="hero hero--subpage">
    <div class="hero__media">
      ${renderPhoto("conservationHero", { className: "hero__img", priority: true, overrides: mediaOverrides })}
    </div>
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <span class="eyebrow eyebrow--white">01 · Conservation &amp; Participation</span>
      <h1 class="display-xl" style="margin-top:0.85rem;">CONSERVATION<br /><span style="color:var(--color-primary);">PROTECT THE HOME YOU VISIT.</span></h1>
      <p class="hero__lead">
        The ecosystems of Andaman &amp; Nicobar require sustained scientific protection led by local organisations, researchers, and authorised specialists. Explore conservation causes first, understand the fieldwork, and discover how to participate responsibly.
      </p>
      <div class="hero__actions">
        <a href="#explore-conservation" class="btn btn--primary">Explore Conservation Categories</a>
        <a href="#featured-initiatives" class="btn btn--outline-white">Featured Initiatives</a>
        <a href="${buildHref("/contribute")}" data-link data-route="/contribute" class="btn btn--outline-white">Financially Support Organisations</a>
      </div>
    </div>
  </section>

  <!-- SECTION 02: EXPLORE CONSERVATION (5 INITIATIVE-FIRST CATEGORY CARDS) -->
  <section class="section" id="explore-conservation">
    <div class="container">
      <div class="section-header">
        <div class="section-header__copy">
          <span class="eyebrow">02 · Initiative-First Discovery</span>
          <h2 class="display-lg" style="margin-top:0.65rem;">EXPLORE CONSERVATION</h2>
          <p class="lead" style="margin:0.75rem 0 0;">
            Begin with the conservation cause closest to you. Each category connects real ecological needs to verified conservation partners and illustrative participation programmes.
          </p>
        </div>
      </div>

      <div class="category-grid">
        ${CONSERVATION_CATEGORIES.map((cat, idx) => {
          const count = CONSERVATION_INITIATIVES.filter((i) => i.categorySlug === cat.slug).length;
          return `
          <a href="${buildHref(`/conservation/${cat.slug}`)}" data-link data-route="/conservation/${esc(
            cat.slug
          )}" class="category-card ${idx < 2 ? "category-card--large" : ""}">
            ${renderPhoto(cat.mediaKey, { className: "category-card__img", overrides: mediaOverrides })}
            <div class="category-card__scrim"></div>
            <div class="category-card__content">
              <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
                <span class="tag tag--solid">Category ${esc(cat.number)}</span>
                <span class="tag tag--white">${count} Initiative${count === 1 ? "" : "s"} (Demo/Ref)</span>
              </div>
              <h3 class="category-card__title">${esc(cat.title)}</h3>
              <p class="category-card__desc">${esc(cat.description)}</p>
              <span class="text-link text-link--white">Explore ${esc(cat.title)} &rarr;</span>
            </div>
          </a>
        `;
        }).join("")}
      </div>
    </div>
  </section>

  <!-- SECTION 03: FEATURED CONSERVATION INITIATIVES -->
  <section class="section section--subtle" id="featured-initiatives">
    <div class="container">
      <div class="section-header">
        <div class="section-header__copy">
          <span class="eyebrow">03 · Featured Conservation Initiatives</span>
          <h2 class="display-lg" style="margin-top:0.6rem;">Fieldwork &amp; Protection Programmes</h2>
          <p class="lead" style="margin:0.75rem 0 0;">
            Every initiative transparently states its participation status—distinguishing prototype demonstration volunteer openings from strictly closed protected sanctuaries.
          </p>
        </div>
      </div>

      <div class="editorial-cards-grid">
        ${CONSERVATION_INITIATIVES.map((init) => renderInitiativeCard(init, mediaOverrides)).join("")}
      </div>
    </div>
  </section>

  <!-- SECTION 04: PARTICIPATE IN CONSERVATION -->
  <section class="section">
    <div class="container">
      <div class="editorial-split">
        <div>
          <span class="eyebrow">04 · Participate in Conservation</span>
          <h2 class="display-md" style="margin-top:0.6rem;">Meaningful Roles Guided by Science</h2>
          <div class="divider-blue"></div>
          <p style="margin:0 0 1.25rem;color:var(--color-ink-muted);">
            Responsible participation takes many forms—including supervised beach habitat monitoring, native mangrove nursery support, shoreline marine debris documentation, non-clinical rescue logistics, and silent biodiversity surveys.
          </p>
          <p style="margin:0 0 1.5rem;color:var(--color-ink-muted);">
            <strong>Wildlife welfare and organisational capacity always come first.</strong> Direct handling of wild animals is reserved strictly for licensed specialists and veterinarians.
          </p>
          <div style="display:flex;flex-direction:column;gap:0.75rem;">
            ${volunteerInitiatives
              .map(
                (i) => `
              <a href="${buildHref(`/conservation/${i.categorySlug}/${i.slug}/apply`)}" data-link data-route="/conservation/${esc(
                  i.categorySlug
                )}/${esc(i.slug)}/apply" style="display:flex;justify-content:space-between;align-items:center;padding:0.95rem 1.15rem;border:1px solid var(--color-secondary-hairline);color:var(--color-ink);">
                <span><strong>${esc(i.title)}</strong></span>
                <span class="meta-text" style="color:var(--color-primary);font-weight:700;">APPLY (DEMO) &rarr;</span>
              </a>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="editorial-frame editorial-frame--wide">
          ${renderPhoto("ghostGearCleanup", { overrides: mediaOverrides })}
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 05: SUPPORT THE ORGANISATIONS BEHIND THE WORK (BRIDGE TO CONTRIBUTE) -->
  <section class="section section--blue">
    <div class="container">
      <div class="section-header" style="margin-bottom:2rem;">
        <div class="section-header__copy">
          <span class="eyebrow eyebrow--white">05 · Financial Support via Contribute</span>
          <h2 class="display-lg" style="margin-top:0.65rem;color:var(--color-white);">CAN'T PARTICIPATE? YOU CAN STILL HELP.</h2>
          <p style="color:rgba(255,255,255,0.92);font-size:1.08rem;margin:0.85rem 0 0;">
            Many of the most critical island habitats—such as Narcondam Island and Nicobar littoral forests—are protected precisely because public tourism stays away. Support the verified organisations already doing the work directly on Contribute.
          </p>
        </div>
        <a href="${buildHref("/contribute")}" data-link data-route="/contribute" class="btn btn--white">Explore Organisations to Support &rarr;</a>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.25rem;">
        ${ORGANISATIONS.slice(0, 4)
          .map(
            (org) => `
          <div style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.35);padding:1.5rem;display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
            <div>
              <h3 class="display-sm" style="color:var(--color-white);margin-bottom:0.45rem;">${esc(org.name)}</h3>
              <p style="margin:0;font-size:0.93rem;color:rgba(255,255,255,0.88);">${esc(org.tagline)}</p>
            </div>
            <a href="${buildHref(`/contribute/${org.slug}`)}" data-link data-route="/contribute/${esc(
              org.slug
            )}" class="text-link text-link--white">Support ${esc(org.shortName)} &rarr;</a>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- SECTION 06: EXPLORE FURTHER -->
  <section class="section">
    <div class="container">
      <span class="eyebrow">06 · Explore Further</span>
      <div class="contextual-strip" style="margin-top:1.25rem;">
        <div class="contextual-link-card">
          <div>
            <span class="meta-text" style="color:var(--color-primary);font-weight:600;">DISCOVER WILDLIFE</span>
            <h4 class="display-sm" style="margin:0.35rem 0;">Meet the Species Protected</h4>
            <p class="meta-text" style="margin:0;">Explore verified profiles of 20 island species and their seasonal rhythms.</p>
          </div>
          <a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife" class="text-link">Discover Wildlife &rarr;</a>
        </div>
        <div class="contextual-link-card">
          <div>
            <span class="meta-text" style="color:var(--color-primary);font-weight:600;">WILDLIFE WATCH</span>
            <h4 class="display-sm" style="margin:0.35rem 0;">Explore Verified Sightings</h4>
            <p class="meta-text" style="margin:0;">See generalised sightings, seasonal calendars, and active protection closures.</p>
          </div>
          <a href="${buildHref("/wildlife-watch")}" data-link data-route="/wildlife-watch" class="text-link">Open Wildlife Watch &rarr;</a>
        </div>
        <div class="contextual-link-card">
          <div>
            <span class="meta-text" style="color:var(--color-primary);font-weight:600;">EXPERIENCES</span>
            <h4 class="display-sm" style="margin:0.35rem 0;">Responsible Island Journeys</h4>
            <p class="meta-text" style="margin:0;">Small-group walks, reef briefings, and guided marine observation.</p>
          </div>
          <a href="${buildHref("/experiences")}" data-link data-route="/experiences" class="text-link">Explore Experiences &rarr;</a>
        </div>
        <div class="contextual-link-card">
          <div>
            <span class="meta-text" style="color:var(--color-primary);font-weight:600;">CONTRIBUTE</span>
            <h4 class="display-sm" style="margin:0.35rem 0;">Fund Frontline Work</h4>
            <p class="meta-text" style="margin:0;">Connect directly to verified conservation organisations' official support pages.</p>
          </div>
          <a href="${buildHref("/contribute")}" data-link data-route="/contribute" class="text-link">Visit Contribute &rarr;</a>
        </div>
      </div>
    </div>
  </section>
  `;
}

/* ==================== CONSERVATION CATEGORY PAGE (/conservation/:category) ==================== */

function renderConservationCategoryPage(categorySlug) {
  const { mediaOverrides } = getState();
  const cat = getConservationCategory(categorySlug);
  if (!cat) {
    return `<section class="section" style="padding-top:8rem;"><div class="container"><h1 class="display-lg">Conservation Category Not Found</h1><a href="${buildHref("/conservation")}" data-link data-route="/conservation" class="btn btn--primary">Back to Conservation</a></div></section>`;
  }

  const initiatives = CONSERVATION_INITIATIVES.filter((i) => i.categorySlug === cat.slug);
  const orgIds = [...new Set(initiatives.map((i) => i.organisationId))];
  const orgs = orgIds.map((id) => getOrganisationById(id)).filter(Boolean);
  const spIds = [...new Set(initiatives.flatMap((i) => i.speciesIds))];
  const relatedSpecies = spIds.map((id) => getAllSpecies().find((s) => s.id === id)).filter(Boolean);

  return `
  <section class="hero hero--compact">
    <div class="hero__media">
      ${renderPhoto(cat.mediaKey, { className: "hero__img", priority: true, overrides: mediaOverrides })}
    </div>
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <nav class="breadcrumbs breadcrumbs--light">
        <a href="${buildHref("/")}" data-link data-route="/">Home</a><span>/</span>
        <a href="${buildHref("/conservation")}" data-link data-route="/conservation">Conservation</a><span>/</span>
        <span>${esc(cat.title)}</span>
      </nav>
      <span class="tag tag--solid" style="margin-bottom:0.85rem;">Category ${esc(cat.number)}</span>
      <h1 class="display-xl">${esc(cat.title)}</h1>
      <p class="hero__lead">${esc(cat.description)}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="notice-box" style="margin-bottom:2.5rem;">
        <div class="field-label" style="color:var(--color-primary);">Why This Conservation Work Matters</div>
        <p style="margin:0.35rem 0 0;font-size:1rem;">${esc(cat.issueExplanation)}</p>
      </div>

      <h2 class="display-md" style="margin-bottom:1.5rem;">Initiatives in ${esc(cat.title)}</h2>
      <div class="editorial-cards-grid" style="margin-bottom:3rem;">
        ${initiatives.map((init) => renderInitiativeCard(init, mediaOverrides)).join("")}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:1.5rem;">
        <div style="border:1px solid var(--color-secondary-hairline);padding:1.5rem;">
          <div class="field-label">Associated Verified Organisations</div>
          <div style="display:flex;flex-direction:column;gap:0.75rem;margin-top:0.75rem;">
            ${orgs
              .map(
                (o) => `
              <a href="${buildHref(`/contribute/${o.slug}`)}" data-link data-route="/contribute/${esc(o.slug)}" class="text-link">
                Support ${esc(o.name)} on Contribute &rarr;
              </a>
            `
              )
              .join("")}
          </div>
        </div>

        <div style="border:1px solid var(--color-secondary-hairline);padding:1.5rem;">
          <div class="field-label">Protected Species Connected to This Cause</div>
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.75rem;">
            ${relatedSpecies
              .map(
                (sp) => `
              <a href="${buildHref(`/discover-wildlife/${sp.slug}`)}" data-link data-route="/discover-wildlife/${esc(
                  sp.slug
                )}" class="tag">${esc(sp.commonName)}</a>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}

/* ==================== INDIVIDUAL INITIATIVE PAGE (/conservation/:category/:slug) ==================== */

function renderConservationInitiativePage(categorySlug, slug) {
  const { mediaOverrides } = getState();
  const init = getConservationInitiative(slug);
  if (!init) {
    return `<section class="section" style="padding-top:8rem;"><div class="container"><h1 class="display-lg">Initiative Not Found</h1><a href="${buildHref("/conservation")}" data-link data-route="/conservation" class="btn btn--primary">Back to Conservation</a></div></section>`;
  }

  const cat = getConservationCategory(init.categorySlug);
  const org = getOrganisationById(init.organisationId);
  const relatedSpecies = init.speciesIds
    .map((id) => getAllSpecies().find((s) => s.id === id))
    .filter(Boolean);

  return `
  <!-- A. INITIATIVE INTRODUCTION -->
  <section class="hero hero--subpage">
    <div class="hero__media">
      ${renderPhoto(init.mediaKey, { className: "hero__img", priority: true, overrides: mediaOverrides })}
    </div>
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <nav class="breadcrumbs breadcrumbs--light">
        <a href="${buildHref("/")}" data-link data-route="/">Home</a><span>/</span>
        <a href="${buildHref("/conservation")}" data-link data-route="/conservation">Conservation</a><span>/</span>
        <a href="${buildHref(`/conservation/${init.categorySlug}`)}" data-link data-route="/conservation/${esc(init.categorySlug)}">${esc(
    cat ? cat.title : init.categorySlug
  )}</a>
      </nav>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.85rem;">
        <span class="tag tag--demo">${esc(init.demoLabel)}</span>
        <span class="tag ${init.acceptsApplications ? "tag--solid" : "tag--restricted"}">${esc(init.statusLabel)}</span>
      </div>
      <h1 class="display-lg">${esc(init.title)}</h1>
      <p class="hero__lead">${esc(init.shortDescription)}</p>
      <div class="hero__actions">
        ${
          init.acceptsApplications
            ? `<a href="${buildHref(`/conservation/${init.categorySlug}/${init.slug}/apply`)}" data-link data-route="/conservation/${esc(
                init.categorySlug
              )}/${esc(init.slug)}/apply" class="btn btn--primary">Apply to Participate (Demo Flow) &rarr;</a>`
            : `<span class="tag tag--restricted" style="padding:0.85rem 1.25rem;">Not Open to Public Participation</span>`
        }
        ${
          org
            ? `<a href="${buildHref(`/contribute/${org.slug}`)}" data-link data-route="/contribute/${esc(
                org.slug
              )}" class="btn btn--outline-white">Support ${esc(org.shortName)} on Contribute</a>`
            : ""
        }
      </div>
    </div>
  </section>

  <!-- B, C, D, E, F, G SECTIONS -->
  <section class="section">
    <div class="container">
      <div class="map-explorer">
        <div>
          <!-- B. ABOUT -->
          <span class="eyebrow">About the Initiative</span>
          <h2 class="display-md" style="margin:0.55rem 0 1rem;">Purpose &amp; Conservation Impact</h2>
          ${init.about.map((p) => `<p style="margin:0 0 1.15rem;font-size:1.03rem;">${esc(p)}</p>`).join("")}

          <!-- C. THE CONSERVATION WORK -->
          <div class="divider-line"></div>
          <span class="eyebrow">The Conservation Work</span>
          <h3 class="display-sm" style="margin:0.5rem 0 1rem;">Activities Involved</h3>
          <ul style="padding-left:1.2rem;margin:0 0 1.5rem;display:grid;gap:0.65rem;">
            ${init.conservationWork.map((w) => `<li>${esc(w)}</li>`).join("")}
          </ul>

          <!-- G. RESPONSIBLE PARTICIPATION -->
          <div class="notice-box notice-box--restricted" style="margin-bottom:1.75rem;">
            <div class="field-label" style="color:var(--color-ink);">Responsible Participation &amp; Ethical Boundaries</div>
            <p class="meta-text" style="margin:0.4rem 0 0.75rem;color:var(--color-ink);">
              <strong>Direct Wildlife Contact Prohibited:</strong> ${init.responsibleParticipation.directContactProhibited ? "YES" : "NO"} ·
              <strong>Specialist Supervision Mandatory:</strong> ${init.responsibleParticipation.specialistSupervisionMandatory ? "YES" : "NO"}
            </p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;font-size:0.92rem;">
              <div>
                <strong>Permitted:</strong>
                <ul style="padding-left:1.1rem;margin:0.35rem 0 0;">
                  ${init.responsibleParticipation.permitted.map((x) => `<li>${esc(x)}</li>`).join("")}
                </ul>
              </div>
              <div>
                <strong>Strictly Prohibited:</strong>
                <ul style="padding-left:1.1rem;margin:0.35rem 0 0;">
                  ${init.responsibleParticipation.prohibited.map((x) => `<li>${esc(x)}</li>`).join("")}
                </ul>
              </div>
            </div>
            <p class="meta-text" style="margin:0.85rem 0 0;color:var(--color-ink);"><strong>Permits:</strong> ${esc(init.responsibleParticipation.permitsRequired)}</p>
          </div>
        </div>

        <!-- RIGHT SIDEBAR: E. ORGANISATION & F. PARTICIPATION DETAILS -->
        <div style="display:flex;flex-direction:column;gap:1.5rem;">
          <!-- D. SPECIES & HABITATS -->
          <div style="border:1px solid var(--color-secondary-hairline);padding:1.5rem;">
            <div class="field-label">General Location</div>
            <p style="margin:0 0 1rem;font-size:0.94rem;">${esc(init.generalLocation)}</p>

            <div class="field-label">Species Involved (Click for Species Profile)</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin:0.4rem 0 1rem;">
              ${relatedSpecies
                .map(
                  (sp) =>
                    `<a href="${buildHref(`/discover-wildlife/${sp.slug}`)}" data-link data-route="/discover-wildlife/${esc(
                      sp.slug
                    )}" class="tag">${esc(sp.commonName)}</a>`
                )
                .join("")}
            </div>

            <div class="field-label">Habitats Protected</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.4rem;">
              ${init.habitats
                .map(
                  (h) =>
                    `<a href="${buildHref(`/discover-wildlife?habitat=${encodeURIComponent(h)}`)}" data-link data-route="/discover-wildlife?habitat=${encodeURIComponent(
                      h
                    )}" class="tag tag--muted">${esc(h)}</a>`
                )
                .join("")}
            </div>
          </div>

          <!-- E. SHARED ORGANISATION INFORMATION -->
          ${
            org
              ? `
            <div style="border:1px solid var(--color-secondary-hairline);border-top:3px solid var(--color-primary);padding:1.5rem;">
              <span class="eyebrow">Associated Verified Organisation</span>
              <h3 class="display-sm" style="margin:0.45rem 0;">${esc(org.name)}</h3>
              <p class="meta-text" style="margin:0 0 0.85rem;line-height:1.6;">${esc(init.organisationRole)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
                <a href="${buildHref(`/contribute/${org.slug}`)}" data-link data-route="/contribute/${esc(
                  org.slug
                )}" class="btn btn--outline btn--sm">Support This Organisation &rarr;</a>
                <a href="${esc(org.officialWebsite)}" target="_blank" rel="noopener noreferrer" class="btn btn--subtle btn--sm">Official Website &#8599;</a>
              </div>
            </div>
          `
              : ""
          }

          <!-- F. PARTICIPATION OPPORTUNITY SUMMARY -->
          ${
            init.opportunity
              ? `
            <div style="border:1px solid var(--color-secondary-hairline);padding:1.5rem;background:var(--color-surface-subtle);">
              <span class="eyebrow">Participation Opportunity (Demo)</span>
              <h3 class="display-sm" style="margin:0.45rem 0 1rem;">${esc(init.opportunity.title)}</h3>
              <dl style="display:grid;gap:0.65rem;margin:0 0 1.4rem;font-size:0.92rem;">
                <div><dt class="field-label" style="margin:0;">Type &amp; Duration</dt><dd style="margin:0;">${esc(init.opportunity.type)} · ${esc(init.opportunity.duration)}</dd></div>
                <div><dt class="field-label" style="margin:0;">Illustrative Capacity</dt><dd style="margin:0;">${esc(init.opportunity.places)}</dd></div>
                <div><dt class="field-label" style="margin:0;">Eligibility &amp; Age</dt><dd style="margin:0;">${esc(init.opportunity.eligibility)} (${esc(init.opportunity.ageRequirement)})</dd></div>
                <div><dt class="field-label" style="margin:0;">Supervision &amp; Training</dt><dd style="margin:0;">${esc(init.opportunity.supervision)}</dd></div>
                <div><dt class="field-label" style="margin:0;">Equipment &amp; Costs</dt><dd style="margin:0;">${esc(init.opportunity.equipment)} · ${esc(init.opportunity.costsInfo)}</dd></div>
              </dl>
              <a href="${buildHref(`/conservation/${init.categorySlug}/${init.slug}/apply`)}" data-link data-route="/conservation/${esc(
                  init.categorySlug
                )}/${esc(init.slug)}/apply" class="btn btn--primary" style="width:100%;">Apply to Participate (Demo) &rarr;</a>
            </div>
          `
              : `
            <div class="notice-box notice-box--restricted">
              <strong>INFORMATION ONLY — NO PUBLIC VOLUNTEER OPENINGS</strong>
              <p class="meta-text" style="margin:0.4rem 0 0;color:var(--color-ink);">
                Protected habitats covered here remain closed to public visitation. You can still support verified research partners via Contribute.
              </p>
            </div>
          `
          }
        </div>
      </div>

      <!-- H. CONTEXTUAL RELATED LINKS -->
      <div class="divider-line" style="margin-block:3rem;"></div>
      <span class="eyebrow">Connected Platform Destinations</span>
      <div class="contextual-strip" style="margin-top:1.25rem;">
        ${
          relatedSpecies[0]
            ? `
          <div class="contextual-link-card">
            <div>
              <span class="meta-text" style="color:var(--color-primary);font-weight:600;">DISCOVER WILDLIFE</span>
              <h4 class="display-sm" style="margin:0.35rem 0;">Learn About ${esc(relatedSpecies[0].commonName)}</h4>
            </div>
            <a href="${buildHref(`/discover-wildlife/${relatedSpecies[0].slug}`)}" data-link data-route="/discover-wildlife/${esc(
                relatedSpecies[0].slug
              )}" class="text-link">Open Species Profile &rarr;</a>
          </div>
          <div class="contextual-link-card">
            <div>
              <span class="meta-text" style="color:var(--color-primary);font-weight:600;">WILDLIFE WATCH</span>
              <h4 class="display-sm" style="margin:0.35rem 0;">Explore Related Sightings</h4>
            </div>
            <a href="${buildHref(`/wildlife-watch?species=${relatedSpecies[0].slug}`)}" data-link data-route="/wildlife-watch?species=${esc(
                relatedSpecies[0].slug
              )}" class="text-link">View on Wildlife Watch &rarr;</a>
          </div>
        `
            : ""
        }
        ${
          init.relatedExperienceSlug
            ? `
          <div class="contextual-link-card">
            <div>
              <span class="meta-text" style="color:var(--color-primary);font-weight:600;">EXPERIENCES</span>
              <h4 class="display-sm" style="margin:0.35rem 0;">Discover Related Responsible Experience</h4>
            </div>
            <a href="${buildHref(`/experiences/${init.relatedExperienceSlug}`)}" data-link data-route="/experiences/${esc(
                init.relatedExperienceSlug
              )}" class="text-link">View Experience &rarr;</a>
          </div>
        `
            : ""
        }
        ${
          org
            ? `
          <div class="contextual-link-card">
            <div>
              <span class="meta-text" style="color:var(--color-primary);font-weight:600;">CONTRIBUTE</span>
              <h4 class="display-sm" style="margin:0.35rem 0;">Support ${esc(org.shortName)} Directly</h4>
            </div>
            <a href="${buildHref(`/contribute/${org.slug}`)}" data-link data-route="/contribute/${esc(
                org.slug
              )}" class="text-link">Go to Contribute Listing &rarr;</a>
          </div>
        `
            : ""
        }
      </div>
    </div>
  </section>
  `;
}

/* ==================== VOLUNTEER APPLICATION FLOW (/conservation/:category/:slug/apply) ==================== */

function renderConservationApplyPage(categorySlug, slug) {
  const state = getState();
  const init = getConservationInitiative(slug);
  if (!init || !init.acceptsApplications || !init.opportunity) {
    return `<section class="section" style="padding-top:8rem;"><div class="container"><h1 class="display-lg">Application Flow Unavailable</h1><p class="lead">This initiative is not currently open to public participation.</p><a href="${buildHref("/conservation")}" data-link data-route="/conservation" class="btn btn--primary">Back to Conservation</a></div></section>`;
  }

  if (applyFormState.initiativeSlug !== init.slug) {
    applyFormState.initiativeSlug = init.slug;
    applyFormState.step = 1;
    applyFormState.submittedApp = null;
    applyFormState.fullName = state.currentUser.signedIn ? state.currentUser.name : "";
    applyFormState.email = state.currentUser.signedIn ? state.currentUser.email : "";
  }

  const org = getOrganisationById(init.organisationId);

  return `
  <section class="section" style="padding-top:calc(var(--nav-height) + 3rem);">
    <div class="container" style="max-width:980px;">
      <nav class="breadcrumbs">
        <a href="${buildHref("/conservation")}" data-link data-route="/conservation">Conservation</a><span>/</span>
        <a href="${buildHref(`/conservation/${init.categorySlug}/${init.slug}`)}" data-link data-route="/conservation/${esc(
    init.categorySlug
  )}/${esc(init.slug)}">${esc(init.title)}</a><span>/</span>
        <span>Apply to Participate</span>
      </nav>

      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
        <span class="tag tag--demo">PROTOTYPE DEMONSTRATION APPLICATION</span>
        <span class="tag tag--solid">${esc(init.statusLabel)}</span>
      </div>
      <h1 class="display-lg">APPLY TO PARTICIPATE</h1>
      <p class="lead" style="margin:0.65rem 0 2rem;">${esc(init.opportunity.title)} · Partner Reference: ${esc(
    org ? org.name : ""
  )}</p>

      <!-- A. OPPORTUNITY SUMMARY BEFORE APPLYING -->
      <div class="notice-box" style="margin-bottom:2rem;">
        <div class="field-label" style="color:var(--color-primary);">Programme Summary — Please Read Before Applying</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:0.85rem;margin-top:0.5rem;font-size:0.92rem;">
          <div><strong>Duration:</strong> ${esc(init.opportunity.duration)}</div>
          <div><strong>Location:</strong> ${esc(init.opportunity.generalLocation)}</div>
          <div><strong>Eligibility:</strong> ${esc(init.opportunity.ageRequirement)}</div>
          <div><strong>Supervision:</strong> Mandatory specialist supervision</div>
        </div>
        <p class="meta-text" style="margin:0.75rem 0 0;color:var(--color-ink);">
          <strong>Prototype Transparency Notice:</strong> Submitting this form records a local demonstration application in your account and dashboard so you can evaluate the full workflow. No application is transmitted to an external real-world organisation.
        </p>
      </div>

      <div class="wizard-shell">
        <div class="wizard-steps">
          <span class="wizard-step ${applyFormState.step === 1 ? "wizard-step--active" : applyFormState.step > 1 ? "wizard-step--done" : ""}">1. Application Form</span>
          <span class="wizard-step ${applyFormState.step === 2 ? "wizard-step--active" : applyFormState.step > 2 ? "wizard-step--done" : ""}">2. Review Before Submit</span>
          <span class="wizard-step ${applyFormState.step === 3 ? "wizard-step--active" : ""}">3. Confirmation</span>
        </div>

        ${renderApplyStep(init)}
      </div>
    </div>
  </section>
  `;
}

function renderApplyStep(init) {
  if (applyFormState.step === 1) {
    return `
      <form id="conservation-apply-form" novalidate style="display:grid;gap:2rem;">
        <!-- SECTION 1 — PERSONAL INFORMATION -->
        <div>
          <span class="eyebrow">Section 1 · Personal Information</span>
          <div class="form-grid-2" style="margin-top:1rem;">
            <div>
              <label class="field-label" for="ap-name">Full Name *</label>
              <input type="text" id="ap-name" class="input" value="${esc(applyFormState.fullName)}" required />
            </div>
            <div>
              <label class="field-label" for="ap-email">Email Address *</label>
              <input type="email" id="ap-email" class="input" value="${esc(applyFormState.email)}" required />
            </div>
            <div>
              <label class="field-label" for="ap-phone">Contact Number (with Country Code) *</label>
              <input type="tel" id="ap-phone" class="input" value="${esc(applyFormState.phone)}" placeholder="+91 ..." required />
            </div>
            <div>
              <label class="field-label" for="ap-age">Age (Years) *</label>
              <input type="number" id="ap-age" class="input" min="18" max="90" value="${esc(applyFormState.age)}" required />
            </div>
            <div>
              <label class="field-label" for="ap-country">Country of Residence *</label>
              <input type="text" id="ap-country" class="input" value="${esc(applyFormState.country)}" placeholder="e.g. India" required />
            </div>
            <div>
              <label class="field-label" for="ap-emergency">Emergency Contact (Safety Requirement)</label>
              <input type="text" id="ap-emergency" class="input" value="${esc(applyFormState.emergencyContact)}" placeholder="Name & phone number" />
            </div>
          </div>
        </div>

        <!-- SECTION 2 — PROGRAMME SELECTION -->
        <div>
          <span class="eyebrow">Section 2 · Programme Selection</span>
          <div class="form-grid-2" style="margin-top:1rem;">
            <div>
              <label class="field-label">Selected Initiative (Pre-filled)</label>
              <input type="text" class="input" value="${esc(init.title)}" readonly style="background:var(--color-surface-subtle);" />
            </div>
            <div>
              <label class="field-label" for="ap-period">Preferred Participation Period *</label>
              <select id="ap-period" class="select">
                ${["December 2026", "January – February 2027", "March – April 2027", "Flexible Dry Season"].map(
                  (p) => `<option value="${esc(p)}" ${applyFormState.preferredPeriod === p ? "selected" : ""}>${esc(p)}</option>`
                ).join("")}
              </select>
            </div>
            <div>
              <label class="field-label" for="ap-duration">Preferred Duration</label>
              <select id="ap-duration" class="select">
                ${["1 week", "2 weeks", "3 weeks", "4 weeks"].map(
                  (d) => `<option value="${esc(d)}" ${applyFormState.preferredDuration === d ? "selected" : ""}>${esc(d)}</option>`
                ).join("")}
              </select>
            </div>
            <div>
              <label class="field-label" for="ap-avail">Availability Notes</label>
              <input type="text" id="ap-avail" class="input" value="${esc(applyFormState.availability)}" />
            </div>
          </div>
        </div>

        <!-- SECTION 3 — EXPERIENCE AND SKILLS -->
        <div>
          <span class="eyebrow">Section 3 · Experience &amp; Skills</span>
          <div class="form-grid-2" style="margin-top:1rem;">
            <div>
              <label class="field-label" for="ap-prev">Previous Volunteering Experience</label>
              <input type="text" id="ap-prev" class="input" value="${esc(applyFormState.prevVolunteering)}" placeholder="Brief summary or 'First time volunteering'" />
            </div>
            <div>
              <label class="field-label" for="ap-bg">Academic or Professional Background</label>
              <input type="text" id="ap-bg" class="input" value="${esc(applyFormState.background)}" placeholder="e.g. Ecology student, design, education..." />
            </div>
            <div>
              <label class="field-label" for="ap-skills">Relevant Skills</label>
              <input type="text" id="ap-skills" class="input" value="${esc(applyFormState.skills)}" placeholder="e.g. Data logging, photography, swimming, first aid" />
            </div>
            <div>
              <label class="field-label" for="ap-wild">Prior Wildlife or Conservation Experience</label>
              <input type="text" id="ap-wild" class="input" value="${esc(applyFormState.wildlifeExp)}" />
            </div>
          </div>
          <div style="margin-top:1rem;">
            <label class="field-label" for="ap-motivation">Why would you like to participate in this initiative? *</label>
            <textarea id="ap-motivation" class="textarea" required placeholder="Share your motivation and commitment to wildlife-first ethics...">${esc(
              applyFormState.motivation
            )}</textarea>
          </div>
        </div>

        <!-- SECTION 4 — REQUIREMENTS AND CONSENT -->
        <div>
          <span class="eyebrow">Section 4 · Requirements &amp; Consent</span>
          <div style="display:grid;gap:0.85rem;margin-top:1rem;">
            <label class="checkbox-row">
              <input type="checkbox" id="ap-c1" ${applyFormState.consentRead ? "checked" : ""} required />
              <span>I confirm that I have read the programme description, eligibility, and physical requirements.</span>
            </label>
            <label class="checkbox-row">
              <input type="checkbox" id="ap-c2" ${applyFormState.consentRules ? "checked" : ""} required />
              <span>I agree to strictly follow all safety rules, wildlife protection guidelines, and specialist supervision instructions (zero unauthorised wildlife handling).</span>
            </label>
            <label class="checkbox-row">
              <input type="checkbox" id="ap-c3" ${applyFormState.consentApproval ? "checked" : ""} required />
              <span>I acknowledge that participation requires formal review and approval, and that this submission is a prototype demonstration.</span>
            </label>
          </div>
        </div>

        <div id="apply-step-1-error"></div>

        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
          <a href="${buildHref(`/conservation/${init.categorySlug}/${init.slug}`)}" data-link data-route="/conservation/${esc(
      init.categorySlug
    )}/${esc(init.slug)}" class="btn btn--subtle">&larr; Back to Initiative</a>
          <button type="submit" class="btn btn--primary">Review Application &rarr;</button>
        </div>
      </form>
    `;
  }

  if (applyFormState.step === 2) {
    return `
      <div style="display:grid;gap:1.5rem;">
        <h3 class="display-sm">Review Your Demonstration Application</h3>
        <div style="background:var(--color-surface-subtle);border:1px solid var(--color-secondary-hairline);padding:1.5rem;display:grid;gap:0.65rem;font-size:0.95rem;">
          <div><strong>Initiative:</strong> ${esc(init.title)}</div>
          <div><strong>Applicant:</strong> ${esc(applyFormState.fullName)} (Age ${esc(applyFormState.age)}, ${esc(applyFormState.country)})</div>
          <div><strong>Contact:</strong> ${esc(applyFormState.email)} · ${esc(applyFormState.phone)}</div>
          <div><strong>Preferred Period &amp; Duration:</strong> ${esc(applyFormState.preferredPeriod)} (${esc(applyFormState.preferredDuration)})</div>
          <div><strong>Background &amp; Skills:</strong> ${esc(applyFormState.background || "—")} · ${esc(applyFormState.skills || "—")}</div>
          <div><strong>Motivation:</strong> ${esc(applyFormState.motivation)}</div>
        </div>
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
          <button type="button" class="btn btn--subtle" id="apply-back-to-1">&larr; Edit Application</button>
          <button type="button" class="btn btn--primary" id="apply-confirm-submit">Submit Demonstration Application</button>
        </div>
      </div>
    `;
  }

  const app = applyFormState.submittedApp;
  return `
    <div style="display:grid;gap:1.5rem;">
      <div class="notice-box">
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
          <span class="tag tag--solid">APPLICATION RECEIVED</span>
          <span class="tag tag--demo">PROTOTYPE DEMONSTRATION</span>
          <span class="tag tag--muted">Status: ${esc(app?.status || "Submitted")}</span>
        </div>
        <h3 class="display-md" style="margin-bottom:0.65rem;">Reference ID: ${esc(app?.applicationId || "")}</h3>
        <p style="margin:0 0 0.75rem;">
          Your demonstration application has been recorded for <strong>${esc(init.title)}</strong>.
        </p>
        <p class="meta-text" style="margin:0;color:var(--color-ink);line-height:1.65;">
          In a live deployment, the conservation organisation would review your application and contact you regarding eligibility, availability, and next steps. Illustrative lifecycle states supported in the platform dashboard: <em>Draft → Submitted → Under Review → Additional Information Required → Accepted / Not Selected</em>.
        </p>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:0.85rem;">
        <a href="${buildHref("/account")}" data-link data-route="/account" class="btn btn--primary">Track Application Status in Account</a>
        <a href="${buildHref("/conservation")}" data-link data-route="/conservation" class="btn btn--outline">Explore More Initiatives</a>
        <a href="${buildHref("/contribute")}" data-link data-route="/contribute" class="btn btn--subtle">Support Organisations on Contribute</a>
      </div>
    </div>
  `;
}

function bindConservationApplyEvents(slug, rerender) {
  const init = getConservationInitiative(slug);
  if (!init) return;

  document.getElementById("conservation-apply-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fullName = document.getElementById("ap-name").value.trim();
    const email = document.getElementById("ap-email").value.trim();
    const phone = document.getElementById("ap-phone").value.trim();
    const age = document.getElementById("ap-age").value.trim();
    const country = document.getElementById("ap-country").value.trim();
    const motivation = document.getElementById("ap-motivation").value.trim();
    const c1 = document.getElementById("ap-c1").checked;
    const c2 = document.getElementById("ap-c2").checked;
    const c3 = document.getElementById("ap-c3").checked;
    const errEl = document.getElementById("apply-step-1-error");

    if (!fullName || !email || !email.includes("@") || !phone || !age || Number(age) < 18 || !country || !motivation) {
      errEl.innerHTML = `<div class="form-error">Please complete all required fields (including a valid email, age 18+, country, and motivation statement).</div>`;
      return;
    }
    if (!c1 || !c2 || !c3) {
      errEl.innerHTML = `<div class="form-error">All three programme requirement and wildlife guideline consent boxes must be checked.</div>`;
      return;
    }

    applyFormState.fullName = fullName;
    applyFormState.email = email;
    applyFormState.phone = phone;
    applyFormState.age = age;
    applyFormState.country = country;
    applyFormState.emergencyContact = document.getElementById("ap-emergency").value.trim();
    applyFormState.preferredPeriod = document.getElementById("ap-period").value;
    applyFormState.preferredDuration = document.getElementById("ap-duration").value;
    applyFormState.availability = document.getElementById("ap-avail").value.trim();
    applyFormState.prevVolunteering = document.getElementById("ap-prev").value.trim();
    applyFormState.background = document.getElementById("ap-bg").value.trim();
    applyFormState.skills = document.getElementById("ap-skills").value.trim();
    applyFormState.wildlifeExp = document.getElementById("ap-wild").value.trim();
    applyFormState.motivation = motivation;
    applyFormState.consentRead = true;
    applyFormState.consentRules = true;
    applyFormState.consentApproval = true;
    applyFormState.step = 2;
    rerender();
  });

  document.getElementById("apply-back-to-1")?.addEventListener("click", () => {
    applyFormState.step = 1;
    rerender();
  });

  document.getElementById("apply-confirm-submit")?.addEventListener("click", () => {
    const rec = submitConservationApplication({
      initiativeId: init.id,
      initiativeTitle: init.title,
      applicantName: applyFormState.fullName,
      email: applyFormState.email,
      preferredPeriod: applyFormState.preferredPeriod,
      duration: applyFormState.preferredDuration,
      motivation: applyFormState.motivation,
    });
    applyFormState.submittedApp = rec;
    applyFormState.step = 3;
    showToast(`Prototype conservation application ${rec.applicationId} recorded.`);
    rerender();
  });
}

  __exp.renderConservationLandingPage = renderConservationLandingPage;
  __exp.renderConservationCategoryPage = renderConservationCategoryPage;
  __exp.renderConservationInitiativePage = renderConservationInitiativePage;
  __exp.renderConservationApplyPage = renderConservationApplyPage;
  __exp.bindConservationApplyEvents = bindConservationApplyEvents;

  };

  __mods["src/pages/ContributePage.js"] = function (__exp, __req) {
/* ==========================================================================
   PAGE 05 — CONTRIBUTE (/contribute & /contribute/:slug)
   Strictly implements 05 — CONTRIBUTE specification:
   - Minimal, high-trust, image-heavy curated directory of verified organisations
   - Answers: Who can I support, what are they doing, how can I fund their work?
   - External official donation/support links ONLY (zero internal payment checkout)
   - Dedicated Organisation Profile page at /contribute/:slug
   - Shared single source of truth with Conservation (src/data/organisations.js)
   ========================================================================== */

const { ORGANISATIONS, getOrganisationBySlug } = __req("src/data/organisations.js");
const { CONSERVATION_INITIATIVES } = __req("src/data/conservation.js");
const { getAllSpecies, getState } = __req("src/services/store.js");
const { buildHref } = __req("src/services/router.js");
const { esc, renderPhoto } = __req("src/utils/helpers.js");

function renderContributePage() {
  const state = getState();
  const { mediaOverrides, orgVerification } = state;

  return `
  <!-- SECTION 01: INTRODUCTION — MAKE A DIFFERENCE -->
  <section class="hero hero--subpage">
    <div class="hero__media">
      ${renderPhoto("contributeHero", { className: "hero__img", priority: true, overrides: mediaOverrides })}
    </div>
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <span class="eyebrow eyebrow--white">01 · Curated Conservation Support Directory</span>
      <h1 class="display-xl" style="margin-top:0.85rem;">MAKE A DIFFERENCE</h1>
      <p class="hero__lead">
        Protecting the wildlife of the Andaman &amp; Nicobar Islands does not end with responsible observation. Discover verified conservation organisations already doing vital work across these waters and forests—and support them directly through their own official platforms.
      </p>
      <div class="hero__actions">
        <a href="#support-the-work" class="btn btn--primary">Explore Verified Organisations</a>
        <a href="${buildHref("/conservation")}" data-link data-route="/conservation" class="btn btn--outline-white">Looking to Volunteer? Visit Conservation &rarr;</a>
      </div>
    </div>
  </section>

  <!-- TRANSPARENCY NOTICE -->
  <section class="section--tight section--subtle">
    <div class="container">
      <div class="notice-box">
        <p class="meta-text" style="margin:0;color:var(--color-ink);line-height:1.7;">
          <strong>DIRECT EXTERNAL SUPPORT ONLY:</strong> This platform does not process donations, hold funds, or charge commissions. Every <em>Support This Organisation</em> button directs you straight to the organisation's own verified external website or official donation page.
        </p>
      </div>
    </div>
  </section>

  <!-- SECTION 02: ORGANISATIONS TO SUPPORT — SUPPORT THE WORK -->
  <section class="section" id="support-the-work">
    <div class="container">
      <div class="section-header" style="margin-bottom:1rem;">
        <div class="section-header__copy">
          <span class="eyebrow">02 · Support the Work</span>
          <h2 class="display-lg" style="margin-top:0.6rem;">TRUSTED CONSERVATION ORGANISATIONS</h2>
          <p class="lead" style="margin:0.75rem 0 0;">
            Each organisation below is an established Indian conservation trust or research institution with verifiable public work supporting Andaman &amp; Nicobar habitats and marine biodiversity.
          </p>
        </div>
      </div>

      <div>
        ${ORGANISATIONS.map((org) => {
          const isVerified = orgVerification[org.id] ? orgVerification[org.id].verified : org.verified;
          const speciesObjs = org.speciesIds
            .map((id) => getAllSpecies().find((s) => s.id === id))
            .filter(Boolean);

          return `
          <article class="org-feature-row" id="org-${esc(org.slug)}">
            <div class="org-feature-row__media">
              <a href="${buildHref(`/contribute/${org.slug}`)}" data-link data-route="/contribute/${esc(org.slug)}" class="editorial-frame editorial-frame--wide" style="display:block;">
                ${renderPhoto(org.mediaKey, { overrides: mediaOverrides })}
              </a>
              <div class="photo-caption">
                <span>${esc(org.geographicArea)}</span>
                <span>Source: ${esc(org.sourceReference)}</span>
              </div>
            </div>

            <div>
              <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:0.75rem;">
                ${
                  isVerified
                    ? '<span class="tag tag--solid">Verified Organisation</span>'
                    : '<span class="tag tag--muted">Pending Verification Review</span>'
                }
                <span class="tag tag--muted">External Official Support</span>
              </div>

              <h3 class="display-md">
                <a href="${buildHref(`/contribute/${org.slug}`)}" data-link data-route="/contribute/${esc(
            org.slug
          )}" style="color:var(--color-ink);">${esc(org.name)}</a>
              </h3>
              <p class="lead" style="font-size:1.05rem;margin:0.75rem 0 1rem;">${esc(org.mission)}</p>

              <div class="field-label" style="color:var(--color-primary);">What They Actually Do</div>
              <ul style="padding-left:1.15rem;margin:0.35rem 0 1.25rem;display:grid;gap:0.45rem;font-size:0.94rem;color:var(--color-ink-muted);">
                ${org.specificActivities.slice(0, 3).map((act) => `<li>${esc(act)}</li>`).join("")}
              </ul>

              <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-bottom:1.35rem;">
                ${speciesObjs
                  .slice(0, 4)
                  .map(
                    (sp) =>
                      `<a href="${buildHref(`/discover-wildlife/${sp.slug}`)}" data-link data-route="/discover-wildlife/${esc(
                        sp.slug
                      )}" class="tag">${esc(sp.commonName)}</a>`
                  )
                  .join("")}
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:0.85rem;align-items:center;">
                <a href="${esc(org.supportUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
                  Support This Organisation &#8599;
                </a>
                <a href="${buildHref(`/contribute/${org.slug}`)}" data-link data-route="/contribute/${esc(
            org.slug
          )}" class="btn btn--outline">
                  Full Organisation Profile
                </a>
                <a href="${esc(org.officialWebsite)}" target="_blank" rel="noopener noreferrer" class="text-link">
                  Official Website &#8599;
                </a>
              </div>
            </div>
          </article>
        `;
        }).join("")}
      </div>
    </div>
  </section>

  <!-- CROSS-PAGE CONTINUITY -->
  <section class="section section--subtle">
    <div class="container">
      <div class="contextual-strip">
        <div class="contextual-link-card">
          <div>
            <span class="meta-text" style="color:var(--color-primary);font-weight:600;">CONSERVATION</span>
            <h4 class="display-sm" style="margin:0.35rem 0;">Want to Participate Directly?</h4>
            <p class="meta-text" style="margin:0;line-height:1.55;">Explore initiatives and volunteer opportunities on our dedicated Conservation page.</p>
          </div>
          <a href="${buildHref("/conservation")}" data-link data-route="/conservation" class="text-link">Explore Conservation &rarr;</a>
        </div>
        <div class="contextual-link-card">
          <div>
            <span class="meta-text" style="color:var(--color-primary);font-weight:600;">DISCOVER WILDLIFE</span>
            <h4 class="display-sm" style="margin:0.35rem 0;">Meet the Species You Help Protect</h4>
            <p class="meta-text" style="margin:0;line-height:1.55;">Read verified profiles of Andaman &amp; Nicobar endemic and endangered wildlife.</p>
          </div>
          <a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife" class="text-link">Discover Wildlife &rarr;</a>
        </div>
        <div class="contextual-link-card">
          <div>
            <span class="meta-text" style="color:var(--color-primary);font-weight:600;">WILDLIFE WATCH</span>
            <h4 class="display-sm" style="margin:0.35rem 0;">Explore Responsible Sightings</h4>
            <p class="meta-text" style="margin:0;line-height:1.55;">Understand seasonal presence and active protection zones across the islands.</p>
          </div>
          <a href="${buildHref("/wildlife-watch")}" data-link data-route="/wildlife-watch" class="text-link">Open Wildlife Watch &rarr;</a>
        </div>
      </div>
    </div>
  </section>
  `;
}

/* ==========================================================================
   INDIVIDUAL ORGANISATION DETAIL PAGE (/contribute/:slug)
   ========================================================================== */

function renderOrganisationDetailPage(slug) {
  const state = getState();
  const org = getOrganisationBySlug(slug);

  if (!org) {
    return `<section class="section" style="padding-top:8rem;"><div class="container"><h1 class="display-lg">Organisation Not Found</h1><a href="${buildHref("/contribute")}" data-link data-route="/contribute" class="btn btn--primary">Back to Contribute Directory</a></div></section>`;
  }

  const isVerified = state.orgVerification[org.id] ? state.orgVerification[org.id].verified : org.verified;
  const linkedInitiatives = CONSERVATION_INITIATIVES.filter((i) => i.organisationId === org.id);
  const linkedExperiences = state.experiences.filter((e) => e.organisationId === org.id);
  const linkedSpecies = org.speciesIds
    .map((id) => getAllSpecies().find((s) => s.id === id))
    .filter(Boolean);

  return `
  <section class="hero hero--compact">
    <div class="hero__media">
      ${renderPhoto(org.mediaKey, { className: "hero__img", priority: true, overrides: state.mediaOverrides })}
    </div>
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <nav class="breadcrumbs breadcrumbs--light">
        <a href="${buildHref("/")}" data-link data-route="/">Home</a><span>/</span>
        <a href="${buildHref("/contribute")}" data-link data-route="/contribute">Contribute</a><span>/</span>
        <span>${esc(org.shortName)}</span>
      </nav>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.85rem;">
        ${isVerified ? '<span class="tag tag--solid">Verified Conservation Organisation</span>' : '<span class="tag tag--white">Under Review</span>'}
        <span class="tag tag--white">External Official Support Link</span>
      </div>
      <h1 class="display-lg">${esc(org.name)}</h1>
      <p class="hero__lead">${esc(org.tagline)}</p>
      <div class="hero__actions">
        <a href="${esc(org.supportUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Support This Organisation (External) &#8599;</a>
        <a href="${esc(org.officialWebsite)}" target="_blank" rel="noopener noreferrer" class="btn btn--outline-white">Official Website &#8599;</a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="editorial-split">
        <div>
          <span class="eyebrow">Mission &amp; Verified Conservation Work</span>
          <h2 class="display-md" style="margin-top:0.6rem;">What ${esc(org.shortName)} Does</h2>
          <div class="divider-blue"></div>
          <p style="font-size:1.05rem;margin:0 0 1.4rem;">${esc(org.mission)}</p>

          <div class="field-label" style="color:var(--color-primary);">Specific Conservation Activities</div>
          <ul style="padding-left:1.2rem;margin:0.45rem 0 1.75rem;display:grid;gap:0.65rem;">
            ${org.specificActivities.map((a) => `<li>${esc(a)}</li>`).join("")}
          </ul>

          <div class="notice-box">
            <div class="field-label" style="color:var(--color-primary);">External Donation &amp; Transparency Notice</div>
            <p class="meta-text" style="margin:0;color:var(--color-ink);line-height:1.65;">
              ${esc(org.supportNote)} No payments are processed on this platform. Always confirm current funding programmes directly on the organisation's official website.
            </p>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:1.25rem;">
          <div style="border:1px solid var(--color-secondary-hairline);padding:1.5rem;">
            <div class="field-label">Geographic Area</div>
            <p style="margin:0 0 1rem;">${esc(org.geographicArea)}</p>

            <div class="field-label">Credibility &amp; Partnerships</div>
            <ul style="padding-left:1.15rem;margin:0.35rem 0 1rem;font-size:0.93rem;color:var(--color-ink-muted);display:grid;gap:0.45rem;">
              ${org.credentials.map((c) => `<li>${esc(c)}</li>`).join("")}
            </ul>

            <div class="field-label">Habitats Protected</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.4rem;">
              ${org.habitats
                .map(
                  (h) =>
                    `<a href="${buildHref(`/discover-wildlife?habitat=${encodeURIComponent(h)}`)}" data-link data-route="/discover-wildlife?habitat=${encodeURIComponent(
                      h
                    )}" class="tag tag--muted">${esc(h)}</a>`
                )
                .join("")}
            </div>
          </div>

          <div style="border:1px solid var(--color-secondary-hairline);padding:1.5rem;">
            <div class="field-label">Species Supported</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.5rem;">
              ${linkedSpecies
                .map(
                  (sp) =>
                    `<a href="${buildHref(`/discover-wildlife/${sp.slug}`)}" data-link data-route="/discover-wildlife/${esc(
                      sp.slug
                    )}" class="tag">${esc(sp.commonName)}</a>`
                )
                .join("")}
            </div>
            <p class="meta-text" style="margin:1rem 0 0;">Source: ${esc(org.sourceReference)} · Updated ${esc(org.lastUpdated)}</p>
          </div>
        </div>
      </div>

      ${
        linkedInitiatives.length > 0 || linkedExperiences.length > 0
          ? `
        <div class="divider-line" style="margin-block:3rem;"></div>
        <span class="eyebrow">Connected Programmes on This Platform</span>
        <div class="contextual-strip" style="margin-top:1.25rem;">
          ${linkedInitiatives
            .map(
              (init) => `
            <div class="contextual-link-card">
              <div>
                <span class="meta-text" style="color:var(--color-primary);font-weight:600;">CONSERVATION INITIATIVE</span>
                <h4 class="display-sm" style="margin:0.35rem 0;">${esc(init.title)}</h4>
                <p class="meta-text" style="margin:0;">${esc(init.statusLabel)}</p>
              </div>
              <a href="${buildHref(`/conservation/${init.categorySlug}/${init.slug}`)}" data-link data-route="/conservation/${esc(
                init.categorySlug
              )}/${esc(init.slug)}" class="text-link">View Initiative &rarr;</a>
            </div>
          `
            )
            .join("")}

          ${linkedExperiences
            .map(
              (exp) => `
            <div class="contextual-link-card">
              <div>
                <span class="meta-text" style="color:var(--color-primary);font-weight:600;">RESPONSIBLE EXPERIENCE</span>
                <h4 class="display-sm" style="margin:0.35rem 0;">${esc(exp.title)}</h4>
                <p class="meta-text" style="margin:0;">Max ${exp.maxCapacity} participants</p>
              </div>
              <a href="${buildHref(`/experiences/${exp.categorySlug}/${exp.slug}`)}" data-link data-route="/experiences/${esc(
                exp.categorySlug
              )}/${esc(exp.slug)}" class="text-link">Explore Experience &rarr;</a>
            </div>
          `
            )
            .join("")}
        </div>
      `
          : ""
      }
    </div>
  </section>
  `;
}

  __exp.renderContributePage = renderContributePage;
  __exp.renderOrganisationDetailPage = renderOrganisationDetailPage;

  };

  __mods["src/pages/DiscoverWildlifePage.js"] = function (__exp, __req) {
/* ==========================================================================
   PAGE 02 — DISCOVER WILDLIFE (/discover-wildlife)
   Interactive Biodiversity Explorer & Natural-History Field Guide.
   - Full-viewport immersive photographic hero banner
   - Verified Species Collection directly below the introductory banner
   - 5 Biological Category tabs + Search + 4 aligned dropdown filters
   - Editorial asymmetric species gallery (20 verified species)
   - Responsible observation & ecological safeguards
   ========================================================================== */

const { WILDLIFE_CATEGORIES, DISTRIBUTION_FILTERS, IUCN_STATUS_FILTERS, SEASONAL_PRESENCE_FILTERS } = __req("src/data/species.js");
const { HABITAT_LIST, getIslandById } = __req("src/data/islands.js");
const { getAllSpecies, getState } = __req("src/services/store.js");
const { buildHref } = __req("src/services/router.js");
const { renderSpeciesCard } = __req("src/components/SpeciesCard.js");
const { esc, renderPhoto } = __req("src/utils/helpers.js");

const explorerState = {
  category: "All Wildlife",
  search: "",
  distribution: "",
  iucn: "",
  habitat: "",
  seasonal: "",
  observation: "",
  islandId: "",
};

function initDiscoverFromParams(params) {
  if (params.has("category")) explorerState.category = params.get("category") || "All Wildlife";
  if (params.has("habitat")) explorerState.habitat = params.get("habitat") || "";
  if (params.has("island")) explorerState.islandId = params.get("island") || "";
  if (params.has("distribution")) explorerState.distribution = params.get("distribution") || "";
}

function getFilteredSpecies() {
  const all = getAllSpecies();
  const q = explorerState.search.trim().toLowerCase();

  return all.filter((sp) => {
    if (explorerState.category !== "All Wildlife" && !sp.categories.includes(explorerState.category)) {
      return false;
    }
    if (explorerState.distribution && sp.distribution !== explorerState.distribution) {
      return false;
    }
    if (explorerState.iucn && sp.conservationStatus !== explorerState.iucn) {
      return false;
    }
    if (explorerState.habitat && !sp.habitats.includes(explorerState.habitat)) {
      return false;
    }
    if (explorerState.seasonal && sp.seasonalPresence !== explorerState.seasonal) {
      return false;
    }
    if (explorerState.observation && sp.observationAvailability !== explorerState.observation) {
      return false;
    }
    if (explorerState.islandId && !sp.islands.includes(explorerState.islandId)) {
      return false;
    }
    if (q) {
      const hay = [
        sp.commonName,
        sp.scientificName,
        ...(sp.alternativeNames || []),
        ...sp.habitats,
        sp.distribution,
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderActiveFilterChips() {
  const chips = [];
  if (explorerState.category !== "All Wildlife")
    chips.push({ key: "category", label: `Category: ${explorerState.category}` });
  if (explorerState.islandId) {
    const isl = getIslandById(explorerState.islandId);
    chips.push({ key: "islandId", label: `Island: ${isl ? isl.name : explorerState.islandId}` });
  }
  if (explorerState.habitat) chips.push({ key: "habitat", label: `Habitat: ${explorerState.habitat}` });
  if (explorerState.distribution) chips.push({ key: "distribution", label: `Distribution: ${explorerState.distribution}` });
  if (explorerState.iucn) chips.push({ key: "iucn", label: `IUCN: ${explorerState.iucn}` });
  if (explorerState.seasonal) chips.push({ key: "seasonal", label: `Seasonal: ${explorerState.seasonal}` });
  if (explorerState.observation) chips.push({ key: "observation", label: `Observation: ${explorerState.observation}` });
  if (explorerState.search.trim()) chips.push({ key: "search", label: `Search: "${explorerState.search.trim()}"` });
  return chips;
}

function renderDiscoverWildlifePage() {
  const state = getState();
  const filtered = getFilteredSpecies();
  const chips = renderActiveFilterChips();

  return `
  <!-- SECTION 01: FULL-VIEWPORT IMMERSIVE PHOTOGRAPHIC HERO -->
  <section class="hero hero--subpage hero--discover">
    <div class="hero__media">
      ${renderPhoto("discoverHero", { className: "hero__img", priority: true, overrides: state.mediaOverrides })}
    </div>
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <span class="eyebrow eyebrow--white">Interactive Biodiversity Field Guide</span>
      <h1 class="display-xl" style="margin-top:0.85rem;">DISCOVER WILDLIFE</h1>
      <p class="hero__lead">
        ${esc(state.cmsContent.discoverIntro)}
      </p>
      <div class="hero__actions">
        <a href="#species-catalogue" class="btn btn--primary">Browse Species Catalogue</a>
      </div>
    </div>
  </section>

  <!-- SECTION 02: VERIFIED SPECIES COLLECTION (DIRECTLY AFTER INTRODUCTORY BANNER) -->
  <section class="section section--subtle" id="species-catalogue">
    <div class="container">
      <div class="section-header" style="margin-bottom:1.75rem;">
        <div class="section-header__copy">
          <span class="eyebrow">01 · Central Species Database</span>
          <h2 class="display-lg" style="margin-top:0.65rem;">Verified Species Collection</h2>
          <p class="lead" style="margin:0.7rem 0 0;">
            One unified biological database—species such as Dugongs, Dolphins, Sea Turtles, and Saltwater Crocodiles appear accurately across all relevant biological categories.
          </p>
        </div>
      </div>

      <!-- Primary Category Navigation -->
      <div class="category-strip" role="tablist" aria-label="Wildlife biological categories">
        ${WILDLIFE_CATEGORIES.map((cat) => {
          const count =
            cat === "All Wildlife"
              ? getAllSpecies().length
              : getAllSpecies().filter((s) => s.categories.includes(cat)).length;
          return `
          <button
            type="button"
            role="tab"
            aria-selected="${explorerState.category === cat}"
            class="category-pill js-cat-pill ${explorerState.category === cat ? "category-pill--active" : ""}"
            data-category="${esc(cat)}"
          >
            ${esc(cat)} <span style="opacity:0.7;font-size:0.75em;margin-left:0.3rem;">(${count})</span>
          </button>
        `;
        }).join("")}
      </div>

      <!-- Search + 4 Perfectly Aligned Dropdown Filters -->
      <div class="filter-panel">
        <div style="margin-bottom:1.15rem;">
          <label class="field-label" for="species-search-input">Search by Common, Scientific, or Alternative Name</label>
          <input
            type="search"
            id="species-search-input"
            class="input"
            value="${esc(explorerState.search)}"
            placeholder="e.g. Dugong, Dermochelys coriacea, Nicobar Megapode, Hornbill, Crocodile..."
          />
        </div>

        <div class="filter-grid">
          <div class="filter-field">
            <label class="field-label" for="filter-distribution">Distribution</label>
            <select id="filter-distribution" class="select js-discover-filter" data-key="distribution">
              <option value="">All Distributions</option>
              ${DISTRIBUTION_FILTERS.map(
                (v) => `<option value="${esc(v)}" ${explorerState.distribution === v ? "selected" : ""}>${esc(v)}</option>`
              ).join("")}
            </select>
          </div>

          <div class="filter-field">
            <label class="field-label" for="filter-iucn">IUCN Status</label>
            <select id="filter-iucn" class="select js-discover-filter" data-key="iucn">
              <option value="">All IUCN Statuses</option>
              ${IUCN_STATUS_FILTERS.map(
                (v) => `<option value="${esc(v)}" ${explorerState.iucn === v ? "selected" : ""}>${esc(v)}</option>`
              ).join("")}
            </select>
          </div>

          <div class="filter-field">
            <label class="field-label" for="filter-habitat">Habitat</label>
            <select id="filter-habitat" class="select js-discover-filter" data-key="habitat">
              <option value="">All Habitats</option>
              ${HABITAT_LIST.map(
                (v) => `<option value="${esc(v)}" ${explorerState.habitat === v ? "selected" : ""}>${esc(v)}</option>`
              ).join("")}
            </select>
          </div>

          <div class="filter-field">
            <label class="field-label" for="filter-seasonal">Seasonal Patterns</label>
            <select id="filter-seasonal" class="select js-discover-filter" data-key="seasonal">
              <option value="">All Seasonal Patterns</option>
              ${SEASONAL_PRESENCE_FILTERS.map(
                (v) => `<option value="${esc(v)}" ${explorerState.seasonal === v ? "selected" : ""}>${esc(v)}</option>`
              ).join("")}
            </select>
          </div>
        </div>

        <div class="active-filters-bar">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;">
            <strong class="meta-text" style="color:var(--color-ink);">
              SHOWING ${filtered.length} OF ${getAllSpecies().length} VERIFIED SPECIES
            </strong>
            ${chips
              .map(
                (c) =>
                  `<button type="button" class="filter-chip js-remove-chip" data-key="${esc(c.key)}">${esc(
                    c.label
                  )} &times;</button>`
              )
              .join("")}
          </div>
          ${
            chips.length > 0
              ? `<button type="button" class="btn btn--subtle btn--sm" id="clear-all-discover-filters">Clear All Filters</button>`
              : ""
          }
        </div>
      </div>

      <!-- Species Results Grid -->
      ${
        filtered.length > 0
          ? `
        <div class="editorial-species-grid">
          ${filtered
            .map((sp, i) =>
              renderSpeciesCard(sp, {
                layout: i === 0 && filtered.length >= 4 ? "featured" : i === 1 && filtered.length >= 4 ? "featured" : "standard",
                showMapButton: false,
              })
            )
            .join("")}
        </div>
      `
          : `
        <div class="notice-box" style="padding:2.5rem;text-align:center;">
          <h3 class="display-sm">No Species Matched These Combined Filters</h3>
          <p style="margin:0.75rem auto 1.5rem;max-width:520px;color:var(--color-ink-muted);">
            Try widening your conservation status, habitat, or seasonal selections to explore other verified Andaman &amp; Nicobar species.
          </p>
          <button type="button" class="btn btn--primary" id="empty-reset-filters">Reset All Filters</button>
        </div>
      `
      }
    </div>
  </section>

  <!-- SECTION 03: RESPONSIBLE OBSERVATION & ECOLOGICAL SAFEGUARDS -->
  <section class="section">
    <div class="container">
      <div class="editorial-split">
        <div>
          <span class="eyebrow">02 · Ecological Safeguards</span>
          <h2 class="display-md" style="margin-top:0.65rem;">Understanding Wildlife Without Disturbing It</h2>
          <p style="margin:1rem 0;color:var(--color-ink-muted);">
            Discovering a species in this field guide does not imply open public access to its habitat. Several of the archipelago's rarest endemics—including the <strong>Narcondam Hornbill</strong>, <strong>Nicobar Megapode</strong>, and <strong>Nicobar Long-tailed Macaque</strong>—live in strictly protected sanctuaries or tribal reserves closed to tourism.
          </p>
          <p style="margin:0 0 1.5rem;color:var(--color-ink-muted);">
            Every species profile distinguishes scientific literature from recent verified sightings and connects directly to Wildlife Watch, Conservation initiatives, and Contribute organisations.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.85rem;">
            <a href="${buildHref("/wildlife-watch")}" data-link data-route="/wildlife-watch" class="btn btn--primary">Explore Wildlife Watch</a>
            <a href="${buildHref("/conservation")}" data-link data-route="/conservation" class="btn btn--outline">Discover Conservation Initiatives</a>
          </div>
        </div>
        <div class="editorial-frame editorial-frame--wide">
          ${renderPhoto("narcondamHornbill", { overrides: state.mediaOverrides })}
        </div>
      </div>
    </div>
  </section>
  `;
}

function bindDiscoverWildlifeEvents(rerender) {
  document.querySelectorAll(".js-cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      explorerState.category = btn.dataset.category;
      rerender();
    });
  });

  const searchInput = document.getElementById("species-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      explorerState.search = searchInput.value;
      const pos = searchInput.selectionStart;
      rerender();
      const refreshed = document.getElementById("species-search-input");
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(pos, pos);
      }
    });
  }

  document.querySelectorAll(".js-discover-filter").forEach((sel) => {
    sel.addEventListener("change", () => {
      explorerState[sel.dataset.key] = sel.value;
      rerender();
    });
  });

  document.querySelectorAll(".js-remove-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.key;
      explorerState[key] = key === "category" ? "All Wildlife" : "";
      rerender();
    });
  });

  const clearAll = () => {
    explorerState.category = "All Wildlife";
    explorerState.search = "";
    explorerState.distribution = "";
    explorerState.iucn = "";
    explorerState.habitat = "";
    explorerState.seasonal = "";
    explorerState.observation = "";
    explorerState.islandId = "";
    rerender();
  };

  document.getElementById("clear-all-discover-filters")?.addEventListener("click", clearAll);
  document.getElementById("empty-reset-filters")?.addEventListener("click", clearAll);
}

  __exp.initDiscoverFromParams = initDiscoverFromParams;
  __exp.renderDiscoverWildlifePage = renderDiscoverWildlifePage;
  __exp.bindDiscoverWildlifeEvents = bindDiscoverWildlifeEvents;

  };

  __mods["src/pages/ExperiencesPage.js"] = function (__exp, __req) {
/* ==========================================================================
   PAGE 04 — EXPERIENCES
   Routes:
   - /experiences
   - /experiences/:category
   - /experiences/:category/:slug
   Includes small-group ecological capacity management, 8-step booking wizard,
   Sea Turtle protection programme rules, privacy-protected participant list,
   and contextual cross-page links.
   ========================================================================== */

const { EXPERIENCE_CATEGORIES, getExperienceCategory } = __req("src/data/experiences.js");
const { getOrganisationById, ORGANISATIONS } = __req("src/data/organisations.js");
const { getConservationInitiative } = __req("src/data/conservation.js");
const { bookExperience, getAllSpecies, getExperienceCapacity, getState, permissions } = __req("src/services/store.js");
const { buildHref } = __req("src/services/router.js");
const { esc, formatDate, renderPhoto, showToast } = __req("src/utils/helpers.js");

const expFilterState = {
  search: "",
  organisationId: "",
  onlyAvailable: false,
};

const bookingWizardState = {
  experienceId: "",
  step: 1, // 1: Guidelines & Capacity | 2: Participant Details | 3: Observation Pledge & Review | 4: Confirmation
  name: "",
  email: "",
  phone: "",
  emergencyContact: "",
  specialRequirements: "",
  publicConsent: false,
  agreedRules: false,
  confirmedRecord: null,
};

function renderExperienceCard(exp, mediaOverrides) {
  const cap = getExperienceCapacity(exp);
  const org = getOrganisationById(exp.organisationId);
  const cat = getExperienceCategory(exp.categorySlug);
  const pct = Math.min(100, Math.round((cap.confirmed / cap.maxCapacity) * 100));

  return `
  <article class="editorial-card">
    <a href="${buildHref(`/experiences/${exp.categorySlug}/${exp.slug}`)}" data-link data-route="/experiences/${esc(
    exp.categorySlug
  )}/${esc(exp.slug)}" class="editorial-card__media">
      ${renderPhoto(exp.mediaKey, { overrides: mediaOverrides })}
      <div class="species-card__overlay-tags">
        <span class="tag tag--solid">${esc(formatDate(exp.date))}</span>
        <span class="tag ${exp.status === "CANCELLED" ? "tag--restricted" : "tag--white"}">
          ${exp.status === "CANCELLED" ? "Cancelled by Organiser" : cap.remaining > 0 ? `${cap.remaining} of ${cap.maxCapacity} spaces left` : "Waitlist Only"}
        </span>
      </div>
    </a>

    <div class="meta-text" style="color:var(--color-primary);font-weight:600;text-transform:uppercase;">
      ${esc(cat ? cat.shortTitle : exp.categorySlug)} · ${esc(exp.duration)} · ${esc(org ? org.shortName : "")}
    </div>

    <h3 class="display-sm" style="margin:0.4rem 0 0.6rem;">
      <a href="${buildHref(`/experiences/${exp.categorySlug}/${exp.slug}`)}" data-link data-route="/experiences/${esc(
    exp.categorySlug
  )}/${esc(exp.slug)}" style="color:var(--color-ink);">${esc(exp.title)}</a>
    </h3>

    <p style="margin:0 0 1rem;font-size:0.95rem;color:var(--color-ink-muted);flex:1;">${esc(exp.conservationObjective)}</p>

    <div style="margin-bottom:1.15rem;">
      <div class="meta-text" style="display:flex;justify-content:space-between;">
        <span>Small-Group Cap: ${cap.maxCapacity} max</span>
        <strong>${cap.confirmed} Confirmed${cap.waitlisted > 0 ? ` · ${cap.waitlisted} Waitlist` : ""}</strong>
      </div>
      <div class="capacity-meter"><div class="capacity-meter__fill" style="width:${pct}%;"></div></div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;">
      <a href="${buildHref(`/experiences/${exp.categorySlug}/${exp.slug}`)}" data-link data-route="/experiences/${esc(
    exp.categorySlug
  )}/${esc(exp.slug)}" class="btn btn--primary btn--sm">
        ${exp.status === "CANCELLED" ? "View Notice" : cap.remaining > 0 ? "Register" : "Join Waitlist"}
      </a>
      <a href="${buildHref(`/discover-wildlife?habitat=${encodeURIComponent(exp.habitats[0] || "")}`)}" data-link data-route="/discover-wildlife?habitat=${encodeURIComponent(
    exp.habitats[0] || ""
  )}" class="text-link">Habitat Wildlife</a>
    </div>
  </article>
  `;
}

function renderExperiencesLandingPage() {
  const state = getState();
  const turtleExp = state.experiences.find((e) => e.id === "exp-leatherback-turtle-programme");
  const turtleCap = turtleExp ? getExperienceCapacity(turtleExp) : null;

  const filtered = state.experiences.filter((e) => {
    if (expFilterState.organisationId && e.organisationId !== expFilterState.organisationId) return false;
    if (expFilterState.onlyAvailable && getExperienceCapacity(e).remaining <= 0) return false;
    if (expFilterState.search.trim()) {
      const q = expFilterState.search.toLowerCase();
      if (![e.title, e.description, e.generalMeetingLocation, ...e.habitats].join(" ").toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });

  return `
  <!-- HERO -->
  <section class="hero hero--subpage">
    <div class="hero__media">
      ${renderPhoto("experiencesHero", { className: "hero__img", priority: true, overrides: state.mediaOverrides })}
    </div>
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <span class="eyebrow eyebrow--white">Responsible Wildlife Tourism</span>
      <h1 class="display-xl" style="margin-top:0.85rem;">EXPERIENCES</h1>
      <p class="hero__lead">
        Carefully managed, small-group wildlife experiences designed around ecological thresholds—led by verified local naturalists and conservation partners. No wildlife chasing. No guaranteed encounters.
      </p>
      <div class="hero__actions">
        <a href="#experience-categories" class="btn btn--primary">Explore Categories</a>
        <a href="#upcoming-experiences" class="btn btn--outline-white">Upcoming Scheduled Sessions</a>
      </div>
    </div>
  </section>

  <!-- CATEGORY CARDS -->
  <section class="section" id="experience-categories">
    <div class="container">
      <div class="section-header">
        <div class="section-header__copy">
          <span class="eyebrow">01 · Explore by Experience Type</span>
          <h2 class="display-lg" style="margin-top:0.65rem;">Ways to Experience the Islands Responsibly</h2>
        </div>
      </div>

      <div class="category-grid">
        ${EXPERIENCE_CATEGORIES.map((cat, idx) => {
          const count = state.experiences.filter((e) => e.categorySlug === cat.slug).length;
          return `
          <a href="${buildHref(`/experiences/${cat.slug}`)}" data-link data-route="/experiences/${esc(
            cat.slug
          )}" class="category-card ${idx < 2 ? "category-card--large" : ""}">
            ${renderPhoto(cat.mediaKey, { className: "category-card__img", overrides: state.mediaOverrides })}
            <div class="category-card__scrim"></div>
            <div class="category-card__content">
              <span class="tag tag--white">${count} Programme${count === 1 ? "" : "s"} (Demo)</span>
              <h3 class="category-card__title">${esc(cat.title)}</h3>
              <p class="category-card__desc">${esc(cat.description)}</p>
              <span class="text-link text-link--white">Explore Category &rarr;</span>
            </div>
          </a>
        `;
        }).join("")}
      </div>
    </div>
  </section>

  <!-- FEATURED SEA TURTLE PROTECTION EXAMPLE SPOTLIGHT -->
  ${
    turtleExp
      ? `
    <section class="section section--subtle">
      <div class="container">
        <div class="editorial-split">
          <div>
            <div class="editorial-frame editorial-frame--wide">
              ${renderPhoto(turtleExp.mediaKey, { overrides: state.mediaOverrides })}
            </div>
            <div class="photo-caption">
              <span>Zero-contact Sea Turtle Conservation Monitoring Briefing (Demo Example)</span>
              <span>Cap: ${turtleExp.maxCapacity} participants max</span>
            </div>
          </div>

          <div>
            <span class="eyebrow">02 · Sea Turtle Protection Standard</span>
            <h2 class="display-md" style="margin-top:0.6rem;">${esc(turtleExp.title)}</h2>
            <div class="divider-blue"></div>
            <p style="margin:0 0 1rem;color:var(--color-ink-muted);">${esc(turtleExp.description)}</p>
            <div class="notice-box notice-box--restricted" style="margin-bottom:1.4rem;">
              <div class="field-label" style="color:var(--color-ink);">Non-Negotiable Turtle Protection Rules</div>
              <p class="meta-text" style="margin:0;color:var(--color-ink);line-height:1.6;">
                Never touch nesting turtles, handle eggs, approach hatchlings, or use flash photography. Exact nesting beaches are never disclosed. Participation does not guarantee a turtle sighting.
              </p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.85rem;align-items:center;">
              <a href="${buildHref(`/experiences/${turtleExp.categorySlug}/${turtleExp.slug}`)}" data-link data-route="/experiences/${esc(
        turtleExp.categorySlug
      )}/${esc(turtleExp.slug)}" class="btn btn--primary">
                View Programme (${turtleCap.remaining} of ${turtleCap.maxCapacity} Spaces Open)
              </a>
              <a href="${buildHref("/discover-wildlife/leatherback-sea-turtle")}" data-link data-route="/discover-wildlife/leatherback-sea-turtle" class="text-link">Leatherback Profile &rarr;</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
      : ""
  }

  <!-- FILTERABLE DIRECTORY -->
  <section class="section" id="upcoming-experiences">
    <div class="container">
      <div class="section-header">
        <div class="section-header__copy">
          <span class="eyebrow">03 · Upcoming Small-Group Sessions</span>
          <h2 class="display-lg" style="margin-top:0.6rem;">All Conservation-Approved Experiences</h2>
        </div>
      </div>

      <div class="filter-panel">
        <div class="filter-grid">
          <div>
            <label class="field-label" for="exp-search">Search Experiences</label>
            <input type="search" id="exp-search" class="input" value="${esc(expFilterState.search)}" placeholder="Search by title, habitat, or island..." />
          </div>
          <div>
            <label class="field-label" for="exp-org-filter">Partner Organisation</label>
            <select id="exp-org-filter" class="select">
              <option value="">All Partner Organisations</option>
              ${ORGANISATIONS.map(
                (o) => `<option value="${esc(o.id)}" ${expFilterState.organisationId === o.id ? "selected" : ""}>${esc(o.name)}</option>`
              ).join("")}
            </select>
          </div>
          <div style="display:flex;align-items:flex-end;">
            <label class="checkbox-row" style="padding-bottom:0.65rem;">
              <input type="checkbox" id="exp-avail-filter" ${expFilterState.onlyAvailable ? "checked" : ""} />
              <span>Only show experiences with open spaces</span>
            </label>
          </div>
        </div>
      </div>

      <div class="editorial-cards-grid">
        ${filtered.map((exp) => renderExperienceCard(exp, state.mediaOverrides)).join("")}
      </div>
    </div>
  </section>
  `;
}

function bindExperiencesLandingEvents(rerender) {
  document.getElementById("exp-search")?.addEventListener("input", (e) => {
    expFilterState.search = e.target.value;
    rerender();
  });
  document.getElementById("exp-org-filter")?.addEventListener("change", (e) => {
    expFilterState.organisationId = e.target.value;
    rerender();
  });
  document.getElementById("exp-avail-filter")?.addEventListener("change", (e) => {
    expFilterState.onlyAvailable = e.target.checked;
    rerender();
  });
}

/* ==========================================================================
   EXPERIENCE CATEGORY PAGE (/experiences/:category)
   ========================================================================== */

function renderExperienceCategoryPage(categorySlug) {
  const state = getState();
  const cat = getExperienceCategory(categorySlug);
  if (!cat) {
    return `<section class="section" style="padding-top:8rem;"><div class="container"><h1 class="display-lg">Category Not Found</h1><a href="${buildHref("/experiences")}" data-link data-route="/experiences" class="btn btn--primary">Back to Experiences</a></div></section>`;
  }

  const items = state.experiences.filter((e) => e.categorySlug === cat.slug);

  return `
  <section class="hero hero--compact">
    <div class="hero__media">
      ${renderPhoto(cat.mediaKey, { className: "hero__img", priority: true, overrides: state.mediaOverrides })}
    </div>
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <nav class="breadcrumbs breadcrumbs--light">
        <a href="${buildHref("/")}" data-link data-route="/">Home</a><span>/</span>
        <a href="${buildHref("/experiences")}" data-link data-route="/experiences">Experiences</a><span>/</span>
        <span>${esc(cat.shortTitle)}</span>
      </nav>
      <h1 class="display-xl">${esc(cat.title)}</h1>
      <p class="hero__lead">${esc(cat.description)}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="notice-box" style="margin-bottom:2.5rem;">
        <div class="field-label" style="color:var(--color-primary);">Ecological Standard for ${esc(cat.shortTitle)}</div>
        <p style="margin:0.25rem 0 0;">${esc(cat.ecologicalNote)}</p>
      </div>

      <div class="editorial-cards-grid">
        ${items.map((exp) => renderExperienceCard(exp, state.mediaOverrides)).join("")}
      </div>

      <div class="divider-line" style="margin-block:3rem;"></div>
      <div class="contextual-strip">
        <div class="contextual-link-card">
          <div>
            <span class="meta-text" style="color:var(--color-primary);font-weight:600;">DISCOVER WILDLIFE</span>
            <h4 class="display-sm" style="margin:0.35rem 0;">Learn About Species in These Habitats</h4>
          </div>
          <a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife" class="text-link">Explore Species Field Guide &rarr;</a>
        </div>
        <div class="contextual-link-card">
          <div>
            <span class="meta-text" style="color:var(--color-primary);font-weight:600;">WILDLIFE WATCH</span>
            <h4 class="display-sm" style="margin:0.35rem 0;">View Verified Regional Sightings</h4>
          </div>
          <a href="${buildHref("/wildlife-watch")}" data-link data-route="/wildlife-watch" class="text-link">Open Wildlife Watch &rarr;</a>
        </div>
        <div class="contextual-link-card">
          <div>
            <span class="meta-text" style="color:var(--color-primary);font-weight:600;">CONSERVATION</span>
            <h4 class="display-sm" style="margin:0.35rem 0;">Actively Protect Island Ecosystems</h4>
          </div>
          <a href="${buildHref("/conservation")}" data-link data-route="/conservation" class="text-link">Explore Conservation Initiatives &rarr;</a>
        </div>
      </div>
    </div>
  </section>
  `;
}

/* ==========================================================================
   INDIVIDUAL EXPERIENCE PAGE + 8-STEP REGISTRATION FLOW & PARTICIPANT DIRECTORY
   (/experiences/:category/:slug)
   ========================================================================== */

function renderExperienceDetailPage(categorySlug, slug) {
  const state = getState();
  const perms = permissions();
  const exp = state.experiences.find((e) => e.slug === slug);

  if (!exp) {
    return `<section class="section" style="padding-top:8rem;"><div class="container"><h1 class="display-lg">Experience Not Found</h1><a href="${buildHref("/experiences")}" data-link data-route="/experiences" class="btn btn--primary">Back to Experiences</a></div></section>`;
  }

  if (bookingWizardState.experienceId !== exp.id) {
    bookingWizardState.experienceId = exp.id;
    bookingWizardState.step = 1;
    bookingWizardState.confirmedRecord = null;
    bookingWizardState.name = state.currentUser.signedIn ? state.currentUser.name : "";
    bookingWizardState.email = state.currentUser.signedIn ? state.currentUser.email : "";
    bookingWizardState.agreedRules = false;
  }

  const cap = getExperienceCapacity(exp);
  const org = getOrganisationById(exp.organisationId);
  const cat = getExperienceCategory(exp.categorySlug);
  const pct = Math.min(100, Math.round((cap.confirmed / cap.maxCapacity) * 100));
  const relatedSpecies = exp.speciesIds
    .map((id) => getAllSpecies().find((s) => s.id === id))
    .filter(Boolean);
  const relatedInit = exp.relatedConservationId ? getConservationInitiative(exp.relatedConservationId) : null;

  const confirmedList = exp.initialRegistrations.filter((r) => r.status === "CONFIRMED");
  const consentedPublic = confirmedList.filter((r) => r.publicConsent);

  return `
  <!-- HERO -->
  <section class="hero hero--subpage">
    <div class="hero__media">
      ${renderPhoto(exp.mediaKey, { className: "hero__img", priority: true, overrides: state.mediaOverrides })}
    </div>
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <nav class="breadcrumbs breadcrumbs--light">
        <a href="${buildHref("/")}" data-link data-route="/">Home</a><span>/</span>
        <a href="${buildHref("/experiences")}" data-link data-route="/experiences">Experiences</a><span>/</span>
        <a href="${buildHref(`/experiences/${exp.categorySlug}`)}" data-link data-route="/experiences/${esc(exp.categorySlug)}">${esc(
    cat ? cat.shortTitle : exp.categorySlug
  )}</a>
      </nav>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.85rem;">
        <span class="tag tag--solid">${esc(formatDate(exp.date))} · ${esc(exp.startTime)}</span>
        <span class="tag tag--white">${esc(exp.duration)}</span>
        <span class="tag tag--white">Ecological Cap: Max ${exp.maxCapacity} Guests</span>
        ${exp.isDemo ? '<span class="tag tag--demo">Demo Schedule</span>' : ""}
      </div>
      <h1 class="display-lg">${esc(exp.title)}</h1>
      <p class="hero__lead">${esc(exp.conservationObjective)}</p>
      <div class="hero__actions">
        <a href="#experience-registration" class="btn btn--primary">
          ${exp.status === "CANCELLED" ? "Experience Cancelled" : cap.remaining > 0 ? `Register Now (${cap.remaining} Left)` : "Join Waitlist"}
        </a>
        ${
          relatedSpecies[0]
            ? `<a href="${buildHref(`/wildlife-watch?species=${relatedSpecies[0].slug}`)}" data-link data-route="/wildlife-watch?species=${esc(
                relatedSpecies[0].slug
              )}" class="btn btn--outline-white">View Wildlife Sightings</a>`
            : ""
        }
      </div>
    </div>
  </section>

  <!-- MAIN CONTENT + REGISTRATION WIZARD -->
  <section class="section">
    <div class="container">
      <div class="map-explorer">
        <!-- LEFT COLUMN: DETAILED INFORMATION -->
        <div>
          <span class="eyebrow">About This Responsible Experience</span>
          <h2 class="display-md" style="margin:0.55rem 0 1rem;">Conservation Objective &amp; Overview</h2>
          <p style="font-size:1.05rem;margin:0 0 1.5rem;">${esc(exp.description)}</p>

          ${
            exp.turtleProtectionRules
              ? `
            <div class="notice-box notice-box--restricted" style="margin-bottom:1.75rem;">
              <div class="field-label" style="color:var(--color-ink);">Mandatory Sea Turtle Protection Rules</div>
              <ul style="margin:0.5rem 0 0;padding-left:1.15rem;display:grid;gap:0.45rem;font-size:0.94rem;">
                ${exp.turtleProtectionRules.map((r) => `<li>${esc(r)}</li>`).join("")}
              </ul>
            </div>
          `
              : ""
          }

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.1rem;margin-bottom:1.75rem;">
            <div style="border:1px solid var(--color-secondary-hairline);padding:1.15rem;">
              <div class="field-label">General Meeting Point</div>
              <p style="margin:0;font-size:0.94rem;">${esc(exp.generalMeetingLocation)}</p>
            </div>
            <div style="border:1px solid var(--color-secondary-hairline);padding:1.15rem;">
              <div class="field-label">Verified Guide &amp; Partner</div>
              <p style="margin:0;font-size:0.94rem;"><strong>${esc(exp.guideName)}</strong><br/><span class="meta-text">${esc(exp.guideCredentials)}</span></p>
            </div>
            <div style="border:1px solid var(--color-secondary-hairline);padding:1.15rem;">
              <div class="field-label">Eligibility &amp; Safety</div>
              <p style="margin:0;font-size:0.94rem;">${esc(exp.eligibility)} ${esc(exp.safetyRequirements)}</p>
            </div>
            <div style="border:1px solid var(--color-secondary-hairline);padding:1.15rem;">
              <div class="field-label">Required Equipment &amp; Attire</div>
              <p style="margin:0;font-size:0.94rem;">${esc(exp.equipmentRequired)}</p>
            </div>
          </div>

          <h3 class="display-sm" style="margin-bottom:0.75rem;">Responsible Observation Guidelines</h3>
          <ul style="padding-left:1.2rem;margin:0 0 1.5rem;display:grid;gap:0.5rem;">
            ${exp.observationGuidelines.map((g) => `<li>${esc(g)}</li>`).join("")}
          </ul>

          <div class="notice-box" style="margin-bottom:2rem;">
            <div class="field-label" style="color:var(--color-primary);">Wildlife-First Cancellation Policy</div>
            <p class="meta-text" style="margin:0;color:var(--color-ink);line-height:1.6;">${esc(exp.cancellationPolicy)}</p>
          </div>

          <!-- PARTICIPANT DIRECTORY (PRIVACY PROTECTED) -->
          <div style="border:1px solid var(--color-secondary-hairline);padding:1.5rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
              <div>
                <span class="eyebrow">Group &amp; Participant Privacy</span>
                <h3 class="display-sm" style="margin-top:0.35rem;">Confirmed Capacity: ${cap.confirmed} / ${cap.maxCapacity}</h3>
              </div>
              <span class="tag">${cap.remaining} Spaces Remaining</span>
            </div>
            <p class="meta-text" style="margin:0.75rem 0 1rem;line-height:1.6;">
              <strong>Participant Privacy Policy:</strong> Personal contact details and unconsented participant names are strictly private and visible only to authorised organisers. Public visitors see confirmed headcount and only participants who explicitly opted in.
            </p>
            ${
              perms.canViewFullParticipantLists
                ? `
              <div class="data-table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Reg ID</th>
                      <th>Participant</th>
                      <th>Status</th>
                      <th>Group</th>
                      <th>Emergency Contact</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${exp.initialRegistrations
                      .map(
                        (r) => `
                      <tr>
                        <td class="meta-text"><strong>${esc(r.registrationId)}</strong></td>
                        <td>${esc(r.name)}<br/><span class="meta-text">${esc(r.email)}</span></td>
                        <td><span class="tag ${r.status === "CONFIRMED" ? "tag--solid" : "tag--muted"}">${esc(r.status)}</span></td>
                        <td class="meta-text">${esc(r.groupAssignment)}</td>
                        <td class="meta-text">${esc(r.emergencyContact || "—")}</td>
                      </tr>
                    `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            `
                : `
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
                ${
                  consentedPublic.length > 0
                    ? consentedPublic
                        .map((r) => `<span class="tag tag--muted">${esc(r.name.split(" ")[0])} (Consented)</span>`)
                        .join("")
                    : `<span class="meta-text">No participants opted into public name display.</span>`
                }
                ${
                  confirmedList.length - consentedPublic.length > 0
                    ? `<span class="tag tag--muted">+ ${confirmedList.length - consentedPublic.length} Private Confirmed Participant(s)</span>`
                    : ""
                }
              </div>
            `
            }
          </div>
        </div>

        <!-- RIGHT COLUMN: STRUCTURED REGISTRATION WIZARD -->
        <div id="experience-registration">
          <div class="wizard-shell">
            <span class="eyebrow">Small-Group Registration Flow</span>
            <h3 class="display-sm" style="margin:0.45rem 0 0.75rem;">${esc(exp.title)}</h3>

            <div style="margin-bottom:1.25rem;">
              <div class="meta-text" style="display:flex;justify-content:space-between;">
                <span>Confirmed: <strong>${cap.confirmed} / ${cap.maxCapacity}</strong></span>
                <span>${cap.remaining > 0 ? `${cap.remaining} spaces open` : `Full · Waitlist active (${cap.waitlisted})`}</span>
              </div>
              <div class="capacity-meter"><div class="capacity-meter__fill" style="width:${pct}%;"></div></div>
            </div>

            ${
              exp.status === "CANCELLED"
                ? `
              <div class="notice-box notice-box--restricted">
                <strong>EXPERIENCE CANCELLED FOR WILDLIFE / WEATHER SAFETY</strong>
                <p style="margin:0.45rem 0 0;">This session has been cancelled by the organiser. Registered participants have been notified.</p>
              </div>
            `
                : `
              <div class="wizard-steps">
                <span class="wizard-step ${bookingWizardState.step === 1 ? "wizard-step--active" : bookingWizardState.step > 1 ? "wizard-step--done" : ""}">1. Guidelines</span>
                <span class="wizard-step ${bookingWizardState.step === 2 ? "wizard-step--active" : bookingWizardState.step > 2 ? "wizard-step--done" : ""}">2. Details</span>
                <span class="wizard-step ${bookingWizardState.step === 3 ? "wizard-step--active" : bookingWizardState.step > 3 ? "wizard-step--done" : ""}">3. Pledge &amp; Confirm</span>
                <span class="wizard-step ${bookingWizardState.step === 4 ? "wizard-step--active" : ""}">4. Receipt</span>
              </div>

              ${renderBookingStep(exp, cap, perms)}
            `
            }
          </div>
        </div>
      </div>

      <!-- CONTEXTUAL CROSS-PAGE CONNECTIONS -->
      <div class="divider-line" style="margin-block:3.25rem;"></div>
      <span class="eyebrow">Explore Connected Wildlife &amp; Conservation</span>
      <div class="contextual-strip" style="margin-top:1.25rem;">
        ${relatedSpecies
          .slice(0, 2)
          .map(
            (sp) => `
          <div class="contextual-link-card">
            <div>
              <span class="meta-text" style="color:var(--color-primary);font-weight:600;">DISCOVER WILDLIFE</span>
              <h4 class="display-sm" style="margin:0.35rem 0;">${esc(sp.commonName)}</h4>
              <p class="meta-text" style="margin:0;">${esc(sp.scientificName)} · ${esc(sp.conservationStatus)}</p>
            </div>
            <a href="${buildHref(`/discover-wildlife/${sp.slug}`)}" data-link data-route="/discover-wildlife/${esc(
              sp.slug
            )}" class="text-link">Explore Species Profile &rarr;</a>
          </div>
        `
          )
          .join("")}

        ${
          relatedInit
            ? `
          <div class="contextual-link-card">
            <div>
              <span class="meta-text" style="color:var(--color-primary);font-weight:600;">CONSERVATION INITIATIVE</span>
              <h4 class="display-sm" style="margin:0.35rem 0;">${esc(relatedInit.title)}</h4>
              <p class="meta-text" style="margin:0;">${esc(relatedInit.statusLabel)}</p>
            </div>
            <a href="${buildHref(`/conservation/${relatedInit.categorySlug}/${relatedInit.slug}`)}" data-link data-route="/conservation/${esc(
                relatedInit.categorySlug
              )}/${esc(relatedInit.slug)}" class="text-link">Explore Conservation &rarr;</a>
          </div>
        `
            : ""
        }

        ${
          org
            ? `
          <div class="contextual-link-card">
            <div>
              <span class="meta-text" style="color:var(--color-primary);font-weight:600;">VERIFIED ORGANISATION</span>
              <h4 class="display-sm" style="margin:0.35rem 0;">Support ${esc(org.shortName)}</h4>
              <p class="meta-text" style="margin:0;">${esc(org.tagline)}</p>
            </div>
            <a href="${buildHref(`/contribute/${org.slug}`)}" data-link data-route="/contribute/${esc(
                org.slug
              )}" class="text-link">Support on Contribute &rarr;</a>
          </div>
        `
            : ""
        }
      </div>
    </div>
  </section>
  `;
}

function renderBookingStep(exp, cap, perms) {
  if (!perms.canBookExperience) {
    return `
      <div class="notice-box">
        <p style="margin:0 0 1rem;"><strong>Account Required:</strong> Sign in as a Registered Participant to reserve a small-group space and receive your Registration ID.</p>
        <a href="${buildHref("/account")}" data-link data-route="/account" class="btn btn--primary btn--sm">Sign In / Switch Role &rarr;</a>
      </div>
    `;
  }

  if (bookingWizardState.step === 1) {
    return `
      <div style="display:grid;gap:0.85rem;">
        <div><strong>Date &amp; Time:</strong> ${esc(formatDate(exp.date))} at ${esc(exp.startTime)} (${esc(exp.duration)})</div>
        <div><strong>Group Limit:</strong> Maximum ${exp.maxCapacity} participants (${cap.remaining > 0 ? `${cap.remaining} spaces currently open` : "Currently full — registration joins Waitlist"}).</div>
        <div class="notice-box">
          <p class="meta-text" style="margin:0;color:var(--color-ink);line-height:1.6;">
            By proceeding, you understand that wildlife encounters are never guaranteed and the conservation organiser may cancel or adjust the itinerary if wildlife welfare requires it.
          </p>
        </div>
        <button type="button" class="btn btn--primary" id="booking-step-1-next">Continue to Participant Details &rarr;</button>
      </div>
    `;
  }

  if (bookingWizardState.step === 2) {
    return `
      <form id="booking-step-2-form" novalidate style="display:grid;gap:1rem;">
        <div>
          <label class="field-label" for="bk-name">Full Name *</label>
          <input type="text" id="bk-name" class="input" value="${esc(bookingWizardState.name)}" required />
        </div>
        <div>
          <label class="field-label" for="bk-email">Email Address *</label>
          <input type="email" id="bk-email" class="input" value="${esc(bookingWizardState.email)}" required />
        </div>
        <div>
          <label class="field-label" for="bk-phone">Contact Number (with Country Code) *</label>
          <input type="tel" id="bk-phone" class="input" value="${esc(bookingWizardState.phone)}" placeholder="+91 98..." required />
        </div>
        <div>
          <label class="field-label" for="bk-emergency">Emergency Contact (Name &amp; Phone — Kept Strictly Private) *</label>
          <input type="text" id="bk-emergency" class="input" value="${esc(bookingWizardState.emergencyContact)}" placeholder="e.g. Rohan Menon +91 ..." required />
        </div>
        <div>
          <label class="field-label" for="bk-req">Special Accessibility or Safety Notes (Optional)</label>
          <input type="text" id="bk-req" class="input" value="${esc(bookingWizardState.specialRequirements)}" />
        </div>
        <label class="checkbox-row">
          <input type="checkbox" id="bk-consent" ${bookingWizardState.publicConsent ? "checked" : ""} />
          <span>Optional privacy consent: allow my first name to appear in the group roster to other confirmed participants.</span>
        </label>
        <div id="booking-step-2-error"></div>
        <div style="display:flex;gap:0.75rem;">
          <button type="button" class="btn btn--subtle" id="booking-step-2-back">&larr; Back</button>
          <button type="submit" class="btn btn--primary">Review &amp; Agree to Rules &rarr;</button>
        </div>
      </form>
    `;
  }

  if (bookingWizardState.step === 3) {
    return `
      <form id="booking-step-3-form" style="display:grid;gap:1rem;">
        <div style="background:var(--color-surface-subtle);padding:1rem;border:1px solid var(--color-secondary-hairline);font-size:0.93rem;">
          <div><strong>Participant:</strong> ${esc(bookingWizardState.name)} (${esc(bookingWizardState.email)})</div>
          <div><strong>Phone:</strong> ${esc(bookingWizardState.phone)}</div>
          <div><strong>Emergency Contact:</strong> ${esc(bookingWizardState.emergencyContact)}</div>
          <div><strong>Registration Outcome:</strong> ${cap.remaining > 0 ? "Immediate Confirmed Spot" : "Waitlist Placement (Notified if spot opens)"}</div>
        </div>

        <label class="checkbox-row">
          <input type="checkbox" id="bk-agree-rules" ${bookingWizardState.agreedRules ? "checked" : ""} required />
          <span>I agree to strictly obey all responsible wildlife observation guidelines, guide instructions, zero-touch rules, and the non-guarantee wildlife policy.</span>
        </label>

        <div id="booking-step-3-error"></div>
        <div style="display:flex;gap:0.75rem;">
          <button type="button" class="btn btn--subtle" id="booking-step-3-back">&larr; Edit Details</button>
          <button type="submit" class="btn btn--primary">${cap.remaining > 0 ? "Submit & Confirm Registration" : "Submit Waitlist Request"}</button>
        </div>
      </form>
    `;
  }

  const rec = bookingWizardState.confirmedRecord;
  return `
    <div class="notice-box" style="margin-bottom:1.25rem;">
      <span class="tag tag--solid">${esc(rec?.status || "CONFIRMED")}</span>
      <h4 class="display-sm" style="margin:0.65rem 0 0.4rem;">Registration ID: ${esc(rec?.registrationId || "")}</h4>
      <p style="margin:0;font-size:0.95rem;">
        ${
          rec?.status === "WAITLISTED"
            ? "You have been placed on the ecological waitlist. If a confirmed participant cancels, capacity updates automatically and you will be notified."
            : `Your small-group place is confirmed for ${esc(formatDate(exp.date))} at ${esc(exp.startTime)}. Capacity has updated automatically.`
        }
      </p>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
      <a href="${buildHref("/account")}" data-link data-route="/account" class="btn btn--primary btn--sm">Manage Booking in Account</a>
      <button type="button" class="btn btn--subtle btn--sm" id="booking-reset-wizard">Register Another Participant</button>
    </div>
  `;
}

function bindExperienceDetailEvents(slug, rerender) {
  const exp = getState().experiences.find((e) => e.slug === slug);
  if (!exp) return;

  document.getElementById("booking-step-1-next")?.addEventListener("click", () => {
    bookingWizardState.step = 2;
    rerender();
  });

  document.getElementById("booking-step-2-back")?.addEventListener("click", () => {
    bookingWizardState.step = 1;
    rerender();
  });

  document.getElementById("booking-step-2-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("bk-name").value.trim();
    const email = document.getElementById("bk-email").value.trim();
    const phone = document.getElementById("bk-phone").value.trim();
    const emergency = document.getElementById("bk-emergency").value.trim();
    const errEl = document.getElementById("booking-step-2-error");

    if (!name || !email || !email.includes("@") || !phone || !emergency) {
      errEl.innerHTML = `<div class="form-error">Please complete full name, a valid email address, phone number, and emergency contact.</div>`;
      return;
    }
    bookingWizardState.name = name;
    bookingWizardState.email = email;
    bookingWizardState.phone = phone;
    bookingWizardState.emergencyContact = emergency;
    bookingWizardState.specialRequirements = document.getElementById("bk-req").value.trim();
    bookingWizardState.publicConsent = document.getElementById("bk-consent").checked;
    bookingWizardState.step = 3;
    rerender();
  });

  document.getElementById("booking-step-3-back")?.addEventListener("click", () => {
    bookingWizardState.step = 2;
    rerender();
  });

  document.getElementById("booking-step-3-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const agreed = document.getElementById("bk-agree-rules").checked;
    const errEl = document.getElementById("booking-step-3-error");
    if (!agreed) {
      errEl.innerHTML = `<div class="form-error">You must agree to the responsible wildlife observation rules to complete registration.</div>`;
      return;
    }
    try {
      const record = bookExperience(exp.id, bookingWizardState);
      bookingWizardState.confirmedRecord = record;
      bookingWizardState.step = 4;
      showToast(`Registration ${record.registrationId} recorded (${record.status}).`);
      rerender();
    } catch (err) {
      errEl.innerHTML = `<div class="form-error">${esc(err.message)}</div>`;
    }
  });

  document.getElementById("booking-reset-wizard")?.addEventListener("click", () => {
    bookingWizardState.step = 1;
    bookingWizardState.confirmedRecord = null;
    rerender();
  });
}

  __exp.renderExperiencesLandingPage = renderExperiencesLandingPage;
  __exp.bindExperiencesLandingEvents = bindExperiencesLandingEvents;
  __exp.renderExperienceCategoryPage = renderExperienceCategoryPage;
  __exp.renderExperienceDetailPage = renderExperienceDetailPage;
  __exp.bindExperienceDetailEvents = bindExperienceDetailEvents;

  };

  __mods["src/pages/HomePage.js"] = function (__exp, __req) {
/* ==========================================================================
   PAGE 01 — HOMEPAGE (/)
   Immersive, image-heavy editorial introduction to the wildlife-first platform.
   Presented in the December seasonal window across the Andaman & Nicobar Islands.
   ========================================================================== */

const { buildHref } = __req("src/services/router.js");
const { getAllSpecies, getState } = __req("src/services/store.js");
const { renderSpeciesCard } = __req("src/components/SpeciesCard.js");
const { esc, renderPhoto } = __req("src/utils/helpers.js");

const DECEMBER_SEASON_SLUGS = [
  "hawksbill-sea-turtle",
  "pacific-golden-plover",
  "andaman-teal",
  "nicobar-megapode",
  "narcondam-hornbill",
];

function renderHomePage() {
  const state = getState();
  const { cmsContent, mediaOverrides } = state;
  const allSpecies = getAllSpecies();

  const seasonalSpecies = DECEMBER_SEASON_SLUGS
    .map((slug) => allSpecies.find((s) => s.slug === slug))
    .filter(Boolean);

  return `
  <!-- SECTION 01: FULL-VIEWPORT CINEMATIC HERO -->
  <section class="hero hero--home">
    <div class="hero__media">
      ${renderPhoto("homepageHero", { className: "hero__img", priority: true, overrides: mediaOverrides })}
    </div>
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <span class="eyebrow eyebrow--white">Andaman &amp; Nicobar Islands · Wildlife-First Ecotourism</span>
      <h1 class="display-xl" style="margin-top:1rem;">
        ${esc(cmsContent.heroHeadline)}<br />
        <span style="color:var(--color-primary);">${esc(cmsContent.heroSubheadline)}</span>
      </h1>
      <p class="hero__lead">${esc(cmsContent.heroIntro)}</p>
      <div class="hero__meta-bar">
        <span>20 Verified Island Species</span>
        <span>Generalised Privacy-Protected Sightings</span>
        <span>Small-Group Conservation Ethics</span>
        <span>6 Verified Indian Conservation Organisations</span>
      </div>
    </div>
  </section>

  <!-- HORIZONTAL NAVIGATION STRIP (DIRECTLY UNDERNEATH THE HERO, VISIBLE ON SCROLL) -->
  <nav class="hero-nav-strip" aria-label="Primary exploration pathways">
    <a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife" class="hero-nav-strip__item">
      <span>Discover Wildlife</span>
      <span class="hero-nav-strip__arrow" aria-hidden="true">&rarr;</span>
    </a>
    <a href="${buildHref("/experiences")}" data-link data-route="/experiences" class="hero-nav-strip__item" aria-label="Explore Responsible Experiences">
      <span>Explore Responsibly</span>
      <span class="hero-nav-strip__arrow" aria-hidden="true">&rarr;</span>
    </a>
    <a href="${buildHref("/conservation")}" data-link data-route="/conservation" class="hero-nav-strip__item">
      <span>Join Conservation</span>
      <span class="hero-nav-strip__arrow" aria-hidden="true">&rarr;</span>
    </a>
  </nav>

  <!-- SECTION 02: EDITORIAL PHILOSOPHY INTRODUCTION -->
  <section class="section">
    <div class="container">
      <div class="editorial-split">
        <div>
          <span class="eyebrow">01 · Platform Philosophy</span>
          <h2 class="display-lg" style="margin-top:0.8rem;">${esc(cmsContent.philosophyHeading)}</h2>
          <div class="divider-blue"></div>
          <p class="lead" style="margin:0 0 1.4rem;">${esc(cmsContent.philosophyBody)}</p>
          <p style="margin:0 0 2rem;color:var(--color-ink-muted);">
            Every feature across this digital ecosystem—from generalised wildlife maps that conceal sensitive nesting grounds, to ecologically capped small-group experiences—is governed by one non-negotiable rule: <strong>animal welfare always overrides visitor access</strong>.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:1rem;">
            <a href="${buildHref("/wildlife-watch")}" data-link data-route="/wildlife-watch" class="btn btn--primary">Open Wildlife Watch</a>
            <a href="${buildHref("/contribute")}" data-link data-route="/contribute" class="btn btn--outline">Support Conservation Organisations</a>
          </div>
        </div>

        <div>
          <div class="editorial-frame editorial-frame--wide">
            ${renderPhoto("dugong", { overrides: mediaOverrides })}
          </div>
          <div class="photo-caption">
            <span>Dugong (<em>Dugong dugon</em>) — State Animal of the Andaman &amp; Nicobar Islands</span>
            <a href="${buildHref("/discover-wildlife/dugong")}" data-link data-route="/discover-wildlife/dugong">Species Profile &rarr;</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 03: WILDLIFE OF THE SEASON (DECEMBER — ORIGINAL ASYMMETRIC PHOTOGRAPHIC SHOWCASE LAYOUT) -->
  <section class="section section--subtle">
    <div class="container">
      <div class="section-header">
        <div class="section-header__copy">
          <span class="eyebrow">02 · December · Inhabitants of Reef and Shore</span>
          <h2 class="display-lg" style="margin-top:0.65rem;">Wildlife of the Season</h2>
          <p class="lead" style="margin:0.85rem 0 0;">
            In December, calm post-monsoon seas, clear shallow reefs, wintering migratory shorebirds, and dry-season wetland flocks shape natural wildlife encounters across the Andaman &amp; Nicobar Islands.
          </p>
        </div>
        <a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife" class="btn btn--outline">Explore All 20 Species &rarr;</a>
      </div>

      <div class="editorial-species-grid">
        ${seasonalSpecies
          .map((sp, index) =>
            renderSpeciesCard(sp, {
              layout: index < 2 ? "featured" : "standard",
            })
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- SECTION 04: CLOSING PHOTOGRAPHIC MANIFESTO -->
  <section class="photo-band">
    ${renderPhoto("conservationHero", { className: "photo-band__bg", overrides: mediaOverrides })}
    <div class="photo-band__scrim"></div>
    <div class="container photo-band__content">
      <span class="eyebrow eyebrow--white">Our Guiding Commitment</span>
      <h2 class="display-lg" style="margin-top:0.85rem;color:var(--color-white);">
        LEAVE ONLY CALM FOOTSTEPS. LET WILDLIFE LEAD THE WAY.
      </h2>
      <p style="font-size:1.12rem;color:rgba(255,255,255,0.9);margin:1.25rem 0 2rem;">
        Whether you come to study endemic birds through binoculars, learn how nesting sea turtles navigate dark horizons, or fund frontline marine research, your presence can actively strengthen the living ecosystems of Andaman &amp; Nicobar.
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:1rem;">
        <a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife" class="btn btn--white">Explore the Field Guide</a>
        <a href="${buildHref("/contribute")}" data-link data-route="/contribute" class="btn btn--outline-white">Support Verified Organisations</a>
      </div>
    </div>
  </section>
  `;
}

  __exp.renderHomePage = renderHomePage;

  };

  __mods["src/pages/SpeciesProfilePage.js"] = function (__exp, __req) {
/* ==========================================================================
   INDIVIDUAL SPECIES PROFILE PAGE (/discover-wildlife/:slug)
   Complete scientific & visual profile with:
   - Hero photograph, taxonomy, IUCN status, endemicity & residency
   - About the Species & What Makes It Unique
   - Habitat & Distribution (with interactive illustrated archipelago map)
   - Behaviour & Lifestyle
   - Interactive 12-Month Seasonal Calendar
   - Conservation Information & Related Projects / Organisations
   - Species-Specific Responsible Observation Guidelines
   - Current Verified Sightings + Direct WATCH THIS SPECIES link
   ========================================================================== */

const { getIslandById } = __req("src/data/islands.js");
const { getOrganisationById } = __req("src/data/organisations.js");
const { CONSERVATION_INITIATIVES } = __req("src/data/conservation.js");
const { getAllSpecies, getState } = __req("src/services/store.js");
const { buildHref } = __req("src/services/router.js");
const { renderIllustratedMap } = __req("src/components/IllustratedMap.js");
const { renderSeasonalCalendar } = __req("src/components/SeasonalCalendar.js");
const { esc, formatDate, renderPhoto } = __req("src/utils/helpers.js");

let profileSelectedMonth = 11;

function renderSpeciesProfilePage(slug) {
  const state = getState();
  const species = getAllSpecies().find((s) => s.slug === slug || s.id === slug);

  if (!species) {
    return `
    <section class="section" style="padding-top:8rem;">
      <div class="container">
        <span class="eyebrow">Species Not Found</span>
        <h1 class="display-lg" style="margin-top:0.65rem;">We Could Not Find That Species Profile</h1>
        <p class="lead">Explore our verified database of 20 Andaman &amp; Nicobar species.</p>
        <a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife" class="btn btn--primary">Back to Discover Wildlife</a>
      </div>
    </section>
    `;
  }

  const verifiedSightings = state.sightings.filter(
    (s) => s.speciesId === species.id && s.verificationStatus === "VERIFIED"
  );
  const relatedInitiatives = CONSERVATION_INITIATIVES.filter(
    (i) => (species.relatedConservationIds || []).includes(i.id) || i.speciesIds.includes(species.id)
  );
  const relatedOrgs = (species.relatedOrganisationIds || [])
    .map((id) => getOrganisationById(id))
    .filter(Boolean);
  const relatedExperiences = state.experiences.filter((e) => e.speciesIds.includes(species.id));

  const mapGroup = species.islands.every((id) => ["car-nicobar", "nancowry", "great-nicobar"].includes(id))
    ? "NICOBAR"
    : species.islands.some((id) => ["car-nicobar", "nancowry", "great-nicobar"].includes(id))
    ? "ALL"
    : "ANDAMAN";

  return `
  <!-- SPECIES PROFILE HERO -->
  <section class="hero hero--subpage">
    <div class="hero__media">
      ${renderPhoto(species.mediaKey, { className: "hero__img", priority: true, overrides: state.mediaOverrides })}
    </div>
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <nav class="breadcrumbs breadcrumbs--light" aria-label="Breadcrumb">
        <a href="${buildHref("/")}" data-link data-route="/">Home</a>
        <span>/</span>
        <a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife">Discover Wildlife</a>
        <span>/</span>
        <span>${esc(species.commonName)}</span>
      </nav>

      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem;">
        ${species.categories.map((c) => `<span class="tag tag--solid">${esc(c)}</span>`).join("")}
        <span class="tag tag--white">${esc(species.distribution)}</span>
        <span class="tag tag--white">IUCN: ${esc(species.conservationStatus)}</span>
        <span class="tag tag--white">${esc(species.residencyStatus)}</span>
      </div>

      <h1 class="display-xl">${esc(species.commonName)}</h1>
      <p class="scientific-name" style="color:rgba(255,255,255,0.88);font-size:1.15rem;margin-top:0.45rem;">
        ${esc(species.scientificName)}
        ${
          species.alternativeNames && species.alternativeNames.length
            ? ` · Also known as: ${esc(species.alternativeNames.join(", "))}`
            : ""
        }
      </p>
      <p class="hero__lead">${esc(species.shortDescription)}</p>

      <div class="hero__actions">
        <a href="${buildHref(`/wildlife-watch?species=${species.slug}`)}" data-link data-route="/wildlife-watch?species=${esc(
    species.slug
  )}" class="btn btn--primary">
          Watch This Species &rarr;
        </a>
        <a href="#seasonal-calendar-section" class="btn btn--outline-white">Seasonal Calendar</a>
        <a href="#observation-guidelines" class="btn btn--outline-white">Observation Guidelines</a>
      </div>
    </div>
  </section>

  <!-- ABOUT & WHAT MAKES IT UNIQUE -->
  <section class="section">
    <div class="container">
      <div class="editorial-split">
        <div>
          <span class="eyebrow">01 · About the Species</span>
          <h2 class="display-md" style="margin-top:0.6rem;">Ecology &amp; Island Significance</h2>
          <div class="divider-blue"></div>
          ${species.about.map((p) => `<p style="margin:0 0 1.2rem;font-size:1.05rem;">${esc(p)}</p>`).join("")}

          <div class="notice-box" style="margin-top:1.75rem;">
            <div class="field-label" style="color:var(--color-primary);">Scientific Reference &amp; Verification</div>
            <p class="meta-text" style="margin:0;color:var(--color-ink);line-height:1.65;">
              <strong>Conservation Assessment:</strong> ${esc(species.conservationStatus)} — ${esc(species.assessmentSource)} (${esc(
    species.assessmentDate
  )}). Profile updated: ${esc(species.lastUpdated)}.
            </p>
          </div>
        </div>

        <div>
          <span class="eyebrow">02 · What Makes It Unique</span>
          <h3 class="display-sm" style="margin:0.5rem 0 1.25rem;">Distinctive Species Adaptations</h3>
          <div style="display:flex;flex-direction:column;gap:1rem;">
            ${species.uniqueFacts
              .map(
                (f, i) => `
              <div style="border:1px solid var(--color-secondary-hairline);border-left:3px solid var(--color-primary);padding:1.25rem 1.4rem;background:var(--color-white);">
                <div class="meta-text" style="color:var(--color-primary);font-weight:700;">0${i + 1} · ${esc(f.title.toUpperCase())}</div>
                <p style="margin:0.45rem 0 0;font-size:0.96rem;color:var(--color-ink-muted);">${esc(f.detail)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- HABITAT, DISTRIBUTION MAP & BEHAVIOUR -->
  <section class="section section--subtle">
    <div class="container">
      <div class="map-explorer">
        <div>
          <span class="eyebrow">03 · Habitat &amp; Island Distribution</span>
          <h2 class="display-md" style="margin-top:0.6rem;">Where It Lives</h2>
          <p style="margin:1rem 0 1.5rem;color:var(--color-ink-muted);">${esc(species.habitatAndDistribution)}</p>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
            <div style="border:1px solid var(--color-secondary-hairline);background:var(--color-white);padding:1.1rem;">
              <div class="field-label">Documented Habitats</div>
              <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-top:0.4rem;">
                ${species.habitats
                  .map(
                    (h) =>
                      `<a href="${buildHref(`/discover-wildlife?habitat=${encodeURIComponent(h)}`)}" data-link data-route="/discover-wildlife?habitat=${encodeURIComponent(
                        h
                      )}" class="tag">${esc(h)}</a>`
                  )
                  .join("")}
              </div>
            </div>
            <div style="border:1px solid var(--color-secondary-hairline);background:var(--color-white);padding:1.1rem;">
              <div class="field-label">General Island Regions</div>
              <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-top:0.4rem;">
                ${species.islands
                  .map((id) => {
                    const isl = getIslandById(id);
                    return `<a href="${buildHref(`/discover-wildlife?island=${id}`)}" data-link data-route="/discover-wildlife?island=${esc(
                      id
                    )}" class="tag tag--muted">${esc(isl ? isl.name : id)}</a>`;
                  })
                  .join("")}
              </div>
            </div>
          </div>

          <span class="eyebrow" style="margin-top:0.5rem;">04 · Behaviour &amp; Lifestyle</span>
          <div style="display:grid;gap:0.85rem;margin-top:0.85rem;">
            ${Object.entries(species.behaviour || {})
              .map(
                ([key, val]) => `
              <div style="border-bottom:1px solid var(--color-secondary-hairline);padding-bottom:0.8rem;">
                <div class="field-label" style="color:var(--color-primary);">${esc(key)}</div>
                <p style="margin:0;font-size:0.96rem;">${esc(val)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div>
          ${renderIllustratedMap({
            mode: "species-profile",
            highlightedIslands: species.islands,
            groupView: mapGroup,
            showControls: false,
            mapId: "species-profile-map",
          })}
          <p class="meta-text" style="margin-top:0.65rem;">
            Highlighted islands represent general documented ecological range only—exact nesting, roosting, and breeding locations are never displayed.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- INTERACTIVE 12-MONTH SEASONAL CALENDAR -->
  <section class="section" id="seasonal-calendar-section">
    <div class="container">
      <div id="species-calendar-host">
        ${renderSeasonalCalendar(species, {
          selectedMonth: profileSelectedMonth,
          verifiedSightings,
          containerId: "species-profile-calendar",
        })}
      </div>
    </div>
  </section>

  <!-- OBSERVATION GUIDELINES & CONSERVATION STATUS -->
  <section class="section section--subtle" id="observation-guidelines">
    <div class="container">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:2rem;">
        <div style="background:var(--color-white);border:1px solid var(--color-secondary-hairline);padding:2rem;">
          <span class="eyebrow">05 · Responsible Observation</span>
          <h2 class="display-sm" style="margin:0.55rem 0 0.75rem;">How to Observe Without Disturbing</h2>
          <div style="margin-bottom:1.1rem;">
            <span class="tag ${
              species.observationAvailability.includes("No approved") ||
              species.observationAvailability.includes("Restricted")
                ? "tag--restricted"
                : "tag--solid"
            }">${esc(species.observationAvailability)}</span>
          </div>
          <ul style="padding-left:1.15rem;margin:0;display:flex;flex-direction:column;gap:0.75rem;">
            ${species.observationGuidelines.map((g) => `<li>${esc(g)}</li>`).join("")}
          </ul>
          <div style="margin-top:1.75rem;">
            <a href="${buildHref(`/wildlife-watch?species=${species.slug}`)}" data-link data-route="/wildlife-watch?species=${esc(
    species.slug
  )}" class="btn btn--primary">Watch This Species on Wildlife Watch &rarr;</a>
          </div>
        </div>

        <div style="background:var(--color-white);border:1px solid var(--color-secondary-hairline);padding:2rem;">
          <span class="eyebrow">06 · Threats &amp; Protection</span>
          <h2 class="display-sm" style="margin:0.55rem 0 0.75rem;">Conservation Pressures</h2>
          <ul style="padding-left:1.15rem;margin:0 0 1.5rem;display:flex;flex-direction:column;gap:0.65rem;color:var(--color-ink-muted);">
            ${species.threats.map((t) => `<li>${esc(t)}</li>`).join("")}
          </ul>
          ${
            relatedOrgs.length > 0
              ? `
            <div class="field-label">Organisations Protecting This Species</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.5rem;">
              ${relatedOrgs
                .map(
                  (o) =>
                    `<a href="${buildHref(`/contribute/${o.slug}`)}" data-link data-route="/contribute/${esc(
                      o.slug
                    )}" class="btn btn--outline btn--sm">Support ${esc(o.shortName)} &rarr;</a>`
                )
                .join("")}
            </div>
          `
              : ""
          }
        </div>
      </div>
    </div>
  </section>

  <!-- RECENT VERIFIED SIGHTINGS & CONNECTED CONSERVATION / EXPERIENCES -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div class="section-header__copy">
          <span class="eyebrow">07 · Current Presence &amp; Verified Records</span>
          <h2 class="display-md" style="margin-top:0.6rem;">Verified Sightings for ${esc(species.commonName)}</h2>
        </div>
        <a href="${buildHref(`/wildlife-watch?species=${species.slug}`)}" data-link data-route="/wildlife-watch?species=${esc(
    species.slug
  )}" class="btn btn--primary">Watch This Species</a>
      </div>

      ${
        verifiedSightings.length > 0
          ? `
        <div class="sightings-feed" style="margin-bottom:3rem;">
          ${verifiedSightings
            .map(
              (s) => `
            <div class="sighting-card">
              <div class="sighting-card__img-wrap">
                ${renderPhoto(s.mediaKey, { className: "sighting-card__img", overrides: state.mediaOverrides, customSrc: s.uploadedImageDataUrl })}
              </div>
              <div class="sighting-card__body">
                <div>
                  <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:0.5rem;">
                    <span class="tag tag--solid">${s.recency === "HISTORICAL" ? "Verified · Historical" : "Verified"}</span>
                    ${s.isDemo ? '<span class="tag tag--demo">Demo Record</span>' : ""}
                    <span class="meta-text">${esc(formatDate(s.observedDate))} · ${esc(s.approximateTime)}</span>
                  </div>
                  <strong>${esc(s.generalisedLocation)}</strong>
                  <p style="margin:0.5rem 0 0;font-size:0.95rem;color:var(--color-ink-muted);">${esc(s.notes)}</p>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;">
                  <span class="meta-text">Observer: ${esc(s.observer)}</span>
                  <a href="${buildHref(`/wildlife-watch/sighting/${s.id}`)}" data-link data-route="/wildlife-watch/sighting/${esc(
                s.id
              )}" class="text-link">View Full Observation &rarr;</a>
                </div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `
          : `
        <div class="notice-box" style="margin-bottom:3rem;">
          <p style="margin:0;">
            <strong>No recent verified public sightings logged for ${esc(species.commonName)}.</strong>
            ${
              species.observationAvailability.includes("No approved")
                ? " This species inhabits strictly protected habitats closed to public visitation."
                : " Wild animals move naturally across island habitats; check Wildlife Watch for seasonal advisories or verified community updates."
            }
          </p>
        </div>
      `
      }

      <!-- Related Conservation & Experiences Strip -->
      <span class="eyebrow">08 · Connected Conservation &amp; Responsible Experiences</span>
      <div class="contextual-strip" style="margin-top:1.25rem;">
        ${relatedInitiatives
          .slice(0, 2)
          .map(
            (init) => `
          <div class="contextual-link-card">
            <div>
              <span class="meta-text" style="color:var(--color-primary);font-weight:600;">CONSERVATION INITIATIVE</span>
              <h4 class="display-sm" style="margin:0.35rem 0 0.5rem;">${esc(init.title)}</h4>
              <p class="meta-text" style="margin:0;line-height:1.55;">${esc(init.shortDescription)}</p>
            </div>
            <a href="${buildHref(`/conservation/${init.categorySlug}/${init.slug}`)}" data-link data-route="/conservation/${esc(
              init.categorySlug
            )}/${esc(init.slug)}" class="text-link">View Initiative &rarr;</a>
          </div>
        `
          )
          .join("")}

        ${relatedExperiences
          .slice(0, 2)
          .map(
            (exp) => `
          <div class="contextual-link-card">
            <div>
              <span class="meta-text" style="color:var(--color-primary);font-weight:600;">RESPONSIBLE EXPERIENCE</span>
              <h4 class="display-sm" style="margin:0.35rem 0 0.5rem;">${esc(exp.title)}</h4>
              <p class="meta-text" style="margin:0;line-height:1.55;">${esc(formatDate(exp.date))} · ${esc(exp.duration)} · Max ${exp.maxCapacity} guests</p>
            </div>
            <a href="${buildHref(`/experiences/${exp.categorySlug}/${exp.slug}`)}" data-link data-route="/experiences/${esc(
              exp.categorySlug
            )}/${esc(exp.slug)}" class="text-link">Explore Experience &rarr;</a>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  </section>
  `;
}

function bindSpeciesProfileEvents(slug, rerender) {
  document.querySelectorAll(".js-calendar-month").forEach((btn) => {
    btn.addEventListener("click", () => {
      profileSelectedMonth = Number(btn.dataset.monthIndex);
      rerender();
    });
  });
}

  __exp.renderSpeciesProfilePage = renderSpeciesProfilePage;
  __exp.bindSpeciesProfileEvents = bindSpeciesProfileEvents;

  };

  __mods["src/pages/WildlifeWatchPage.js"] = function (__exp, __req) {
/* ==========================================================================
   PAGE 03 — WILDLIFE WATCH (/wildlife-watch & /wildlife-watch/sighting/:id)
   Implements all 5 required sections:
   01 — Introduction (WILDLIFE WATCH)
   02 — Explore Sightings (THE SIGHTING EXPLORER — Option C Side-by-Side Map + Feed)
   03 — Species Activity (WHEN TO WATCH — Synced 12-Month Calendar)
   04 — Community Reports (RECENT SIGHTINGS — Verified / Pending / Historical + Submission)
   05 — Observation Guidelines (WATCH RESPONSIBLY — General + Species-Specific)
   ========================================================================== */

const { ISLAND_REGIONS, HABITAT_LIST, ACCESS_STATUS_META, getIslandById } = __req("src/data/islands.js");
const { getOrganisationById } = __req("src/data/organisations.js");
const { getAllSpecies, getIslandStatus, getState, permissions, submitSighting } = __req("src/services/store.js");
const { buildHref } = __req("src/services/router.js");
const { renderSeasonalCalendar } = __req("src/components/SeasonalCalendar.js");
const { esc, formatDate, renderPhoto, showToast } = __req("src/utils/helpers.js");

const watchState = {
  speciesId: "",
  islandId: "",
  habitat: "",
  recordTab: "ALL", // ALL | VERIFIED | PENDING_REVIEW | HISTORICAL
  sortOrder: "NEWEST",
  mapGroup: "ALL",
  selectedSightingId: "",
  calendarSpeciesId: "indo-pacific-bottlenose-dolphin",
  calendarMonth: 11,
  uploadedPhotoDataUrl: null,
};

function initWildlifeWatchFromParams(params) {
  const allSpecies = getAllSpecies();
  if (params.has("species")) {
    const raw = params.get("species");
    const matched = allSpecies.find((s) => s.slug === raw || s.id === raw);
    if (matched) {
      watchState.speciesId = matched.id;
      watchState.calendarSpeciesId = matched.id;
    }
  }
  if (params.has("island")) {
    watchState.islandId = params.get("island") || "";
  }
  if (params.has("habitat")) {
    watchState.habitat = params.get("habitat") || "";
  }
}

function getFilteredSightings() {
  const { sightings } = getState();
  return sightings
    .filter((s) => {
      if (s.verificationStatus === "REJECTED" || s.verificationStatus === "FLAGGED") return false;
      if (watchState.speciesId && s.speciesId !== watchState.speciesId) return false;
      if (watchState.islandId && s.islandId !== watchState.islandId) return false;
      if (watchState.habitat && s.habitat !== watchState.habitat) return false;
      if (watchState.recordTab === "VERIFIED") {
        return s.verificationStatus === "VERIFIED" && s.recency !== "HISTORICAL";
      }
      if (watchState.recordTab === "PENDING_REVIEW") {
        return s.verificationStatus === "PENDING_REVIEW";
      }
      if (watchState.recordTab === "HISTORICAL") {
        return s.verificationStatus === "VERIFIED" && s.recency === "HISTORICAL";
      }
      return true;
    })
    .sort((a, b) => {
      if (watchState.recordTab === "ALL") {
        const rank = (r) =>
          r.verificationStatus === "VERIFIED" && r.recency !== "HISTORICAL"
            ? 0
            : r.verificationStatus === "PENDING_REVIEW"
            ? 1
            : 2;
        const diff = rank(a) - rank(b);
        if (diff !== 0) return diff;
      }
      const da = new Date(a.observedDate).getTime() || 0;
      const db = new Date(b.observedDate).getTime() || 0;
      return watchState.sortOrder === "NEWEST" ? db - da : da - db;
    });
}

function renderStatusBadge(s) {
  if (s.verificationStatus === "PENDING_REVIEW") {
    return `<span class="tag tag--muted">Pending Review</span>`;
  }
  if (s.recency === "HISTORICAL") {
    return `<span class="tag tag--dark">Historical · Verified</span>`;
  }
  return `<span class="tag tag--solid">Verified</span>`;
}

function renderWildlifeWatchPage() {
  const state = getState();
  const perms = permissions();
  const allSpecies = getAllSpecies();
  const filteredSightings = getFilteredSightings();
  const selectedSpecies = watchState.speciesId
    ? allSpecies.find((s) => s.id === watchState.speciesId)
    : null;
  const calendarSpecies =
    selectedSpecies ||
    allSpecies.find((s) => s.id === watchState.calendarSpeciesId) ||
    allSpecies[0];
  const selectedIslandObj = watchState.islandId ? getIslandById(watchState.islandId) : null;
  const selectedIslandAccess = selectedIslandObj ? getIslandStatus(selectedIslandObj.id) : null;

  // Active conservation closures & restrictions across islands
  const activeClosures = ISLAND_REGIONS.filter((r) => {
    const st = getIslandStatus(r.id).status;
    return st === "TEMPORARILY_CLOSED" || st === "PERMANENTLY_UNAVAILABLE";
  });

  const verifiedCount = state.sightings.filter(
    (s) => s.verificationStatus === "VERIFIED" && s.recency !== "HISTORICAL"
  ).length;
  const pendingCount = state.sightings.filter((s) => s.verificationStatus === "PENDING_REVIEW").length;
  const historicalCount = state.sightings.filter(
    (s) => s.verificationStatus === "VERIFIED" && s.recency === "HISTORICAL"
  ).length;

  return `
  <!-- SECTION 01: INTRODUCTION — WILDLIFE WATCH -->
  <section class="hero hero--subpage">
    <div class="hero__media">
      ${renderPhoto("wildlifeWatchHero", { className: "hero__img", priority: true, overrides: state.mediaOverrides })}
    </div>
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <span class="eyebrow eyebrow--white">01 · Responsible Observation Platform</span>
      <h1 class="display-xl" style="margin-top:0.85rem;">WILDLIFE WATCH</h1>
      <p class="hero__lead">
        Observing wild animals is a privilege, not a performance. Explore verified, generalised sightings across the Andaman &amp; Nicobar Islands, understand seasonal patterns, and respect conservation closures before you travel.
      </p>
      <div class="hero__actions">
        <a href="#sighting-explorer" class="btn btn--primary">Open Sighting Explorer</a>
        <a href="#submit-sighting-section" class="btn btn--outline-white">Submit an Observation</a>
        <a href="#watch-responsibly" class="btn btn--outline-white">Observation Guidelines</a>
      </div>
    </div>
  </section>

  <!-- CONSERVATION-FIRST CLOSURE OVERRIDE BANNER -->
  <section class="section--tight" style="background:var(--color-ink);color:var(--color-white);padding-block:1.5rem;">
    <div class="container" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;">
      <div>
        <span class="meta-text" style="color:var(--color-primary);font-weight:700;text-transform:uppercase;">
          Conservation-First Access Override Active
        </span>
        <p style="margin:0.35rem 0 0;font-size:0.94rem;color:rgba(255,255,255,0.88);">
          <strong>${activeClosures.length} island zones</strong> currently have active wildlife closures or permanent sanctuary protection (${activeClosures
    .map((c) => esc(c.name))
    .join(", ")}). Closures override all viewing recommendations.
        </p>
      </div>
      ${
        selectedSpecies
          ? `
        <div style="display:flex;align-items:center;gap:0.75rem;">
          <span class="tag tag--solid">Filtered Species: ${esc(selectedSpecies.commonName)}</span>
          <a href="${buildHref(`/discover-wildlife/${selectedSpecies.slug}`)}" data-link data-route="/discover-wildlife/${esc(
              selectedSpecies.slug
            )}" class="btn btn--outline-white btn--sm">Learn About ${esc(selectedSpecies.commonName)}</a>
          <button type="button" class="btn btn--white btn--sm js-clear-watch-species">Clear</button>
        </div>
      `
          : ""
      }
    </div>
  </section>

  <!-- SECTION 02: THE SIGHTING EXPLORER -->
  <section class="section" id="sighting-explorer">
    <div class="container">
      <div class="section-header" style="margin-bottom:1.75rem;">
        <div class="section-header__copy">
          <span class="eyebrow">02 · Explore Sightings</span>
          <h2 class="display-lg" style="margin-top:0.6rem;">THE SIGHTING EXPLORER</h2>
          <p class="lead" style="margin:0.75rem 0 0;">
            Filter verified observations by species, generalised island zone, or habitat. Exact coordinates of sensitive species and nesting areas are never published.
          </p>
        </div>
      </div>

      <!-- Explorer Filters -->
      <div class="filter-panel" style="margin-bottom:1.75rem;">
        <div class="filter-grid">
          <div class="filter-field">
            <label class="field-label" for="watch-species-select">Filter by Species</label>
            <select id="watch-species-select" class="select js-watch-filter" data-key="speciesId">
              <option value="">All Species</option>
              ${allSpecies
                .map(
                  (sp) =>
                    `<option value="${esc(sp.id)}" ${watchState.speciesId === sp.id ? "selected" : ""}>${esc(
                      sp.commonName
                    )} (${esc(sp.scientificName)})</option>`
                )
                .join("")}
            </select>
          </div>
          <div class="filter-field">
            <label class="field-label" for="watch-island-select">Island / General Zone</label>
            <select id="watch-island-select" class="select js-watch-filter" data-key="islandId">
              <option value="">All Island Zones</option>
              ${ISLAND_REGIONS.map(
                (r) =>
                  `<option value="${esc(r.id)}" ${watchState.islandId === r.id ? "selected" : ""}>${esc(r.name)}</option>`
              ).join("")}
            </select>
          </div>
          <div class="filter-field">
            <label class="field-label" for="watch-habitat-select">Habitat</label>
            <select id="watch-habitat-select" class="select js-watch-filter" data-key="habitat">
              <option value="">All Habitats</option>
              ${HABITAT_LIST.map(
                (h) => `<option value="${esc(h)}" ${watchState.habitat === h ? "selected" : ""}>${esc(h)}</option>`
              ).join("")}
            </select>
          </div>
          <div class="filter-field">
            <label class="field-label" for="watch-sort-select">Sort Observations</label>
            <select id="watch-sort-select" class="select js-watch-filter" data-key="sortOrder">
              <option value="NEWEST" ${watchState.sortOrder === "NEWEST" ? "selected" : ""}>Newest First</option>
              <option value="OLDEST" ${watchState.sortOrder === "OLDEST" ? "selected" : ""}>Oldest First</option>
            </select>
          </div>
        </div>

        <div class="active-filters-bar">
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
            <button type="button" class="map-tab js-watch-tab ${watchState.recordTab === "ALL" ? "map-tab--active" : ""}" data-tab="ALL">All Records (${filteredSightings.length})</button>
            <button type="button" class="map-tab js-watch-tab ${watchState.recordTab === "VERIFIED" ? "map-tab--active" : ""}" data-tab="VERIFIED">Verified Recent (${verifiedCount})</button>
            <button type="button" class="map-tab js-watch-tab ${watchState.recordTab === "PENDING_REVIEW" ? "map-tab--active" : ""}" data-tab="PENDING_REVIEW">Pending Review (${pendingCount})</button>
            <button type="button" class="map-tab js-watch-tab ${watchState.recordTab === "HISTORICAL" ? "map-tab--active" : ""}" data-tab="HISTORICAL">Historical (${historicalCount})</button>
          </div>
          ${
            watchState.speciesId || watchState.islandId || watchState.habitat || watchState.recordTab !== "ALL"
              ? `<button type="button" class="btn btn--subtle btn--sm js-watch-clear-all">Clear All Filters</button>`
              : ""
          }
        </div>
      </div>

      ${
        selectedSpecies && selectedSpecies.observationAvailability.includes("No approved")
          ? `
        <div class="notice-box notice-box--restricted" style="margin-bottom:1.75rem;">
          <strong>NO APPROVED PUBLIC VIEWING OPPORTUNITY — ${esc(selectedSpecies.commonName.toUpperCase())}</strong>
          <p style="margin:0.4rem 0 0;font-size:0.95rem;">
            This species inhabits strictly protected habitats (${selectedSpecies.islands
              .map((id) => esc(getIslandById(id)?.name || id))
              .join(", ")}) that are closed to public wildlife tourism. Historical records below are shared strictly for conservation awareness.
          </p>
        </div>
      `
          : ""
      }

      ${
        selectedIslandObj
          ? `
        <div class="notice-box ${selectedIslandAccess.status !== "OPEN" ? "notice-box--restricted" : ""}" style="margin-bottom:1.75rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
            <strong>${esc(selectedIslandObj.name)} (${esc(selectedIslandObj.group)})</strong>
            <span class="tag ${selectedIslandAccess.status === "OPEN" ? "tag--solid" : "tag--restricted"}">${esc(ACCESS_STATUS_META[selectedIslandAccess.status]?.label || "")}</span>
          </div>
          <p class="meta-text" style="margin:0.5rem 0 0;color:var(--color-ink);line-height:1.6;">${esc(selectedIslandAccess.note)}</p>
        </div>
      `
          : ""
      }

      <!-- Photographic Sightings Feed -->
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <span class="meta-text" style="font-weight:700;color:var(--color-ink);">
            ${filteredSightings.length} OBSERVATION RECORD${filteredSightings.length === 1 ? "" : "S"} (DEMO DATASET)
          </span>
          <a href="#submit-sighting-section" class="text-link">+ Submit Sighting</a>
        </div>

        ${
          filteredSightings.length > 0
            ? `
          <div class="sightings-feed">
            ${filteredSightings
              .map(
                (s) => `
                <article class="sighting-card" data-sighting-id="${esc(s.id)}">
                  <div class="sighting-card__img-wrap">
                    ${renderPhoto(s.mediaKey, {
                      className: "sighting-card__img",
                      overrides: state.mediaOverrides,
                      customSrc: s.uploadedImageDataUrl,
                    })}
                  </div>
                  <div class="sighting-card__body">
                    <div>
                      <div style="display:flex;flex-wrap:wrap;gap:0.4rem;align-items:center;margin-bottom:0.45rem;">
                        ${renderStatusBadge(s)}
                        ${s.isDemo ? '<span class="tag tag--demo">Demo Data</span>' : ""}
                        <span class="meta-text">${esc(formatDate(s.observedDate))} · ${esc(s.approximateTime)}</span>
                      </div>
                      <h3 class="display-sm" style="margin:0.2rem 0;">${esc(s.speciesName)}</h3>
                      <div class="scientific-name">${esc(s.scientificName)}</div>
                      <p class="meta-text" style="margin:0.55rem 0 0.35rem;"><strong>Generalised Area:</strong> ${esc(s.generalisedLocation)}</p>
                      <p style="margin:0;font-size:0.92rem;color:var(--color-ink-muted);">${esc(s.notes)}</p>
                    </div>

                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.6rem;padding-top:0.65rem;border-top:1px solid var(--color-secondary-hairline);">
                      <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
                        <a href="${buildHref(`/wildlife-watch/sighting/${s.id}`)}" data-link data-route="/wildlife-watch/sighting/${esc(
                  s.id
                )}" class="btn btn--outline btn--sm">Details</a>
                      </div>
                      ${
                        s.speciesId !== "unknown"
                          ? `<a href="${buildHref(`/discover-wildlife/${s.speciesId}`)}" data-link data-route="/discover-wildlife/${esc(
                              s.speciesId
                            )}" class="text-link">Learn About ${esc(s.speciesName.split(" ")[0])} &rarr;</a>`
                          : `<span class="meta-text">Awaiting species ID</span>`
                      }
                    </div>
                  </div>
                </article>
              `
              )
              .join("")}
          </div>
        `
            : `
          <div class="notice-box" style="padding:2rem;">
            <h3 class="display-sm">No Observations Match This Filter</h3>
            <p style="margin:0.6rem 0 1.2rem;color:var(--color-ink-muted);">
              No publicly displayable sightings are logged for this exact combination. Remember that wild animals are naturally elusive and many protected zones restrict public visitation.
            </p>
            <button type="button" class="btn btn--primary btn--sm js-watch-clear-all">Show All Records</button>
          </div>
        `
        }
      </div>
    </div>
  </section>

  <!-- SECTION 03: SPECIES ACTIVITY — WHEN TO WATCH (SYNCED 12-MONTH CALENDAR) -->
  <section class="section section--subtle" id="when-to-watch">
    <div class="container">
      <div class="section-header" style="margin-bottom:1.5rem;">
        <div class="section-header__copy">
          <span class="eyebrow">03 · Species Activity</span>
          <h2 class="display-lg" style="margin-top:0.6rem;">WHEN TO WATCH</h2>
          <p class="lead" style="margin:0.75rem 0 0;">
            Explore verified seasonal presence, nesting cycles, and migration rhythms—drawn directly from the shared Discover Wildlife species database. Advisory only: wildlife never operates on public timetables.
          </p>
        </div>
        <div style="min-width:260px;">
          <label class="field-label" for="calendar-species-picker">Select Species Calendar</label>
          <select id="calendar-species-picker" class="select">
            ${allSpecies
              .map(
                (sp) =>
                  `<option value="${esc(sp.id)}" ${calendarSpecies.id === sp.id ? "selected" : ""}>${esc(
                    sp.commonName
                  )}</option>`
              )
              .join("")}
          </select>
        </div>
      </div>

      ${renderSeasonalCalendar(calendarSpecies, {
        selectedMonth: watchState.calendarMonth,
        verifiedSightings: state.sightings,
        containerId: "watch-seasonal-calendar",
      })}

      <div style="margin-top:1.25rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
        <a href="${buildHref(`/discover-wildlife/${calendarSpecies.slug}`)}" data-link data-route="/discover-wildlife/${esc(
    calendarSpecies.slug
  )}" class="btn btn--outline btn--sm">Learn About the ${esc(calendarSpecies.commonName)} &rarr;</a>
        <a href="${buildHref("/contribute")}" data-link data-route="/contribute" class="text-link">Support Organisations Protecting Marine &amp; Forest Wildlife &rarr;</a>
      </div>
    </div>
  </section>

  <!-- SECTION 04: COMMUNITY SIGHTING SUBMISSION SYSTEM -->
  <section class="section" id="submit-sighting-section">
    <div class="container">
      <div class="editorial-split">
        <div>
          <span class="eyebrow">04 · Community Reports &amp; Moderation</span>
          <h2 class="display-lg" style="margin-top:0.6rem;">SUBMIT A WILDLIFE SIGHTING</h2>
          <div class="divider-blue"></div>
          <p class="lead" style="margin:0 0 1.25rem;">
            Observed wildlife responsibly during your visit? Contribute your observation to the conservation review queue.
          </p>
          <div class="notice-box notice-box--restricted" style="margin-bottom:1.25rem;">
            <div class="field-label" style="color:var(--color-ink);">Mandatory Wildlife Protection Rules</div>
            <ul style="margin:0.5rem 0 0;padding-left:1.15rem;font-size:0.93rem;display:flex;flex-direction:column;gap:0.45rem;">
              <li><strong>Never approach wildlife</strong> to obtain a clearer photograph.</li>
              <li><strong>Exact locations are automatically generalised</strong> before any public display.</li>
              <li><strong>Never submit exact nesting or breeding beach coordinates</strong> for public viewing.</li>
              <li>Every community report enters <strong>PENDING REVIEW</strong> until verified by an authorised moderator or conservation partner.</li>
            </ul>
          </div>
          ${
            !perms.canSubmitSighting
              ? `
            <div class="notice-box">
              <p style="margin:0 0 0.85rem;"><strong>Sign-in Required:</strong> You are currently browsing as a Guest Visitor. Switch to or register a Participant Account to submit sightings.</p>
              <a href="${buildHref("/account")}" data-link data-route="/account" class="btn btn--primary btn--sm">Sign In / Switch Demo Role &rarr;</a>
            </div>
          `
              : `<p class="meta-text">Signed in as <strong>${esc(state.currentUser.name)}</strong> (${esc(perms.role.replace("_", " "))}).</p>`
          }
        </div>

        <form class="wizard-shell" id="sighting-submission-form" novalidate>
          <h3 class="display-sm" style="margin-bottom:1.25rem;">Observation Report Form</h3>
          <div class="form-grid-2">
            <div>
              <label class="field-label" for="sub-species">Species Identification *</label>
              <select id="sub-species" class="select" required>
                <option value="unknown">I am unsure / Unidentified species</option>
                ${allSpecies
                  .map(
                    (sp) =>
                      `<option value="${esc(sp.id)}" ${watchState.speciesId === sp.id ? "selected" : ""}>${esc(
                        sp.commonName
                      )} (${esc(sp.scientificName)})</option>`
                  )
                  .join("")}
              </select>
            </div>
            <div>
              <label class="field-label" for="sub-island">Island / Generalised Region *</label>
              <select id="sub-island" class="select" required>
                <option value="">Select general island region...</option>
                ${ISLAND_REGIONS.map((r) => `<option value="${esc(r.id)}">${esc(r.name)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="field-label" for="sub-date">Observation Date *</label>
              <input type="date" id="sub-date" class="input" value="2026-11-20" required />
            </div>
            <div>
              <label class="field-label" for="sub-time">Approximate Time</label>
              <input type="text" id="sub-time" class="input" placeholder="e.g. Early morning (~07:30 AM)" />
            </div>
            <div>
              <label class="field-label" for="sub-habitat">Habitat Type *</label>
              <select id="sub-habitat" class="select" required>
                ${HABITAT_LIST.map((h) => `<option value="${esc(h)}">${esc(h)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="field-label" for="sub-photo">Upload Photograph (Optional — Reviewed Before Display)</label>
              <input type="file" id="sub-photo" class="input" accept="image/*" style="padding:0.5rem;" />
            </div>
          </div>

          <div style="margin-top:1.15rem;">
            <label class="field-label" for="sub-notes">Observation Notes (Behaviour, Distance Kept, Context) *</label>
            <textarea id="sub-notes" class="textarea" required placeholder="Describe natural behaviour observed from a safe distance. Do not include exact nesting/breeding beach names or GPS pins."></textarea>
          </div>

          <div style="margin-top:1.15rem;">
            <label class="checkbox-row">
              <input type="checkbox" id="sub-pledge" required />
              <span>I confirm this observation followed responsible wildlife observation guidelines—I did not approach, feed, chase, use flash photography on, or disturb the animal, and I have not entered sensitive nesting coordinates.</span>
            </label>
          </div>

          <div id="sighting-form-feedback"></div>

          <div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;gap:0.85rem;align-items:center;">
            <button type="submit" class="btn btn--primary" ${!perms.canSubmitSighting ? "disabled" : ""}>
              Submit for Conservation Review
            </button>
            <span class="meta-text">Status on submit: PENDING REVIEW</span>
          </div>
        </form>
      </div>
    </div>
  </section>

  <!-- SECTION 05: WATCH RESPONSIBLY — GENERAL & SPECIES-SPECIFIC GUIDELINES -->
  <section class="section section--subtle" id="watch-responsibly">
    <div class="container">
      <div class="section-header">
        <div class="section-header__copy">
          <span class="eyebrow">05 · Observation Guidelines</span>
          <h2 class="display-lg" style="margin-top:0.6rem;">WATCH RESPONSIBLY</h2>
          <p class="lead" style="margin:0.75rem 0 0;">
            Every visitor shares responsibility for ensuring wildlife remains wild, calm, and undisturbed across these islands.
          </p>
        </div>
      </div>

      ${
        selectedSpecies
          ? `
        <div class="wizard-shell" style="margin-bottom:2rem;border-left:4px solid var(--color-primary);">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1rem;">
            <div>
              <span class="eyebrow">Species-Specific Viewing Guidance</span>
              <h3 class="display-md" style="margin-top:0.4rem;">${esc(selectedSpecies.commonName)}</h3>
            </div>
            <span class="tag ${
              selectedSpecies.observationAvailability.includes("No approved") ||
              selectedSpecies.observationAvailability.includes("Restricted")
                ? "tag--restricted"
                : "tag--solid"
            }">${esc(selectedSpecies.observationAvailability)}</span>
          </div>
          <ul style="padding-left:1.2rem;margin:0 0 1.25rem;display:grid;gap:0.6rem;">
            ${selectedSpecies.observationGuidelines.map((g) => `<li>${esc(g)}</li>`).join("")}
          </ul>
          <a href="${buildHref(`/discover-wildlife/${selectedSpecies.slug}`)}" data-link data-route="/discover-wildlife/${esc(
              selectedSpecies.slug
            )}" class="btn btn--outline btn--sm">Open Full ${esc(selectedSpecies.commonName)} Profile &rarr;</a>
        </div>
      `
          : ""
      }

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.25rem;">
        ${[
          ["01 · Maintain Safe Distances", "Use binoculars and telephoto lenses. If an animal turns away, freezes, or alters its movement, you are too close."],
          ["02 · Never Feed or Touch Wildlife", "Human food harms island animals and creates dangerous dependence. Never handle turtles, hatchlings, geckos, or reef life."],
          ["03 · Zero Flash & Minimal Noise", "Avoid camera flash, bright torches on nesting shores, drone harassment, and recorded bird-call playback."],
          ["04 · Respect Restricted Habitats", "Never enter tribal reserves, Narcondam Sanctuary, mangrove creek waters, or seasonally closed nesting zones."],
          ["05 · Leave Zero Trace", "Carry reusable bottles and pack out all litter. Never collect coral fragments, shells, or forest flora."],
          ["06 · Follow Authorised Guides", "Accept immediately when conservation personnel or local guides cancel or cut short an observation for animal welfare."],
        ]
          .map(
            ([title, desc]) => `
          <div style="background:var(--color-white);border:1px solid var(--color-secondary-hairline);padding:1.5rem;">
            <h4 class="display-sm" style="color:var(--color-primary);margin-bottom:0.6rem;">${esc(title)}</h4>
            <p style="margin:0;font-size:0.95rem;color:var(--color-ink-muted);">${esc(desc)}</p>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  </section>
  `;
}

function bindWildlifeWatchEvents(rerender) {
  document.querySelectorAll(".js-watch-filter").forEach((sel) => {
    sel.addEventListener("change", () => {
      watchState[sel.dataset.key] = sel.value;
      if (sel.dataset.key === "speciesId" && sel.value) {
        watchState.calendarSpeciesId = sel.value;
      }
      rerender();
    });
  });

  document.querySelectorAll(".js-watch-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      watchState.recordTab = btn.dataset.tab;
      rerender();
    });
  });

  document.querySelectorAll(".js-watch-clear-all").forEach((btn) => {
    btn.addEventListener("click", () => {
      watchState.speciesId = "";
      watchState.islandId = "";
      watchState.habitat = "";
      watchState.recordTab = "ALL";
      watchState.selectedSightingId = "";
      watchState.mapGroup = "ALL";
      rerender();
    });
  });

  document.querySelectorAll(".js-clear-watch-species").forEach((btn) => {
    btn.addEventListener("click", () => {
      watchState.speciesId = "";
      rerender();
    });
  });

  document.querySelectorAll(".js-map-island").forEach((el) => {
    const activate = () => {
      const id = el.dataset.islandId;
      watchState.islandId = watchState.islandId === id ? "" : id;
      rerender();
    };
    el.addEventListener("click", activate);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  document.querySelectorAll(".js-map-group").forEach((btn) => {
    btn.addEventListener("click", () => {
      watchState.mapGroup = btn.dataset.group;
      rerender();
    });
  });

  document.querySelectorAll(".js-map-habitat").forEach((btn) => {
    btn.addEventListener("click", () => {
      watchState.habitat = btn.dataset.habitat;
      rerender();
    });
  });

  document.querySelectorAll(".js-map-reset").forEach((btn) => {
    btn.addEventListener("click", () => {
      watchState.islandId = "";
      watchState.habitat = "";
      watchState.selectedSightingId = "";
      watchState.mapGroup = "ALL";
      rerender();
    });
  });

  document.querySelectorAll(".js-highlight-sighting").forEach((btn) => {
    btn.addEventListener("click", () => {
      watchState.selectedSightingId = btn.dataset.sightingId;
      watchState.islandId = btn.dataset.islandId;
      rerender();
      document.getElementById("sighting-explorer")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const calPicker = document.getElementById("calendar-species-picker");
  if (calPicker) {
    calPicker.addEventListener("change", () => {
      watchState.calendarSpeciesId = calPicker.value;
      rerender();
    });
  }

  document.querySelectorAll(".js-calendar-month").forEach((btn) => {
    btn.addEventListener("click", () => {
      watchState.calendarMonth = Number(btn.dataset.monthIndex);
      rerender();
    });
  });

  const photoInput = document.getElementById("sub-photo");
  if (photoInput) {
    photoInput.addEventListener("change", () => {
      const file = photoInput.files?.[0];
      if (!file) {
        watchState.uploadedPhotoDataUrl = null;
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        watchState.uploadedPhotoDataUrl = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  const form = document.getElementById("sighting-submission-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const feedback = document.getElementById("sighting-form-feedback");
      const speciesId = document.getElementById("sub-species").value;
      const islandId = document.getElementById("sub-island").value;
      const observedDate = document.getElementById("sub-date").value;
      const approximateTime = document.getElementById("sub-time").value;
      const habitat = document.getElementById("sub-habitat").value;
      const notes = document.getElementById("sub-notes").value.trim();
      const pledge = document.getElementById("sub-pledge").checked;

      if (!islandId || !observedDate || !notes) {
        feedback.innerHTML = `<div class="form-error">Please select a generalised island region, observation date, and provide observation notes.</div>`;
        return;
      }
      if (!pledge) {
        feedback.innerHTML = `<div class="form-error">You must agree to the responsible wildlife observation guidelines before submitting.</div>`;
        return;
      }

      const sp = getAllSpecies().find((s) => s.id === speciesId);
      try {
        const created = submitSighting({
          speciesId: sp ? sp.id : "unknown",
          speciesName: sp ? sp.commonName : "Unidentified Species (Awaiting Expert ID)",
          scientificName: sp ? sp.scientificName : "Pending moderation review",
          mediaKey: sp ? sp.mediaKey : "homepageHero",
          uploadedImageDataUrl: watchState.uploadedPhotoDataUrl,
          observedDate,
          approximateTime,
          islandId,
          habitat,
          notes,
        });
        watchState.uploadedPhotoDataUrl = null;
        watchState.recordTab = "PENDING_REVIEW";
        showToast(`Sighting ${created.id} submitted to moderation queue (PENDING REVIEW).`);
        rerender();
      } catch (err) {
        feedback.innerHTML = `<div class="form-error">${esc(err.message)}</div>`;
      }
    });
  }
}

/* ==========================================================================
   DEDICATED SIGHTING DETAIL PAGE (/wildlife-watch/sighting/:id)
   ========================================================================== */

function renderSightingDetailPage(id) {
  const state = getState();
  const sighting = state.sightings.find((s) => s.id === id);

  if (!sighting) {
    return `
    <section class="section" style="padding-top:8rem;">
      <div class="container">
        <span class="eyebrow">Observation Record Not Found</span>
        <h1 class="display-lg" style="margin-top:0.6rem;">Sighting Not Available</h1>
        <a href="${buildHref("/wildlife-watch")}" data-link data-route="/wildlife-watch" class="btn btn--primary" style="margin-top:1.5rem;">Back to Wildlife Watch</a>
      </div>
    </section>
    `;
  }

  const sp = getAllSpecies().find((s) => s.id === sighting.speciesId);
  const island = getIslandById(sighting.islandId);
  const islandAccess = island ? getIslandStatus(island.id) : null;
  const relatedOrg = sp && sp.relatedOrganisationIds?.[0] ? getOrganisationById(sp.relatedOrganisationIds[0]) : null;

  return `
  <section class="section" style="padding-top:calc(var(--nav-height) + 3rem);">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="${buildHref("/")}" data-link data-route="/">Home</a>
        <span>/</span>
        <a href="${buildHref("/wildlife-watch")}" data-link data-route="/wildlife-watch">Wildlife Watch</a>
        <span>/</span>
        <span>${esc(sighting.id)}</span>
      </nav>

      <div class="editorial-split">
        <div>
          <div class="editorial-frame editorial-frame--wide">
            ${renderPhoto(sighting.mediaKey, {
              overrides: state.mediaOverrides,
              customSrc: sighting.uploadedImageDataUrl,
            })}
          </div>
          <div class="photo-caption">
            <span>Observation ID: ${esc(sighting.id)}</span>
            <span>${esc(sighting.sourceReference)}</span>
          </div>
        </div>

        <div>
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:0.85rem;">
            ${renderStatusBadge(sighting)}
            ${sighting.isDemo ? '<span class="tag tag--demo">Prototype Demonstration Record</span>' : ""}
          </div>
          <h1 class="display-lg">${esc(sighting.speciesName)}</h1>
          <div class="scientific-name" style="font-size:1.05rem;margin-top:0.35rem;">${esc(sighting.scientificName)}</div>
          <div class="divider-blue"></div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
            <div>
              <div class="field-label">Date Observed</div>
              <strong>${esc(formatDate(sighting.observedDate))}</strong>
            </div>
            <div>
              <div class="field-label">Approximate Time</div>
              <strong>${esc(sighting.approximateTime)}</strong>
            </div>
            <div>
              <div class="field-label">Generalised Region</div>
              <strong>${esc(sighting.generalisedLocation)}</strong>
            </div>
            <div>
              <div class="field-label">Habitat</div>
              <strong>${esc(sighting.habitat)}</strong>
            </div>
          </div>

          <div class="field-label">Observation Notes</div>
          <p style="margin:0.35rem 0 1.25rem;font-size:1.02rem;">${esc(sighting.notes)}</p>

          <div class="notice-box ${islandAccess && islandAccess.status !== "OPEN" ? "notice-box--restricted" : ""}" style="margin-bottom:1.5rem;">
            <div class="field-label" style="color:var(--color-ink);">Observer &amp; Moderation Safeguard</div>
            <p class="meta-text" style="margin:0;color:var(--color-ink);line-height:1.6;">
              <strong>Attributed to:</strong> ${esc(sighting.observer)} (${esc(sighting.submissionSource)})<br/>
              <strong>Review Note:</strong> ${esc(sighting.reviewerNotes)}<br/>
              <strong>Area Status:</strong> ${esc(islandAccess ? ACCESS_STATUS_META[islandAccess.status]?.label : "Generalised Zone")}
            </p>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.85rem;">
            ${
              sp
                ? `<a href="${buildHref(`/discover-wildlife/${sp.slug}`)}" data-link data-route="/discover-wildlife/${esc(
                    sp.slug
                  )}" class="btn btn--primary">Learn About the ${esc(sp.commonName)}</a>`
                : ""
            }
            <a href="${buildHref(`/wildlife-watch?species=${sighting.speciesId}`)}" data-link data-route="/wildlife-watch?species=${esc(
    sighting.speciesId
  )}" class="btn btn--outline">View All Related Sightings</a>
            ${
              relatedOrg
                ? `<a href="${buildHref(`/contribute/${relatedOrg.slug}`)}" data-link data-route="/contribute/${esc(
                    relatedOrg.slug
                  )}" class="btn btn--subtle">Support ${esc(relatedOrg.shortName)}</a>`
                : ""
            }
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}

  __exp.initWildlifeWatchFromParams = initWildlifeWatchFromParams;
  __exp.renderWildlifeWatchPage = renderWildlifeWatchPage;
  __exp.bindWildlifeWatchEvents = bindWildlifeWatchEvents;
  __exp.renderSightingDetailPage = renderSightingDetailPage;

  };

  __mods["src/services/router.js"] = function (__exp, __req) {
/* ==========================================================================
   MULTI-PAGE HISTORY API ROUTER (with file:// fallback)
   Supports direct route loads, browser refresh, query params (?species=...),
   and contextual cross-page navigation.
   ========================================================================== */

const useHashRouting =
  window.location.protocol === "file:" ||
  window.location.hostname.endsWith(".github.io") ||
  window.location.pathname.endsWith(".html");

let onRouteChangeCallback = null;

function getCurrentLocation() {
  if (useHashRouting) {
    const raw = window.location.hash.replace(/^#/, "") || "/";
    const [pathname, search = ""] = raw.split("?");
    return {
      pathname: normalizePath(pathname),
      search: search ? `?${search}` : "",
      params: new URLSearchParams(search),
    };
  }
  return {
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
    params: new URLSearchParams(window.location.search),
  };
}

function normalizePath(path) {
  if (!path || path === "/index.html") return "/";
  let cleaned = path.replace(/\/index\.html$/, "").replace(/\/+$/, "");
  if (!cleaned.startsWith("/")) cleaned = "/" + cleaned;
  return cleaned || "/";
}

function buildHref(path) {
  if (!path) return useHashRouting ? "#/" : "/";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("mailto:")) {
    return path;
  }
  return useHashRouting ? `#${path}` : path;
}

function navigate(path, { replace = false } = {}) {
  if (useHashRouting) {
    if (replace) {
      window.location.replace(`#${path}`);
    } else {
      window.location.hash = path;
    }
    return;
  }
  if (replace) {
    window.history.replaceState({}, "", path);
  } else {
    window.history.pushState({}, "", path);
  }
  window.scrollTo({ top: 0, behavior: "instant" });
  if (onRouteChangeCallback) {
    onRouteChangeCallback(getCurrentLocation());
  }
}

function initRouter(callback) {
  onRouteChangeCallback = callback;

  window.addEventListener("popstate", () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    callback(getCurrentLocation());
  });

  if (useHashRouting) {
    window.addEventListener("hashchange", () => {
      window.scrollTo({ top: 0, behavior: "instant" });
      callback(getCurrentLocation());
    });
  }

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest("a[data-link]");
    if (!anchor) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const href = anchor.getAttribute("data-route") || anchor.getAttribute("href");
    if (!href || href.startsWith("http://") || href.startsWith("https://")) return;
    event.preventDefault();
    const cleaned = href.startsWith("#") ? href.slice(1) : href;
    navigate(cleaned);
  });

  callback(getCurrentLocation());
}

  __exp.getCurrentLocation = getCurrentLocation;
  __exp.normalizePath = normalizePath;
  __exp.buildHref = buildHref;
  __exp.navigate = navigate;
  __exp.initRouter = initRouter;

  };

  __mods["src/services/store.js"] = function (__exp, __req) {
/* ==========================================================================
   CENTRAL APPLICATION STATE STORE & ROLE-BASED ACCESS CONTROL (RBAC)
   Persists live bookings, sightings, moderation decisions, island closures,
   conservation applications, notifications, and CMS edits to BOTH:
   - Local Python Backend API (/api/state -> data/db.json) when running server.py
   - Browser localStorage fallback when opened statically
   ========================================================================== */

const { ISLAND_REGIONS } = __req("src/data/islands.js");
const { INITIAL_EXPERIENCES } = __req("src/data/experiences.js");
const { INITIAL_SIGHTINGS } = __req("src/data/initialSightings.js");
const { ORGANISATIONS } = __req("src/data/organisations.js");
const { SPECIES } = __req("src/data/species.js");
const { generateId } = __req("src/utils/helpers.js");

const STORAGE_KEY = "andaman_wildlife_platform_state_v1";

const USER_ROLES = {
  visitor: {
    id: "visitor",
    label: "Visitor",
    description: "Browse wildlife, public sightings, experiences, and conservation profiles.",
  },
  participant: {
    id: "participant",
    label: "Registered Participant",
    description: "Register for experiences, submit sightings, track bookings, and apply to conservation programmes.",
  },
  guide: {
    id: "guide",
    label: "Verified Guide / Organiser",
    description: "Create/manage experiences, set ecological capacities, manage participant rosters, and submit official sightings.",
  },
  conservation_partner: {
    id: "conservation_partner",
    label: "Conservation Partner",
    description: "Moderate wildlife sightings, enforce conservation area closures, and manage conservation programmes.",
  },
  admin: {
    id: "admin",
    label: "Administrator",
    description: "Full administrative access: verify organisations, moderate sightings, manage content, media, and species.",
  },
};

function createDefaultState() {
  const islandStatuses = {};
  ISLAND_REGIONS.forEach((r) => {
    islandStatuses[r.id] = {
      status: r.accessStatus,
      note: r.accessNote,
      updatedAt: "2026-11-01",
      updatedBy: "Conservation Authority Reference",
    };
  });

  const orgVerification = {};
  ORGANISATIONS.forEach((o) => {
    orgVerification[o.id] = {
      verified: o.verified,
      note: o.verificationNote,
    };
  });

  return {
    currentUser: {
      id: "usr-demo-participant",
      name: "Kavya Menon (Demo Account)",
      email: "kavya.visitor@example.org",
      role: "participant",
      signedIn: true,
    },
    usersCount: 148,
    sightings: INITIAL_SIGHTINGS,
    experiences: INITIAL_EXPERIENCES,
    islandStatuses,
    orgVerification,
    customSpecies: [],
    mediaOverrides: {},
    cmsContent: {
      heroHeadline: "THE ISLANDS BELONG TO THEIR WILDLIFE.",
      heroSubheadline: "WE ARE SIMPLY VISITORS.",
      heroIntro:
        "Discover verified wildlife sightings, learn seasonal island rhythms, and participate in small-group, conservation-first experiences across the Andaman & Nicobar Archipelago.",
      philosophyHeading: "EXPERIENCE THE ARCHIPELAGO ON WILDLIFE'S TERMS",
      philosophyBody:
        "The Andaman and Nicobar Islands are living ecosystems shaped by millions of years of isolation. Rather than chasing wildlife or crowding nesting beaches, this platform helps visitors learn from verified naturalists, observe animals that have already appeared naturally, and support the people protecting these shores.",
      discoverIntro:
        "An extraordinary world exists beneath the surface, within the forests and along the shores of these islands. Discover the species that call the Andaman & Nicobar Islands home. Learn about their habitats, understand their behaviour and explore the ecosystems that sustain them. These islands are their home. We are simply visitors.",
    },
    conservationApplications: [
      {
        applicationId: "AN-CON-4102",
        initiativeId: "demo-sea-turtle-monitoring",
        initiativeTitle: "Sea Turtle Nesting Habitat Monitoring Programme (Demo)",
        applicantName: "Kavya Menon (Demo Account)",
        email: "kavya.visitor@example.org",
        submittedAt: "2026-11-15",
        preferredPeriod: "January 2027",
        duration: "2 weeks",
        status: "Under Review",
        isDemo: true,
      },
    ],
    notifications: [
      {
        id: "NTF-101",
        date: "2026-11-19",
        category: "Conservation Advisory",
        title: "Little Andaman Nesting Sector Protection Active",
        message:
          "Sensitive coastal sectors in Little Andaman remain temporarily closed to public visitation during sea turtle monitoring season.",
        read: false,
      },
      {
        id: "NTF-102",
        date: "2026-11-18",
        category: "Sighting Verification",
        title: "Verified Marine Sighting Logged — Ritchie's Archipelago",
        message:
          "A verified guide sighting of Indo-Pacific Bottlenose Dolphins was published in generalised coastal waters.",
        read: false,
      },
    ],
  };
}

let state = createDefaultState();
const listeners = new Set();

function notifyListeners() {
  listeners.forEach((fn) => fn(state));
}

function saveLocal() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Ignore storage quota issues
  }
}

async function syncToServer() {
  if (window.location.protocol === "file:") return;
  try {
    await fetch("/api/state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state),
    });
  } catch (e) {
    // Running without Python API backend; localStorage remains active
  }
}

function commit() {
  saveLocal();
  syncToServer();
  notifyListeners();
}

async function initStore() {
  // 1. Load localStorage first for instant hydration
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state = { ...createDefaultState(), ...parsed };
    }
  } catch (e) {
    state = createDefaultState();
  }

  // 2. Sync with Python JSON persistence backend if available
  if (window.location.protocol !== "file:") {
    try {
      const res = await fetch("/api/state");
      if (res.ok) {
        const remote = await res.json();
        if (remote && remote.sightings) {
          state = { ...createDefaultState(), ...remote };
          saveLocal();
        } else {
          syncToServer();
        }
      }
    } catch (e) {
      // Static mode — fine
    }
  }
  notifyListeners();
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getState() {
  return state;
}

function getAllSpecies() {
  return [...SPECIES, ...(state.customSpecies || [])];
}

function getIslandStatus(islandId) {
  return (
    state.islandStatuses[islandId] || {
      status: "OPEN",
      note: "",
      updatedAt: "2026-11-01",
    }
  );
}

/* ==================== RBAC PERMISSION GUARDS ==================== */

function permissions(user = state.currentUser) {
  const role = user && user.signedIn ? user.role : "visitor";
  return {
    role,
    isSignedIn: Boolean(user && user.signedIn && role !== "visitor"),
    canBookExperience: ["participant", "guide", "conservation_partner", "admin"].includes(role),
    canSubmitSighting: ["participant", "guide", "conservation_partner", "admin"].includes(role),
    canSubmitOfficialSighting: ["guide", "conservation_partner", "admin"].includes(role),
    canManageExperiences: ["guide", "admin"].includes(role),
    canViewFullParticipantLists: ["guide", "conservation_partner", "admin"].includes(role),
    canModerateSightings: ["conservation_partner", "admin"].includes(role),
    canManageClosures: ["conservation_partner", "admin"].includes(role),
    canAccessAdmin: ["guide", "conservation_partner", "admin"].includes(role),
    isFullAdmin: role === "admin",
  };
}

/* ==================== ACCOUNT & ROLE ACTIONS ==================== */

function setUserRole(role, customProfile = null) {
  if (!USER_ROLES[role]) return;
  const presets = {
    visitor: { id: "usr-visitor", name: "Guest Visitor", email: "", signedIn: false },
    participant: { id: "usr-demo-participant", name: "Kavya Menon (Demo Account)", email: "kavya.visitor@example.org", signedIn: true },
    guide: { id: "usr-demo-guide", name: "Dr. Meera Subramanian (Verified Guide)", email: "guide.demo@anet-partner.org", signedIn: true },
    conservation_partner: { id: "usr-demo-partner", name: "Andaman Conservation Partner", email: "partner.demo@conservation.org", signedIn: true },
    admin: { id: "usr-demo-admin", name: "Platform Administrator", email: "admin.demo@andamanwildlife.org", signedIn: true },
  };
  state = {
    ...state,
    currentUser: customProfile
      ? { ...customProfile, role, signedIn: role !== "visitor" }
      : { ...presets[role], role },
  };
  commit();
}

function registerOrSignIn({ name, email, role = "participant" }) {
  state = {
    ...state,
    usersCount: state.usersCount + 1,
    currentUser: {
      id: generateId("USR"),
      name: name.trim(),
      email: email.trim(),
      role,
      signedIn: true,
    },
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Account",
        title: `Welcome, ${name.trim()}`,
        message:
          "Your responsible wildlife observer account is active. You may now register for experiences and submit wildlife sightings.",
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
}

function markAllNotificationsRead() {
  state = {
    ...state,
    notifications: state.notifications.map((n) => ({ ...n, read: true })),
  };
  commit();
}

/* ==================== SIGHTINGS & MODERATION ==================== */

function submitSighting(payload) {
  const perms = permissions();
  if (!perms.canSubmitSighting) {
    throw new Error("Sign in as a registered participant to submit a wildlife sighting.");
  }

  // Automatic location generalisation safeguard
  const island = ISLAND_REGIONS.find((r) => r.id === payload.islandId);
  const safeLocation = `${island ? island.name : "Andaman & Nicobar"} — ${payload.habitat} (Automatically Generalised)`;

  const newRecord = {
    id: generateId("SGT-2026"),
    speciesId: payload.speciesId || "unknown",
    speciesName: payload.speciesName || "Unidentified Species (Awaiting Expert ID)",
    scientificName: payload.scientificName || "Pending verification",
    mediaKey: payload.mediaKey || "homepageHero",
    uploadedImageDataUrl: payload.uploadedImageDataUrl || null,
    observedDate: payload.observedDate,
    approximateTime: payload.approximateTime || "Approximate time not specified",
    islandId: payload.islandId,
    generalisedLocation: safeLocation,
    habitat: payload.habitat,
    observer: state.currentUser.name,
    observerEmail: state.currentUser.email,
    submissionSource: perms.canSubmitOfficialSighting ? "Verified Guide / Partner" : "Community Submission",
    verificationStatus: "PENDING_REVIEW", // Always enters moderation queue first!
    recency: "RECENT",
    isDemo: false,
    notes: payload.notes,
    reviewerNotes: "Submitted to conservation review queue.",
    sourceReference: "User-submitted Wildlife Watch observation",
    lastUpdated: new Date().toISOString().slice(0, 10),
  };

  state = {
    ...state,
    sightings: [newRecord, ...state.sightings],
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Sighting Submission",
        title: `Observation Received (${newRecord.id})`,
        message: `Your sighting of ${newRecord.speciesName} is marked PENDING REVIEW until verified by a conservation moderator.`,
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
  return newRecord;
}

function moderateSighting(sightingId, { status, generalisedLocation, reviewerNotes }) {
  if (!permissions().canModerateSightings) {
    throw new Error("Only Conservation Partners or Administrators can moderate sightings.");
  }
  let targetSpecies = "";
  state = {
    ...state,
    sightings: state.sightings.map((s) => {
      if (s.id !== sightingId) return s;
      targetSpecies = s.speciesName;
      return {
        ...s,
        verificationStatus: status || s.verificationStatus,
        generalisedLocation: generalisedLocation ? generalisedLocation.trim() : s.generalisedLocation,
        reviewerNotes: reviewerNotes || s.reviewerNotes,
        lastUpdated: new Date().toISOString().slice(0, 10),
      };
    }),
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Sighting Verification",
        title: `Sighting ${sightingId} updated to ${status}`,
        message: `Observation (${targetSpecies}) moderation status changed to ${status}.`,
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
}

/* ==================== CONSERVATION CLOSURES ==================== */

function updateIslandAccess(islandId, status, note) {
  if (!permissions().canManageClosures) {
    throw new Error("Only Conservation Partners or Administrators may update area restrictions.");
  }
  const island = ISLAND_REGIONS.find((i) => i.id === islandId);
  state = {
    ...state,
    islandStatuses: {
      ...state.islandStatuses,
      [islandId]: {
        status,
        note: note || (island ? island.accessNote : ""),
        updatedAt: new Date().toISOString().slice(0, 10),
        updatedBy: state.currentUser.name,
      },
    },
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Conservation Closure Update",
        title: `${island ? island.name : islandId} Access Status: ${status.replace("_", " ")}`,
        message: note || "Wildlife protection access status updated.",
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
}

/* ==================== EXPERIENCE BOOKINGS & CAPACITY ==================== */

function getExperienceCapacity(exp) {
  const confirmed = exp.initialRegistrations.filter((r) => r.status === "CONFIRMED").length;
  const waitlisted = exp.initialRegistrations.filter((r) => r.status === "WAITLISTED").length;
  const remaining = Math.max(0, exp.maxCapacity - confirmed);
  return { confirmed, waitlisted, remaining, maxCapacity: exp.maxCapacity };
}

function bookExperience(experienceId, formData) {
  if (!permissions().canBookExperience) {
    throw new Error("Please sign in as a registered participant to complete your experience registration.");
  }
  const exp = state.experiences.find((e) => e.id === experienceId);
  if (!exp) throw new Error("Experience not found.");
  if (exp.status === "CANCELLED") throw new Error("This experience has been cancelled by the conservation organiser.");

  const { remaining } = getExperienceCapacity(exp);
  const bookingStatus = remaining > 0 ? "CONFIRMED" : "WAITLISTED";
  const regId = generateId("AN-EXP");

  const registration = {
    registrationId: regId,
    name: formData.name.trim(),
    email: formData.email.trim(),
    phone: formData.phone.trim(),
    status: bookingStatus,
    registeredAt: new Date().toISOString().slice(0, 10),
    groupAssignment: bookingStatus === "CONFIRMED" ? "Assigned on Check-in" : "Waitlist Queue",
    attendance: "EXPECTED",
    publicConsent: Boolean(formData.publicConsent),
    emergencyContact: formData.emergencyContact.trim(),
    specialRequirements: formData.specialRequirements ? formData.specialRequirements.trim() : "None",
  };

  state = {
    ...state,
    experiences: state.experiences.map((e) =>
      e.id === experienceId
        ? { ...e, initialRegistrations: [...e.initialRegistrations, registration] }
        : e
    ),
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: bookingStatus === "CONFIRMED" ? "Booking Confirmed" : "Waitlist Notice",
        title: `${exp.title} — ${regId}`,
        message:
          bookingStatus === "CONFIRMED"
            ? `Your small-group spot is confirmed for ${exp.date} at ${exp.startTime}. Reminder: wild sightings are never guaranteed.`
            : `Capacity (${exp.maxCapacity}) is currently full. You have been placed on the waitlist and will be notified automatically if a space opens.`,
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
  return registration;
}

function cancelRegistration(experienceId, registrationId) {
  let expTitle = "";
  let promotedName = null;

  state = {
    ...state,
    experiences: state.experiences.map((e) => {
      if (e.id !== experienceId) return e;
      expTitle = e.title;
      const updated = e.initialRegistrations.map((r) =>
        r.registrationId === registrationId ? { ...r, status: "CANCELLED" } : r
      );
      // Automatically promote earliest waitlisted participant if a confirmed spot freed up
      const confirmedCount = updated.filter((r) => r.status === "CONFIRMED").length;
      if (confirmedCount < e.maxCapacity) {
        const nextWait = updated.find((r) => r.status === "WAITLISTED");
        if (nextWait) {
          nextWait.status = "CONFIRMED";
          nextWait.groupAssignment = "Promoted from Waitlist";
          promotedName = nextWait.name;
        }
      }
      return { ...e, initialRegistrations: updated };
    }),
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Booking Cancellation",
        title: `Registration ${registrationId} Cancelled`,
        message: `Cancelled for ${expTitle}. Available group capacity has been updated automatically.${
          promotedName ? ` Waitlisted participant (${promotedName}) has been promoted.` : ""
        }`,
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
}

function updateExperienceAdmin(experienceId, updates) {
  if (!permissions().canManageExperiences) {
    throw new Error("Only Verified Guides or Administrators may edit experiences.");
  }
  state = {
    ...state,
    experiences: state.experiences.map((e) => (e.id === experienceId ? { ...e, ...updates } : e)),
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Experience Update",
        title: `Experience Schedule / Status Updated`,
        message: updates.announcement || `Experience settings updated by ${state.currentUser.name}.`,
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
}

/* ==================== CONSERVATION APPLICATIONS ==================== */

function submitConservationApplication(payload) {
  const appRecord = {
    applicationId: generateId("AN-CON"),
    ...payload,
    submittedAt: new Date().toISOString().slice(0, 10),
    status: "Submitted",
    isDemo: true,
  };

  state = {
    ...state,
    conservationApplications: [appRecord, ...state.conservationApplications],
    notifications: [
      {
        id: generateId("NTF"),
        date: new Date().toISOString().slice(0, 10),
        category: "Conservation Application (Demo)",
        title: `Prototype Application Received (${appRecord.applicationId})`,
        message: `Your demonstration application for ${appRecord.initiativeTitle} has been recorded with status: Submitted.`,
        read: false,
      },
      ...state.notifications,
    ],
  };
  commit();
  return appRecord;
}

function updateApplicationStatus(applicationId, status) {
  if (!permissions().canAccessAdmin) return;
  state = {
    ...state,
    conservationApplications: state.conservationApplications.map((a) =>
      a.applicationId === applicationId ? { ...a, status } : a
    ),
  };
  commit();
}

/* ==================== ADMIN CMS, MEDIA & ORGANISATIONS ==================== */

function updateCmsContent(updates) {
  if (!permissions().isFullAdmin) {
    throw new Error("Administrator privileges required to update site content.");
  }
  state = {
    ...state,
    cmsContent: { ...state.cmsContent, ...updates },
  };
  commit();
}

function updateMediaOverride(mediaKey, newSrc) {
  if (!permissions().isFullAdmin) {
    throw new Error("Administrator privileges required to update media slots.");
  }
  state = {
    ...state,
    mediaOverrides: {
      ...state.mediaOverrides,
      [mediaKey]: { src: newSrc.trim() },
    },
  };
  commit();
}

function toggleOrganisationVerification(orgId, verified) {
  if (!permissions().isFullAdmin) {
    throw new Error("Only Administrators can assign organisation verification status.");
  }
  state = {
    ...state,
    orgVerification: {
      ...state.orgVerification,
      [orgId]: {
        ...(state.orgVerification[orgId] || {}),
        verified,
      },
    },
  };
  commit();
}

function resetDemoData() {
  state = createDefaultState();
  commit();
}

  __exp.initStore = initStore;
  __exp.subscribe = subscribe;
  __exp.getState = getState;
  __exp.getAllSpecies = getAllSpecies;
  __exp.getIslandStatus = getIslandStatus;
  __exp.permissions = permissions;
  __exp.setUserRole = setUserRole;
  __exp.registerOrSignIn = registerOrSignIn;
  __exp.markAllNotificationsRead = markAllNotificationsRead;
  __exp.submitSighting = submitSighting;
  __exp.moderateSighting = moderateSighting;
  __exp.updateIslandAccess = updateIslandAccess;
  __exp.getExperienceCapacity = getExperienceCapacity;
  __exp.bookExperience = bookExperience;
  __exp.cancelRegistration = cancelRegistration;
  __exp.updateExperienceAdmin = updateExperienceAdmin;
  __exp.submitConservationApplication = submitConservationApplication;
  __exp.updateApplicationStatus = updateApplicationStatus;
  __exp.updateCmsContent = updateCmsContent;
  __exp.updateMediaOverride = updateMediaOverride;
  __exp.toggleOrganisationVerification = toggleOrganisationVerification;
  __exp.resetDemoData = resetDemoData;
  __exp.USER_ROLES = USER_ROLES;

  };

  __mods["src/utils/helpers.js"] = function (__exp, __req) {
/* ==========================================================================
   HTML ESCAPING, REPLACEABLE MEDIA & LOGO RENDERERS, AND UI UTILITIES
   ========================================================================== */

const { BRAND_ASSETS, getMedia } = __req("src/data/mediaRegistry.js");

function esc(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function assetUrl(path) {
  if (!path) return "";
  if (
    path.startsWith("data:") ||
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("public/") ||
    path.startsWith("images/") ||
    path.startsWith("logo/")
  ) {
    return path;
  }
  const useRelativeAssets =
    window.location.protocol === "file:" ||
    window.location.hostname.endsWith(".github.io") ||
    window.location.pathname.endsWith(".html");
  if (useRelativeAssets) {
    if (path.startsWith("/assets/")) return "public" + path;
    if (path.startsWith("/")) return path.slice(1);
  }
  return path;
}

/**
 * Renders the user's replaceable SVG brand logo asset:
 * - variant="white" -> /logo/logo.svg (transparent / dark hero navbar)
 * - variant="blue" | "default" -> /logo/logo_S.svg (scrolled white navbar, mobile drawer, footer)
 */
function renderLogo(variant = "blue", slotLocation = "GENERAL", className = "brand-logo-img") {
  const asset = variant === "white" ? BRAND_ASSETS.logoWhite : BRAND_ASSETS.logoBlue;
  const resolvedSrc = assetUrl(asset.src);
  return `<!-- LOGO SLOT: ${esc(slotLocation)} | Replace: ${esc(asset.src)} | User-supplied SVG brand logo -->
<img src="${esc(resolvedSrc)}" alt="${esc(asset.alt)}" class="${esc(className)}" decoding="async" />`;
}

/**
 * Renders any registered photograph with mandatory replacement comment,
 * configurable crop, priority/lazy loading, and fallback protection.
 */
function renderPhoto(mediaKey, options = {}) {
  const {
    className = "",
    priority = false,
    altOverride = null,
    overrides = {},
    customSrc = null,
  } = options;
  const media = getMedia(mediaKey, overrides);
  const src = assetUrl(customSrc || media.src);
  const fallbackSrc = assetUrl("/images/home/fallback-image-placeholder.svg");
  const alt = altOverride || media.alt;
  const loadingAttr = priority ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  const styleAttr = media.crop ? `style="object-position:${esc(media.crop)};"` : "";

  return `<!-- IMAGE SLOT: ${esc(media.slot)} | Replace: ${esc(media.src)} | Purpose: ${esc(media.purpose)} -->
<img src="${esc(src)}" alt="${esc(alt)}" class="${esc(className)}" ${loadingAttr} decoding="async" ${styleAttr} onerror="this.onerror=null;this.src='${esc(fallbackSrc)}';" />`;
}

function formatDate(dateStr) {
  if (!dateStr) return "Date unavailable";
  const d = new Date(dateStr + (dateStr.length === 10 ? "T00:00:00" : ""));
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function generateId(prefix) {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${num}`;
}

function showToast(message) {
  let stack = document.getElementById("toast-stack");
  if (!stack) {
    stack = document.createElement("div");
    stack.id = "toast-stack";
    stack.className = "toast-stack";
    stack.setAttribute("aria-live", "polite");
    document.body.appendChild(stack);
  }
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 280ms ease";
    setTimeout(() => el.remove(), 300);
  }, 4200);
}

  __exp.esc = esc;
  __exp.assetUrl = assetUrl;
  __exp.renderLogo = renderLogo;
  __exp.renderPhoto = renderPhoto;
  __exp.formatDate = formatDate;
  __exp.generateId = generateId;
  __exp.showToast = showToast;

  };

  __req("src/main.js");
})();
