/**
 * 3ZERO Campus Club INTeK — Interactive Application Logic
 * Mobile-first, accessible, zero-dependency frontend.
 */

(function () {
  "use strict";

  const DATA = window.THREE_ZERO_DATA;
  if (!DATA) return;

  const SOCIAL_SVGS = {
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`
  };

  /* --------------------------------------------------------------------------
     1. Social Links Renderer
     -------------------------------------------------------------------------- */
  function createSocialGroupHTML() {
    return DATA.socialLinks
      .filter((s) => s.active)
      .map(
        (s) => `
        <a
          href="${s.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="social-btn"
          aria-label="${s.ariaLabel}"
          title="${s.platform}: ${s.handle}"
        >
          ${SOCIAL_SVGS[s.id] || ""}
        </a>`
      )
      .join("");
  }

  function mountSocials() {
    const html = createSocialGroupHTML();
    ["heroSocials", "clubSocials", "activitiesSocials", "footerSocials", "mobileNavSocials"].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = html;
      }
    );
  }

  /* --------------------------------------------------------------------------
     2. Navigation, Scroll Progress & Reveal Observer
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("scrollProgress");
    const menuToggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");

    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight =
          document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (progress && docHeight > 0) {
          progress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
        }
        if (header) {
          header.classList.toggle("scrolled", scrollTop > 16);
        }
      },
      { passive: true }
    );

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        mobileNav.hidden = isOpen;
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menuToggle.setAttribute("aria-expanded", "false");
          mobileNav.hidden = true;
        });
      });
    }
  }

  function initRevealAndCounters() {
    const reveals = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));

    // Counter animation for stats
    const statsGrid = document.getElementById("statsGrid");
    if (statsGrid) {
      const statsObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounters();
              statsObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 }
      );
      statsObs.observe(statsGrid);
    }
  }

  function animateCounters() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("[data-counter]").forEach((el) => {
      const target = Number(el.getAttribute("data-counter")) || 0;
      const suffix = el.getAttribute("data-suffix") || "";
      if (reducedMotion) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const duration = 900;
      const start = performance.now();
      function step(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* --------------------------------------------------------------------------
     3. Render Stats, Three-Zero Pillars, Club Info & Poles
     -------------------------------------------------------------------------- */
  function renderStats() {
    const grid = document.getElementById("statsGrid");
    if (!grid) return;
    grid.innerHTML = DATA.statistics
      .map(
        (stat) => `
      <div class="stat-item">
        <div class="stat-value" data-counter="${stat.value}" data-suffix="${stat.suffix}">0${stat.suffix}</div>
        <div class="stat-label">${stat.label}</div>
        <div class="stat-desc">${stat.description}</div>
      </div>`
      )
      .join("");
  }

  function renderPillars() {
    const grid = document.getElementById("pillarsGrid");
    if (!grid) return;

    grid.innerHTML = DATA.threeZeroPillars
      .map(
        (p, idx) => `
      <article class="pillar-card reveal ${idx === 0 ? "expanded" : ""}" data-accent="${p.accent}">
        <div class="pillar-top">
          <span class="pillar-num">${p.number}</span>
          <span class="pillar-tag">${p.shortTag}</span>
        </div>
        <h3 class="pillar-title">${p.title}</h3>
        <p class="pillar-summary">${p.summary}</p>

        <button
          type="button"
          class="pillar-toggle-btn"
          aria-expanded="${idx === 0 ? "true" : "false"}"
        >
          <span>${idx === 0 ? "Hide details" : "Tap to explore"}</span>
          <svg class="pillar-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
        </button>

        <div class="pillar-details">
          <div class="pillar-details-inner">
            <div class="pillar-details-body">
              <img src="${p.image}" alt="${p.title} at INTeK" class="pillar-details-img" loading="lazy" />
              <p style="margin:0;">${p.explanation}</p>
              <div>
                <strong>Key focus examples:</strong>
                <ul class="pillar-examples">
                  ${p.examples.map((ex) => `<li>${ex}</li>`).join("")}
                </ul>
              </div>
              <div class="pillar-campus-box">
                <strong>At INTeK:</strong> ${p.campusAction}
              </div>
            </div>
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll(".pillar-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".pillar-card");
        const expanded = card.classList.toggle("expanded");
        btn.setAttribute("aria-expanded", String(expanded));
        btn.querySelector("span").textContent = expanded ? "Hide details" : "Tap to explore";
      });
    });
  }

  function renderClubInfo() {
    const intro = document.getElementById("clubIntroText");
    const vision = document.getElementById("clubVisionText");
    const missionList = document.getElementById("clubMissionList");

    if (intro) intro.textContent = DATA.club.intro;
    if (vision) vision.textContent = DATA.club.vision;
    if (missionList) {
      missionList.innerHTML = DATA.club.mission.map((m) => `<li>${m}</li>`).join("");
    }
  }

  function renderPoles() {
    const grid = document.getElementById("polesGrid");
    if (!grid) return;

    grid.innerHTML = DATA.poles
      .map(
        (pole) => `
      <article class="pole-card reveal">
        <div class="pole-img-wrap">
          <img src="${pole.image}" alt="${pole.name}" loading="lazy" />
        </div>
        <div class="pole-body">
          <h3>${pole.name}</h3>
          <div class="pole-subtitle">${pole.subtitle}</div>
          <p>${pole.description}</p>
          <div class="pole-chips">
            ${pole.focusAreas.map((area) => `<span class="pole-chip">${area}</span>`).join("")}
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     4. Activités du club + Filter + Detail Modal
     -------------------------------------------------------------------------- */
  function renderActivities(filter = "All") {
    const grid = document.getElementById("activitiesGrid");
    if (!grid) return;

    const items =
      filter === "All"
        ? DATA.activities
        : DATA.activities.filter((a) => a.category === filter);

    grid.innerHTML = items
      .map(
        (act) => `
      <article class="activity-card">
        <div class="activity-media">
          <img src="${act.image}" alt="${act.title}" loading="lazy" />
          <span class="activity-cat-badge">${act.category}</span>
        </div>
        <div class="activity-body">
          <div class="activity-date">${act.date}</div>
          <h3 class="activity-title">${act.title}</h3>
          <p class="activity-desc">${act.shortDescription}</p>
          <div class="activity-footer">
            <span class="activity-location">📍 ${act.location}</span>
            <button type="button" class="btn btn-sm btn-outline" data-activity-id="${act.id}">
              Learn more
            </button>
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll("[data-activity-id]").forEach((btn) => {
      btn.addEventListener("click", () => openActivityModal(btn.getAttribute("data-activity-id")));
    });
  }

  function initActivityFilters() {
    const bar = document.getElementById("activityFilters");
    if (!bar) return;
    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        bar.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderActivities(btn.getAttribute("data-filter"));
      });
    });
  }

  function openActivityModal(id) {
    const act = DATA.activities.find((a) => a.id === id);
    const modal = document.getElementById("activityModal");
    const body = document.getElementById("modalBody");
    if (!act || !modal || !body) return;

    body.innerHTML = `
      <span class="pill-badge pill-live">${act.category} · ${act.date}</span>
      <h3 id="modalTitle" style="font-family:var(--font-display);font-size:1.45rem;margin:0.75rem 0 0.5rem;">${act.title}</h3>
      <p style="font-size:0.88rem;font-weight:700;color:var(--green-primary);margin:0 0 0.85rem;">📍 ${act.location}</p>
      <p style="color:var(--text-muted);margin:0 0 1rem;">${act.fullDescription}</p>
      <div class="modal-gallery-strip">
        ${act.gallery.map((img) => `<img src="${img}" alt="${act.title}" loading="lazy" />`).join("")}
      </div>
      <p style="font-size:0.82rem;color:var(--text-muted);margin:0;">
        Source: <a href="${DATA.club.officialClubPageUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">Official INTeK Club Page ↗</a>
      </p>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  /* --------------------------------------------------------------------------
     5. Interactive Quiz
     -------------------------------------------------------------------------- */
  const quizQuestions = DATA.quiz.filter((q) => q.active);
  let quizIndex = 0;
  let quizScore = 0;
  let answeredCurrent = false;

  function renderQuizQuestion() {
    const shell = document.getElementById("quizShell");
    if (!shell || quizQuestions.length === 0) return;

    const q = quizQuestions[quizIndex];
    const pct = Math.round(((quizIndex + 1) / quizQuestions.length) * 100);
    const letters = ["A", "B", "C", "D"];
    answeredCurrent = false;

    shell.innerHTML = `
      <div class="quiz-progress-wrap">
        <div class="quiz-progress-meta">
          <span>Question ${quizIndex + 1} of ${quizQuestions.length}</span>
          <span>Score: ${quizScore}/${quizQuestions.length}</span>
        </div>
        <div class="quiz-progress-track">
          <div class="quiz-progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <span class="quiz-question-cat">${q.category}</span>
      <h3 class="quiz-question-text">${q.question}</h3>

      <div class="quiz-options" role="group" aria-label="Answer choices">
        ${q.answers
          .map(
            (ans, i) => `
          <button type="button" class="quiz-option" data-idx="${i}">
            <span class="quiz-option-letter">${letters[i]}</span>
            <span>${ans}</span>
          </button>`
          )
          .join("")}
      </div>

      <div id="quizFeedbackArea"></div>
    `;

    shell.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => handleQuizAnswer(Number(btn.getAttribute("data-idx"))));
    });
  }

  function handleQuizAnswer(selectedIdx) {
    if (answeredCurrent) return;
    answeredCurrent = true;

    const q = quizQuestions[quizIndex];
    const isCorrect = selectedIdx === q.correctIndex;
    if (isCorrect) quizScore += 1;

    const buttons = document.querySelectorAll("#quizShell .quiz-option");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) btn.classList.add("correct");
      if (idx === selectedIdx && !isCorrect) btn.classList.add("wrong");
    });

    const feedbackArea = document.getElementById("quizFeedbackArea");
    const isLast = quizIndex === quizQuestions.length - 1;
    if (feedbackArea) {
      feedbackArea.innerHTML = `
        <div class="quiz-feedback">
          <strong>${isCorrect ? "Spot on!" : "Good try!"}</strong> ${q.explanation}
        </div>
        <div class="quiz-next-wrap">
          <button type="button" class="btn btn-primary" id="quizNextBtn">
            ${isLast ? "See My Result" : "Next Question"} →
          </button>
        </div>
      `;
      document.getElementById("quizNextBtn").addEventListener("click", () => {
        if (isLast) {
          renderQuizResult();
        } else {
          quizIndex += 1;
          renderQuizQuestion();
        }
      });
    }
  }

  function renderQuizResult() {
    const shell = document.getElementById("quizShell");
    if (!shell) return;

    const pct = Math.round((quizScore / quizQuestions.length) * 100);
    const tier =
      DATA.quizTiers.find((t) => pct >= t.min && pct <= t.max) || DATA.quizTiers[0];

    shell.innerHTML = `
      <div class="quiz-result">
        <div class="score-ring" style="--pct:${pct}">
          <div class="score-ring-inner">
            <span class="score-pct">${pct}%</span>
            <span class="score-raw">${quizScore} / ${quizQuestions.length}</span>
          </div>
        </div>

        <div class="result-tier-badge">${tier.badge} ${tier.title}</div>
        <p class="result-message">${tier.message}</p>

        <div class="result-follow-box">
          <h3>Follow 3ZERO Campus Club INTeK</h3>
          <p>Join our community on social media to follow our campus impact, events, and projects!</p>
          <div class="social-icon-group">${createSocialGroupHTML()}</div>
        </div>

        <div class="result-actions">
          <button type="button" class="btn btn-primary" id="quizRestartBtn">Restart Quiz</button>
          <a href="#club" class="btn btn-outline">Discover the Club</a>
          <a href="#activities" class="btn btn-ghost">Explore Our Activities</a>
        </div>
      </div>
    `;

    document.getElementById("quizRestartBtn").addEventListener("click", () => {
      quizIndex = 0;
      quizScore = 0;
      renderQuizQuestion();
    });
  }

  /* --------------------------------------------------------------------------
     6. Stand Section, Gallery & Lightbox
     -------------------------------------------------------------------------- */
  function renderStand() {
    const s = DATA.club.stand;
    const badge = document.getElementById("standBadge");
    const title = document.getElementById("standTitle");
    const sub = document.getElementById("standSubtitle");
    const list = document.getElementById("standHighlights");
    const label = document.getElementById("standCtaLabel");
    const ctaBtn = document.getElementById("standCtaBtn");
    const standModal = document.getElementById("standModal");

    if (badge) badge.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span> ${s.badge}`;
    if (title) title.textContent = s.title;
    if (sub) sub.textContent = s.subtitle;
    if (list) list.innerHTML = s.highlights.map((h) => `<li>${h}</li>`).join("");
    if (label) label.textContent = s.ctaText;

    if (ctaBtn && standModal) {
      ctaBtn.addEventListener("click", () => {
        standModal.hidden = false;
        document.body.style.overflow = "hidden";
      });
    }
  }

  let currentLightboxIdx = 0;
  let activeGalleryFilter = "All";
  let galleryShowAll = false;
  let visibleGalleryItems = DATA.gallery;

  function renderGallery(filter = activeGalleryFilter) {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;

    activeGalleryFilter = filter;
    const filtered =
      filter === "All"
        ? DATA.gallery
        : DATA.gallery.filter((item) => item.category === filter);

    const limit = filter === "All" && !galleryShowAll ? 12 : filtered.length;
    visibleGalleryItems = filtered.slice(0, limit);

    grid.innerHTML = visibleGalleryItems
      .map(
        (item, idx) => `
      <button type="button" class="gallery-item" data-gallery-idx="${idx}" aria-label="View photo: ${item.caption}">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" />
        <span class="gallery-caption-bar">${item.caption}</span>
      </button>`
      )
      .join("");

    // Add or update "Show all photos" button for mobile-friendly pagination
    let toggleWrap = document.getElementById("galleryMoreWrap");
    if (!toggleWrap) {
      toggleWrap = document.createElement("div");
      toggleWrap.id = "galleryMoreWrap";
      toggleWrap.style.cssText = "text-align:center;margin-top:1.5rem;";
      grid.parentNode.appendChild(toggleWrap);
    }

    if (filter === "All" && filtered.length > 12) {
      toggleWrap.innerHTML = `
        <button type="button" class="btn btn-outline" id="galleryToggleBtn">
          ${galleryShowAll ? "Show fewer photos" : `View all ${filtered.length} photos`}
        </button>`;
      document.getElementById("galleryToggleBtn").addEventListener("click", () => {
        galleryShowAll = !galleryShowAll;
        renderGallery("All");
      });
    } else {
      toggleWrap.innerHTML = "";
    }

    grid.querySelectorAll("[data-gallery-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.getAttribute("data-gallery-idx"))));
    });
  }

  function initGalleryFilters() {
    const bar = document.getElementById("galleryFilters");
    if (!bar) return;
    bar.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        bar.querySelectorAll("[data-gallery-filter]").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        galleryShowAll = false;
        renderGallery(btn.getAttribute("data-gallery-filter"));
      });
    });
  }

  function openLightbox(idx) {
    currentLightboxIdx = idx;
    updateLightbox();
    const lb = document.getElementById("lightbox");
    if (lb) {
      lb.hidden = false;
      document.body.style.overflow = "hidden";
    }
  }

  function updateLightbox() {
    const item = visibleGalleryItems[currentLightboxIdx];
    const img = document.getElementById("lightboxImg");
    const cap = document.getElementById("lightboxCaption");
    if (item && img && cap) {
      img.src = item.src;
      img.alt = item.caption;
      cap.textContent = `${item.caption} (${currentLightboxIdx + 1}/${visibleGalleryItems.length})`;
    }
  }

  function initModalsAndLightbox() {
    const actModal = document.getElementById("activityModal");
    const actClose = document.getElementById("modalClose");
    const standModal = document.getElementById("standModal");
    const standClose = document.getElementById("standModalClose");
    const lb = document.getElementById("lightbox");
    const lbClose = document.getElementById("lightboxClose");
    const lbPrev = document.getElementById("lightboxPrev");
    const lbNext = document.getElementById("lightboxNext");

    function closeAll() {
      if (actModal) actModal.hidden = true;
      if (standModal) standModal.hidden = true;
      if (lb) lb.hidden = true;
      document.body.style.overflow = "";
    }

    if (actClose) actClose.addEventListener("click", closeAll);
    if (standClose) standClose.addEventListener("click", closeAll);
    if (lbClose) lbClose.addEventListener("click", closeAll);

    [actModal, standModal].forEach((m) => {
      if (m) {
        m.addEventListener("click", (e) => {
          if (e.target === m) closeAll();
        });
      }
    });

    ["standModalQuizBtn", "standModalFollowBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", closeAll);
    });

    if (lbPrev) {
      lbPrev.addEventListener("click", () => {
        currentLightboxIdx = (currentLightboxIdx - 1 + visibleGalleryItems.length) % visibleGalleryItems.length;
        updateLightbox();
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", () => {
        currentLightboxIdx = (currentLightboxIdx + 1) % visibleGalleryItems.length;
        updateLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll();
      if (lb && !lb.hidden) {
        if (e.key === "ArrowLeft") lbPrev?.click();
        if (e.key === "ArrowRight") lbNext?.click();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Init
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    mountSocials();
    initNavigation();
    renderStats();
    renderPillars();
    renderClubInfo();
    renderPoles();
    renderActivities("All");
    initActivityFilters();
    renderQuizQuestion();
    renderStand();
    renderGallery("All");
    initGalleryFilters();
    initModalsAndLightbox();
    initRevealAndCounters();
  });
})();
