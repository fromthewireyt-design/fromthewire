// Share bar: copy link + native share sheet (when the browser supports it).
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".share-btn[data-copy]").forEach((btn) => {
    if (!navigator.clipboard) return;
    btn.hidden = false;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = "copied ✓";
      } catch {
        btn.textContent = "copy failed";
      }
      setTimeout(() => (btn.textContent = "copy link"), 2000);
    });
  });
  document.querySelectorAll(".share-btn[data-native]").forEach((btn) => {
    if (!navigator.share) return;
    btn.hidden = false;
    btn.addEventListener("click", () => {
      navigator.share({ title: btn.dataset.title, url: btn.dataset.native }).catch(() => {});
    });
  });
});
