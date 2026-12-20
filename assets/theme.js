(function () {
  var root = document.documentElement;

  /* Theme select */
  var sel = document.getElementById("theme-select");
  if (sel) {
    sel.value = root.getAttribute("data-theme") || "light";
    sel.addEventListener("change", function () {
      root.setAttribute("data-theme", sel.value);
      try { localStorage.setItem("at-theme", sel.value); } catch (e) {}
    });
  }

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
