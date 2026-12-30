importScripts("logic.js");

chrome.runtime.onMessage.addListener(function (message) {
  if (!message || message.type !== "PROBLEM_SOLVED" || !message.data) return;
  var title = message.data.title;
  chrome.storage.local.get(["solvedProblems"], function (result) {
    var updated = self.LeetNudgeLogic.mergeSolved(
      result.solvedProblems || [],
      title,
      message.data.timestamp || Date.now()
    );
    chrome.storage.local.set({ solvedProblems: updated });
  });
});
