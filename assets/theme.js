(function () {
  var root = document.documentElement;

  /* Theme swatches */
  var swatches = document.querySelectorAll("[data-theme-pick]");
  function markTheme() {
    var cur = root.getAttribute("data-theme") || "light";
    swatches.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-theme-pick") === cur ? "true" : "false");
    });
  }
  swatches.forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.getAttribute("data-theme-pick");
      root.setAttribute("data-theme", t);
      try { localStorage.setItem("at-theme", t); } catch (e) {}
      markTheme();
    });
  });
  markTheme();

  /* Highlight the section you are in */
  var links = document.querySelectorAll("#jump a");
  var map = {};
  links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.removeAttribute("aria-current"); });
          var a = map[e.target.id];
          if (a) {
            a.setAttribute("aria-current", "true");
            var bar = document.getElementById("jump");
            var left = a.offsetLeft - bar.clientWidth / 2 + a.clientWidth / 2;
            bar.scrollTo({ left: left, behavior: "auto" });
          }
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }
})();
