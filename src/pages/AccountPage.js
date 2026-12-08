/* ==========================================================================
   USER ACCOUNT, ROLE-BASED ACCESS CONTROL (RBAC) & NOTIFICATIONS (/account)
   ========================================================================== */

import {
  USER_ROLES,
  cancelRegistration,
  getState,
  markAllNotificationsRead,
  permissions,
  registerOrSignIn,
  setUserRole,
} from "../services/store.js";
import { buildHref } from "../services/router.js";
import { esc, formatDate, showToast } from "../utils/helpers.js";

export function renderAccountPage() {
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

export function bindAccountEvents(rerender) {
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
