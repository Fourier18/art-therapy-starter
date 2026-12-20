(function () {
  var picker = document.getElementById("theme-picker");
  if (!picker) return;
  picker.value = document.documentElement.getAttribute("data-theme") || "light";
  picker.addEventListener("change", function () {
    document.documentElement.setAttribute("data-theme", picker.value);
    try { localStorage.setItem("at-theme", picker.value); } catch (e) {}
  });
})();
