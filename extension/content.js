(function () {
  var lastSent = { key: "", at: 0 };

  function sendAccepted(title) {
    var now = Date.now();
    if (lastSent.key === title && now - lastSent.at < 15000) return;
    lastSent = { key: title, at: now };
    chrome.runtime.sendMessage({
      type: "PROBLEM_SOLVED",
      data: { title: title, timestamp: now },
    });
  }

  function detectCompletion() {
    var marker = document.querySelector('[data-e2e-locator="submission-result"]');
    if (!marker || !self.LeetNudgeLogic.isAcceptedText(marker.textContent)) return;
    var title = self.LeetNudgeLogic.normalizeTitle(document.title);
    if (title) sendAccepted(title);
  }

  setInterval(detectCompletion, 2000);
})();
