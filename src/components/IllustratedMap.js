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

import { ISLAND_REGIONS, HABITAT_LIST, ACCESS_STATUS_META } from "../data/islands.js";
import { getIslandStatus } from "../services/store.js";
import { esc } from "../utils/helpers.js";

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

export function renderIllustratedMap({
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
