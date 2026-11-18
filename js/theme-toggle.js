/* the sun button in the footer: flips between light and dark and remembers the choice */
(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  if (!themeBtn) return;

  function isDark() {
    var t = root.getAttribute("data-theme");
    if (t === "dark") return true;
    if (t === "light") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function labelTheme() {
    themeBtn.setAttribute("aria-label", isDark() ? "Switch to light theme" : "Switch to dark theme");
  }

  labelTheme();
  themeBtn.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("os-theme", next); } catch (e) {}
    labelTheme();
  });
})();
