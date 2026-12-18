// Apply the theme before first paint, without an inline script or event handler.
(() => {
  document.getElementById("roboto-font").rel = "stylesheet";
  const path = location.pathname;
  if (/^\/(?:app\/)?(?:webdesign|fosales|fomed)\/?$/i.test(path)) return;
  const dark = path.startsWith("/app/fohrm") ||
    (localStorage.getItem("fotech-theme") || localStorage.getItem("fotalent-theme")) === "dark";
  document.documentElement.classList.toggle("dark", dark);
})();
