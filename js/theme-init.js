/* runs in <head> before first paint.
   1. apply a saved theme, so it never flashes the wrong colours. same key as the essays, so one choice covers both
   2. mark that js is on, so sections can start hidden and fade in (see reveal.js) without hiding them when js is off */
document.documentElement.classList.add("js");
try {
  var t = localStorage.getItem("os-theme");
  if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t);
} catch (e) {}
