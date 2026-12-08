/* ==========================================================================
   PAGE 01 — HOMEPAGE (/)
   Immersive, image-heavy editorial introduction to the wildlife-first platform.
   Presented in the December seasonal window across the Andaman & Nicobar Islands.
   ========================================================================== */

import { buildHref } from "../services/router.js";
import { getAllSpecies, getState } from "../services/store.js";
import { renderSpeciesCard } from "../components/SpeciesCard.js";
import { esc, renderPhoto } from "../utils/helpers.js";

const DECEMBER_SEASON_SLUGS = [
  "hawksbill-sea-turtle",
  "pacific-golden-plover",
  "andaman-teal",
  "nicobar-megapode",
  "narcondam-hornbill",
];

export function renderHomePage() {
  const state = getState();
  const { cmsContent, mediaOverrides } = state;
  const allSpecies = getAllSpecies();

  const seasonalSpecies = DECEMBER_SEASON_SLUGS
    .map((slug) => allSpecies.find((s) => s.slug === slug))
    .filter(Boolean);

  return `
  <!-- SECTION 01: FULL-VIEWPORT CINEMATIC HERO -->
  <section class="hero hero--home">
    <div class="hero__media">
      ${renderPhoto("homepageHero", { className: "hero__img", priority: true, overrides: mediaOverrides })}
    </div>
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <span class="eyebrow eyebrow--white">Andaman &amp; Nicobar Islands · Wildlife-First Ecotourism</span>
      <h1 class="display-xl" style="margin-top:1rem;">
        ${esc(cmsContent.heroHeadline)}<br />
        <span style="color:var(--color-primary);">${esc(cmsContent.heroSubheadline)}</span>
      </h1>
      <p class="hero__lead">${esc(cmsContent.heroIntro)}</p>
      <div class="hero__meta-bar">
        <span>20 Verified Island Species</span>
        <span>Generalised Privacy-Protected Sightings</span>
        <span>Small-Group Conservation Ethics</span>
        <span>6 Verified Indian Conservation Organisations</span>
      </div>
    </div>
  </section>

  <!-- HORIZONTAL NAVIGATION STRIP (DIRECTLY UNDERNEATH THE HERO, VISIBLE ON SCROLL) -->
  <nav class="hero-nav-strip" aria-label="Primary exploration pathways">
    <a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife" class="hero-nav-strip__item">
      <span>Discover Wildlife</span>
      <span class="hero-nav-strip__arrow" aria-hidden="true">&rarr;</span>
    </a>
    <a href="${buildHref("/experiences")}" data-link data-route="/experiences" class="hero-nav-strip__item" aria-label="Explore Responsible Experiences">
      <span>Explore Responsibly</span>
      <span class="hero-nav-strip__arrow" aria-hidden="true">&rarr;</span>
    </a>
    <a href="${buildHref("/conservation")}" data-link data-route="/conservation" class="hero-nav-strip__item">
      <span>Join Conservation</span>
      <span class="hero-nav-strip__arrow" aria-hidden="true">&rarr;</span>
    </a>
  </nav>

  <!-- SECTION 02: EDITORIAL PHILOSOPHY INTRODUCTION -->
  <section class="section">
    <div class="container">
      <div class="editorial-split">
        <div>
          <span class="eyebrow">01 · Platform Philosophy</span>
          <h2 class="display-lg" style="margin-top:0.8rem;">${esc(cmsContent.philosophyHeading)}</h2>
          <div class="divider-blue"></div>
          <p class="lead" style="margin:0 0 1.4rem;">${esc(cmsContent.philosophyBody)}</p>
          <p style="margin:0 0 2rem;color:var(--color-ink-muted);">
            Every feature across this digital ecosystem—from generalised wildlife maps that conceal sensitive nesting grounds, to ecologically capped small-group experiences—is governed by one non-negotiable rule: <strong>animal welfare always overrides visitor access</strong>.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:1rem;">
            <a href="${buildHref("/wildlife-watch")}" data-link data-route="/wildlife-watch" class="btn btn--primary">Open Wildlife Watch</a>
            <a href="${buildHref("/contribute")}" data-link data-route="/contribute" class="btn btn--outline">Support Conservation Organisations</a>
          </div>
        </div>

        <div>
          <div class="editorial-frame editorial-frame--wide">
            ${renderPhoto("dugong", { overrides: mediaOverrides })}
          </div>
          <div class="photo-caption">
            <span>Dugong (<em>Dugong dugon</em>) — State Animal of the Andaman &amp; Nicobar Islands</span>
            <a href="${buildHref("/discover-wildlife/dugong")}" data-link data-route="/discover-wildlife/dugong">Species Profile &rarr;</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 03: WILDLIFE OF THE SEASON (DECEMBER — ORIGINAL ASYMMETRIC PHOTOGRAPHIC SHOWCASE LAYOUT) -->
  <section class="section section--subtle">
    <div class="container">
      <div class="section-header">
        <div class="section-header__copy">
          <span class="eyebrow">02 · December · Inhabitants of Reef and Shore</span>
          <h2 class="display-lg" style="margin-top:0.65rem;">Wildlife of the Season</h2>
          <p class="lead" style="margin:0.85rem 0 0;">
            In December, calm post-monsoon seas, clear shallow reefs, wintering migratory shorebirds, and dry-season wetland flocks shape natural wildlife encounters across the Andaman &amp; Nicobar Islands.
          </p>
        </div>
        <a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife" class="btn btn--outline">Explore All 20 Species &rarr;</a>
      </div>

      <div class="editorial-species-grid">
        ${seasonalSpecies
          .map((sp, index) =>
            renderSpeciesCard(sp, {
              layout: index < 2 ? "featured" : "standard",
            })
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- SECTION 04: CLOSING PHOTOGRAPHIC MANIFESTO -->
  <section class="photo-band">
    ${renderPhoto("conservationHero", { className: "photo-band__bg", overrides: mediaOverrides })}
    <div class="photo-band__scrim"></div>
    <div class="container photo-band__content">
      <span class="eyebrow eyebrow--white">Our Guiding Commitment</span>
      <h2 class="display-lg" style="margin-top:0.85rem;color:var(--color-white);">
        LEAVE ONLY CALM FOOTSTEPS. LET WILDLIFE LEAD THE WAY.
      </h2>
      <p style="font-size:1.12rem;color:rgba(255,255,255,0.9);margin:1.25rem 0 2rem;">
        Whether you come to study endemic birds through binoculars, learn how nesting sea turtles navigate dark horizons, or fund frontline marine research, your presence can actively strengthen the living ecosystems of Andaman &amp; Nicobar.
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:1rem;">
        <a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife" class="btn btn--white">Explore the Field Guide</a>
        <a href="${buildHref("/contribute")}" data-link data-route="/contribute" class="btn btn--outline-white">Support Verified Organisations</a>
      </div>
    </div>
  </section>
  `;
}
