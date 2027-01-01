/* Lightweight interactions: reading progress, margin TOC spy + footer avoidance,
   citation popovers, and keyboard-accessible figure lightbox. Zero dependencies. */
(function () {
  "use strict";

  /* 1. Reading progress hairline */
  const progressBar = document.querySelector(".progress-bar");
  if (progressBar) {
    const updateProgress = () => {
      const top = window.scrollY || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const pct = height > 0 ? Math.min(100, Math.max(0, (top / height) * 100)) : 0;
      progressBar.style.width = pct.toFixed(2) + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();
  }

  /* 2. Quiet margin TOC scroll-spy + hide cleanly when footer approaches */
  const marginToc = document.querySelector(".margin-toc");
  const tocLinks = Array.from(document.querySelectorAll(".margin-toc a[href^='#']"));
  if (tocLinks.length > 0 && "IntersectionObserver" in window) {
    const targets = tocLinks
      .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
      .filter(Boolean);

    const setActive = (id) => {
      tocLinks.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-12% 0px -70% 0px", threshold: 0 }
    );

    targets.forEach((el) => observer.observe(el));

    const footer = document.querySelector(".site-footer");
    if (marginToc && footer) {
      const footerObserver = new IntersectionObserver(
        (entries) => {
          marginToc.classList.toggle("is-hidden-footer", entries[0].isIntersecting);
        },
        { rootMargin: "0px 0px 80px 0px", threshold: 0 }
      );
      footerObserver.observe(footer);
    }
  }

  /* 3. Hoverable & focusable citation preview popover (WCAG 1.4.13 compliant) */
  const citeLinks = document.querySelectorAll("sup.cite a[href^='#ref-']");
  if (citeLinks.length > 0) {
    const popover = document.createElement("div");
    popover.id = "cite-popover";
    popover.className = "cite-popover";
    popover.setAttribute("role", "tooltip");
    document.body.appendChild(popover);

    let hideTimer = null;
    let activeLink = null;

    const showPopover = (link) => {
      clearTimeout(hideTimer);
      const refEl = document.getElementById(link.getAttribute("href").slice(1));
      if (!refEl) return;

      if (activeLink && activeLink !== link) {
        activeLink.removeAttribute("aria-describedby");
      }
      activeLink = link;
      link.setAttribute("aria-describedby", popover.id);

      popover.innerHTML = refEl.innerHTML;
      const rect = link.getBoundingClientRect();
      const popWidth = Math.min(360, window.innerWidth - 24);
      let left = rect.left + rect.width / 2 - popWidth / 2;
      left = Math.max(12, Math.min(left, window.innerWidth - popWidth - 12));

      popover.style.width = popWidth + "px";
      popover.style.left = left + "px";

      const popHeight = popover.offsetHeight || 110;
      if (rect.top > popHeight + 24) {
        popover.style.top = "auto";
        popover.style.bottom = window.innerHeight - rect.top + 10 + "px";
      } else {
        popover.style.bottom = "auto";
        popover.style.top = rect.bottom + 10 + "px";
      }

      popover.classList.add("is-visible");
    };

    const closePopoverNow = () => {
      clearTimeout(hideTimer);
      popover.classList.remove("is-visible");
      if (activeLink) {
        activeLink.removeAttribute("aria-describedby");
        activeLink = null;
      }
    };

    const hidePopover = () => {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(closePopoverNow, 150);
    };

    popover.addEventListener("mouseenter", () => clearTimeout(hideTimer));
    popover.addEventListener("mouseleave", hidePopover);

    citeLinks.forEach((link) => {
      link.addEventListener("mouseenter", () => showPopover(link));
      link.addEventListener("focus", () => showPopover(link));
      link.addEventListener("mouseleave", hidePopover);
      link.addEventListener("blur", hidePopover);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && popover.classList.contains("is-visible")) {
        closePopoverNow();
      }
    });
  }

  /* 4. Keyboard-accessible lightbox with focus trap & focus restoration */
  const figureImgs = document.querySelectorAll("article.essay figure img");
  if (figureImgs.length > 0) {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Expanded figure");
    lightbox.setAttribute("aria-hidden", "true");

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "lightbox-close";
    closeBtn.setAttribute("aria-label", "Close expanded figure");
    closeBtn.innerHTML = "&times;";

    const imgEl = document.createElement("img");
    const capEl = document.createElement("div");
    capEl.className = "lightbox-caption";

    lightbox.appendChild(closeBtn);
    lightbox.appendChild(imgEl);
    lightbox.appendChild(capEl);
    document.body.appendChild(lightbox);

    let lastFocused = null;

    const openLightbox = (img) => {
      lastFocused = img;
      imgEl.src = img.currentSrc || img.src;
      imgEl.alt = img.alt;
      const fig = img.closest("figure");
      const cap = fig ? fig.querySelector("figcaption") : null;
      capEl.textContent = cap ? cap.textContent.trim() : img.alt;

      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
      lastFocused = null;
    };

    figureImgs.forEach((img) => {
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      img.setAttribute("aria-haspopup", "dialog");
      if (!img.getAttribute("aria-label")) {
        img.setAttribute("aria-label", "Expand figure: " + (img.alt || "illustration"));
      }
      img.addEventListener("click", () => openLightbox(img));
      img.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(img);
        }
      });
    });

    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeLightbox();
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox || e.target === imgEl) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "Tab") {
        // Hold keyboard focus inside the modal dialog
        e.preventDefault();
        closeBtn.focus();
      }
    });
  }
})();
