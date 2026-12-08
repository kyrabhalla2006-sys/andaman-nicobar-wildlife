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

import { getIslandById } from "../data/islands.js";
import { getOrganisationById } from "../data/organisations.js";
import { CONSERVATION_INITIATIVES } from "../data/conservation.js";
import { getAllSpecies, getState } from "../services/store.js";
import { buildHref } from "../services/router.js";
import { renderIllustratedMap } from "../components/IllustratedMap.js";
import { renderSeasonalCalendar } from "../components/SeasonalCalendar.js";
import { esc, formatDate, renderPhoto } from "../utils/helpers.js";

let profileSelectedMonth = 11;

export function renderSpeciesProfilePage(slug) {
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

export function bindSpeciesProfileEvents(slug, rerender) {
  document.querySelectorAll(".js-calendar-month").forEach((btn) => {
    btn.addEventListener("click", () => {
      profileSelectedMonth = Number(btn.dataset.monthIndex);
      rerender();
    });
  });
}
