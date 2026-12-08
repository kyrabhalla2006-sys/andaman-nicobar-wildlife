/* ==========================================================================
   MULTI-PAGE HISTORY API ROUTER (with file:// fallback)
   Supports direct route loads, browser refresh, query params (?species=...),
   and contextual cross-page navigation.
   ========================================================================== */

const useHashRouting =
  window.location.protocol === "file:" ||
  window.location.hostname.endsWith(".github.io") ||
  window.location.pathname.endsWith(".html");

let onRouteChangeCallback = null;

export function getCurrentLocation() {
  if (useHashRouting) {
    const raw = window.location.hash.replace(/^#/, "") || "/";
    const [pathname, search = ""] = raw.split("?");
    return {
      pathname: normalizePath(pathname),
      search: search ? `?${search}` : "",
      params: new URLSearchParams(search),
    };
  }
  return {
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
    params: new URLSearchParams(window.location.search),
  };
}

export function normalizePath(path) {
  if (!path || path === "/index.html") return "/";
  let cleaned = path.replace(/\/index\.html$/, "").replace(/\/+$/, "");
  if (!cleaned.startsWith("/")) cleaned = "/" + cleaned;
  return cleaned || "/";
}

export function buildHref(path) {
  if (!path) return useHashRouting ? "#/" : "/";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("mailto:")) {
    return path;
  }
  return useHashRouting ? `#${path}` : path;
}

export function navigate(path, { replace = false } = {}) {
  if (useHashRouting) {
    if (replace) {
      window.location.replace(`#${path}`);
    } else {
      window.location.hash = path;
    }
    return;
  }
  if (replace) {
    window.history.replaceState({}, "", path);
  } else {
    window.history.pushState({}, "", path);
  }
  window.scrollTo({ top: 0, behavior: "instant" });
  if (onRouteChangeCallback) {
    onRouteChangeCallback(getCurrentLocation());
  }
}

export function initRouter(callback) {
  onRouteChangeCallback = callback;

  window.addEventListener("popstate", () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    callback(getCurrentLocation());
  });

  if (useHashRouting) {
    window.addEventListener("hashchange", () => {
      window.scrollTo({ top: 0, behavior: "instant" });
      callback(getCurrentLocation());
    });
  }

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest("a[data-link]");
    if (!anchor) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const href = anchor.getAttribute("data-route") || anchor.getAttribute("href");
    if (!href || href.startsWith("http://") || href.startsWith("https://")) return;
    event.preventDefault();
    const cleaned = href.startsWith("#") ? href.slice(1) : href;
    navigate(cleaned);
  });

  callback(getCurrentLocation());
}
