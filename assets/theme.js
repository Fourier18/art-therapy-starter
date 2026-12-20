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

  /* Ladder progress */
  var KEY = "at-ladder";
  var done = [];
  try { done = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { done = []; }
  var buttons = document.querySelectorAll(".climb");
  var rects = document.querySelectorAll("#hero-ladder .rg");
  var count = document.getElementById("progress-count");

  function render() {
    buttons.forEach(function (b) {
      var n = Number(b.getAttribute("data-rung"));
      var on = done.indexOf(n) !== -1;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.textContent = on ? "Added" : "Add this color";
      var li = document.getElementById("rung-" + n);
      if (li) li.classList.toggle("done", on);
    });
    rects.forEach(function (r) {
      var n = Number(r.getAttribute("data-rung"));
      r.classList.toggle("on", done.indexOf(n) !== -1);
    });
    if (count) {
      count.textContent = done.length === 0 ? "Your palette is empty so far"
        : done.length === 6 ? "Full palette, all 6 colors"
        : done.length + " of 6 colors in your palette";
    }
  }
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var n = Number(b.getAttribute("data-rung"));
      var i = done.indexOf(n);
      if (i === -1) done.push(n); else done.splice(i, 1);
      var li = document.getElementById("rung-" + n);
      if (li && i === -1) {
        li.classList.remove("just"); void li.offsetWidth; li.classList.add("just");
      }
      try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {}
      render();
    });
  });
  render();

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
