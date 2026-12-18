/* Chisel activity monitor: presentation only; does not fetch, sign, or broadcast. */
(function () {
  "use strict";

  const byId = id => document.getElementById(id);
  const monitor = byId("chiselActivityMonitor");
  const clock = byId("activityClock");
  const badge = byId("activityPulse");
  const stream = byId("activityStream");
  const records = byId("activityRecords");
  const proxy = byId("activityProxyState");
  const current = byId("activityCurrent");
  const originalActivity = typeof window.chiselActivity === "function"
    ? window.chiselActivity
    : function () {};

  if (!monitor || !clock || !badge || !stream || !records || !proxy || !current) return;

  let lastStatusAt = Date.now();
  let pulseTimer = null;

  function tick() {
    clock.textContent = new Date().toLocaleTimeString([], {
      hour: "2-digit", minute: "2-digit", second: "2-digit"
    });
  }

  function state(value) {
    if (value !== "idle") lastStatusAt = Date.now();
    monitor.dataset.state = value;
    badge.textContent = value === "error" ? "ERROR" :
      value === "busy" ? "WORKING" :
      value === "ok" ? "READY" : "IDLE";
  }

  const active = new Map();
  function showActive() {
    if (!active.size || current.dataset.latched === "error" || monitor.dataset.state === "error") return;
    const message = Array.from(active.values()).at(-1);
    if (current.textContent !== message) current.textContent = message;
    current.title = message;
    current.dataset.level = "busy";
    state("busy");
  }
  window.chiselBeginActivity = function (label) {
    const key = {};
    const message = "Please wait: " + clean(label, 200);
    active.set(key, message);
    showActive();
    return function () {
      if (!active.delete(key)) return;
      if (active.size) showActive();
      else if (current.dataset.latched !== "error" && monitor.dataset.state !== "error" && current.textContent.startsWith("Please wait: ")) {
        current.textContent = "Chisel: Ready";
        current.title = current.textContent;
        current.dataset.level = "info";
        state("ok");
      }
    };
  };

  function pulse() {
    clock.classList.remove("activityClockPulse");
    // Replay the animation only when a real activity event arrives.
    void clock.offsetWidth;
    clock.classList.add("activityClockPulse");
    if (pulseTimer) clearTimeout(pulseTimer);
    pulseTimer = setTimeout(() => clock.classList.remove("activityClockPulse"), 750);
  }

  function clean(value, limit) {
    const diagnostics = window.CHISEL_DIAGNOSTICS;
    const raw = String(value == null ? "" : value).replace(/\\s+/g, " ").trim();
    return diagnostics && typeof diagnostics.clean === "function"
      ? diagnostics.clean(raw, limit || 220)
      : raw.slice(0, limit || 220);
  }

  function syncStream() {
    const caption = byId("portalIndexCaption");
    const label = (caption && caption.textContent || "").split(":")[0].trim();
    if (label && label.length < 90) {
      // The caption's trailing address is deliberately not repeated in the header.
      stream.textContent = label;
      return;
    }
    const select = byId("portalThunderwordSelect");
    const option = select && select.selectedOptions && select.selectedOptions[0];
    stream.textContent = option ? option.textContent.trim() : "Waiting for stream";
  }

  function syncRecords() {
    const count = byId("portalExplorerCount");
    const value = count && count.textContent.trim().replace(/\\s+/g, " ");
    records.textContent = value ? value.slice(0, 72) : "Records: pending";
  }

  function syncProxy() {
    const status = byId("portalFileProxyHealth");
    const value = status && status.textContent.trim().replace(/\\s+/g, " ");
    // Report only the component's actual status, never infer a connection.
    proxy.textContent = value ? value.slice(0, 90) : "FileProxy: untested";
  }

  function isFailure(message, level) {
    return level ? level === "error" : /error|fail|rejected|timeout|unavailable/i.test(message);
  }

  function renderEvent(source, message, level) {
    const src = String(source || "Chisel").trim();
    const msg = String(message || "").trim();
    if (!msg) return;
    const failure = isFailure(msg, level);
    const working = /start|load|check|fetch|connect|build|sign|broadcast|wait|query|index|resolv|sync|pending/i.test(msg);
    const success = /ready|initialized|updated|connected|complete|loaded|confirmed|accepted|finished/i.test(msg);
    const nextState = failure ? "error" : level === "warn" || (src === "Share" && /cancel/i.test(msg)) ? "idle" : success ? "ok" : working ? "busy" : null;

    // Every real subsystem event replaces the generic startup label.
    current.textContent = clean(src + ": " + msg, 240);
    current.title = current.textContent;
    current.dataset.level = failure ? "error" : level === "warn" ? "warn" : working && !success ? "busy" : "info";
    if (nextState) state(nextState);
    pulse();
  }

  window.chiselActivity = function (source, message, level, detail) {
    originalActivity.apply(this, arguments);
    const src = String(source || "");
    const msg = String(message || "");
    const failure = isFailure(msg, level);

    // Do not erase a latched signing error with background Portal activity.
    if (!(current.dataset.latched === "error" && !failure) && (!active.size || failure || src === "Send")) {
      renderEvent(src, detail || msg, level);
    }

    if (src === "Portal" && document.body.dataset.mode === "portal" &&
        current.dataset.latched !== "error") {
      current.dataset.level = failure ? "error" : /loading|pending/i.test(msg) ? "busy" : "info";
    }
    showActive();
    if (src === "FileProxy") syncProxy();
    syncStream();
    syncRecords();
  };

  const watchText = (id, sync) => {
    const element = byId(id);
    if (element) new MutationObserver(sync).observe(element, {
      childList: true, subtree: true, characterData: true
    });
  };
  watchText("portalIndexCaption", syncStream);
  watchText("portalExplorerCount", syncRecords);
  watchText("portalFileProxyHealth", syncProxy);
  byId("portalThunderwordSelect")?.addEventListener("change", syncStream);

  state("busy");
  const ownsClock = !window.chiselClockStarted;
  if (ownsClock) tick();
  function finishBoot() {
    if (!active.size && monitor.dataset.state === "busy" && /^(Please wait: loading Chisel|Loading )/i.test(current.textContent)) {
      current.textContent = "Chisel: Ready";
      current.dataset.level = "info";
      state("ok");
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", finishBoot, {once:true});
  else finishBoot();
  syncStream();
  syncRecords();
  syncProxy();
  setInterval(() => {
    if (ownsClock) tick();
    // A ticking clock alone must not imply an active network connection.
    if (!active.size && lastStatusAt && Date.now() - lastStatusAt > 12000 &&
        (monitor.dataset.state === "ok" || monitor.dataset.state === "busy")) {
      state("idle");
    }
  }, 1000);
})();
