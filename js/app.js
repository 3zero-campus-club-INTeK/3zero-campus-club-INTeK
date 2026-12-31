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
  const t = (key, ...args) => {
    const v = (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key];
    return typeof v === "function" ? v(...args) : (v || key);
  };
  const pick = (obj, field) => (currentLang === "fr" && obj[field + "Fr"] ? obj[field + "Fr"] : obj[field]);
  const pickArr = (obj, field) => (currentLang === "fr" && Array.isArray(obj[field + "Fr"]) ? obj[field + "Fr"] : obj[field]);

  function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-nav]").forEach((el) => {
      const v = t(el.getAttribute("data-nav"));
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = I18N[lang][el.dataset.i18n];
      if (typeof value === "string") el.textContent = value;
    });
    renderPillars();
    renderClubInfo();
    renderPoles();
    renderPhotoWall();
    renderStats();
    renderQuizQuestion();
    if (currentFolderModal) {
      // Re-render the open modal in the new language; keep the folder
      // grid as-is so the modal state is not disturbed.
      openFolderModal(currentFolderModal);
    } else {
      renderGalleryFolders();
    }
    renderGallery(activeGalleryFilter);
    renderTeam();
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

    // Re-renders (language switch) replace .reveal nodes and wipe the
    // imperatively added .visible class. Re-scan on DOM mutations and
    // immediately reveal anything already in view.
    const rescan = () => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
          el.classList.add("visible");
        } else {
          observer.observe(el);
        }
      });
    };
    const revealMutations = new MutationObserver(rescan);
    revealMutations.observe(document.body, { childList: true, subtree: true });

    // Counter animation for stats
    const statsGrid = document.getElementById("statsGrid");
    if (statsGrid) {
      const runStats = () => {
        const r = statsGrid.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) animateCounters();
      };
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
      // Language re-renders rebuild the stat values — re-animate if visible.
      new MutationObserver(() => runStats()).observe(statsGrid, { childList: true });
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
  // 4 opposing marquee rows; each row's tiles are duplicated once so the
  // CSS -50% translate loop is seamless. Pure CSS animation, no JS loop.
  function renderPhotoWall() {
    const rowsEl = document.getElementById("marqueeRows");
    if (!rowsEl || !DATA.marqueeRows) return;
    rowsEl.innerHTML = DATA.marqueeRows
      .map(
        (row, r) => `<div class="marquee-row marquee-row--${r + 1}">
          ${[...row, ...row]
            .map(
              (photo) => `<figure class="marquee-card">
                <img src="${photo.src}" alt="${photo.alt}" width="420" height="263" loading="lazy" decoding="async" />
              </figure>`
            )
            .join("")}
        </div>`
      )
      .join("");
  }

  function renderStats() {
    const grid = document.getElementById("statsGrid");
    if (!grid) return;
    grid.innerHTML = DATA.statistics
      .map(
        (stat) => `
      <div class="stat-item">
        <div class="stat-value" data-counter="${stat.value}" data-suffix="${stat.suffix}">${stat.value}${stat.suffix}</div>
        <div class="stat-label">${pick(stat, "label")}</div>
        <div class="stat-desc">${pick(stat, "description")}</div>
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
      <article class="pillar-card reveal" data-accent="${p.accent}">
        <div class="pillar-top">
          <span class="pillar-num">${p.number}</span>
          <span class="pillar-tag">${pick(p, "shortTag")}</span>
        </div>
        <h3 class="pillar-title">${p.title}</h3>
        <p class="pillar-summary">${pick(p, "summary")}</p>

        <button
          type="button"
          class="pillar-toggle-btn"
          aria-expanded="false"
        >
          <span>${t("pillarExplore")}</span>
          <svg class="pillar-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
        </button>

        <div class="pillar-details">
          <div class="pillar-details-inner">
            <div class="pillar-details-body">
              <img src="${p.image}" alt="${p.title} at INTeK" class="pillar-details-img" loading="lazy" />
              <p style="margin:0;">${pick(p, "explanation")}</p>
              <div>
                <strong>${t("pillarExamples")}</strong>
                <ul class="pillar-examples">
                  ${pickArr(p, "examples").map((ex) => `<li>${ex}</li>`).join("")}
                </ul>
              </div>
              <div class="pillar-campus-box">
                <strong>${t("pillarAtIntek")}</strong> ${pick(p, "campusAction")}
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

    if (intro) intro.textContent = pick(DATA.club, "intro");
    if (vision) vision.textContent = pick(DATA.club, "vision");
    if (missionList) {
      missionList.innerHTML = pickArr(DATA.club, "mission").map((m) => `<li>${m}</li>`).join("");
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
          <div class="pole-subtitle">${pick(pole, "subtitle")}</div>
          <p>${pick(pole, "description")}</p>
          <div class="pole-chips">
            ${pickArr(pole, "focusAreas").map((area) => `<span class="pole-chip">${area}</span>`).join("")}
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
          <span>${t("quizQuestion", quizIndex + 1, quizQuestions.length)}</span>
          <span>${t("quizScore", quizScore, quizQuestions.length)}</span>
        </div>
        <div class="quiz-progress-track">
          <div class="quiz-progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <span class="quiz-question-cat">${pick(q, "category")}</span>
      <h3 class="quiz-question-text">${pick(q, "question")}</h3>

      <div class="quiz-options" role="group" aria-label="Answer choices">
        ${pickArr(q, "answers")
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
    const scoreEl = document.querySelector(".quiz-progress-meta span:last-child");
    if (scoreEl) scoreEl.textContent = t("quizScore", quizScore, quizQuestions.length);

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
          <strong>${isCorrect ? t("quizSpotOn") : t("quizGoodTry")}</strong> ${pick(q, "explanation")}
        </div>
        <div class="quiz-next-wrap">
          <button type="button" class="btn btn-primary" id="quizNextBtn">
            ${isLast ? t("quizSeeResult") : t("quizNext")} →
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

        <div class="result-tier-badge">${tier.badge} ${pick(tier, "title")}</div>
        <p class="result-message">${pick(tier, "message")}</p>

        <div class="result-follow-box">
          <h3>${t("quizFollowTitle")}</h3>
          <p>${t("quizFollowText")}</p>
          <div class="social-icon-group">${createSocialGroupHTML()}</div>
        </div>

        <div class="result-actions">
          <button type="button" class="btn btn-accent" id="quizShareBtn">${t("quizShare")}</button>
          <button type="button" class="btn btn-primary" id="quizRestartBtn">${t("quizRestart")}</button>
          <a href="#club" class="btn btn-outline">${t("quizDiscover")}</a>
          <a href="#gallery" class="btn btn-ghost">${t("quizAlbums")}</a>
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

  /* --------------------------------------------------------------------------
     3D Concave Arc Carousel (#gallery)
     Concave panoramic cylinder: the centre card faces forward, side cards
     angle inward and advance slightly on translateZ. The track is an
     infinite loop, so filtering just rebuilds the card list.
     -------------------------------------------------------------------------- */
  const GALLERY_ARC = {
    // Visible window: each card is placed by its signed slot offset
    // from the nearest centre; beyond MAX_SLOT cards fade out.
    MAX_SLOT: 5,
    SPACING: 1.3,         // slot step as a fraction of card width (0.3 card-width gap)
    MAX_ANGLE: 46,         // edge-card rotateY, degrees
    ANGLE_PER_SLOT: 11,    // rotateY per slot (clamped to MAX_ANGLE)
    MAX_Z: 240,            // how far edge cards advance, px
    Z_PER_SLOT: 26,        // translateZ step per slot, px
    FADE_START: 3.6,       // slots beyond this start fading (cards sit further out now)
    AUTO_SPEED: 0.0006,    // offset units per millisecond at rest (~1 slot / 1.7s)
    DRAG_FACTOR: 0.0065,  // offset units per pixel dragged
    SNAP: 0.75,            // fraction of a slot to commit after release
    CLICK_THRESHOLD: 8     // px — movement below this counts as a tap
  };

  const galleryArcState = {
    cards: [],            // DOM card elements, one per visible item
    items: [],            // visibleGalleryItems snapshot, same order
    cardW: 240,           // cached --card-w, refreshed on resize/rebuild
    offset: 0,            // fractional slot offset driving the arc
    target: 0,            // drag target offset (inertia target)
    velocity: 0,           // drag velocity, offset units per ms
    dragging: false,
    hovering: false,
    reduceMotion: false,
    rafId: 0,
    lastTime: 0,
    lastX: 0,
    lastMoveTime: 0,
    startX: 0,
    downTime: 0,
    movedPx: 0,
    pointerId: null,
    built: false
  };

  function gallerySlotAngle(slot) {
    return Math.max(-GALLERY_ARC.MAX_ANGLE, Math.min(GALLERY_ARC.MAX_ANGLE, slot * GALLERY_ARC.ANGLE_PER_SLOT));
  }

  function gallerySlotZ(slot) {
    return Math.min(GALLERY_ARC.MAX_Z, Math.abs(slot) * GALLERY_ARC.Z_PER_SLOT);
  }

  function gallerySlotX(slot, cardW) {
    return slot * cardW * GALLERY_ARC.SPACING;
  }

  function gallerySlotOpacity(slot) {
    const a = Math.abs(slot);
    if (a <= GALLERY_ARC.FADE_START) return 1;
    return Math.max(0, 1 - (a - GALLERY_ARC.FADE_START) * 0.35);
  }

  function galleryZIndex(slot) {
    return 100 - Math.round(Math.abs(slot) * 2);
  }

  // Signed distance from `offset` to the nearest copy of item `i` on
  // the infinite loop (i ± k * n). Picks the copy closest to centre.
  function galleryNearestSlot(i, offset, count) {
    const n = count;
    const raw = i - offset;
    return raw - Math.round(raw / n) * n;
  }

  function galleryCardTransform(slot, cardW) {
    const x = gallerySlotX(slot, cardW);
    // Concave arc: left cards (negative slot) tilt +deg, right cards -deg,
    // so every card's normal leans toward the centre of the stage.
    const angle = -gallerySlotAngle(slot);
    const z = gallerySlotZ(slot);
    return `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, 0, ${z.toFixed(2)}px) rotateY(${angle.toFixed(2)}deg)`;
  }

  function refreshGalleryCardW() {
    const carousel = document.getElementById("galleryCarousel");
    if (!carousel) return;
    const w = parseFloat(getComputedStyle(carousel).getPropertyValue("--card-w"));
    if (w > 0) galleryArcState.cardW = w;
  }

  function renderGalleryArc() {
    const track = document.getElementById("galleryTrack");
    if (!track || !galleryArcState.cards.length) return;

    galleryArcState.cards.forEach((card, i) => {
      const slot = galleryNearestSlot(i, galleryArcState.offset, galleryArcState.cards.length);
      card.style.transform = galleryCardTransform(slot, galleryArcState.cardW);
      card.style.opacity = gallerySlotOpacity(slot).toFixed(3);
      card.style.zIndex = String(galleryZIndex(slot));
    });
  }

  function galleryAutoAdvance(dt) {
    if (galleryArcState.hovering || galleryArcState.dragging || galleryArcState.reduceMotion) return;
    galleryArcState.offset += GALLERY_ARC.AUTO_SPEED * dt;
  }

  function galleryInertia(dt) {
    if (galleryArcState.dragging || galleryArcState.reduceMotion) return;
    if (Math.abs(galleryArcState.velocity) > 0.0002) {
      galleryArcState.offset += galleryArcState.velocity * dt;
      galleryArcState.velocity *= Math.pow(0.12, dt / 1000); // ~0.12 retained per second
    }
    if (Math.abs(galleryArcState.velocity) <= 0.0002) galleryArcState.velocity = 0;
  }

  function galleryTick(now) {
    const dt = Math.min(50, now - galleryArcState.lastTime);
    galleryArcState.lastTime = now;
    galleryAutoAdvance(dt);
    galleryInertia(dt);
    renderGalleryArc();
    galleryArcState.rafId = requestAnimationFrame(galleryTick);
  }

  function galleryStartLoop() {
    if (galleryArcState.rafId) return;
    galleryArcState.lastTime = performance.now();
    galleryArcState.rafId = requestAnimationFrame(galleryTick);
  }

  function galleryStopLoop() {
    if (galleryArcState.rafId) {
      cancelAnimationFrame(galleryArcState.rafId);
      galleryArcState.rafId = 0;
    }
  }

  function galleryStep(dir) {
    const n = galleryArcState.items.length;
    if (!n) return;
    galleryArcState.velocity = 0;
    galleryArcState.offset += dir;
    // Wrap so the offset stays bounded on long loops.
    galleryArcState.offset = ((galleryArcState.offset % n) + n) % n;
    renderGalleryArc();
  }

  function galleryBindPointer(stage) {
    // No pointer capture: capture retargets the synthesized click to the
    // stage, which would swallow card taps. Window-level move/up handlers
    // (guarded by pointerId) keep tracking after the pointer leaves the stage.
    stage.addEventListener("pointerdown", (e) => {
      if (galleryArcState.dragging) return;
      galleryArcState.dragging = true;
      galleryArcState.pointerId = e.pointerId;
      galleryArcState.startX = e.clientX;
      galleryArcState.lastX = e.clientX;
      galleryArcState.lastMoveTime = performance.now();
      galleryArcState.downTime = performance.now();
      galleryArcState.movedPx = 0;
      galleryArcState.velocity = 0;
      stage.querySelectorAll(".gallery-card").forEach((c) => c.classList.add("is-dragging"));
    });

    window.addEventListener("pointermove", (e) => {
      if (!galleryArcState.dragging || e.pointerId !== galleryArcState.pointerId) return;
      const now = performance.now();
      const dx = e.clientX - galleryArcState.lastX;
      galleryArcState.movedPx += Math.abs(dx);
      if (dx !== 0) {
        const dt = Math.max(1, now - galleryArcState.lastMoveTime);
        galleryArcState.velocity = (dx * GALLERY_ARC.DRAG_FACTOR) / dt;
      }
      galleryArcState.offset -= dx * GALLERY_ARC.DRAG_FACTOR;
      galleryArcState.lastX = e.clientX;
      galleryArcState.lastMoveTime = now;
    });

    const endDrag = (e) => {
      if (!galleryArcState.dragging || e.pointerId !== galleryArcState.pointerId) return;
      galleryArcState.dragging = false;
      galleryArcState.pointerId = null;
      stage.querySelectorAll(".gallery-card").forEach((c) => c.classList.remove("is-dragging"));
      // Snap to the nearest slot if the drag covered most of one.
      const frac = galleryArcState.offset - Math.round(galleryArcState.offset);
      if (Math.abs(frac) > GALLERY_ARC.SNAP - 0.5) {
        galleryArcState.offset += Math.sign(frac) * (1 - Math.abs(frac));
      }
    };
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    // Pause auto-rotation while the pointer hovers (desktop only).
    if (window.matchMedia("(hover: hover)").matches) {
      stage.addEventListener("mouseenter", () => { galleryArcState.hovering = true; });
      stage.addEventListener("mouseleave", () => { galleryArcState.hovering = false; });
    }

    // Wheel on the stage scrubs the arc (desktop scroll hijack avoided:
    // only horizontal-ish wheels count; vertical wheel scrolls the page).
    stage.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      galleryArcState.velocity = 0;
      galleryArcState.offset -= e.deltaX * 0.0012;
    }, { passive: false });
  }

  function gallerySetReduceMotion(reduced) {
    const carousel = document.getElementById("galleryCarousel");
    if (!carousel) return;
    galleryArcState.reduceMotion = reduced;
    carousel.dataset.reduced = String(reduced);
    if (reduced) {
      galleryStopLoop();
      // Strip mode: clear inline arc transforms so cards flow flat.
      galleryArcState.cards.forEach((card) => {
        card.style.transform = "";
        card.style.opacity = "";
        card.style.zIndex = "";
      });
    } else {
      renderGalleryArc();
      galleryStartLoop();
    }
  }

  function renderGallery(filter = activeGalleryFilter) {
    const track = document.getElementById("galleryTrack");
    if (!track) return;

    activeGalleryFilter = filter;
    const filtered =
      filter === "All"
        ? DATA.gallery
        : DATA.gallery.filter((item) => item.category === FOLDER_KEY_TO_GALLERY_CATEGORY[filter]);

    // Carousel always previews 12 on "All" and the full set on other
    // filters. "View all photos" reveals the original grid below it
    // (see renderGalleryGrid) instead of rebuilding the arc.
    const limit = filter === "All" ? 12 : filtered.length;
    visibleGalleryItems = filtered.slice(0, limit);

    // Rebuild the arc from the filtered set; the loop makes short
    // categories wrap visually while visibleGalleryItems keeps the
    // true count for the lightbox counter.
    galleryArcState.items = visibleGalleryItems;
    refreshGalleryCardW();
    galleryArcState.offset = 0;
    galleryArcState.velocity = 0;
    galleryArcState.dragging = false;

    track.innerHTML = visibleGalleryItems
      .map(
        (item, idx) => `
      <button type="button" class="gallery-card" data-gallery-idx="${idx}" aria-label="View photo: ${item.caption}">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" draggable="false" />
        <span class="gallery-caption-bar">${item.caption}</span>
      </button>`
      )
      .join("");

    galleryArcState.cards = Array.from(track.querySelectorAll(".gallery-card"));

    // Click vs. drag: the stage pointer handlers run first (capture via
    // pointerdown), so a drag leaves movedPx high and this click is
    // suppressed. Only a clean tap (< 8px) opens the lightbox.
    galleryArcState.cards.forEach((card) => {
      card.addEventListener("click", (e) => {
        if (galleryArcState.movedPx >= GALLERY_ARC.CLICK_THRESHOLD) {
          e.preventDefault();
          return;
        }
        openLightbox(Number(card.getAttribute("data-gallery-idx")));
      });
    });

    if (!galleryArcState.built) {
      galleryArcState.built = true;
      const stage = document.getElementById("galleryStage");
      const carousel = document.getElementById("galleryCarousel");
      if (stage && carousel) {
        galleryBindPointer(stage);
        const prev = document.getElementById("galleryPrev");
        const next = document.getElementById("galleryNext");
        prev?.addEventListener("click", () => galleryStep(-1));
        next?.addEventListener("click", () => galleryStep(1));
        window.addEventListener("resize", () => {
          refreshGalleryCardW();
          renderGalleryArc();
        });
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        gallerySetReduceMotion(mq.matches);
        if (mq.addEventListener) {
          mq.addEventListener("change", (e) => gallerySetReduceMotion(e.matches));
        } else if (mq.addListener) {
          mq.addListener((e) => gallerySetReduceMotion(e.matches));
        }
      }
    }

    // Grid visibility follows the toggle. applyGalleryFilter resets
    // galleryShowAll first, so switching tabs always hides the grid.
    if (galleryShowAll && filter === "All") {
      renderGalleryGrid(filtered);
    } else {
      const gridWrap = document.getElementById("galleryGridWrap");
      if (gridWrap) gridWrap.hidden = true;
    }

    const toggleWrap = document.getElementById("galleryMoreWrap");
    if (toggleWrap) {
      if (filter === "All" && filtered.length > 12) {
        toggleWrap.innerHTML = `
          <button type="button" class="btn btn-outline" id="galleryToggleBtn">
            ${galleryShowAll ? t("showFewerPhotos") : t("viewAllPhotos", filtered.length)}
          </button>`;
        document.getElementById("galleryToggleBtn").addEventListener("click", () => {
          galleryShowAll = !galleryShowAll;
          renderGallery("All");
          if (galleryShowAll) {
            document.getElementById("galleryGridWrap")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      } else {
        toggleWrap.innerHTML = "";
      }
    }

    if (galleryArcState.reduceMotion) {
      galleryStopLoop();
    } else {
      renderGalleryArc();
      galleryStartLoop();
    }
  }

  function renderGalleryGrid(items) {
    const wrap = document.getElementById("galleryGridWrap");
    const grid = document.getElementById("galleryGrid");
    if (!wrap || !grid) return;
    // Grid shows the full filtered set; lightbox indices map 1:1 onto it,
    // so the carousel's 12-card preview keeps its own counter scope.
    visibleGalleryItems = items;
    grid.innerHTML = items
      .map(
        (item, idx) => `
      <button type="button" class="gallery-item" data-gallery-idx="${idx}" aria-label="View photo: ${item.caption}">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" />
        <span class="gallery-caption-bar">${item.caption}</span>
      </button>`
      )
      .join("");
    wrap.hidden = false;
    grid.querySelectorAll("[data-gallery-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.getAttribute("data-gallery-idx"))));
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
    const statTiles = [
      ...(folder.date && folder.date !== "Details coming soon" ? [[t("statDate"), folder.date]] : []),
      ...(folder.location ? [[t("statLocation"), folder.location]] : []),
      [t("statPhotos"), String(folder.photos.length)]
    ];
    stats.innerHTML = statTiles.map(([label, value]) => `<div class="folder-modal__stat"><span class="folder-modal__stat-label">${label}</span><span class="folder-modal__stat-value">${value}</span></div>`).join("");
    desc.textContent = folder.description || "";
    modal.hidden = false;
    grid.innerHTML = folder.photos.length
      ? folder.photos.map((src) => `<button type="button" class="folder-modal__photo" data-src="${src}" aria-label="${folder.captionFor(src)}"><img src="${src}" alt="${folder.captionFor(src)}" loading="eager" decoding="sync" /></button>`).join("")
      : `<div class="folder-modal__empty">${t("folderComingSoonText")}</div>`;
    grid.querySelectorAll(".folder-modal__photo img").forEach((img) => {
      img.addEventListener("error", () => { img.style.display = "none"; }, { once: true });
      if (typeof img.decode === "function") img.decode().catch(() => {});
    });
    grid.querySelectorAll(".folder-modal__photo").forEach((btn) => {
      btn.addEventListener("click", () => {
        visibleGalleryItems = folder.photos.map((src) => ({ src, caption: folder.captionFor(src) }));
        openLightbox(folder.photos.indexOf(btn.dataset.src));
      });
    });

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
    const lb = document.getElementById("lightbox");
    const lbClose = document.getElementById("lightboxClose");
    const lbPrev = document.getElementById("lightboxPrev");
    const lbNext = document.getElementById("lightboxNext");

    const folderModal = document.getElementById("folderModal");
    const folderModalClose = document.getElementById("folderModalClose");

    function closeAll() {
      if (lb) lb.hidden = true;
      closeFolderModal();
    }

    if (lbClose) lbClose.addEventListener("click", closeAll);
    if (folderModalClose) folderModalClose.addEventListener("click", closeFolderModal);
    if (folderModal) {
      folderModal.addEventListener("click", (e) => {
        if (e.target === folderModal) closeFolderModal();
      });
    }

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
    renderPhotoWall();
    renderStats();
    renderPillars();
    renderClubInfo();
    renderCollaborations();
    renderPoles();
    renderQuizQuestion();
    renderGallery("All");
    initGalleryFilters();
    renderGalleryFolders();
    renderTeam();
    initModalsAndLightbox();
    initRevealAndCounters();
  });
})();
