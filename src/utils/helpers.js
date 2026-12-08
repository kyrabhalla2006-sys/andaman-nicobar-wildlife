/* ==========================================================================
   HTML ESCAPING, REPLACEABLE MEDIA & LOGO RENDERERS, AND UI UTILITIES
   ========================================================================== */

import { BRAND_ASSETS, getMedia } from "../data/mediaRegistry.js";

export function esc(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function assetUrl(path) {
  if (!path) return "";
  if (
    path.startsWith("data:") ||
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("public/") ||
    path.startsWith("images/") ||
    path.startsWith("logo/")
  ) {
    return path;
  }
  const useRelativeAssets =
    window.location.protocol === "file:" ||
    window.location.hostname.endsWith(".github.io") ||
    window.location.pathname.endsWith(".html");
  if (useRelativeAssets) {
    if (path.startsWith("/assets/")) return "public" + path;
    if (path.startsWith("/")) return path.slice(1);
  }
  return path;
}

/**
 * Renders the user's replaceable SVG brand logo asset:
 * - variant="white" -> /logo/logo.svg (transparent / dark hero navbar)
 * - variant="blue" | "default" -> /logo/logo_S.svg (scrolled white navbar, mobile drawer, footer)
 */
export function renderLogo(variant = "blue", slotLocation = "GENERAL", className = "brand-logo-img") {
  const asset = variant === "white" ? BRAND_ASSETS.logoWhite : BRAND_ASSETS.logoBlue;
  const resolvedSrc = assetUrl(asset.src);
  return `<!-- LOGO SLOT: ${esc(slotLocation)} | Replace: ${esc(asset.src)} | User-supplied SVG brand logo -->
<img src="${esc(resolvedSrc)}" alt="${esc(asset.alt)}" class="${esc(className)}" decoding="async" />`;
}

/**
 * Renders any registered photograph with mandatory replacement comment,
 * configurable crop, priority/lazy loading, and fallback protection.
 */
export function renderPhoto(mediaKey, options = {}) {
  const {
    className = "",
    priority = false,
    altOverride = null,
    overrides = {},
    customSrc = null,
  } = options;
  const media = getMedia(mediaKey, overrides);
  const src = assetUrl(customSrc || media.src);
  const fallbackSrc = assetUrl("/images/home/fallback-image-placeholder.svg");
  const alt = altOverride || media.alt;
  const loadingAttr = priority ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  const styleAttr = media.crop ? `style="object-position:${esc(media.crop)};"` : "";

  return `<!-- IMAGE SLOT: ${esc(media.slot)} | Replace: ${esc(media.src)} | Purpose: ${esc(media.purpose)} -->
<img src="${esc(src)}" alt="${esc(alt)}" class="${esc(className)}" ${loadingAttr} decoding="async" ${styleAttr} onerror="this.onerror=null;this.src='${esc(fallbackSrc)}';" />`;
}

export function formatDate(dateStr) {
  if (!dateStr) return "Date unavailable";
  const d = new Date(dateStr + (dateStr.length === 10 ? "T00:00:00" : ""));
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function generateId(prefix) {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${num}`;
}

export function showToast(message) {
  let stack = document.getElementById("toast-stack");
  if (!stack) {
    stack = document.createElement("div");
    stack.id = "toast-stack";
    stack.className = "toast-stack";
    stack.setAttribute("aria-live", "polite");
    document.body.appendChild(stack);
  }
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 280ms ease";
    setTimeout(() => el.remove(), 300);
  }, 4200);
}
