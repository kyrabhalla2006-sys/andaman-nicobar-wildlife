/* ==========================================================================
   PAGE 06 — CONSERVATION (INITIATIVE-FIRST ARCHITECTURE)
   Routes:
   - /conservation
   - /conservation/:category
   - /conservation/:category/:slug
   - /conservation/:category/:slug/apply
   Strictly follows 06 — CONSERVATION PAGE specification.
   ========================================================================== */

import {
  CONSERVATION_CATEGORIES,
  CONSERVATION_INITIATIVES,
  getConservationCategory,
  getConservationInitiative,
} from "../data/conservation.js";
import { getOrganisationById, ORGANISATIONS } from "../data/organisations.js";
import { getAllSpecies, getState, submitConservationApplication } from "../services/store.js";
import { buildHref } from "../services/router.js";
import { esc, renderPhoto, showToast } from "../utils/helpers.js";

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

export function renderConservationLandingPage() {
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

export function renderConservationCategoryPage(categorySlug) {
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

export function renderConservationInitiativePage(categorySlug, slug) {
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

export function renderConservationApplyPage(categorySlug, slug) {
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

export function bindConservationApplyEvents(slug, rerender) {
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
