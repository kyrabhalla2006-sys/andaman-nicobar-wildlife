/* ==========================================================================
   MAIN APPLICATION ENTRYPOINT & ROUTE DISPATCHER
   Connects all genuinely independent multi-page routes, shared header/footer,
   global search modal, and persistent state store.
   ========================================================================== */

import { initRouter, getCurrentLocation, buildHref } from "./services/router.js";
import { initStore } from "./services/store.js";
import { renderNavbar, bindNavbarEvents } from "./components/Navbar.js";
import { renderFooter } from "./components/Footer.js";
import { renderSearchModalShell, bindSearchModalEvents } from "./components/SearchModal.js";

import { renderHomePage } from "./pages/HomePage.js";
import {
  initDiscoverFromParams,
  renderDiscoverWildlifePage,
  bindDiscoverWildlifeEvents,
} from "./pages/DiscoverWildlifePage.js";
import { renderSpeciesProfilePage, bindSpeciesProfileEvents } from "./pages/SpeciesProfilePage.js";
import {
  initWildlifeWatchFromParams,
  renderWildlifeWatchPage,
  bindWildlifeWatchEvents,
  renderSightingDetailPage,
} from "./pages/WildlifeWatchPage.js";
import {
  renderExperiencesLandingPage,
  bindExperiencesLandingEvents,
  renderExperienceCategoryPage,
  renderExperienceDetailPage,
  bindExperienceDetailEvents,
} from "./pages/ExperiencesPage.js";
import { renderContributePage, renderOrganisationDetailPage } from "./pages/ContributePage.js";
import {
  renderConservationLandingPage,
  renderConservationCategoryPage,
  renderConservationInitiativePage,
  renderConservationApplyPage,
  bindConservationApplyEvents,
} from "./pages/ConservationPage.js";
import { renderAccountPage, bindAccountEvents } from "./pages/AccountPage.js";
import { renderAdminPage, bindAdminEvents } from "./pages/AdminPage.js";

const appRoot = document.getElementById("app");
const modalHost = document.getElementById("modal-host");

function resolveRoute({ pathname, params }) {
  const parts = pathname.split("/").filter(Boolean);

  // 1. Homepage: /
  if (parts.length === 0) {
    return {
      title: "Andaman & Nicobar Islands — Wildlife-First Ecotourism Platform",
      hasHero: true,
      render: () => renderHomePage(),
      bind: () => {},
    };
  }

  // 2. Discover Wildlife: /discover-wildlife & /discover-wildlife/:slug
  if (parts[0] === "discover-wildlife") {
    if (parts.length === 1) {
      initDiscoverFromParams(params);
      return {
        title: "Discover Wildlife — Andaman & Nicobar Field Guide",
        hasHero: true,
        render: () => renderDiscoverWildlifePage(),
        bind: (rerender) => bindDiscoverWildlifeEvents(rerender),
      };
    }
    const slug = parts[1];
    return {
      title: `Species Profile — Discover Wildlife`,
      hasHero: true,
      render: () => renderSpeciesProfilePage(slug),
      bind: (rerender) => bindSpeciesProfileEvents(slug, rerender),
    };
  }

  // 3. Wildlife Watch: /wildlife-watch & /wildlife-watch/sighting/:id
  if (parts[0] === "wildlife-watch") {
    if (parts[1] === "sighting" && parts[2]) {
      const id = parts[2];
      return {
        title: `Sighting ${id} — Wildlife Watch`,
        hasHero: false,
        render: () => renderSightingDetailPage(id),
        bind: () => {},
      };
    }
    initWildlifeWatchFromParams(params);
    return {
      title: "Wildlife Watch — Responsible Sighting Explorer",
      hasHero: true,
      render: () => renderWildlifeWatchPage(),
      bind: (rerender) => bindWildlifeWatchEvents(rerender),
    };
  }

  // 4. Experiences: /experiences, /experiences/:category, /experiences/:category/:slug
  if (parts[0] === "experiences") {
    if (parts.length === 1) {
      return {
        title: "Responsible Wildlife Experiences — Andaman & Nicobar",
        hasHero: true,
        render: () => renderExperiencesLandingPage(),
        bind: (rerender) => bindExperiencesLandingEvents(rerender),
      };
    }
    if (parts.length === 2) {
      return {
        title: `${parts[1].replace(/-/g, " ")} — Experiences`,
        hasHero: true,
        render: () => renderExperienceCategoryPage(parts[1]),
        bind: () => {},
      };
    }
    return {
      title: `Experience Details — Andaman & Nicobar`,
      hasHero: true,
      render: () => renderExperienceDetailPage(parts[1], parts[2]),
      bind: (rerender) => bindExperienceDetailEvents(parts[2], rerender),
    };
  }

  // 5. Contribute: /contribute & /contribute/:slug
  if (parts[0] === "contribute") {
    if (parts.length === 1) {
      return {
        title: "Contribute — Support Verified Conservation Organisations",
        hasHero: true,
        render: () => renderContributePage(),
        bind: () => {},
      };
    }
    return {
      title: `Organisation Profile — Contribute`,
      hasHero: true,
      render: () => renderOrganisationDetailPage(parts[1]),
      bind: () => {},
    };
  }

  // 6. Conservation: /conservation, /conservation/:category, /conservation/:category/:slug, /conservation/:category/:slug/apply
  if (parts[0] === "conservation") {
    if (parts.length === 1) {
      return {
        title: "Conservation — Protect the Home You Visit",
        hasHero: true,
        render: () => renderConservationLandingPage(),
        bind: () => {},
      };
    }
    if (parts.length === 2) {
      return {
        title: `${parts[1].replace(/-/g, " ")} — Conservation`,
        hasHero: true,
        render: () => renderConservationCategoryPage(parts[1]),
        bind: () => {},
      };
    }
    if (parts.length === 4 && parts[3] === "apply") {
      return {
        title: "Apply to Participate — Conservation",
        hasHero: false,
        render: () => renderConservationApplyPage(parts[1], parts[2]),
        bind: (rerender) => bindConservationApplyEvents(parts[2], rerender),
      };
    }
    return {
      title: "Conservation Initiative — Andaman & Nicobar",
      hasHero: true,
      render: () => renderConservationInitiativePage(parts[1], parts[2]),
      bind: () => {},
    };
  }

  // 7. Account & Notifications: /account
  if (parts[0] === "account") {
    return {
      title: "Observer Account & Notifications — Andaman & Nicobar",
      hasHero: false,
      render: () => renderAccountPage(),
      bind: (rerender) => bindAccountEvents(rerender),
    };
  }

  // 8. Admin & Partner Dashboard: /admin
  if (parts[0] === "admin") {
    return {
      title: "Administration & Conservation Dashboard — Andaman & Nicobar",
      hasHero: false,
      render: () => renderAdminPage(),
      bind: (rerender) => bindAdminEvents(rerender),
    };
  }

  // 404 Fallback
  return {
    title: "Page Not Found — Andaman & Nicobar",
    hasHero: false,
    render: () => `
      <section class="section" style="padding-top:calc(var(--nav-height) + 4rem);">
        <div class="container">
          <span class="eyebrow">404 · Route Not Found</span>
          <h1 class="display-lg" style="margin-top:0.65rem;">This Island Path Does Not Exist</h1>
          <p class="lead">Return to the Andaman &amp; Nicobar wildlife-first platform homepage or explore Discover Wildlife.</p>
          <div style="display:flex;gap:1rem;margin-top:1.5rem;">
            <a href="${buildHref("/")}" data-link data-route="/" class="btn btn--primary">Return Home</a>
            <a href="${buildHref("/discover-wildlife")}" data-link data-route="/discover-wildlife" class="btn btn--outline">Discover Wildlife</a>
          </div>
        </div>
      </section>
    `,
    bind: () => {},
  };
}

let activeRoute = null;

function renderCurrentView(location = getCurrentLocation(), isInitialNavigation = false) {
  if (isInitialNavigation || !activeRoute) {
    activeRoute = resolveRoute(location);
  }
  document.title = activeRoute.title;

  appRoot.innerHTML = `
    ${renderNavbar(location.pathname, activeRoute.hasHero)}
    <main id="main-content">
      ${activeRoute.render()}
    </main>
    ${renderFooter()}
  `;

  bindNavbarEvents(() => {
    if (window.__openGlobalSearch) window.__openGlobalSearch();
  });

  activeRoute.bind(() => renderCurrentView(getCurrentLocation(), false));
}

async function bootstrap() {
  modalHost.innerHTML = renderSearchModalShell();
  bindSearchModalEvents();

  await initStore();
  initRouter((loc) => {
    renderCurrentView(loc, true);
  });
}

bootstrap();
