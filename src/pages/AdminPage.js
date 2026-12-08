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

import { ISLAND_REGIONS, ACCESS_STATUS_META } from "../data/islands.js";
import { ORGANISATIONS } from "../data/organisations.js";
import { CONSERVATION_INITIATIVES } from "../data/conservation.js";
import { MEDIA_REGISTRY } from "../data/mediaRegistry.js";
import {
  getExperienceCapacity,
  getIslandStatus,
  getState,
  moderateSighting,
  permissions,
  resetDemoData,
  toggleOrganisationVerification,
  updateApplicationStatus,
  updateCmsContent,
  updateExperienceAdmin,
  updateIslandAccess,
  updateMediaOverride,
} from "../services/store.js";
import { buildHref } from "../services/router.js";
import { assetUrl, esc, formatDate, showToast } from "../utils/helpers.js";

let adminTab = "sightings"; // sightings | closures | experiences | applications | content | media | organisations

export function renderAdminPage() {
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

export function bindAdminEvents(rerender) {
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
