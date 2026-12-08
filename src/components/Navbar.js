/* ==========================================================================
   SHARED GLOBAL HEADER & RESPONSIVE MOBILE NAVIGATION
   Consistent across every page of the platform.
   ========================================================================== */

import { buildHref } from "../services/router.js";
import { getState, permissions } from "../services/store.js";
import { esc, renderLogo } from "../utils/helpers.js";

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "Discover Wildlife", path: "/discover-wildlife" },
  { label: "Wildlife Watch", path: "/wildlife-watch" },
  { label: "Experiences", path: "/experiences" },
  { label: "Contribute", path: "/contribute" },
  { label: "Conservation", path: "/conservation" },
];

export function renderNavbar(currentPath, hasHero = true) {
  const state = getState();
  const perms = permissions();
  const unreadCount = (state.notifications || []).filter((n) => !n.read).length;

  const isActive = (itemPath) => {
    if (itemPath === "/") return currentPath === "/";
    return currentPath === itemPath || currentPath.startsWith(itemPath + "/");
  };

  return `
  <header class="site-header ${hasHero ? "site-header--transparent" : "site-header--scrolled"}" id="site-header" data-has-hero="${hasHero}">
    <div class="container site-header__inner">
      <a href="${buildHref("/")}" data-link data-route="/" class="brand-logo-link" aria-label="Andaman & Nicobar Wildlife Platform Home">
        <span class="logo-variant-white">
          ${renderLogo("white", "MAIN HEADER TRANSPARENT HERO")}
        </span>
        <span class="logo-variant-blue">
          ${renderLogo("blue", "MAIN HEADER SCROLLED WHITE")}
        </span>
      </a>

      <nav class="primary-nav" aria-label="Main navigation">
        ${NAV_ITEMS.map(
          (item) => `
          <a href="${buildHref(item.path)}" data-link data-route="${item.path}" class="primary-nav__link ${
            isActive(item.path) ? "primary-nav__link--active" : ""
          }">${esc(item.label)}</a>
        `
        ).join("")}
      </nav>

      <div class="header-actions">
        <button type="button" class="icon-btn" id="open-search-btn" aria-label="Search platform" title="Search species, sightings, experiences, organisations">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <line x1="20" y1="20" x2="16.2" y2="16.2"></line>
          </svg>
        </button>

        ${
          perms.canAccessAdmin
            ? `<a href="${buildHref("/admin")}" data-link data-route="/admin" class="btn btn--sm ${
                currentPath === "/admin" ? "btn--primary" : "btn--outline"
              }" style="padding:0.48rem 0.9rem;">Dashboard</a>`
            : ""
        }

        <a href="${buildHref("/account")}" data-link data-route="/account" class="icon-btn" aria-label="Account and Notifications" title="${
    perms.isSignedIn ? `${esc(state.currentUser.name)} (${esc(perms.role)})` : "Sign In / Register"
  }">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          ${unreadCount > 0 ? `<span class="notif-dot" aria-label="${unreadCount} unread notifications"></span>` : ""}
        </a>

        <button type="button" class="icon-btn mobile-menu-toggle" id="mobile-menu-open" aria-label="Open navigation menu">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <a href="${buildHref("/")}" data-link data-route="/" class="brand-logo-link">
          ${renderLogo("blue", "MOBILE NAVIGATION DRAWER")}
        </a>
        <button type="button" class="icon-btn" id="mobile-menu-close" aria-label="Close navigation menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="mobile-drawer__links">
        ${NAV_ITEMS.map(
          (item) => `
          <a href="${buildHref(item.path)}" data-link data-route="${item.path}" class="mobile-drawer__link ${
            isActive(item.path) ? "mobile-drawer__link--active" : ""
          }">${esc(item.label)}</a>
        `
        ).join("")}
        <div class="divider-line" style="margin-block:0.75rem;"></div>
        <a href="${buildHref("/account")}" data-link data-route="/account" class="mobile-drawer__link" style="font-size:1.1rem;">
          ${perms.isSignedIn ? `Account (${esc(perms.role.replace("_", " "))})` : "Sign In / Register"}
        </a>
        ${
          perms.canAccessAdmin
            ? `<a href="${buildHref("/admin")}" data-link data-route="/admin" class="mobile-drawer__link" style="font-size:1.1rem;color:var(--color-primary);">Admin &amp; Conservation Dashboard</a>`
            : ""
        }
      </div>
    </div>
    <p class="meta-text">THE ISLANDS BELONG TO THEIR WILDLIFE. WE ARE SIMPLY VISITORS.</p>
  </div>
  `;
}

export function bindNavbarEvents(onOpenSearch) {
  const header = document.getElementById("site-header");
  if (header && header.dataset.hasHero === "true") {
    const updateScroll = () => {
      const scrolled = window.scrollY > 48;
      header.classList.toggle("site-header--scrolled", scrolled);
    };
    window.removeEventListener("scroll", window.__navScrollHandler);
    window.__navScrollHandler = updateScroll;
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
  }

  const drawer = document.getElementById("mobile-drawer");
  const openBtn = document.getElementById("mobile-menu-open");
  const closeBtn = document.getElementById("mobile-menu-close");

  if (openBtn && drawer) {
    openBtn.addEventListener("click", () => {
      drawer.classList.add("mobile-drawer--open");
      drawer.setAttribute("aria-hidden", "false");
    });
  }
  if (closeBtn && drawer) {
    closeBtn.addEventListener("click", () => {
      drawer.classList.remove("mobile-drawer--open");
      drawer.setAttribute("aria-hidden", "true");
    });
  }
  if (drawer) {
    drawer.querySelectorAll("a[data-link]").forEach((a) => {
      a.addEventListener("click", () => drawer.classList.remove("mobile-drawer--open"));
    });
  }

  const searchBtn = document.getElementById("open-search-btn");
  if (searchBtn && onOpenSearch) {
    searchBtn.addEventListener("click", onOpenSearch);
  }
}
