/* ==========================================================================
   PAGE 03 — WILDLIFE WATCH (/wildlife-watch & /wildlife-watch/sighting/:id)
   Implements all 5 required sections:
   01 — Introduction (WILDLIFE WATCH)
   02 — Explore Sightings (THE SIGHTING EXPLORER — Option C Side-by-Side Map + Feed)
   03 — Species Activity (WHEN TO WATCH — Synced 12-Month Calendar)
   04 — Community Reports (RECENT SIGHTINGS — Verified / Pending / Historical + Submission)
   05 — Observation Guidelines (WATCH RESPONSIBLY — General + Species-Specific)
   ========================================================================== */

import { ISLAND_REGIONS, HABITAT_LIST, ACCESS_STATUS_META, getIslandById } from "../data/islands.js";
import { getOrganisationById } from "../data/organisations.js";
import { getAllSpecies, getIslandStatus, getState, permissions, submitSighting } from "../services/store.js";
import { buildHref } from "../services/router.js";
import { renderSeasonalCalendar } from "../components/SeasonalCalendar.js";
import { esc, formatDate, renderPhoto, showToast } from "../utils/helpers.js";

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

export function initWildlifeWatchFromParams(params) {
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

export function renderWildlifeWatchPage() {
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

export function bindWildlifeWatchEvents(rerender) {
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

export function renderSightingDetailPage(id) {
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
