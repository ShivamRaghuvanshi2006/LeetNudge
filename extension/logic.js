/* Shared helpers for the LeetNudge browser extension. Pure functions, no browser APIs. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.LeetNudgeLogic = factory();
})(typeof self !== "undefined" ? self : this, function () {
  function normalizeTitle(raw) {
    return String(raw || "")
      .replace(/\s*[-|]\s*LeetCode\s*$/i, "")
      .replace(/^LeetCode\s*[-|]\s*/i, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Adds a solved problem once, updating the timestamp when it is seen again.
  function mergeSolved(list, title, timestamp) {
    const clean = normalizeTitle(title);
    const out = Array.isArray(list) ? list.slice() : [];
    if (!clean) return out;
    const at = Number(timestamp) || Date.now();
    const key = clean.toLowerCase();
    const i = out.findIndex(function (item) {
      return item && normalizeTitle(item.title).toLowerCase() === key;
    });
    if (i >= 0) {
      out[i] = Object.assign({}, out[i], {
        title: clean,
        timestamp: at,
        attempts: (Number(out[i].attempts) || 1) + 1,
      });
    } else {
      out.push({ title: clean, timestamp: at, attempts: 1 });
    }
    return out.sort(function (a, b) {
      return (b.timestamp || 0) - (a.timestamp || 0);
    });
  }

  function computeWpm(charCount, elapsedMs) {
    if (!charCount || !elapsedMs || elapsedMs <= 0) return 0;
    var minutes = elapsedMs / 60000;
    return Math.max(0, Math.round((charCount / 5) / minutes));
  }

  function isAcceptedText(text) {
    return /\bAccepted\b/.test(String(text || ""));
  }

  return {
    normalizeTitle: normalizeTitle,
    mergeSolved: mergeSolved,
    computeWpm: computeWpm,
    isAcceptedText: isAcceptedText,
  };
});
