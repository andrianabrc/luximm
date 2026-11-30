(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".mobile-menu");
  const flight = document.querySelector(".flythrough");
  const wideImage = document.querySelector(".scene-wide img");
  const nearLayer = document.querySelector(".scene-near");
  const nearImage = document.querySelector(".scene-near img");
  const vignette = document.querySelector(".flythrough-vignette");
  const initialCopy = document.querySelector(".hero-content");
  const arrivalCopy = document.querySelector(".arrival-copy");
  const arrivalLink = arrivalCopy?.querySelector("a");
  const progressLine = document.querySelector(".travel-progress span");
  const counter = document.querySelector(".travel-indicator");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = window.matchMedia("(max-width: 700px)");
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const ease = (t) => t * t * (3 - 2 * t);

  // Preview-only friction against casual copying. Delivered browser source
  // can always be inspected by a determined visitor; this is not DRM.
  const editable = (node) => node instanceof Element && !!node.closest("input, textarea, [contenteditable]");
  ["contextmenu", "copy", "cut", "dragstart", "selectstart"].forEach((type) => {
    document.addEventListener(type, (event) => {
      if (!editable(event.target)) event.preventDefault();
    });
  });
  document.addEventListener("keydown", (event) => {
    if (editable(event.target)) return;
    const key = event.key.toLowerCase();
    const command = event.ctrlKey || event.metaKey;
    const restrictedShortcut = (command && ["c", "u", "s", "p"].includes(key)) ||
      (command && event.shiftKey && ["i", "j", "c"].includes(key)) ||
      (event.metaKey && event.altKey && ["i", "j", "c"].includes(key)) || key === "f12";
    if (restrictedShortcut) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, { capture: true });

  function closeMenu() {
    if (!menu || !toggle) return;
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Apri menu");
    document.body.classList.remove("menu-open");
  }
  toggle?.addEventListener("click", () => {
    const opening = menu.hidden;
    menu.hidden = !opening;
    toggle.setAttribute("aria-expanded", String(opening));
    toggle.setAttribute("aria-label", opening ? "Chiudi menu" : "Apri menu");
    document.body.classList.toggle("menu-open", opening);
  });
  menu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 940) closeMenu();
  }, { passive: true });

  // Section reveals remain decorative: the page reads normally without JS.
  const items = document.querySelectorAll(".reveal");
  if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-motion");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    items.forEach((element) => observer.observe(element));
  }

  // Native, pinned scrolling: suitable for a standalone WordPress homepage section.
  if (flight && !prefersReducedMotion.matches) {
    document.documentElement.classList.add("js-flight");
  }
  let framePending = false;

  function updateScroll() {
    framePending = false;
    const y = window.scrollY || window.pageYOffset;
    const reduced = prefersReducedMotion.matches;
    const start = flight ? flight.getBoundingClientRect().top + y : 0;
    const distance = Math.max(1, (flight?.offsetHeight ?? 0) - window.innerHeight);
    const progress = clamp((y - start) / distance);
    const traveling = !reduced && !!flight && y < start + distance && y >= start;
    header?.classList.toggle("is-scrolled", y > 60 && !traveling);
    header?.classList.toggle("is-traveling", traveling);
    header?.classList.toggle("is-near-window", traveling && progress > 0.4);
    if (!flight || !wideImage || !nearLayer || !nearImage || !vignette || !initialCopy || !arrivalCopy || reduced) return;

    const camera = ease(clamp(progress / 0.74));
    const crossfade = ease(clamp((progress - 0.38) / 0.32));
    const firstCopyFade = ease(clamp((progress - 0.06) / 0.22));
    const endCopyFade = ease(clamp((progress - 0.75) / 0.17));
    const horizontalMove = mobile.matches ? 13 : 22;
    const scale = mobile.matches ? 1.92 : 2.42;
    wideImage.style.transform = `translate3d(${(-horizontalMove * camera).toFixed(2)}%,${(-1.5 * camera).toFixed(2)}%,0) scale(${(1.03 + (scale - 1.03) * camera).toFixed(3)})`;
    nearLayer.style.opacity = crossfade.toFixed(3);
    nearImage.style.transform = `scale(${(1.05 + 0.33 * ease(clamp((progress - 0.4) / 0.6))).toFixed(3)})`;
    vignette.style.opacity = (1 - 0.6 * ease(clamp((progress - 0.12) / 0.6))).toFixed(3);
    initialCopy.style.opacity = (1 - firstCopyFade).toFixed(3);
    initialCopy.style.transform = `translateY(${(-36 * firstCopyFade).toFixed(1)}px)`;
    initialCopy.style.pointerEvents = firstCopyFade > 0.8 ? "none" : "auto";
    arrivalCopy.style.opacity = endCopyFade.toFixed(3);
    arrivalCopy.style.transform = `translateY(${(30 * (1 - endCopyFade)).toFixed(1)}px)`;
    arrivalCopy.classList.toggle("is-active", endCopyFade > 0.8);
    arrivalCopy.setAttribute("aria-hidden", String(endCopyFade <= 0.8));
    if (arrivalLink) arrivalLink.tabIndex = endCopyFade > 0.8 ? 0 : -1;
    if (progressLine) progressLine.style.width = `${(progress * 100).toFixed(1)}%`;
    if (counter) counter.textContent = `${String(Math.min(4, Math.floor(progress * 4) + 1)).padStart(2, "0")} / 04`;
  }

  function scheduleScroll() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(updateScroll);
  }
  window.addEventListener("scroll", scheduleScroll, { passive: true });
  window.addEventListener("resize", scheduleScroll, { passive: true });
  prefersReducedMotion.addEventListener?.("change", () => {
    document.documentElement.classList.toggle("js-flight", !prefersReducedMotion.matches);
    scheduleScroll();
  });
  updateScroll();
})();
