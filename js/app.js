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
    ["heroSocials", "clubSocials", "footerSocials", "mobileNavSocials"].forEach(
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
    const backToTop = document.getElementById("backToTop");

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
        if (backToTop) {
          backToTop.hidden = scrollTop < 520;
        }
      },
      { passive: true }
    );

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Scrollspy for desktop nav links
    const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
    const sections = navLinks
      .map((l) => document.querySelector(l.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spyObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = `#${entry.target.id}`;
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === id);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => spyObs.observe(sec));
    }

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

  let currentLang = "en";
  const I18N = DATA.i18n || { en: {}, fr: {} };
  const t = (key, arg) => {
    const v = (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key];
    return typeof v === "function" ? v(arg) : (v || key);
  };
  const pick = (obj, field) => (currentLang === "fr" && obj[field + "Fr"] ? obj[field + "Fr"] : obj[field]);

  function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = I18N[lang][el.dataset.i18n];
      if (typeof value === "string") el.textContent = value;
    });
    if (currentFolderModal) {
      // Re-render the open modal in the new language; keep the folder
      // grid as-is so the modal state is not disturbed.
      openFolderModal(currentFolderModal);
    } else {
      renderGalleryFolders();
      renderTeam();
    }
  }

  function initLanguageToggle() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });
  }

  function renderCollaborations() {
    const list = document.getElementById("partnersList");
    if (!list || !DATA.collaborations) return;
    list.innerHTML = DATA.collaborations
      .map((name) => `<span class="partner-pill">${name}</span>`)
      .join("");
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
          <button type="button" class="btn btn-accent" id="quizShareBtn">Share My Score</button>
          <button type="button" class="btn btn-primary" id="quizRestartBtn">Restart Quiz</button>
          <a href="#club" class="btn btn-outline">Discover the Club</a>
          <a href="#gallery" class="btn btn-ghost">Browse the Albums</a>
        </div>
      </div>
    `;

    const shareBtn = document.getElementById("quizShareBtn");
    if (shareBtn) {
      shareBtn.addEventListener("click", async () => {
        const shareText = `I scored ${pct}% (${tier.title}) on the 3ZERO Campus Club INTeK Quiz! Zero Exclusion · Zero Carbon · Zero Poverty.`;
        if (navigator.share) {
          try {
            await navigator.share({
              title: "3ZERO Campus Club INTeK Quiz",
              text: shareText,
              url: window.location.href
            });
            return;
          } catch (_) {
            // fallback to clipboard
          }
        }
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
          shareBtn.textContent = "Score Copied!";
          setTimeout(() => {
            shareBtn.textContent = "Share My Score";
          }, 2200);
        }
      });
    }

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

  const FOLDER_KEY_TO_GALLERY_CATEGORY = {
    events: "Events",
    projects: "Workshops",
    "campus-durable": "Campus Durable",
    awareness: "Awareness",
    club: "Club & Team"
  };

  function renderGallery(filter = activeGalleryFilter) {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;

    activeGalleryFilter = filter;
    const filtered =
      filter === "All"
        ? DATA.gallery
        : DATA.gallery.filter((item) => item.category === FOLDER_KEY_TO_GALLERY_CATEGORY[filter]);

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
          ${galleryShowAll ? t("showFewerPhotos") : t("viewAllPhotos", filtered.length)}
        </button>`;
      document.getElementById("galleryToggleBtn").addEventListener("click", () => {
        galleryShowAll = !galleryShowAll;
        renderGallery("All");
      });
    } else {
      toggleWrap.innerHTML = "";
    }

    grid.querySelectorAll("[data-gallery-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        visibleGalleryItems = filtered.slice(0, limit);
        openLightbox(Number(btn.getAttribute("data-gallery-idx")));
      });
    });
  }

  function applyGalleryFilter(filter) {
    const bar = document.getElementById("galleryFilters");
    if (bar) {
      bar.querySelectorAll("[data-gallery-filter]").forEach((b) => {
        const active = b.getAttribute("data-gallery-filter") === filter;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
    }
    galleryShowAll = false;
    showAllFolders = false;
    activeGalleryFilter = filter;
    renderGalleryFolders();
    renderGallery(filter);
  }

  function initGalleryFilters() {
    const bar = document.getElementById("galleryFilters");
    if (!bar) return;
    bar.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
      btn.addEventListener("click", () => applyGalleryFilter(btn.getAttribute("data-gallery-filter")));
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

  /* --------------------------------------------------------------------------
     3D Photo Folders (#gallery) + Folder Detail Modal (#folderModal)
     -------------------------------------------------------------------------- */
  let showAllFolders = false;
  let currentFolderModal = null;
  const FOLDER_PAGE_SIZE = 9;
  // One vivid accent per category (same hue family as the brand
  // palette, pushed up in saturation/brightness for a clearer read).
  const FOLDER_PALETTE = {
    club: { unit: "#14833f", rgb: "20, 131, 63" },
    events: { unit: "#1db954", rgb: "29, 185, 84" },
    "campus-durable": { unit: "#7ed321", rgb: "126, 211, 33" },
    projects: { unit: "#00b8c4", rgb: "0, 184, 196" },
    awareness: { unit: "#0077b6", rgb: "0, 119, 182" }
  };
  const FOLDER_CATEGORY_LABEL = {
    club: "filterClub", events: "filterEvents", "campus-durable": "filterCampus",
    projects: "filterProjects", awareness: "filterAwareness"
  };
  // Fan: cards rise well above the flap's top edge, spread and rotate.
  const FOLDER_FAN = [
    { x: "-48px", y: "-112px", r: "-12deg" },
    { x: "0px", y: "-122px", r: "0deg" },
    { x: "48px", y: "-112px", r: "12deg" }
  ];
  // Peek (resting): cards sit inside the folder mouth, their top
  // edges ~14px below the stage rim, fanned slightly. The front flap
  // (z 40) covers the lower half, so only the photo tops show.
  const FOLDER_PEEK = [
    { x: "-44px", y: "-80px", r: "-6deg" },
    { x: "-8px", y: "-78px", r: "2deg" },
    { x: "38px", y: "-80px", r: "6deg" }
  ];

  // Resolve a folder definition. `activityId` folders derive title,
  // date, location, description and photos from `activities`;
  // `photos` folders are asset-only albums defined inline.
  function resolveFolder(def) {
    const activity = def.activityId ? DATA.activities.find((a) => a.id === def.activityId) : null;
    const photos = activity ? activity.gallery : def.photos || [];
    const captionBySrc = new Map(DATA.gallery.map((g) => [g.src, g.caption]));
    return {
      id: def.id,
      category: def.category,
      def,
      activity,
      // Language-sensitive fields are getters so re-opening the modal
      // after an EN/FR switch re-reads the current language.
      get tab() { return pick(def, "tab"); },
      get name() { return activity ? activity.title : pick(def, "name"); },
      get date() { return activity ? activity.date : def.date || ""; },
      get location() { return activity ? activity.location || "" : ""; },
      get activityCategory() { return activity ? activity.category : def.category; },
      get description() {
        return activity
          ? (currentLang === "fr" && activity.fullDescriptionFr ? activity.fullDescriptionFr : activity.fullDescription)
          : "";
      },
      photos,
      captionFor: (src) => captionBySrc.get(src) || def.name,
      palette: FOLDER_PALETTE[def.category] || FOLDER_PALETTE.events,
      activityId: def.activityId || null
    };
  }

  function renderGalleryFolders() {
    const wrap = document.getElementById("galleryFolders");
    if (!wrap || !DATA.galleryFolders) return;
    const all = DATA.galleryFolders.map(resolveFolder)
      .filter((f) => activeGalleryFilter === "All" || f.category === activeGalleryFilter);
    const visible = showAllFolders ? all : all.slice(0, FOLDER_PAGE_SIZE);

    wrap.innerHTML = visible.map((folder) => {
      const count = folder.photos.length;
      const previews = folder.photos.slice(0, 3).map((src, idx) => {
        const fan = FOLDER_FAN[Math.min(idx, FOLDER_FAN.length - 1)];
        const peek = FOLDER_PEEK[Math.min(idx, FOLDER_PEEK.length - 1)];
        const caption = folder.captionFor(src);
        return `<span class="folder-item" data-src="${src}" style="--i:${idx - 1};--fan-x:${fan.x};--fan-y:${fan.y};--fan-r:${fan.r};--peek-x:${peek.x};--peek-y:${peek.y};--peek-r:${peek.r}" aria-label="${caption}"><img src="${src}" alt="${caption}" loading="lazy" /></span>`;
      }).join("");
      const frontLabel = folder.date && folder.date !== "Details coming soon"
        ? folder.date
        : t(FOLDER_CATEGORY_LABEL[folder.category] || "filterEvents");
      return `<div class="chapter-folder${count === 0 ? " is-empty" : ""}" data-folder-id="${folder.id}" data-category="${folder.category}" data-open="false" role="button" tabindex="0" aria-expanded="false" aria-label="${folder.name} — ${count ? t("photos", count) : t("comingSoon")}" style="--unit:${folder.palette.unit};--folder-rgb:${folder.palette.rgb}">
        <div class="folder-stage">
          <div class="folder-shadow" aria-hidden="true"></div>
          <div class="folder-back" aria-hidden="true">
            <div class="folder-back-panel"></div>
          </div>
          <div class="folder-items">${previews}</div>
          <div class="folder-back-tab" aria-hidden="true"><span class="folder-tab-label">${folder.tab}</span></div>
          ${count === 0 ? `<span class="folder-empty">${t("comingSoon")}</span>` : ""}
          <div class="folder-depth" aria-hidden="true"></div>
          <div class="folder-front" aria-hidden="true">
            <span class="folder-front-count">${count ? t("photos", count) : t("comingSoon")}</span>
            <span class="folder-front-title">${frontLabel}</span>
          </div>
        </div>
        <h4 class="chapter-folder__name">${folder.name}</h4>
        ${folder.date && folder.date !== "Details coming soon" ? `<p class="chapter-folder__date">${folder.date}</p>` : ""}
        <div class="folder-foot"><span class="folder-hint">${t("hint")}</span></div>
      </div>`;
    }).join("");

    const moreWrap = document.getElementById("galleryFoldersMoreWrap");
    if (moreWrap) {
      moreWrap.innerHTML = all.length > FOLDER_PAGE_SIZE
        ? `<button type="button" class="btn btn-outline" id="galleryFoldersMoreBtn">${showAllFolders ? t("showFewerAlbums") : t("showAllAlbums", all.length)}</button>`
        : "";
      moreWrap.querySelector("#galleryFoldersMoreBtn")?.addEventListener("click", () => {
        showAllFolders = !showAllFolders;
        renderGalleryFolders();
      });
    }

    wrap.querySelectorAll(".chapter-folder").forEach((folderEl) => {
      const resolved = all.find((f) => f.id === folderEl.dataset.folderId);
      if (!resolved) return;
      folderEl.addEventListener("click", () => openFolderModal(resolved));
      folderEl.addEventListener("keydown", (e) => {
        if (e.target !== folderEl || (e.key !== "Enter" && e.key !== " ")) return;
        e.preventDefault();
        openFolderModal(resolved);
      });
    });
  }

  function openFolderModal(folder) {
    const modal = document.getElementById("folderModal");
    if (!modal) return;
    currentFolderModal = folder;
    const badge = document.getElementById("folderModalBadge");
    const title = document.getElementById("folderModalTitle");
    const subtitle = document.getElementById("folderModalSubtitle");
    const stats = document.getElementById("folderModalStats");
    const desc = document.getElementById("folderModalDesc");
    const grid = document.getElementById("folderModalGrid");
    if (!badge || !title || !subtitle || !stats || !desc || !grid) return;

    modal.style.setProperty("--unit", folder.palette.unit);
    badge.textContent = folder.tab;
    title.textContent = folder.name;
    subtitle.textContent = [folder.activityCategory, folder.date && folder.date !== "Details coming soon" ? folder.date : ""].filter(Boolean).join(" · ");
    stats.innerHTML = [
      [t("statDate"), folder.date && folder.date !== "Details coming soon" ? folder.date : t("comingSoon")],
      [t("statLocation"), folder.location || folder.activityCategory],
      [t("statPhotos"), String(folder.photos.length)]
    ].map(([label, value]) => `<div class="folder-modal__stat"><span class="folder-modal__stat-label">${label}</span><span class="folder-modal__stat-value">${value}</span></div>`).join("");
    desc.textContent = folder.description || "";
    grid.innerHTML = folder.photos.length
      ? folder.photos.map((src) => `<button type="button" class="folder-modal__photo" data-src="${src}" aria-label="${folder.captionFor(src)}"><img src="${src}" alt="${folder.captionFor(src)}" loading="lazy" /></button>`).join("")
      : `<div class="folder-modal__empty">${t("folderComingSoonText")}</div>`;
    grid.querySelectorAll(".folder-modal__photo").forEach((btn) => {
      btn.addEventListener("click", () => {
        visibleGalleryItems = folder.photos.map((src) => ({ src, caption: folder.captionFor(src) }));
        openLightbox(folder.photos.indexOf(btn.dataset.src));
      });
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("folderModalClose")?.focus();
  }

  function closeFolderModal() {
    const modal = document.getElementById("folderModal");
    if (modal) modal.hidden = true;
    currentFolderModal = null;
    if (document.getElementById("lightbox")?.hidden) document.body.style.overflow = "";
  }

  /* --------------------------------------------------------------------------
     Holographic Team Cards (#team)
     -------------------------------------------------------------------------- */
  function renderTeam() {
    const grid = document.getElementById("teamGrid");
    if (!grid || !DATA.teamMembers) return;
    if (!DATA.teamMembers.length) { grid.innerHTML = ""; return; }

    grid.innerHTML = DATA.teamMembers.map((m) => {
      const title = pick(m, "title");
      const pole = pick(m, "pole");
      const contactEmail = m.email || DATA.club.email;
      const links = [m.linkedin && { id: "linkedin", url: m.linkedin }, m.instagram && { id: "instagram", url: m.instagram }].filter(Boolean);
      const socials = (links.length ? links : DATA.socialLinks.filter((s) => s.active).map((s) => ({ id: s.id, url: s.url })))
        .map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.id === "linkedin" ? "LinkedIn" : "Instagram"} — ${m.name}">${SOCIAL_SVGS[s.id] || ""}</a>`)
        .join("");
      return `<article class="profile-card">
        ${m.badge ? `<span class="team-sticker-badge">${m.badge}</span>` : ""}
        <div class="profile-card__body">
          <div class="profile-card__tile">
            <img class="profile-card__photo${m.cutout ? " is-cutout" : ""}" src="${m.photo}" alt="${m.name} — ${title}" loading="lazy" />
            <div class="profile-card__holo" aria-hidden="true"></div>
            <div class="profile-card__glare" aria-hidden="true"></div>
            <div class="profile-card__scrim" aria-hidden="true"></div>
            <div class="profile-card__caption">
              <div class="profile-card__name">${m.name}</div>
              <div class="profile-card__role">${title}</div>
            </div>
          </div>
          <div class="profile-card__footer">
            <img class="profile-card__avatar" src="${m.photo}" alt="" loading="lazy" />
            <div class="profile-card__pole"><span class="profile-card__dot" aria-hidden="true"></span><span>${pole}</span></div>
            <a class="profile-card__contact" href="mailto:${contactEmail}">${t("contact")}</a>
          </div>
        </div>
        ${socials ? `<div class="team__socials">${socials}</div>` : ""}
      </article>`;
    }).join("");

    bindTeamTilt(grid);
  }

  function bindTeamTilt(grid) {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    grid.querySelectorAll(".profile-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const py = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        card.style.setProperty("--pc-rotate-x", `${(-py * 8).toFixed(2)}deg`);
        card.style.setProperty("--pc-rotate-y", `${(px * 8).toFixed(2)}deg`);
        card.style.setProperty("--pc-shift-x", `${(px * 6).toFixed(2)}px`);
        card.style.setProperty("--pc-shift-y", `${(py * 6).toFixed(2)}px`);
        card.style.setProperty("--pc-light-x", `${((px + 1) / 2) * 100}%`);
        card.style.setProperty("--pc-light-y", `${((py + 1) / 2) * 100}%`);
        card.style.setProperty("--pc-active", "1");
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--pc-rotate-x", "0deg");
        card.style.setProperty("--pc-rotate-y", "0deg");
        card.style.setProperty("--pc-shift-x", "0px");
        card.style.setProperty("--pc-shift-y", "0px");
        card.style.setProperty("--pc-light-x", "50%");
        card.style.setProperty("--pc-light-y", "50%");
        card.style.setProperty("--pc-active", "0");
      });
    });
  }

  function initModalsAndLightbox() {
    const standModal = document.getElementById("standModal");
    const standClose = document.getElementById("standModalClose");
    const lb = document.getElementById("lightbox");
    const lbClose = document.getElementById("lightboxClose");
    const lbPrev = document.getElementById("lightboxPrev");
    const lbNext = document.getElementById("lightboxNext");

    const folderModal = document.getElementById("folderModal");
    const folderModalClose = document.getElementById("folderModalClose");

    function closeAll() {
      if (standModal) standModal.hidden = true;
      if (lb) lb.hidden = true;
      closeFolderModal();
    }

    if (standClose) standClose.addEventListener("click", closeAll);
    if (lbClose) lbClose.addEventListener("click", closeAll);
    if (folderModalClose) folderModalClose.addEventListener("click", closeFolderModal);
    if (folderModal) {
      folderModal.addEventListener("click", (e) => {
        if (e.target === folderModal) closeFolderModal();
      });
    }

    [standModal].forEach((m) => {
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
      if (e.key === "Escape") {
        if (lb && !lb.hidden) {
          lb.hidden = true;
          if (folderModal?.hidden) document.body.style.overflow = "";
        } else {
          closeAll();
        }
      }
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
    initLanguageToggle();
    renderStats();
    renderPillars();
    renderClubInfo();
    renderCollaborations();
    renderPoles();
    renderQuizQuestion();
    renderStand();
    renderGallery("All");
    initGalleryFilters();
    renderGalleryFolders();
    renderTeam();
    initModalsAndLightbox();
    initRevealAndCounters();
  });
})();
