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

import { EXPERIENCE_CATEGORIES, getExperienceCategory } from "../data/experiences.js";
import { getOrganisationById, ORGANISATIONS } from "../data/organisations.js";
import { getConservationInitiative } from "../data/conservation.js";
import {
  bookExperience,
  getAllSpecies,
  getExperienceCapacity,
  getState,
  permissions,
} from "../services/store.js";
import { buildHref } from "../services/router.js";
import { esc, formatDate, renderPhoto, showToast } from "../utils/helpers.js";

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

export function renderExperiencesLandingPage() {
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

export function bindExperiencesLandingEvents(rerender) {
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

export function renderExperienceCategoryPage(categorySlug) {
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

export function renderExperienceDetailPage(categorySlug, slug) {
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

export function bindExperienceDetailEvents(slug, rerender) {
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
