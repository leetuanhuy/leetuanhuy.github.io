(() => {
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const copyEmailBtn = document.getElementById("copy-email");
  const toast = document.getElementById("toast");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    const nextState = !isOpen;
    menuToggle.setAttribute("aria-expanded", String(nextState));
    menuToggle.textContent = nextState ? "Close" : "Menu";
    if (mobileMenu) {
      mobileMenu.hidden = !nextState;
    }
  });

  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle?.setAttribute("aria-expanded", "false");
      if (menuToggle) menuToggle.textContent = "Menu";
      if (mobileMenu) mobileMenu.hidden = true;
    });
  });

  let toastTimer;
  copyEmailBtn?.addEventListener("click", async () => {
    const email = copyEmailBtn.getAttribute("data-email");
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      toast?.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast?.classList.remove("show"), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
})();
