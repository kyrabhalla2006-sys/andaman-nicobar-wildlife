/* ==========================================================================
   INTERACTIVE 12-MONTH SEASONAL WILDLIFE CALENDAR
   Shared by Discover Wildlife species profiles & Wildlife Watch (When To Watch).
   Explicitly separates Historical Seasonal Patterns, Current Verified Sightings,
   and Potential Responsible Observation Advisories.
   ========================================================================== */

import { esc, formatDate } from "../utils/helpers.js";

export function renderSeasonalCalendar(species, { selectedMonth = 11, verifiedSightings = [], containerId = "seasonal-calendar" } = {}) {
  const cal = species.seasonalCalendar;

  if (!cal || !cal.available || !cal.months || cal.months.length === 0) {
    return `
    <div class="calendar-card" id="${esc(containerId)}">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
        <div>
          <span class="eyebrow">Seasonal Presence &amp; Activity</span>
          <h3 class="display-sm" style="margin-top:0.5rem;">${esc(species.commonName)} — 12-Month Calendar</h3>
        </div>
        <span class="tag tag--muted">Data Transparency</span>
      </div>
      <div class="notice-box notice-box--restricted" style="margin-top:1.25rem;">
        <p style="margin:0 0 0.5rem;font-weight:600;">Seasonal information currently unavailable.</p>
        <p class="meta-text" style="margin:0;line-height:1.65;">
          ${esc(
            cal && cal.confidence
              ? cal.confidence
              : "Reliable month-by-month seasonal activity data is not published for this species. We do not invent seasonal schedules."
          )}
          ${cal && cal.source ? ` Source: ${esc(cal.source)}.` : ""}
        </p>
      </div>
    </div>
    `;
  }

  const active = cal.months[selectedMonth] || cal.months[0];
  const recentVerified = verifiedSightings.filter(
    (s) => s.speciesId === species.id && s.verificationStatus === "VERIFIED" && s.recency === "RECENT"
  );

  return `
  <div class="calendar-card" id="${esc(containerId)}" data-species-id="${esc(species.id)}">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem;">
      <div>
        <span class="eyebrow">Historical Seasonal Patterns (Advisory Only)</span>
        <h3 class="display-sm" style="margin-top:0.45rem;">${esc(species.commonName)} — 12-Month Activity Calendar</h3>
      </div>
      <span class="tag">${esc(species.residencyStatus)}</span>
    </div>

    <p class="meta-text" style="margin:0.85rem 0 0;line-height:1.6;">
      Select any month below to inspect documented natural activity patterns. Wildlife behaviour is wild and unpredictable—historical presence never guarantees a current sighting.
    </p>

    <div class="calendar-months" role="tablist" aria-label="12-month seasonal activity selector">
      ${cal.months
        .map((m) => {
          const isSelected = m.index === selectedMonth;
          const hasBreedingOrNesting = m.activityTypes.some((t) =>
            /nesting|breeding|hatching|migration|arrival|departure/i.test(t)
          );
          const hasViewing = m.activityTypes.some((t) => /viewing/i.test(t));
          return `
          <button
            type="button"
            role="tab"
            aria-selected="${isSelected}"
            class="month-cell ${isSelected ? "month-cell--selected" : ""} js-calendar-month"
            data-month-index="${m.index}"
          >
            <span class="month-cell__name">${esc(m.month)}</span>
            <span class="month-cell__dots" aria-hidden="true">
              ${m.present ? '<span class="month-dot month-dot--present" title="Documented Presence"></span>' : ""}
              ${hasBreedingOrNesting ? '<span class="month-dot month-dot--breeding" title="Breeding / Nesting / Migration"></span>' : ""}
              ${hasViewing ? '<span class="month-dot month-dot--peak" title="Advisory Viewing Window"></span>' : ""}
            </span>
          </button>
        `;
        })
        .join("")}
    </div>

    <div style="display:flex;flex-wrap:wrap;gap:1.25rem;margin-bottom:1.25rem;" class="meta-text">
      <span class="map-legend__item"><span class="month-dot month-dot--present"></span> Documented Presence</span>
      <span class="map-legend__item"><span class="month-dot month-dot--breeding"></span> Breeding / Nesting / Migration</span>
      <span class="map-legend__item"><span class="month-dot month-dot--peak"></span> Advisory Responsible Viewing Window</span>
    </div>

    <div class="calendar-detail-box">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.75rem;">
        <strong style="font-family:var(--font-aquatico);letter-spacing:0.06em;text-transform:uppercase;font-size:1.05rem;">
          ${esc(active.month)} — ${esc(active.primaryActivity)}
        </strong>
        <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
          ${
            active.activityTypes.length
              ? active.activityTypes.map((t) => `<span class="tag">${esc(t)}</span>`).join("")
              : '<span class="tag tag--muted">Low / Offshore Activity</span>'
          }
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;margin-top:0.85rem;">
        <div>
          <div class="field-label" style="color:var(--color-primary);">1. Historical Seasonal Pattern</div>
          <p style="margin:0;font-size:0.94rem;">${esc(active.advisoryNote)}</p>
        </div>
        <div>
          <div class="field-label" style="color:var(--color-primary);">2. Responsible Observation Advisory</div>
          <p style="margin:0;font-size:0.94rem;">${esc(active.publicViewingNote)}</p>
        </div>
        <div>
          <div class="field-label" style="color:var(--color-primary);">3. Current Verified Observations</div>
          <p style="margin:0;font-size:0.94rem;">
            ${
              recentVerified.length > 0
                ? `${recentVerified.length} recent verified demonstration record(s). Latest: ${formatDate(
                    recentVerified[0].observedDate
                  )} (${esc(recentVerified[0].generalisedLocation)}).`
                : "No live/recent verified public sightings logged for the current period."
            }
          </p>
        </div>
      </div>

      <div class="divider-line" style="margin-block:1rem;"></div>
      <div class="meta-text" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.5rem;">
        <span><strong>Source:</strong> ${esc(cal.source)}</span>
        <span><strong>Confidence:</strong> ${esc(cal.confidence)} · Updated ${esc(species.lastUpdated)}</span>
      </div>
    </div>
  </div>
  `;
}
