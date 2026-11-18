/* fades each section in the first time it scrolls into view. the hidden starting state
   only applies under html.js and prefers-reduced-motion: no-preference (see sections.css) */
(function () {
  var bands = document.querySelectorAll(".band");
  function show(el) { el.classList.add("in"); }

  if (!("IntersectionObserver" in window)) { bands.forEach(show); return; }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -10% 0px" });

  bands.forEach(function (b) { io.observe(b); });
})();
