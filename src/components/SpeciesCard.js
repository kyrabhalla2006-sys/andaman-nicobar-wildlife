/* ==========================================================================
   EDITORIAL SPECIES CARD COMPONENT
   Used across Homepage Wildlife of the Season & Discover Wildlife Explorer.
   ========================================================================== */

import { buildHref } from "../services/router.js";
import { getMedia } from "../data/mediaRegistry.js";
import { getState } from "../services/store.js";
import { esc, renderPhoto } from "../utils/helpers.js";

export function renderSpeciesCard(species, { layout = "standard", showMapButton = false, isHighlighted = false } = {}) {
  const { mediaOverrides } = getState();
  const media = getMedia(species.mediaKey, mediaOverrides);
  const statusTagClass = media.isPlaceholder ? "tag--dark" : "tag--white";
  const cardMod =
    layout === "featured"
      ? "species-card--featured"
      : layout === "portrait"
      ? "species-card--portrait"
      : "";

  return `
  <article class="species-card ${cardMod}" data-species-id="${esc(species.id)}" style="${
    isHighlighted ? "outline:2px solid var(--color-primary);outline-offset:6px;" : ""
  }">
    <a href="${buildHref(`/discover-wildlife/${species.slug}`)}" data-link data-route="/discover-wildlife/${esc(
    species.slug
  )}" class="species-card__media" aria-label="View profile of ${esc(species.commonName)}">
      ${renderPhoto(species.mediaKey, { overrides: mediaOverrides })}
      <div class="species-card__overlay-tags">
        <span class="tag tag--solid">${esc(species.distribution)}</span>
        <span class="tag ${statusTagClass}">${esc(species.conservationStatus)}</span>
      </div>
    </a>

    <div class="species-card__body">
      <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.35rem;">
        ${species.categories.map((cat) => `<span class="meta-text" style="color:var(--color-primary);font-weight:600;text-transform:uppercase;">${esc(cat)}</span>`).join('<span class="meta-text">·</span>')}
        <span class="meta-text">· ${esc(species.residencyStatus)}</span>
      </div>

      <a href="${buildHref(`/discover-wildlife/${species.slug}`)}" data-link data-route="/discover-wildlife/${esc(
    species.slug
  )}">
        <h3 class="species-card__title">${esc(species.commonName)}</h3>
      </a>
      <div class="scientific-name">${esc(species.scientificName)}</div>

      <p class="species-card__excerpt">${esc(species.shortDescription)}</p>

      <div class="species-card__footer">
        <a href="${buildHref(`/discover-wildlife/${species.slug}`)}" data-link data-route="/discover-wildlife/${esc(
    species.slug
  )}" class="text-link">View Details &rarr;</a>

        ${
          showMapButton
            ? `<button type="button" class="btn btn--subtle btn--sm js-highlight-species-map" data-species-id="${esc(
                species.id
              )}">${isHighlighted ? "On Map" : "Locate Range"}</button>`
            : `<a href="${buildHref(`/wildlife-watch?species=${species.slug}`)}" data-link data-route="/wildlife-watch?species=${esc(
                species.slug
              )}" class="meta-text" style="font-weight:600;color:var(--color-primary);text-transform:uppercase;">Watch &rarr;</a>`
        }
      </div>
    </div>
  </article>
  `;
}
