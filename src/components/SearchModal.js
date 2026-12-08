/* ==========================================================================
   GLOBAL IMAGE-LED SEARCH OVERLAY
   Searches across Species, Wildlife Sightings, Experiences, Conservation
   Initiatives, Islands/Locations, and Verified Organisations.
   ========================================================================== */

import { ISLAND_REGIONS } from "../data/islands.js";
import { ORGANISATIONS } from "../data/organisations.js";
import { CONSERVATION_INITIATIVES } from "../data/conservation.js";
import { getAllSpecies, getState } from "../services/store.js";
import { buildHref } from "../services/router.js";
import { esc, renderPhoto } from "../utils/helpers.js";

export function renderSearchModalShell() {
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

export function bindSearchModalEvents() {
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
