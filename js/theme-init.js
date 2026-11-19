/* runs in <head> before first paint: apply a saved theme, so it never flashes the wrong colours.
   same key as the essays, so one choice covers both */
try {
  var t = localStorage.getItem("os-theme");
  if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t);
} catch (e) {}
