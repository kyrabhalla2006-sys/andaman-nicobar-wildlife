/* ==========================================================================
   PAGE 02 — DISCOVER WILDLIFE (/discover-wildlife)
   Interactive Biodiversity Explorer & Natural-History Field Guide.
   - Full-viewport immersive photographic hero banner
   - Verified Species Collection directly below the introductory banner
   - 5 Biological Category tabs + Search + 4 aligned dropdown filters
   - Editorial asymmetric species gallery (20 verified species)
   - Responsible observation & ecological safeguards
   ========================================================================== */

import {
  WILDLIFE_CATEGORIES,
  DISTRIBUTION_FILTERS,
  IUCN_STATUS_FILTERS,
  SEASONAL_PRESENCE_FILTERS,
} from "../data/species.js";
import { HABITAT_LIST, getIslandById } from "../data/islands.js";
import { getAllSpecies, getState } from "../services/store.js";
import { buildHref } from "../services/router.js";
import { renderSpeciesCard } from "../components/SpeciesCard.js";
import { esc, renderPhoto } from "../utils/helpers.js";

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

export function initDiscoverFromParams(params) {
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

export function renderDiscoverWildlifePage() {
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

export function bindDiscoverWildlifeEvents(rerender) {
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
