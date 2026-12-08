/* =========================================
   MORROW ENGLISH — APPLICATION CORE
   Navigation and section rendering
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const page = document.querySelector(".page-content");
  const sidebar = document.querySelector(".sidebar");
  const mobileMenuButton = document.querySelector(
    ".mobile-menu-button"
  );

  if (!page) {
    console.error("Morrow English: page container not found.");
    return;
  }

  // Keep the original homepage intact.
  const header = page.querySelector(".topbar");

  const homeElements = Array.from(page.children).filter(
    element => element !== header
  );

  // Create a separate container for application screens.
  const view = document.createElement("div");
  view.id = "app-view";
  view.hidden = true;
  page.appendChild(view);

  let currentRoute = "dashboard";
     const menuBackdrop = document.createElement("div");
  menuBackdrop.className = "menu-backdrop";
  document.body.appendChild(menuBackdrop);

  const skills = {
    grammar: {
      title: "Grammar",
      icon: "Aa",
      description: "Build strong foundations.",
      detail: "Understand English structures and use them with confidence."
    },
    vocabulary: {
      title: "Vocabulary",
      icon: "✦",
      description: "Grow your word power.",
      detail: "Discover useful words, expressions and collocations."
    },
    reading: {
      title: "Reading",
      icon: "▤",
      description: "Understand more.",
      detail: "Explore texts and develop your reading comprehension."
    },
    listening: {
      title: "Listening",
      icon: "♫",
      description: "Train your listening skills.",
      detail: "Practise understanding spoken English in different contexts."
    },
    writing: {
      title: "Writing",
      icon: "✎",
      description: "Express your ideas.",
      detail: "Develop clear, structured and confident writing."
    },
    speaking: {
      title: "Speaking",
      icon: "◉",
      description: "Find your voice.",
      detail: "Practise expressing your thoughts and reviewing your recordings."
    }
  };

  // Application screen templates.
  function dashboardView() {
    return "";
  }

  function learnView() {
    return `
      <section class="animate-in">
        <div class="eyebrow">LEARNING SPACE</div>
        <h1>Learn English.</h1>
        <p class="subtitle">
          Choose a skill and develop it step by step.
        </p>

        <div class="category-grid" style="margin-top:28px;">
          ${Object.entries(skills).map(([id, skill]) => `
            <a href="#${id}" class="category-card">
              <div class="category-icon">${skill.icon}</div>
              <div class="category-title">${skill.title}</div>
              <div class="category-description">
                ${skill.description}
              </div>
            </a>
          `).join("")}
        </div>
      </section>
    `;
  }

  function practiceView() {
    return `
      <section class="animate-in">
        <div class="eyebrow">PRACTICE CENTER</div>
        <h1>Practice makes progress.</h1>
        <p class="subtitle">
          Choose an area to start practising.
        </p>

        <div class="dashboard-grid" style="margin-top:28px;">
          <div class="card col-6">
            <div class="category-icon">Aa</div>
            <h3 style="margin-top:15px;">Grammar practice</h3>
            <p class="card-description">
              Work with grammar rules and sentence structures.
            </p>
            <a href="#grammar" class="btn btn-secondary"
               style="margin-top:18px;">
              Explore grammar →
            </a>
          </div>

          <div class="card col-6">
            <div class="category-icon">✦</div>
            <h3 style="margin-top:15px;">Vocabulary practice</h3>
            <p class="card-description">
              Learn words and useful expressions in context.
            </p>
            <a href="#vocabulary" class="btn btn-secondary"
               style="margin-top:18px;">
              Explore vocabulary →
            </a>
          </div>

          <div class="card col-6">
            <div class="category-icon">▤</div>
            <h3 style="margin-top:15px;">Reading practice</h3>
            <p class="card-description">
              Develop comprehension through texts.
            </p>
            <a href="#reading" class="btn btn-secondary"
               style="margin-top:18px;">
              Explore reading →
            </a>
          </div>

          <div class="card col-6">
            <div class="category-icon">♫</div>
            <h3 style="margin-top:15px;">Listening practice</h3>
            <p class="card-description">
              Improve your understanding of spoken English.
            </p>
            <a href="#listening" class="btn btn-secondary"
               style="margin-top:18px;">
              Explore listening →
            </a>
          </div>
        </div>
      </section>
    `;
  }

  function progressView() {
    return `
      <section class="animate-in">
        <div class="eyebrow">YOUR DEVELOPMENT</div>
        <h1>Your progress.</h1>
        <p class="subtitle">
          Your learning history will appear here as you use Morrow.
        </p>

        <div class="card" style="margin-top:28px;">
          <div class="empty-state">
            <div class="empty-state-icon">↗</div>
            <h3>Your journey starts here.</h3>
            <p class="card-description">
              There is no learning history yet.
              Complete activities to start building your progress.
            </p>
            <a href="#practice" class="btn btn-primary"
               style="margin-top:12px;">
              Explore practice →
            </a>
          </div>
        </div>
      </section>
    `;
  }

  function settingsView() {
    return `
      <section class="animate-in">
        <div class="eyebrow">PERSONAL SPACE</div>
        <h1>Settings.</h1>
        <p class="subtitle">
          Personalise your learning experience.
        </p>

        <div class="card" style="margin-top:28px;">
          <h3>Language</h3>
          <p class="card-description">
            Interface language options will be available here.
          </p>
          <div class="badge" style="margin-top:14px;">
            English interface
          </div>
        </div>

        <div class="card" style="margin-top:16px;">
          <h3>About Morrow English</h3>
          <p class="card-description">
            A learning space for building your English skills,
            one step at a time.
          </p>
          <p class="card-description" style="margin-top:12px;">
            Created by Waxdise.
          </p>
        </div>
      </section>
    `;
  }

  function skillView(id) {
    const skill = skills[id];

    if (!skill) {
      return notFoundView();
    }

    return `
      <section class="animate-in">
        <div class="eyebrow">LEARNING SKILL</div>

        <div class="category-icon"
             style="width:54px;height:54px;font-size:23px;margin-bottom:20px;">
          ${skill.icon}
        </div>

        <h1>${skill.title}.</h1>
        <p class="subtitle">${skill.detail}</p>

        <div class="card" style="margin-top:28px;">
          <div class="eyebrow">COMING NEXT</div>
          <h3>Your ${skill.title.toLowerCase()} workspace.</h3>
          <p class="card-description">
            Learning materials and interactive activities
            for this skill are being prepared.
          </p>
        </div>

        <a href="#practice" class="btn btn-secondary"
           style="margin-top:20px;">
          ← Back to Practice
        </a>
      </section>
    `;
  }

  function notFoundView() {
    return `
      <section class="card animate-in">
        <div class="empty-state">
          <div class="empty-state-icon">?</div>
          <h2>Page not found.</h2>
          <p class="card-description">
            This section does not exist yet.
          </p>
          <a href="#dashboard" class="btn btn-primary"
             style="margin-top:12px;">
            Back home
          </a>
        </div>
      </section>
    `;
  }

  function closeMobileMenu() {
  if (!sidebar) return;

  sidebar.classList.remove("mobile-open");
  menuBackdrop.classList.remove("active");
  document.body.classList.remove("menu-open");

  if (mobileMenuButton) {
    mobileMenuButton.setAttribute("aria-expanded", "false");
  }
  }

  function updateActiveLinks(route) {
    const activeHash = "#" + route;

    document.querySelectorAll(
      ".nav-item, .mobile-nav-item"
    ).forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === activeHash
      );
    });
  }

  function renderRoute(route) {
    currentRoute = route;

    closeMobileMenu();

    if (route === "dashboard") {
      view.hidden = true;

      homeElements.forEach(element => {
        element.hidden = false;
      });

      updateActiveLinks(route);

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      return;
    }

    homeElements.forEach(element => {
      element.hidden = true;
    });

    view.hidden = false;

    switch (route) {
      case "learn":
        view.innerHTML = learnView();
        break;

      case "practice":
        view.innerHTML = practiceView();
        break;

      case "progress":
        view.innerHTML = progressView();
        break;

      case "settings":
        view.innerHTML = settingsView();
        break;

      case "grammar":
      case "vocabulary":
      case "reading":
      case "listening":
      case "writing":
      case "speaking":
        view.innerHTML = skillView(route);
        break;

      default:
        view.innerHTML = notFoundView();
    }

    updateActiveLinks(route);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function navigate(route) {
    if (route === "test") {
      window.location.href = "index.html";
      return;
    }

    if (route === "dashboard") {
      history.pushState(null, "", window.location.pathname);
    } else {
      history.pushState(null, "", "#" + route);
    }

    renderRoute(route);
  }

  // Handle all internal navigation links.
  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');

    if (!link) return;

    const route = link.getAttribute("href").slice(1);

    if (!route) return;

    event.preventDefault();
    navigate(route);
  });

  // Make the main Explore button open Learn.
  const exploreButton = Array.from(
    document.querySelectorAll("button")
  ).find(button =>
    button.textContent.includes("Explore learning")
  );

  if (exploreButton) {
    exploreButton.addEventListener("click", () => {
      navigate("learn");
    });
  }

    // Mobile menu button.
  if (mobileMenuButton && sidebar) {
    mobileMenuButton.addEventListener("click", () => {
      const isOpen = sidebar.classList.toggle("mobile-open");

      menuBackdrop.classList.toggle("active", isOpen);
      document.body.classList.toggle("menu-open", isOpen);

      mobileMenuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );
    });

    menuBackdrop.addEventListener("click", closeMobileMenu);

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });
  }

  // Close the mobile menu when clicking outside it.
  document.addEventListener("click", event => {
    if (
      !sidebar ||
      !sidebar.classList.contains("mobile-open") ||
      sidebar.contains(event.target) ||
      mobileMenuButton?.contains(event.target)
    ) {
      return;
    }

    closeMobileMenu();
  });

  // Support browser back and forward buttons.
  window.addEventListener("popstate", () => {
    const route = window.location.hash.slice(1) || "dashboard";

    if (route === "test") {
      window.location.href = "index.html";
      return;
    }

    renderRoute(route);
  });

    // Mobile sidebar styles.
  const mobileStyles = document.createElement("style");

  mobileStyles.textContent = `
    @media (max-width: 700px) {
      .sidebar {
        display: flex !important;
        position: fixed;
        inset: 0 auto 0 0;
        z-index: 100;
        width: min(290px, 85vw);
        height: 100dvh;
        overflow-y: auto;
        box-shadow: 20px 0 50px rgba(0,0,0,.4);

        transform: translateX(-105%);
        visibility: hidden;

        transition:
          transform 350ms cubic-bezier(.22,1,.36,1),
          visibility 350ms;
      }

      .sidebar.mobile-open {
        transform: translateX(0);
        visibility: visible;
      }

      .menu-backdrop {
        display: block;
        position: fixed;
        inset: 0;
        z-index: 90;
        background: rgba(0,0,0,.58);
        opacity: 0;
        visibility: hidden;
        pointer-events: none;

        transition:
          opacity 350ms ease,
          visibility 350ms;
      }

      .menu-backdrop.active {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
      }

      body.menu-open {
        overflow: hidden;
      }
    }

    [hidden] {
      display: none !important;
    }
  `;

  document.head.appendChild(mobileStyles);

  // Open the requested screen on initial page load.
  const initialRoute =
    window.location.hash.slice(1) || "dashboard";

  if (initialRoute === "test") {
    window.location.href = "test.html";
  } else {
    renderRoute(initialRoute);
  }

  console.log("Morrow English initialized successfully.");
});
