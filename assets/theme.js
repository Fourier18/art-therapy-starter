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
})();
