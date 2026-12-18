(() => {
  document.getElementById("roboto-font").rel = "stylesheet";
  const path = location.pathname;
  if (/^\/(?:app\/)?(?:webdesign|fosales|fomed)\/?$/i.test(path)) return;
  const isFoHRM = path.startsWith("/app/fohrm");
  let dark = isFoHRM;
  try {
    dark = isFoHRM
      ? localStorage.getItem("fohrm-theme") !== "light"
      : (localStorage.getItem("fotech-theme") || localStorage.getItem("fotalent-theme")) === "dark";
  } catch {
    // Use the page default if browser storage is unavailable.
  }
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "only dark" : "only light";
})();
