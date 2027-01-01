(function () {
  "use strict";

  const STATUS_URL = "https://raw.githubusercontent.com/johnrigler/chisel_2026/main/data/gallery/status.json";
  const status = document.getElementById("portalGalleryStatus");
  const toggle = document.getElementById("portalGalleryToggle");
  if (!status || !toggle) return;

  function count(value) {
    return Number.isSafeInteger(value) && value >= 0 ? value.toLocaleString() : "unknown";
  }

  function render(data) {
    const updated = new Date(data.lastSuccessfulUpdate);
    const when = Number.isNaN(updated.getTime()) ? "unknown time" : updated.toLocaleString();
    const images = data.imageCounts || {};
    const byChain = images.byChain || {};
    const thumbs = data.thumbnailCounts || {};
    const chains = data.chains || {};
    const bsv = chains.bsv || {};
    const mvc = chains.mvc || {};
    status.textContent = "Last successful refresh: " + when +
      " · " + count(images.records == null ? data.imageCount : images.records) + " image records" +
      " · " + count(images.uniqueAssets) + " unique assets" +
      " · " + count(thumbs.records) + " thumbnails (" + count(thumbs.uniqueAssets) + " unique)" +
      " · BSV " + count(byChain.bsv) + " images / height " + count(bsv.indexedHeight) +
      " · MVC " + count(byChain.mvc) + " images / height " + count(mvc.indexedHeight);
  }

  let galleryOverride = null;

  function updateVisibility() {
    const queryGallery = new URLSearchParams(window.location.search).get("view") === "gallery";
    const active = galleryOverride === null
      ? toggle.getAttribute("aria-pressed") === "true" || queryGallery
      : galleryOverride;
    status.hidden = !active;
  }

  async function refresh() {
    try {
      const response = await fetch(STATUS_URL, {cache: "no-store"});
      if (!response.ok) throw new Error("HTTP " + response.status);
      const data = await response.json();
      if (!data || data.schema !== "chisel-gallery-status-v1") throw new Error("Invalid gallery status");
      render(data);
    } catch (error) {
      status.textContent = "Gallery status unavailable.";
    }
  }

  toggle.addEventListener("click", function () {
    window.setTimeout(function () {
      galleryOverride = toggle.getAttribute("aria-pressed") === "true";
      updateVisibility();
    }, 0);
  });
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) refresh();
  });
  updateVisibility();
  refresh();
}());
