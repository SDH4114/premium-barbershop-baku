document.addEventListener("DOMContentLoaded", () => {
  const now = new Date();
  document.documentElement.style.setProperty("--loaded-at", now.toISOString());
});
