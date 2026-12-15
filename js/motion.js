/* Motion for dariomap.com (preview).
   Animations run only without
   prefers-reduced-motion. */
(function () {
  /* the build robot that pre-renders pages must see them without motion */
  if (navigator.webdriver) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  if (!reduce) root.classList.add("motion");

  var hero = document.querySelector(".hero");

  /* 1. field labels get their position for the stagger */
  Array.prototype.forEach.call(document.querySelectorAll(".hero .fields span"), function (s, i) {
    s.style.setProperty("--i", i);
  });

  /* coordinates typed one character at a time */
  var coords = document.querySelector(".hero .coords");
  if (coords && !reduce) {
    var text = coords.textContent;
    coords.textContent = "";
    var c = 0;
    setTimeout(function tick() {
      coords.textContent = text.slice(0, ++c);
      if (c < text.length) setTimeout(tick, 45);
      else coords.classList.add("done");
    }, 1300);
  }

  if (reduce || !("IntersectionObserver" in window)) return;

  /* 3. reveal sections and cards on scroll */
  var targets = document.querySelectorAll(
    "main section.block .wrap > *, .about-grid > div:first-child, .res-card, .side-card, .pub, .course, .material-list li"
  );
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  var seen = new WeakSet();
  function watch(list) {
    var groups = new Map();
    Array.prototype.forEach.call(list, function (el) {
      if (seen.has(el) || el.closest(".hero, .page-title")) return;
      seen.add(el);
      /* a container whose own rows or cards animate is left still */
      if (el.querySelector(".res-card, .side-card, .pub, .course, .material-list li")) return;
      var parent = el.parentElement;
      var n = groups.get(parent) || 0;
      groups.set(parent, n + 1);
      el.style.setProperty("--i", Math.min(n, 6));
      el.classList.add("reveal");
      io.observe(el);
    });
  }
  watch(targets);

  /* cards that site.js renders later (tabs on Resources) */
  var mo = new MutationObserver(function () {
    watch(document.querySelectorAll(".res-card:not(.reveal), .pub:not(.reveal), .course:not(.reveal), .material-list li:not(.reveal)"));
  });
  mo.observe(document.querySelector("main") || document.body, { childList: true, subtree: true });
})();
