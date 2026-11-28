(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const copyBtn = document.getElementById("copy-email");
  const toast = document.getElementById("toast");
  let timer;

  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-email");
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      toast?.classList.add("show");
      clearTimeout(timer);
      timer = setTimeout(() => toast?.classList.remove("show"), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
})();
