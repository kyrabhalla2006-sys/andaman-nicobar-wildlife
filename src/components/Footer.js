/* ==========================================================================
   SHARED GLOBAL FOOTER
   ========================================================================== */

import { buildHref } from "../services/router.js";
import { renderLogo } from "../utils/helpers.js";

export function renderFooter() {
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="${buildHref("/")}" data-link data-route="/" class="brand-logo-link" style="margin-bottom:1.25rem;">
            ${renderLogo("blue", "SITE FOOTER")}
          </a>
          <p class="lead" style="font-size:1rem;max-width:340px;margin:0 0 1.25rem;">
            The islands belong to their wildlife. We are simply visitors.
          </p>
          <p class="meta-text" style="max-width:360px;line-height:1.7;">
            A wildlife-first ecotourism, biodiversity discovery, and conservation stewardship platform dedicated to the Andaman &amp; Nicobar Archipelago.
          </p>
        </div>

        <div>
          <h4 class="footer-heading">Explore the Islands</h4>
          <ul class="footer-links">
            <li><a href="${buildHref("/")}" data-link data-route="/">Home</a></li>
            <li><a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife">Discover Wildlife</a></li>
            <li><a href="${buildHref("/wildlife-watch")}" data-link data-route="/wildlife-watch">Wildlife Watch</a></li>
            <li><a href="${buildHref("/experiences")}" data-link data-route="/experiences">Responsible Experiences</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-heading">Protect &amp; Support</h4>
          <ul class="footer-links">
            <li><a href="${buildHref("/conservation")}" data-link data-route="/conservation">Conservation Initiatives</a></li>
            <li><a href="${buildHref("/conservation/species-protection")}" data-link data-route="/conservation/species-protection">Species Protection</a></li>
            <li><a href="${buildHref("/conservation/marine-conservation")}" data-link data-route="/conservation/marine-conservation">Marine Conservation</a></li>
            <li><a href="${buildHref("/contribute")}" data-link data-route="/contribute">Contribute to Organisations</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-heading">Platform &amp; Safeguards</h4>
          <ul class="footer-links">
            <li><a href="${buildHref("/account")}" data-link data-route="/account">Observer Account &amp; Roles</a></li>
            <li><a href="${buildHref("/experiences/turtle-conservation/leatherback-turtle-conservation-monitoring-briefing")}" data-link data-route="/experiences/turtle-conservation/leatherback-turtle-conservation-monitoring-briefing">Sea Turtle Protection Rules</a></li>
            <li><a href="${buildHref("/wildlife-watch")}" data-link data-route="/wildlife-watch">Observation Ethics</a></li>
            <li><a href="${buildHref("/admin")}" data-link data-route="/admin">Partner &amp; Admin Portal</a></li>
          </ul>
        </div>
      </div>

      <div class="notice-box" style="margin-bottom:2rem;">
        <p class="meta-text" style="margin:0;color:var(--color-ink);line-height:1.7;">
          <strong>WILDLIFE PROTECTION SAFEGUARD:</strong> Exact coordinates of nesting beaches, breeding grounds, roosting caves, and restricted Nicobar or Narcondam habitats are never published on this platform. Wild animal sightings are natural events and are never guaranteed.
        </p>
      </div>

      <div class="footer-bottom">
        <span>ANDAMAN &amp; NICOBAR WILDLIFE-FIRST ECOTOURISM PLATFORM</span>
        <span>SCIENTIFIC REFERENCES: IUCN RED LIST · ZSI · WII · BNHS · ANET / DAKSHIN FOUNDATION</span>
      </div>
    </div>
  </footer>
  `;
}
