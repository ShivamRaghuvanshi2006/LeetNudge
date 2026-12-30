(function () {
  var problems = [];

  function hasStorage() {
    return typeof chrome !== "undefined" && chrome.storage && chrome.storage.local;
  }

  function formatDate(timestamp) {
    if (!timestamp) return "Unknown";
    return new Date(timestamp).toLocaleString();
  }

  function render() {
    var countEl = document.getElementById("stat-count");
    var attemptsEl = document.getElementById("stat-attempts");
    var lastEl = document.getElementById("stat-last");
    var listEl = document.getElementById("problem-list");
    var emptyEl = document.getElementById("empty-note");
    var totalAttempts = problems.reduce(function (sum, p) {
      return sum + (Number(p.attempts) || 1);
    }, 0);

    countEl.textContent = String(problems.length);
    attemptsEl.textContent = String(totalAttempts);
    lastEl.textContent = problems.length ? formatDate(problems[0].timestamp) : "—";
    listEl.textContent = "";
    emptyEl.classList.toggle("hidden", problems.length > 0);

    problems.forEach(function (problem) {
      var row = document.createElement("div");
      row.className = "dsa-item";
      var left = document.createElement("div");
      var title = document.createElement("strong");
      title.textContent = problem.title || "Untitled problem";
      left.appendChild(title);
      var meta = document.createElement("div");
      meta.style.fontSize = "12px";
      meta.style.opacity = "0.75";
      meta.textContent = "Last accepted " + formatDate(problem.timestamp);
      left.appendChild(meta);

      var right = document.createElement("span");
      right.className = "text-green";
      right.textContent = (Number(problem.attempts) || 1) + (Number(problem.attempts) > 1 ? " attempts" : " attempt");
      row.appendChild(left);
      row.appendChild(right);
      listEl.appendChild(row);
    });
  }

  function load() {
    if (!hasStorage()) {
      document.getElementById("empty-note").textContent =
        "Open this page from the installed extension to read its local storage.";
      document.getElementById("empty-note").classList.remove("hidden");
      return;
    }
    chrome.storage.local.get(["solvedProblems"], function (result) {
      problems = Array.isArray(result.solvedProblems) ? result.solvedProblems : [];
      problems.sort(function (a, b) {
        return (b.timestamp || 0) - (a.timestamp || 0);
      });
      render();
    });
  }

  function exportCsv() {
    var lines = [["Problem", "Attempts", "Last Accepted"].join(",")];
    problems.forEach(function (p) {
      var title = '"' + String(p.title || "").replace(/"/g, '""') + '"';
      lines.push([title, Number(p.attempts) || 1, '"' + formatDate(p.timestamp) + '"'].join(","));
    });
    var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "leetnudge-practice-log.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () {
      URL.revokeObjectURL(link.href);
    }, 1000);
  }

  document.getElementById("btn-export").addEventListener("click", exportCsv);
  document.getElementById("btn-refresh").addEventListener("click", load);
  load();
})();
