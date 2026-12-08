/* ==========================================================================
   PAGE 05 — CONTRIBUTE (/contribute & /contribute/:slug)
   Strictly implements 05 — CONTRIBUTE specification:
   - Minimal, high-trust, image-heavy curated directory of verified organisations
   - Answers: Who can I support, what are they doing, how can I fund their work?
   - External official donation/support links ONLY (zero internal payment checkout)
   - Dedicated Organisation Profile page at /contribute/:slug
   - Shared single source of truth with Conservation (src/data/organisations.js)
   ========================================================================== */

import { ORGANISATIONS, getOrganisationBySlug } from "../data/organisations.js";
import { CONSERVATION_INITIATIVES } from "../data/conservation.js";
import { getAllSpecies, getState } from "../services/store.js";
import { buildHref } from "../services/router.js";
import { esc, renderPhoto } from "../utils/helpers.js";

export function renderContributePage() {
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

export function renderOrganisationDetailPage(slug) {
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
