(function () {
  if (document.getElementById("pt-overlay")) return;

  var overlay = document.createElement("div");
  overlay.id = "pt-overlay";
  overlay.innerHTML =
    '<div class="pt-header" id="pt-drag-handle">' +
    "<span>LeetNudge Focus</span>" +
    '<span style="cursor:pointer;" id="pt-close" role="button" aria-label="Close focus timer">X</span>' +
    "</div>" +
    '<div class="pt-content">' +
    '<div style="margin-bottom:12px; display:flex; justify-content:space-between">Session Time: <span id="pt-timer">00:00</span></div>' +
    '<div style="margin-bottom:12px; display:flex; justify-content:space-between">Typing Speed: <span class="text-green" id="pt-wpm">0 WPM</span></div>' +
    '<div style="font-size:12px; opacity:0.75">Typing speed is measured from your key presses on this page. Nothing leaves your browser.</div>' +
    "</div>";
  document.body.appendChild(overlay);

  var handle = document.getElementById("pt-drag-handle");
  var closeBtn = document.getElementById("pt-close");
  var timerEl = document.getElementById("pt-timer");
  var wpmEl = document.getElementById("pt-wpm");
  var isDragging = false;
  var offsetX = 0;
  var offsetY = 0;
  var startedAt = Date.now();
  var chars = 0;

  handle.addEventListener("mousedown", function (e) {
    isDragging = true;
    offsetX = e.clientX - overlay.offsetLeft;
    offsetY = e.clientY - overlay.offsetTop;
  });
  document.addEventListener("mousemove", function (e) {
    if (!isDragging) return;
    overlay.style.left = e.clientX - offsetX + "px";
    overlay.style.top = e.clientY - offsetY + "px";
    overlay.style.bottom = "auto";
    overlay.style.right = "auto";
  });
  document.addEventListener("mouseup", function () {
    isDragging = false;
  });
  closeBtn.addEventListener("click", function () {
    overlay.classList.add("pt-hidden");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) chars++;
  });

  setInterval(function () {
    var elapsed = Date.now() - startedAt;
    var totalSeconds = Math.floor(elapsed / 1000);
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    timerEl.textContent =
      (minutes < 10 ? "0" : "") + minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
    wpmEl.textContent = self.LeetNudgeLogic.computeWpm(chars, elapsed) + " WPM";
  }, 1000);
})();
