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
  /* Jump to section */
  var jump = document.getElementById("jump-select");
  if (jump) {
    jump.addEventListener("change", function () {
      var el = document.getElementById(jump.value);
      if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); }
      jump.value = "";
    });
  }
})();
