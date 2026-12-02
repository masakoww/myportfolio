/* ==========================================================================
   NADAFFA SAKHO — STUDIO INTERACTION & MOTION CONTROLLER
   Implements: Dual Theme Toggle, GSAP Flip Filtering, Accessible Drawers &
   Modals (focus-trap + Escape + return-focus), Live Instagram Embeds,
   CV Preview Modal, Project Brief Builder, WIB Clock, and Desktop Cursor.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.STUDIO_DATA;
  if (!DATA) return;

  const prefersReducedMotion = () =>
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- TOAST NOTIFICATION ---------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("studio-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  /* ---------- THEME CONTROLLER (Dark Studio / Archival Paper Light) ---------- */
  function initTheme() {
    const btn = document.getElementById("theme-toggle");
    const sun = document.getElementById("icon-sun");
    const moon = document.getElementById("icon-moon");
    if (!btn) return;

    function applyTheme(theme, persist) {
      document.documentElement.setAttribute("data-theme", theme);
      const isLight = theme === "light";
      btn.setAttribute("aria-pressed", String(isLight));
      btn.setAttribute(
        "aria-label",
        isLight ? "Switch to Dark Studio theme" : "Switch to Light Paper theme",
      );
      if (sun && moon) {
        sun.classList.toggle("hidden", isLight);
        moon.classList.toggle("hidden", !isLight);
      }
      if (persist) {
        try {
          localStorage.setItem("studio-theme", theme);
        } catch (e) {}
      }
    }

    const current =
      document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current, false);

    btn.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "light"
          ? "dark"
          : "light";
      applyTheme(next, true);
      showToast(
        next === "light"
          ? "Switched to Archival Paper (Light)"
          : "Switched to Obsidian Studio (Dark)",
      );
    });
  }

  /* ---------- LIVE WIB (ASIA/JAKARTA) CLOCK ---------- */
  function initClock() {
    const el = document.getElementById("studio-clock");
    if (!el) return;

    function update() {
      try {
        const now = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        el.textContent = "WIB " + now;
      } catch (e) {
        el.textContent = "WIB UTC+7";
      }
    }
    update();
    setInterval(update, 30000);
  }

  /* ---------- MOBILE NAVIGATION ---------- */
  function initMobileNav() {
    const btn = document.getElementById("mobile-menu-btn");
    const panel = document.getElementById("mobile-nav-panel");
    if (!btn || !panel) return;

    function toggle(forceClose) {
      const isOpen = forceClose ? true : !panel.classList.contains("hidden");
      panel.classList.toggle("hidden", isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
    }

    btn.addEventListener("click", () => toggle(false));
    panel.querySelectorAll(".js-mobile-link, .js-open-cv, .js-open-brief").forEach((el) => {
      el.addEventListener("click", () => toggle(true));
    });
  }

  /* ---------- RENDER HERO PROOF LEDGER ---------- */
  function renderProofLedger() {
    const container = document.getElementById("proof-ledger");
    if (!container) return;

    container.innerHTML = DATA.proofMetrics
      .map(
        (m) => `
      <div class="space-y-1.5">
        <div class="font-mono-ed text-3xl sm:text-4xl font-medium tracking-tight text-accent-ed">${m.value}</div>
        <div class="font-sans-ed font-semibold text-sm text-studio">${m.label}</div>
        <div class="font-mono-ed text-[11px] text-muted-ed">${m.source}</div>
      </div>
    `,
      )
      .join("");
  }

  /* ---------- RENDER WORKS GRID ---------- */
  function renderWorks() {
    const grid = document.getElementById("works-grid");
    if (!grid) return;

    grid.innerHTML = DATA.caseStudies
      .map((item) => {
        const spanClass = item.featured
          ? "md:col-span-2 lg:col-span-2 work-card--featured"
          : "";
        const cursorLabel =
          item.mediaType === "instagram"
            ? "WATCH REEL"
            : item.mediaType === "website"
              ? "INSPECT WEB"
              : "OPEN CASE";

        const mediaStage =
          item.mediaType === "image"
            ? `
            <div class="work-media-img">
              <img
                src="${item.imageUrl}"
                alt="${item.title}"
                loading="lazy"
                width="800"
                height="500"
              />
            </div>`
            : `
            <div class="work-media-slate">
              <div class="slate-accent-bar" aria-hidden="true"></div>
              <div class="flex items-center justify-between gap-2 font-mono-ed text-[10.5px] uppercase tracking-[0.12em] text-muted-ed">
                <span>${item.slateCode}</span>
                <span>${item.year}</span>
              </div>
              <div class="my-auto py-4">
                <p class="slate-title-preview">${item.title}</p>
              </div>
              <div class="flex items-center justify-between gap-2 font-mono-ed text-[10.5px] uppercase tracking-[0.08em] text-muted-ed">
                <span>${item.client}</span>
                <span class="text-accent-ed inline-flex items-center gap-1.5">
                  ${item.mediaType === "instagram" ? "Interactive Reel" : "Live Platform"}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>
                </span>
              </div>
            </div>`;

        return `
          <button
            type="button"
            class="work-card ${spanClass}"
            data-work-id="${item.id}"
            data-category="${item.category}"
            data-cursor-label="${cursorLabel}"
          >
            ${mediaStage}
            <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div class="space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="font-mono-ed text-[11px] uppercase tracking-[0.1em] text-muted-ed">
                    ${item.index} / ${item.categoryLabel}
                  </span>
                  <span class="metric-badge">${item.headlineMetric}</span>
                </div>
                <h3 class="font-sans-ed font-bold text-lg sm:text-xl text-studio leading-snug">
                  ${item.title}
                </h3>
                <p class="text-muted-ed text-sm leading-relaxed line-clamp-2">
                  ${item.summary}
                </p>
              </div>
              <div class="pt-3 border-t border-studio flex items-center justify-between gap-2 font-mono-ed text-[11px] uppercase tracking-[0.08em] text-muted-ed">
                <span class="truncate">${item.role}</span>
                <span class="text-studio shrink-0 inline-flex items-center gap-1">
                  Open Case
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");
  }

  /* ---------- WORKS FILTER WITH GSAP FLIP ---------- */
  function initWorksFilter() {
    const filterWrap = document.getElementById("work-filters");
    const status = document.getElementById("works-count-status");
    if (!filterWrap) return;

    const buttons = Array.from(filterWrap.querySelectorAll(".filter-chip"));
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.dataset.filter;
        buttons.forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn)),
        );

        const cards = Array.from(document.querySelectorAll(".work-card"));
        const canFlip =
          typeof window.Flip !== "undefined" &&
          typeof window.gsap !== "undefined" &&
          !prefersReducedMotion();

        const state = canFlip ? window.Flip.getState(cards) : null;
        let visibleCount = 0;

        cards.forEach((card) => {
          const match = selected === "all" || card.dataset.category === selected;
          card.classList.toggle("is-hidden", !match);
          if (match) visibleCount++;
        });

        if (canFlip && state) {
          window.Flip.from(state, {
            duration: 0.45,
            ease: "power3.out",
            stagger: 0.03,
            absolute: false,
            onEnter: (elements) =>
              window.gsap.fromTo(
                elements,
                { opacity: 0, y: 16 },
                { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
              ),
          });
        }

        if (status) {
          status.textContent = `Showing ${visibleCount} of ${DATA.caseStudies.length} case studies · Select any card to inspect`;
        }
      });
    });
  }

  /* ---------- RENDER CAPABILITIES & TOOLKIT ---------- */
  function renderCapabilitiesAndToolkit() {
    const capGrid = document.getElementById("capabilities-grid");
    if (capGrid) {
      capGrid.innerHTML = DATA.capabilities
        .map(
          (cap) => `
        <article class="bg-surface border border-studio p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div class="space-y-4">
            <span class="font-mono-ed text-xs uppercase tracking-[0.14em] text-accent-ed">${cap.index}</span>
            <h3 class="font-sans-ed font-bold text-xl sm:text-2xl text-studio leading-tight">${cap.title}</h3>
            <p class="text-muted-ed text-sm sm:text-base leading-relaxed">${cap.description}</p>
            <ul class="space-y-2 pt-2">
              ${cap.deliverables
                .map(
                  (d) => `
                <li class="flex items-start gap-2.5 text-sm text-studio">
                  <span class="text-accent-ed font-mono-ed text-xs mt-0.5" aria-hidden="true">+</span>
                  <span>${d}</span>
                </li>`,
                )
                .join("")}
            </ul>
          </div>
          <div class="pt-4 border-t border-studio font-mono-ed text-[11px] leading-relaxed text-muted-ed">
            <strong class="text-studio font-medium uppercase tracking-[0.06em] block mb-1">Verified Proof</strong>
            ${cap.proof}
          </div>
        </article>
      `,
        )
        .join("");
    }

    const track = document.getElementById("toolkit-track");
    if (track) {
      const itemsHtml = DATA.toolkit
        .map(
          (t) => `
        <div class="toolkit-pill">
          <span class="text-accent-ed text-[10px] uppercase tracking-[0.1em]">${t.group}</span>
          <span>${t.name}</span>
        </div>
      `,
        )
        .join("");
      track.innerHTML = itemsHtml + itemsHtml;
    }

    const toggleBtn = document.getElementById("marquee-toggle");
    const marquee = document.getElementById("toolkit-marquee");
    if (toggleBtn && marquee) {
      toggleBtn.addEventListener("click", () => {
        const paused = marquee.classList.toggle("is-paused");
        toggleBtn.setAttribute("aria-pressed", String(paused));
        toggleBtn.textContent = paused ? "Resume Motion" : "Pause Motion";
      });
    }
  }

  /* ---------- RENDER EXPERIENCE LEDGER & HONORS ---------- */
  function renderExperience(filterTrack = "all") {
    const ledger = document.getElementById("experience-ledger");
    if (!ledger) return;

    const rows = DATA.experience.filter(
      (r) => filterTrack === "all" || r.track === filterTrack,
    );

    ledger.innerHTML = rows
      .map(
        (r) => `
      <article class="ledger-row grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-start">
        <div class="lg:col-span-3 font-mono-ed text-xs uppercase tracking-[0.08em] text-muted-ed pt-1">
          ${r.period}
        </div>
        <div class="lg:col-span-4 space-y-1">
          <h3 class="font-sans-ed font-bold text-lg text-studio">${r.org}</h3>
          <p class="font-serif-ed italic text-base text-accent-ed">${r.role}</p>
        </div>
        <div class="lg:col-span-5 space-y-2.5">
          <span class="metric-badge">${r.highlight}</span>
          <p class="text-muted-ed text-sm leading-relaxed">${r.summary}</p>
        </div>
      </article>
    `,
      )
      .join("");
  }

  function initExperienceFilters() {
    renderExperience("all");
    const wrap = document.getElementById("exp-filters");
    if (wrap) {
      const btns = Array.from(wrap.querySelectorAll(".filter-chip"));
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          btns.forEach((b) =>
            b.setAttribute("aria-pressed", String(b === btn)),
          );
          renderExperience(btn.dataset.expFilter);
        });
      });
    }

    const honorsList = document.getElementById("honors-list");
    if (honorsList) {
      honorsList.innerHTML = DATA.honors
        .map(
          (h) => `
        <div class="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
          <div>
            <h3 class="font-sans-ed font-semibold text-base text-studio">${h.title}</h3>
            <p class="text-sm text-muted-ed">${h.org}</p>
          </div>
          <span class="font-mono-ed text-xs text-accent-ed shrink-0">${h.date}</span>
        </div>
      `,
        )
        .join("");
    }
  }

  /* ---------- ACCESSIBLE OVERLAY & FOCUS-TRAP MANAGER ---------- */
  let activeOverlay = null;
  let lastOpener = null;

  function getFocusable(root) {
    return Array.from(
      root.querySelectorAll(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => el.offsetParent !== null);
  }

  function openOverlay(overlayEl, openerEl) {
    if (!overlayEl) return;
    if (activeOverlay && activeOverlay !== overlayEl) {
      closeOverlay(true);
    }

    lastOpener = openerEl || document.activeElement;
    activeOverlay = overlayEl;
    overlayEl.hidden = false;
    overlayEl.classList.add("is-open");
    document.body.classList.add("overlay-open");

    requestAnimationFrame(() => {
      overlayEl.classList.add("is-visible");
      const focusables = getFocusable(overlayEl);
      if (focusables.length > 0) {
        focusables[0].focus();
      }
    });
  }

  function closeOverlay(immediate = false) {
    if (!activeOverlay) return;
    const closing = activeOverlay;
    activeOverlay = null;
    closing.classList.remove("is-visible");
    document.body.classList.remove("overlay-open");

    const finish = () => {
      closing.classList.remove("is-open");
      closing.hidden = true;
      if (lastOpener && typeof lastOpener.focus === "function") {
        lastOpener.focus();
      }
      lastOpener = null;
    };

    if (immediate || prefersReducedMotion()) {
      finish();
    } else {
      setTimeout(finish, 280);
    }
  }

  document.addEventListener("keydown", (e) => {
    if (!activeOverlay) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeOverlay();
      return;
    }
    if (e.key === "Tab") {
      const focusables = getFocusable(activeOverlay);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- CASE STUDY DRAWER ---------- */
  let activeCaseIndex = 0;

  function renderCaseStudyContent(index) {
    const studies = DATA.caseStudies;
    activeCaseIndex = (index + studies.length) % studies.length;
    const item = studies[activeCaseIndex];

    const kicker = document.getElementById("case-drawer-kicker");
    const body = document.getElementById("case-drawer-body");
    const counter = document.getElementById("case-counter");

    if (kicker) {
      kicker.textContent = `${item.index} / ${item.categoryLabel} · ${item.year}`;
    }
    if (counter) {
      counter.textContent = `${item.index} / ${String(studies.length).padStart(2, "0")}`;
    }
    if (!body) return;

    let mediaBlock = "";
    if (item.mediaType === "image") {
      mediaBlock = `
        <div class="border border-studio bg-surface overflow-hidden">
          <img
            src="${item.imageUrl}"
            alt="${item.title}"
            class="w-full h-auto max-h-[440px] object-cover"
          />
          <div class="px-4 py-3 border-t border-studio flex items-center justify-between gap-3">
            <span class="font-mono-ed text-[11px] uppercase text-muted-ed">Full-Resolution Asset</span>
            <a href="${item.externalUrl}" target="_blank" rel="noopener" class="font-mono-ed text-[11px] uppercase text-accent-ed hover:underline">
              Open Original ↗
            </a>
          </div>
        </div>
      `;
    } else if (item.mediaType === "instagram") {
      mediaBlock = `
        <div class="border border-studio bg-surface p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="font-mono-ed text-[11px] uppercase tracking-[0.12em] text-accent-ed block">${item.slateCode}</span>
              <p class="text-sm text-muted-ed mt-0.5">Hosted on Instagram · Load inline player or open directly.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                id="load-ig-embed-btn"
                class="btn-secondary !min-h-[38px] !px-3.5 !text-[11px]"
                data-embed-url="${item.embedUrl}"
              >
                Load Inline Preview
              </button>
              <a
                href="${item.externalUrl}"
                target="_blank"
                rel="noopener"
                class="btn-primary !min-h-[38px] !px-3.5 !text-[11px]"
              >
                Open on Instagram ↗
              </a>
            </div>
          </div>
          <div id="ig-embed-slot" class="hidden"></div>
        </div>
      `;
    } else {
      mediaBlock = `
        <div class="border border-studio bg-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span class="font-mono-ed text-[11px] uppercase tracking-[0.12em] text-accent-ed block">${item.slateCode}</span>
            <p class="font-sans-ed font-semibold text-base text-studio mt-1">${item.externalUrl}</p>
            <p class="text-sm text-muted-ed mt-0.5">Live production web platform maintained with SEO &amp; editorial UI/UX.</p>
          </div>
          <a href="${item.externalUrl}" target="_blank" rel="noopener" class="btn-primary shrink-0">
            Visit Live Site ↗
          </a>
        </div>
      `;
    }

    body.innerHTML = `
      <div class="space-y-3">
        <h2 id="case-drawer-title" class="font-serif-ed italic text-3xl sm:text-4xl font-semibold text-studio leading-tight">
          ${item.title}
        </h2>
        <div class="flex flex-wrap gap-x-6 gap-y-1 font-mono-ed text-xs text-muted-ed">
          <span><strong class="text-studio">Client:</strong> ${item.client}</span>
          <span><strong class="text-studio">Role:</strong> ${item.role}</span>
        </div>
      </div>

      <!-- Verified Metrics Strip -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        ${item.metrics
          .map(
            (m) => `
          <div class="bg-surface border border-studio p-4">
            <div class="font-mono-ed text-xl font-medium text-accent-ed">${m.value}</div>
            <div class="text-xs text-muted-ed mt-1">${m.label}</div>
          </div>
        `,
          )
          .join("")}
      </div>

      ${mediaBlock}

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
        <div class="space-y-2">
          <h3 class="font-mono-ed text-[11px] uppercase tracking-[0.14em] text-accent-ed">The Challenge</h3>
          <p class="text-sm text-muted-ed leading-relaxed">${item.challenge}</p>
        </div>
        <div class="space-y-2">
          <h3 class="font-mono-ed text-[11px] uppercase tracking-[0.14em] text-accent-ed">Direction &amp; Execution</h3>
          <p class="text-sm text-muted-ed leading-relaxed">${item.execution}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-studio">
        <div class="space-y-2.5">
          <h3 class="font-mono-ed text-[11px] uppercase tracking-[0.14em] text-muted-ed">Deliverables</h3>
          <ul class="space-y-1.5 text-sm text-studio">
            ${item.deliverables.map((d) => `<li>+ ${d}</li>`).join("")}
          </ul>
        </div>
        <div class="space-y-2.5">
          <h3 class="font-mono-ed text-[11px] uppercase tracking-[0.14em] text-muted-ed">Production Stack</h3>
          <div class="flex flex-wrap gap-2">
            ${item.tools
              .map(
                (t) =>
                  `<span class="px-2.5 py-1 bg-surface border border-studio font-mono-ed text-[11px] text-studio">${t}</span>`,
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    body.scrollTop = 0;

    const embedBtn = document.getElementById("load-ig-embed-btn");
    const embedSlot = document.getElementById("ig-embed-slot");
    if (embedBtn && embedSlot) {
      embedBtn.addEventListener("click", () => {
        const url = embedBtn.dataset.embedUrl;
        embedSlot.classList.remove("hidden");
        embedSlot.innerHTML = `
          <iframe
            src="${url}"
            title="${item.title} Instagram preview"
            class="ig-embed-frame"
            loading="lazy"
            allowfullscreen
          ></iframe>
        `;
        embedBtn.textContent = "Preview Loaded";
        embedBtn.disabled = true;
        embedBtn.style.opacity = "0.55";
      });
    }
  }

  function initOverlays() {
    const caseDrawer = document.getElementById("case-drawer");
    const cvModal = document.getElementById("cv-modal");
    const cvFrame = document.getElementById("cv-preview-frame");
    const briefDrawer = document.getElementById("brief-drawer");

    // Open Case Study Drawer on card click
    const worksGrid = document.getElementById("works-grid");
    if (worksGrid && caseDrawer) {
      worksGrid.addEventListener("click", (e) => {
        const card = e.target.closest(".work-card");
        if (!card) return;
        const idx = DATA.caseStudies.findIndex(
          (c) => c.id === card.dataset.workId,
        );
        if (idx >= 0) {
          renderCaseStudyContent(idx);
          openOverlay(caseDrawer, card);
        }
      });
    }

    document.getElementById("case-prev-btn")?.addEventListener("click", () => {
      renderCaseStudyContent(activeCaseIndex - 1);
    });
    document.getElementById("case-next-btn")?.addEventListener("click", () => {
      renderCaseStudyContent(activeCaseIndex + 1);
    });

    // Open CV Preview Modal
    document.querySelectorAll(".js-open-cv").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (cvFrame && cvFrame.getAttribute("src") === "about:blank") {
          cvFrame.setAttribute("src", DATA.contact.cvHtmlUrl);
        }
        openOverlay(cvModal, btn);
      });
    });

    // Open Project Brief Drawer
    document.querySelectorAll(".js-open-brief").forEach((btn) => {
      btn.addEventListener("click", () => {
        openOverlay(briefDrawer, btn);
      });
    });

    // Close triggers
    document.querySelectorAll(".js-close-overlay").forEach((el) => {
      el.addEventListener("click", () => closeOverlay());
    });
  }

  /* ---------- PROJECT BRIEF BUILDER (VALIDATED) ---------- */
  function initBriefForm() {
    const form = document.getElementById("brief-form");
    const scopeWrap = document.getElementById("brief-scopes");
    const waBtn = document.getElementById("brief-whatsapp-btn");
    if (!form) return;

    if (scopeWrap) {
      scopeWrap.querySelectorAll(".scope-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          const pressed = chip.getAttribute("aria-pressed") === "true";
          chip.setAttribute("aria-pressed", String(!pressed));
        });
      });
    }

    function validateField(input) {
      const errorEl = document.getElementById(input.id + "-error");
      const val = input.value.trim();
      let msg = "";
      if (input.required && !val) {
        msg = "This field is required.";
      } else if (
        input.type === "email" &&
        val &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
      ) {
        msg = "Enter a valid email address (e.g., name@company.com).";
      }

      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (errorEl) {
        errorEl.textContent = msg;
        errorEl.classList.toggle("hidden", !msg);
      }
      return !msg;
    }

    const requiredInputs = Array.from(form.querySelectorAll("[required]"));
    requiredInputs.forEach((input) => {
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          validateField(input);
        }
      });
    });

    function buildPayload() {
      let valid = true;
      let firstInvalid = null;
      requiredInputs.forEach((input) => {
        if (!validateField(input)) {
          valid = false;
          if (!firstInvalid) firstInvalid = input;
        }
      });
      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        return null;
      }

      const selectedScopes = Array.from(
        form.querySelectorAll('.scope-chip[aria-pressed="true"]'),
      ).map((c) => c.dataset.scope);

      return {
        scopes:
          selectedScopes.length > 0
            ? selectedScopes.join(", ")
            : "General Creative & Media Inquiry",
        name: document.getElementById("brief-name").value.trim(),
        email: document.getElementById("brief-email").value.trim(),
        timeline: document.getElementById("brief-timeline").value,
        goal: document.getElementById("brief-goal").value.trim(),
      };
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = buildPayload();
      if (!payload) return;

      const subject = encodeURIComponent(
        `Project Brief: ${payload.scopes} — ${payload.name}`,
      );
      const body = encodeURIComponent(
        `Hi Nadaffa,\n\nName / Agency: ${payload.name}\nEmail: ${payload.email}\nScope: ${payload.scopes}\nTimeline: ${payload.timeline}\n\nProject Goals & Deliverables:\n${payload.goal}\n`,
      );
      window.location.href = `mailto:${DATA.contact.email}?subject=${subject}&body=${body}`;
      showToast("Opening email client with your brief");
    });

    if (waBtn) {
      waBtn.addEventListener("click", () => {
        const payload = buildPayload();
        if (!payload) return;

        const text = encodeURIComponent(
          `Hi Nadaffa, I'd like to discuss a project brief.\n\nName/Agency: ${payload.name}\nEmail: ${payload.email}\nScope: ${payload.scopes}\nTimeline: ${payload.timeline}\nGoals: ${payload.goal}`,
        );
        window.open(
          `https://wa.me/${DATA.contact.whatsappNumber}?text=${text}`,
          "_blank",
          "noopener",
        );
        showToast("Opening WhatsApp with your brief");
      });
    }
  }

  /* ---------- COPY EMAIL ---------- */
  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.contact.email);
        showToast("Copied nadaffasakho@gmail.com to clipboard");
      } catch (e) {
        window.location.href = "mailto:" + DATA.contact.email;
      }
    });
  }

  /* ---------- CONTEXT-AWARE DESKTOP CURSOR ---------- */
  function initStudioCursor() {
    if (
      prefersReducedMotion() ||
      typeof window.gsap === "undefined" ||
      !window.matchMedia("(min-width: 1024px) and (hover: hover)").matches
    ) {
      return;
    }

    const cursor = document.getElementById("studio-cursor");
    if (!cursor) return;

    const xTo = window.gsap.quickTo(cursor, "x", {
      duration: 0.22,
      ease: "power3",
    });
    const yTo = window.gsap.quickTo(cursor, "y", {
      duration: 0.22,
      ease: "power3",
    });

    document.addEventListener("mousemove", (e) => {
      xTo(e.clientX + 16);
      yTo(e.clientY + 16);
    });

    document.addEventListener("mouseover", (e) => {
      const card = e.target.closest("[data-cursor-label]");
      if (card) {
        cursor.textContent = card.dataset.cursorLabel;
        cursor.classList.add("is-active");
      } else {
        cursor.classList.remove("is-active");
      }
    });
  }

  /* ---------- GSAP SCROLL-TRIGGERED STORYTELLING ---------- */
  function initMotion() {
    if (typeof window.gsap === "undefined") return;
    if (typeof window.ScrollTrigger !== "undefined") {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }
    if (typeof window.Flip !== "undefined") {
      window.gsap.registerPlugin(window.Flip);
    }

    if (prefersReducedMotion()) return;

    const mm = window.gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      window.gsap.from(".hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      window.gsap.from("#proof-ledger > div", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        delay: 0.25,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      if (typeof window.ScrollTrigger !== "undefined") {
        window.ScrollTrigger.batch(".work-card", {
          onEnter: (batch) =>
            window.gsap.from(batch, {
              y: 28,
              opacity: 0,
              duration: 0.65,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }),
          start: "top 90%",
          once: true,
        });

        window.ScrollTrigger.batch("#capabilities-grid > article", {
          onEnter: (batch) =>
            window.gsap.from(batch, {
              y: 24,
              opacity: 0,
              duration: 0.6,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }),
          start: "top 88%",
          once: true,
        });
      }
    });
  }

  /* ---------- BOOTSTRAP ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initClock();
    initMobileNav();
    renderProofLedger();
    renderWorks();
    initWorksFilter();
    renderCapabilitiesAndToolkit();
    initExperienceFilters();
    initOverlays();
    initBriefForm();
    initCopyEmail();
    initStudioCursor();
    initMotion();
  });
})();
