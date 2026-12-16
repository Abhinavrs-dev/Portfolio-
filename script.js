/**
 * ============================================================================
 * ABHINAV RS — PORTFOLIO DATA & INTERACTION ENGINE
 * Edit the PORTFOLIO_DATA object below to update links, skills, projects,
 * timeline milestones, or verified achievements without touching HTML/CSS.
 * ============================================================================
 */

const PORTFOLIO_DATA = {
  profile: {
    email: "abhinav.rs.placeholder@example.com",
    github: "https://github.com/abhinav-rs-placeholder",
    linkedin: "https://linkedin.com/in/abhinav-rs-placeholder",
    // Set to true once you replace placeholder URLs/email with your real links
    linksConfigured: false,
    // Optional: set a Formspree / backend endpoint URL if you connect one later
    contactEndpoint: ""
  },

  /**
   * Allowed stages: "Practicing" | "Learning" | "Familiar with"
   * Never uses fake percentages or progress bars.
   */
  skills: [
    {
      group: "PROGRAMMING",
      items: [
        { name: "HTML", stage: "Practicing" },
        { name: "CSS", stage: "Practicing" },
        { name: "JavaScript", stage: "Learning" },
        { name: "Python", stage: "Learning" },
        { name: "C", stage: "Familiar with" },
        { name: "C++", stage: "Learning" }
      ]
    },
    {
      group: "DEVELOPMENT",
      items: [
        { name: "Frontend Development", stage: "Practicing" },
        { name: "Responsive Web Design", stage: "Practicing" },
        { name: "Backend Development", stage: "Learning" },
        { name: "API Integration", stage: "Learning" }
      ]
    },
    {
      group: "TOOLS",
      items: [
        { name: "Visual Studio Code", stage: "Practicing" },
        { name: "Git", stage: "Learning" },
        { name: "GitHub", stage: "Learning" },
        { name: "AI Development Tools", stage: "Practicing" }
      ]
    }
  ],

  /**
   * Categories: "Web Development" | "AI & Experiments" | "Applications" | "Academic Projects"
   * Variants: "featured" (12 cols) | "standard" (6 cols) | "compact" (4 cols)
   */
  projects: [
    {
      id: "cibus",
      name: "Cibus",
      category: "Web Development",
      status: "Product Concept · In Development",
      statusType: "concept",
      variant: "featured",
      image: "assets/project-cibus.svg",
      imageAlt: "Architectural UI concept schematic for Cibus restaurant discovery and pre-ordering platform",
      description:
        "A startup concept designed to unify restaurant discovery, table reservations, food pre-ordering, and restaurant operations management into one cohesive hospitality platform.",
      technologies: ["Product Architecture", "HTML5", "CSS3", "JavaScript", "System Design"],
      githubUrl: "",
      liveUrl: "",
      placeholderNote: "Concept & architecture stage"
    },
    {
      id: "portfolio",
      name: "Personal Portfolio Website",
      category: "Web Development",
      status: "Active Build",
      statusType: "active",
      variant: "standard",
      image: "assets/project-portfolio.svg",
      imageAlt: "Design tokens and responsive grid preview of Abhinav RS personal portfolio website",
      description:
        "This personal digital identity built from scratch using semantic HTML5, CSS3 design tokens, and modular vanilla JavaScript with zero external UI frameworks.",
      technologies: ["HTML5", "CSS3", "Vanilla JS", "Responsive UI"],
      githubUrl: "",
      liveUrl: "#home",
      placeholderNote: "Source repository link pending"
    },
    {
      id: "student-management",
      name: "Student Management System",
      category: "Academic Projects",
      status: "Academic Concept",
      statusType: "planned",
      variant: "standard",
      image: "assets/project-student-system.svg",
      imageAlt: "Database table and CRUD architecture schematic for a Student Management System",
      description:
        "A planned academic software exercise focused on structured student record management, search indexing, and persistent file storage fundamentals.",
      technologies: ["C", "C++", "Python", "Data Structures"],
      githubUrl: "",
      liveUrl: "",
      placeholderNote: "Planned coursework build"
    },
    {
      id: "python-mini",
      name: "Python Mini Projects",
      category: "AI & Experiments",
      status: "Exploring",
      statusType: "active",
      variant: "compact",
      image: "assets/project-python-mini.svg",
      imageAlt: "Terminal and modular workflow diagram for Python automation and AI mini experiments",
      description:
        "Small experimental scripts exploring Python automation, algorithmic problem solving, and early AI API workflows.",
      technologies: ["Python", "CLI", "AI Tools"],
      githubUrl: "",
      liveUrl: "",
      placeholderNote: "Ongoing learning lab"
    },
    {
      id: "todo-app",
      name: "To-Do Application",
      category: "Applications",
      status: "Planned Build",
      statusType: "planned",
      variant: "compact",
      image: "assets/project-todo.svg",
      imageAlt: "Minimal dark-mode task list wireframe showing local storage state management",
      description:
        "A focused task organizer planned to practice DOM state management, filtering, keyboard accessibility, and browser LocalStorage.",
      technologies: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
      githubUrl: "",
      liveUrl: "",
      placeholderNote: "Upcoming practice build"
    },
    {
      id: "calculator-app",
      name: "Calculator Application",
      category: "Applications",
      status: "Early Build",
      statusType: "planned",
      variant: "compact",
      image: "assets/project-calculator.svg",
      imageAlt: "Minimal dark calculator interface schematic with electric blue operator accents",
      description:
        "An interface and expression-parsing exercise aimed at mastering event handling, keyboard input, and edge-case arithmetic logic.",
      technologies: ["HTML5", "CSS3", "JavaScript"],
      githubUrl: "",
      liveUrl: "",
      placeholderNote: "Early practice build"
    }
  ],

  /**
   * Editable timeline milestones.
   * Supported types: "Academic", "Technical Skills", "Projects",
   * "Competitions", "Workshops", "Internships", "Certifications"
   */
  journey: [
    {
      year: "2026",
      type: "Academic Milestone",
      title: "Beginning my BCA journey",
      description:
        "Started my Bachelor of Computer Applications at JAIN University, Kochi — building core foundations in computer science, programming logic, and software fundamentals."
    },
    {
      year: "2026 – 2029",
      type: "Degree Track",
      title: "BCA Full Stack Development journey",
      description:
        "Advancing through undergraduate coursework in web technologies, databases, algorithms, and software engineering while translating theory into practical builds."
    },
    {
      year: "2026 Onward",
      type: "Continuous Growth",
      title: "Exploring programming, AI, development, and building projects",
      description:
        "Actively learning full-stack architecture, experimenting with artificial intelligence tools, and shaping early product concepts like Cibus with an entrepreneurial lens."
    }
  ],

  /**
   * Verified achievements & certifications only.
   * Keep empty until genuine milestones are earned.
   * Example entry format:
   * {
   *   title: "Example Certificate",
   *   description: "Completed foundational coursework...",
   *   date: "Month 2026",
   *   category: "Certifications",
   *   certificateImage: "assets/cert-example.png",
   *   verificationUrl: "https://..."
   * }
   */
  achievements: []
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  initTheme();
  initProfileLinks();
  renderSkills("all");
  renderProjects("all");
  renderJourney();
  renderAchievements("all");

  initFilters();
  initMobileNav();
  initScrollTracking();
  initRevealObserver(prefersReducedMotion);
  initTypingEffect(prefersReducedMotion);
  initPointerEffects(prefersReducedMotion);
  initEmailCopy();
  initContactForm();
});

/* ==========================================================================
   THEME TOGGLE (DARK / LIGHT)
   ========================================================================== */

function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#F6F8FC" : "#05070B");
    }
    try {
      localStorage.setItem("ar-portfolio-theme", theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  try {
    const saved = localStorage.getItem("ar-portfolio-theme");
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    }
  } catch {
    // Default remains dark
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }
}

/* ==========================================================================
   SYNC PROFILE PLACEHOLDER LINKS
   ========================================================================== */

function initProfileLinks() {
  const { email, github, linkedin } = PORTFOLIO_DATA.profile;

  document.querySelectorAll('[data-social="github"]').forEach((el) => {
    el.setAttribute("href", github);
  });

  document.querySelectorAll('[data-social="linkedin"]').forEach((el) => {
    el.setAttribute("href", linkedin);
  });

  document.querySelectorAll('[data-social="email"]').forEach((el) => {
    el.setAttribute("href", `mailto:${email}`);
  });

  const emailLink = document.getElementById("contact-email-link");
  if (emailLink) {
    emailLink.setAttribute("href", `mailto:${email}`);
    emailLink.textContent = email;
  }
}

/* ==========================================================================
   RENDERERS (SKILLS, PROJECTS, JOURNEY, ACHIEVEMENTS)
   ========================================================================== */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getStageClass(stage) {
  if (stage === "Practicing") return "skill-stage--practicing";
  if (stage === "Learning") return "skill-stage--learning";
  return "skill-stage--familiar";
}

function getStageDotClass(stage) {
  if (stage === "Practicing") return "stage-dot--practicing";
  if (stage === "Learning") return "stage-dot--learning";
  return "stage-dot--familiar";
}

function renderSkills(filterStage) {
  const container = document.getElementById("skills-container");
  if (!container) return;

  const html = PORTFOLIO_DATA.skills
    .map((group) => {
      const filteredItems =
        filterStage === "all"
          ? group.items
          : group.items.filter((item) => item.stage === filterStage);

      const itemsMarkup =
        filteredItems.length > 0
          ? filteredItems
              .map(
                (item) => `
              <li class="skill-item">
                <span class="skill-item__name">${escapeHtml(item.name)}</span>
                <span class="skill-stage ${getStageClass(item.stage)}">
                  <span class="stage-dot ${getStageDotClass(item.stage)}" aria-hidden="true"></span>
                  ${escapeHtml(item.stage)}
                </span>
              </li>`
              )
              .join("")
          : `<li class="skill-item"><span class="skill-item__name" style="color: var(--text-muted);">No skills marked "${escapeHtml(filterStage)}" in this group yet.</span></li>`;

      return `
        <article class="skill-group reveal is-revealed">
          <div class="skill-group__header">
            <h3 class="skill-group__title">${escapeHtml(group.group)}</h3>
            <span class="skill-group__count">${filteredItems.length} ${filteredItems.length === 1 ? "item" : "items"}</span>
          </div>
          <ul class="skill-items">
            ${itemsMarkup}
          </ul>
        </article>
      `;
    })
    .join("");

  container.innerHTML = html;
}

function renderProjects(filterCategory) {
  const container = document.getElementById("projects-container");
  if (!container) return;

  const filtered =
    filterCategory === "all"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((project) => project.category === filterCategory);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: span 12;">
        <h3>No builds listed in ${escapeHtml(filterCategory)} yet</h3>
        <p>New projects and experiments will be added here as they move into active development.</p>
      </div>
    `;
    return;
  }

  const arrowIcon = `
    <svg class="project-link__arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M7 17 17 7"></path>
      <path d="M7 7h10v10"></path>
    </svg>
  `;

  container.innerHTML = filtered
    .map((project) => {
      // Keep clean grid sizing when filtered so single cards don't look awkward
      let variantClass = "";
      if (filterCategory === "all") {
        if (project.variant === "featured") variantClass = "project-card--featured";
        else if (project.variant === "compact") variantClass = "project-card--compact";
      } else if (filtered.length === 1 && project.variant === "featured") {
        variantClass = "project-card--featured";
      }

      const statusClass =
        project.statusType === "concept"
          ? "project-status--concept"
          : project.statusType === "active"
            ? "project-status--active"
            : "project-status--planned";

      const tagsHtml = project.technologies
        .map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`)
        .join("");

      const githubHtml = project.githubUrl
        ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="project-link">GitHub ${arrowIcon}</a>`
        : `<span class="project-link project-link--muted" title="Editable GitHub placeholder">GitHub (Pending)</span>`;

      const isInternal = project.liveUrl && project.liveUrl.startsWith("#");
      const liveHtml = project.liveUrl
        ? `<a href="${escapeHtml(project.liveUrl)}" ${isInternal ? "" : 'target="_blank" rel="noopener noreferrer"'} class="project-link">Live Preview ${arrowIcon}</a>`
        : `<span class="project-link project-link--muted" title="${escapeHtml(project.placeholderNote)}">${escapeHtml(project.placeholderNote || "Demo Pending")}</span>`;

      return `
        <article class="project-card ${variantClass} reveal is-revealed">
          <div class="project-card__media">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" />
          </div>
          <div class="project-card__body">
            <div>
              <div class="project-card__top">
                <span class="project-card__category">${escapeHtml(project.category)}</span>
                <span class="project-status ${statusClass}">${escapeHtml(project.status)}</span>
              </div>
              <h3 class="project-card__title" style="margin-top: 10px;">${escapeHtml(project.name)}</h3>
              <p class="project-card__desc" style="margin-top: 10px;">${escapeHtml(project.description)}</p>
            </div>
            <div class="project-card__tags">${tagsHtml}</div>
            <div class="project-card__links">
              ${githubHtml}
              ${liveHtml}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderJourney() {
  const container = document.getElementById("timeline-container");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.journey
    .map(
      (entry) => `
      <article class="timeline-item reveal">
        <span class="timeline-item__node" aria-hidden="true"></span>
        <div class="timeline-item__meta">
          <span class="timeline-item__year">${escapeHtml(entry.year)}</span>
          <span class="timeline-item__type">${escapeHtml(entry.type)}</span>
        </div>
        <h3>${escapeHtml(entry.title)}</h3>
        <p>${escapeHtml(entry.description)}</p>
      </article>
    `
    )
    .join("");
}

function renderAchievements(filterCategory) {
  const container = document.getElementById("achievements-container");
  if (!container) return;

  const items =
    filterCategory === "all"
      ? PORTFOLIO_DATA.achievements
      : PORTFOLIO_DATA.achievements.filter((a) => a.category === filterCategory);

  if (items.length === 0) {
    const categoryContext =
      filterCategory === "all"
        ? "Every journey starts somewhere. This space will document the milestones, skills, and achievements I earn along the way."
        : `No verified entries in "${filterCategory}" yet. Genuine milestones earned in this category will be documented here.`;

    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 15l-2 5l2-1l2 1l-2-5z"></path>
            <circle cx="12" cy="9" r="6"></circle>
          </svg>
        </div>
        <h3>In progress — grounded in real milestones</h3>
        <p>${escapeHtml(categoryContext)}</p>
        <div class="empty-state__schema" aria-label="Supported verification fields">
          <span>Title</span>
          <span>Description</span>
          <span>Date</span>
          <span>Category</span>
          <span>Certificate Image</span>
          <span>Verification Link</span>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="achievements-grid">
      ${items
        .map(
          (item) => `
          <article class="achievement-card">
            <div class="project-card__top">
              <span class="project-card__category">${escapeHtml(item.category)}</span>
              <span class="timeline-item__year">${escapeHtml(item.date)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p style="color: var(--text-secondary); font-size: 0.92rem;">${escapeHtml(item.description)}</p>
            ${
              item.certificateImage
                ? `<img src="${escapeHtml(item.certificateImage)}" alt="${escapeHtml(item.title)} certificate" loading="lazy" style="border-radius: 6px; border: 1px solid var(--border);" />`
                : ""
            }
            ${
              item.verificationUrl
                ? `<a href="${escapeHtml(item.verificationUrl)}" target="_blank" rel="noopener noreferrer" class="project-link" style="margin-top: auto;">Verify Credential &rarr;</a>`
                : ""
            }
          </article>
        `
        )
        .join("")}
    </div>
  `;
}

/* ==========================================================================
   FILTER CONTROLS
   ========================================================================== */

function initFilters() {
  bindFilterGroup("skill-filters", "data-skill-filter", renderSkills);
  bindFilterGroup("project-filters", "data-project-filter", renderProjects);
  bindFilterGroup("achievement-filters", "data-achievement-filter", renderAchievements);
}

function bindFilterGroup(containerId, attrName, onSelect) {
  const group = document.getElementById(containerId);
  if (!group) return;

  group.addEventListener("click", (event) => {
    const tab = event.target.closest(`[${attrName}]`);
    if (!tab) return;

    const value = tab.getAttribute(attrName);
    group.querySelectorAll(`[${attrName}]`).forEach((btn) => {
      const isSelected = btn === tab;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });

    onSelect(value);
  });
}

/* ==========================================================================
   MOBILE NAVIGATION DRAWER
   ========================================================================== */

function initMobileNav() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!menuBtn || !drawer) return;

  const setOpen = (isOpen) => {
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    drawer.setAttribute("aria-hidden", String(!isOpen));
    drawer.classList.toggle("is-open", isOpen);
  };

  menuBtn.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    setOpen(!expanded);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) {
      setOpen(false);
      menuBtn.focus();
    }
  });
}

/* ==========================================================================
   SCROLL PROGRESS, ACTIVE NAV & BACK TO TOP
   ========================================================================== */

function initScrollTracking() {
  const progressBar = document.getElementById("scroll-progress-bar");
  const backToTop = document.getElementById("back-to-top");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
  const sections = document.querySelectorAll("main > section[id]");

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${progress.toFixed(2)}%`;
    }

    if (backToTop) {
      backToTop.classList.toggle("is-visible", scrollTop > 480);
    }
  };

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollUI();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Highlight active navigation section
  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("data-section") === id);
          });
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  }
}

/* ==========================================================================
   SECTION REVEAL ANIMATIONS
   ========================================================================== */

function initRevealObserver(prefersReducedMotion) {
  const elements = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   HERO TYPING EFFECT (RESTRAINED)
   ========================================================================== */

function initTypingEffect(prefersReducedMotion) {
  const target = document.getElementById("hero-typed");
  if (!target || prefersReducedMotion) return;

  const phrases = ["what's next.", "useful products.", "AI-driven tools.", "what's next."];
  let phraseIdx = 0;
  let charIdx = phrases[0].length;
  let isDeleting = false;

  const tick = () => {
    const currentPhrase = phrases[phraseIdx];

    if (isDeleting) {
      charIdx -= 1;
      target.textContent = currentPhrase.slice(0, charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        window.setTimeout(tick, 320);
        return;
      }
      window.setTimeout(tick, 42);
      return;
    }

    if (charIdx < currentPhrase.length) {
      charIdx += 1;
      target.textContent = currentPhrase.slice(0, charIdx);
      window.setTimeout(tick, 68);
      return;
    }

    // Pause longer on the final resting phrase
    const pauseMs = phraseIdx === phrases.length - 1 ? 4200 : 2200;
    isDeleting = true;
    window.setTimeout(tick, pauseMs);
  };

  window.setTimeout(() => {
    isDeleting = true;
    tick();
  }, 2400);
}

/* ==========================================================================
   DESKTOP POINTER ILLUMINATION & SUBTLE CURSOR RING
   ========================================================================== */

function initPointerEffects(prefersReducedMotion) {
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!isFinePointer || prefersReducedMotion) return;

  const glow = document.getElementById("pointer-glow");
  const ring = document.getElementById("cursor-ring");
  if (!glow && !ring) return;

  let mouseX = -100;
  let mouseY = -100;
  let rafId = null;

  const updatePointer = () => {
    if (glow) {
      glow.style.setProperty("--pointer-x", `${mouseX}px`);
      glow.style.setProperty("--pointer-y", `${mouseY}px`);
      glow.style.opacity = "1";
    }
    if (ring) {
      ring.style.transform = `translate3d(${mouseX - ring.offsetWidth / 2}px, ${mouseY - ring.offsetHeight / 2}px, 0)`;
      ring.style.opacity = "1";
    }
    rafId = null;
  };

  document.addEventListener(
    "mousemove",
    (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePointer);
      }
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    if (glow) glow.style.opacity = "0";
    if (ring) ring.style.opacity = "0";
  });

  if (ring) {
    const interactiveSelector = "a, button, input, textarea, .project-card, .pillar-card";
    document.addEventListener("mouseover", (event) => {
      if (event.target.closest(interactiveSelector)) {
        ring.classList.add("is-hovering");
      }
    });
    document.addEventListener("mouseout", (event) => {
      if (event.target.closest(interactiveSelector)) {
        ring.classList.remove("is-hovering");
      }
    });
  }
}

/* ==========================================================================
   EMAIL COPY BUTTON
   ========================================================================== */

function initEmailCopy() {
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-text");
  if (!copyBtn || !copyLabel) return;

  copyBtn.addEventListener("click", async () => {
    const email = PORTFOLIO_DATA.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      copyLabel.textContent = "Copied";
      window.setTimeout(() => {
        copyLabel.textContent = "Copy";
      }, 2000);
    } catch {
      copyLabel.textContent = "Select & Copy";
      window.setTimeout(() => {
        copyLabel.textContent = "Copy";
      }, 2000);
    }
  });
}

/* ==========================================================================
   CONTACT FORM VALIDATION & HONEST STATIC-MODE FEEDBACK
   ========================================================================== */

function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusBox = document.getElementById("form-status");
  if (!form || !statusBox) return;

  const fields = {
    name: {
      input: document.getElementById("contact-name"),
      error: document.getElementById("error-name"),
      validate: (val) => (val.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters).")
    },
    email: {
      input: document.getElementById("contact-email"),
      error: document.getElementById("error-email"),
      validate: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim()) ? "" : "Please enter a valid email address."
    },
    subject: {
      input: document.getElementById("contact-subject"),
      error: document.getElementById("error-subject"),
      validate: (val) => (val.trim().length >= 3 ? "" : "Please provide a brief subject.")
    },
    message: {
      input: document.getElementById("contact-message"),
      error: document.getElementById("error-message"),
      validate: (val) =>
        val.trim().length >= 10 ? "" : "Please write a message of at least 10 characters."
    }
  };

  Object.values(fields).forEach(({ input, error, validate }) => {
    if (!input) return;
    input.addEventListener("input", () => {
      const msg = validate(input.value);
      if (!msg) {
        input.closest(".form-field")?.classList.remove("has-error");
        if (error) error.textContent = "";
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;
    Object.values(fields).forEach(({ input, error, validate }) => {
      const msg = validate(input.value);
      const wrap = input.closest(".form-field");
      if (msg) {
        isValid = false;
        wrap?.classList.add("has-error");
        if (error) error.textContent = msg;
      } else {
        wrap?.classList.remove("has-error");
        if (error) error.textContent = "";
      }
    });

    if (!isValid) {
      statusBox.hidden = false;
      statusBox.className = "form-status form-status--error";
      statusBox.textContent = "Please review the highlighted fields before continuing.";
      return;
    }

    const name = fields.name.input.value.trim();
    const senderEmail = fields.email.input.value.trim();
    const subject = fields.subject.input.value.trim();
    const message = fields.message.input.value.trim();

    // Honest static mode: do not pretend a message was transmitted unless an endpoint is configured
    if (!PORTFOLIO_DATA.profile.contactEndpoint) {
      const targetEmail = PORTFOLIO_DATA.profile.email;
      const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
      const mailtoBody = encodeURIComponent(`From: ${name} (${senderEmail})\n\n${message}`);
      const mailtoHref = `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;

      statusBox.hidden = false;
      statusBox.className = "form-status";
      statusBox.innerHTML = `
        <strong>Message validated — static portfolio mode.</strong><br />
        No backend or email API is connected yet, so this form does not transmit messages automatically. You can open this pre-filled draft in your email client or configure <code>contactEndpoint</code> in <code>script.js</code>.
        <div class="form-status__actions">
          <a href="${mailtoHref}" class="btn btn-secondary" style="padding: 8px 14px; font-size: 0.82rem;">Open in Email App</a>
        </div>
      `;
      return;
    }

    // Configured endpoint submission path
    statusBox.hidden = false;
    statusBox.className = "form-status";
    statusBox.textContent = "Sending message...";

    fetch(PORTFOLIO_DATA.profile.contactEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email: senderEmail, subject, message })
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        statusBox.className = "form-status";
        statusBox.textContent = "Thank you — your message has been sent.";
        form.reset();
      })
      .catch(() => {
        statusBox.className = "form-status form-status--error";
        statusBox.textContent =
          "Could not send via the configured endpoint. Please try emailing directly.";
      });
  });
}
