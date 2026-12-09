/* =========================================
   MORROW ENGLISH — APPLICATION CORE
   Navigation and section rendering
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";
   // Supabase connection
  const SUPABASE_URL = "https://nycpomejsnfcljldyndr.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_VVk5lb4CvJJDtN8XCgFoZQ_yUERjKDq";

  const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );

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

  const readingActivities = [
    {
      id: "a1-01",
      title: "A Day at School",
      type: "Reading comprehension",
      time: "5 min",
      text: `My name is Emma. I am eleven years old and I live in London. I go to school from Monday to Friday. My favourite subject is English because I like learning new words. At lunchtime, I usually eat a sandwich with my friends. After school, I go home and do my homework. In the evening, I sometimes watch TV or read a book.`,
      questions: [
        {
          question: "How old is Emma?",
          options: ["Ten", "Eleven", "Twelve"],
          answer: 1,
          explanation: "The text says: 'I am eleven years old.'"
        },
        {
          question: "What is Emma's favourite subject?",
          options: ["Maths", "Science", "English"],
          answer: 2,
          explanation: "Emma says that her favourite subject is English."
        },
        {
          question: "What does Emma usually eat at lunchtime?",
          options: ["A sandwich", "A pizza", "A salad"],
          answer: 0,
          explanation: "The text says she usually eats a sandwich with her friends."
        },
        {
          question: "What does Emma do after school?",
          options: ["She plays tennis.", "She goes home and does homework.", "She visits her grandmother."],
          answer: 1,
          explanation: "After school, Emma goes home and does her homework."
        }
      ]
    },
    {
      id: "a1-02",
      title: "A Weekend in the Park",
      type: "Everyday reading",
      time: "5 min",
      text: `Last Saturday, Tom went to the park with his family. The weather was sunny and warm. His little sister played on the swings while Tom rode his bike. Their parents sat on a bench and talked. At midday, the family had lunch under a big tree. They ate sandwiches, apples and chocolate cake. Tom was tired when he got home, but he had a wonderful day.`,
      questions: [
        {
          question: "When did Tom go to the park?",
          options: ["Last Friday", "Last Saturday", "Last Sunday"],
          answer: 1,
          explanation: "The first sentence says: 'Last Saturday'."
        },
        {
          question: "What did Tom do in the park?",
          options: ["He rode his bike.", "He played football.", "He read a book."],
          answer: 0,
          explanation: "The text says that Tom rode his bike."
        },
        {
          question: "Where did the family have lunch?",
          options: ["At a restaurant", "On a bench", "Under a big tree"],
          answer: 2,
          explanation: "They had lunch under a big tree."
        },
        {
          question: "How did Tom feel when he got home?",
          options: ["Angry", "Tired", "Bored"],
          answer: 1,
          explanation: "The last sentence tells us that Tom was tired."
        }
      ]
    },
    {
      id: "a1-03",
      title: "The New Café",
      type: "Practical reading",
      time: "6 min",
      text: `Welcome to Green Café!

We are open every day from 8:00 a.m. to 6:00 p.m.

Enjoy fresh sandwiches, hot coffee, tea and homemade cakes.

Special offer:
Buy two sandwiches and get a free drink!

Our café is next to the town library. There is free Wi-Fi for all customers.

We look forward to seeing you!`,
      questions: [
        {
          question: "When does Green Café open?",
          options: ["At 7:00 a.m.", "At 8:00 a.m.", "At 9:00 a.m."],
          answer: 1,
          explanation: "The opening time is 8:00 a.m."
        },
        {
          question: "What can customers get for free?",
          options: ["A cake", "A sandwich", "A drink"],
          answer: 2,
          explanation: "The special offer includes a free drink when you buy two sandwiches."
        },
        {
          question: "Where is the café?",
          options: ["Next to the town library", "Near the train station", "Inside a shopping centre"],
          answer: 0,
          explanation: "The advertisement says the café is next to the town library."
        },
        {
          question: "What does the café offer to customers?",
          options: ["Free parking", "Free Wi-Fi", "Free breakfast"],
          answer: 1,
          explanation: "The text says there is free Wi-Fi for all customers."
        }
      ]
    }
  ];

  const READING_STORAGE_KEY = "morrow_reading_completed";

const savedReadingProgress = JSON.parse(
  localStorage.getItem(READING_STORAGE_KEY) || "[]"
);

const readingCompleted = new Set(savedReadingProgress);

  function readingView() {
    const completed = readingCompleted.size;

    return `
      <section class="animate-in">
        <div class="eyebrow">PRACTICE CENTER / READING</div>
        <h1>Reading.</h1>
        <p class="subtitle">
          Improve your reading skills, one text at a time.
        </p>

        <div class="card" style="margin-top:26px;">
          <div style="display:flex;justify-content:space-between;gap:12px;align-items:center;">
            <div>
              <div class="eyebrow">YOUR PROGRESS</div>
              <h3 style="margin-top:6px;">A1 Beginner</h3>
            </div>
            <div style="font-size:25px;font-weight:700;">
              ${completed}/3
            </div>
          </div>

          <div style="height:8px;background:var(--border-color, #e5e7eb);border-radius:20px;overflow:hidden;margin-top:16px;">
            <div style="height:100%;width:${completed / 3 * 100}%;background:var(--accent, #4b8b68);border-radius:20px;transition:width .3s;"></div>
          </div>

          <p class="card-description" style="margin-top:10px;">
            Complete all three activities to finish this level.
          </p>
        </div>

        <div style="margin-top:30px;">
          <div class="eyebrow">LEVEL A1</div>
          <h2>Start with the basics.</h2>
          <p class="subtitle">
            Three reading activities designed for beginners.
          </p>
        </div>

        <div style="display:grid;gap:16px;margin-top:20px;">
          ${readingActivities.map((activity, index) => `
            <div class="card">
              <div style="display:flex;justify-content:space-between;gap:10px;align-items:center;">
                <span class="eyebrow">ACTIVITY ${String(index + 1).padStart(2, "0")}</span>
                ${readingCompleted.has(activity.id)
                  ? `<span class="badge">Completed ✓</span>`
                  : `<span class="badge">A1</span>`}
              </div>

              <h3 style="margin-top:12px;">${activity.title}</h3>
              <p class="card-description">${activity.type}</p>

              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:20px;">
                <span class="card-description">${activity.questions.length} questions · ${activity.time}</span>
                <button class="btn btn-primary"
                        type="button"
                        data-reading-start="${activity.id}">
                  ${readingCompleted.has(activity.id) ? "Try again →" : "Start activity →"}
                </button>
              </div>
            </div>
          `).join("")}
        </div>

        <a href="#practice" class="btn btn-secondary" style="margin-top:24px;">
          ← Back to Practice
        </a>
      </section>
    `;
  }

  function renderReadingActivity(id) {
    const activity = readingActivities.find(item => item.id === id);

    if (!activity) {
      view.innerHTML = readingView();
      return;
    }

    view.innerHTML = `
      <section class="animate-in">
        <div class="eyebrow">READING / A1 / ACTIVITY</div>
        <h1>${activity.title}.</h1>
        <p class="subtitle">
          Read the text carefully and answer all the questions.
        </p>

        <div class="card" style="margin-top:24px;">
          <div class="eyebrow">READ THE TEXT</div>
          <div style="font-size:16px;line-height:1.9;margin-top:14px;white-space:pre-line;">
            ${activity.text}
          </div>
        </div>

        <form id="reading-quiz" data-reading-id="${activity.id}">
          <div style="margin-top:28px;">
            <div class="eyebrow">COMPREHENSION</div>
            <h2>Check your understanding.</h2>
          </div>

          ${activity.questions.map((question, index) => `
            <div class="card" style="margin-top:16px;">
              <div class="eyebrow">QUESTION ${index + 1} OF ${activity.questions.length}</div>
              <h3 style="margin-top:10px;">${question.question}</h3>

              <div style="display:grid;gap:10px;margin-top:18px;">
                ${question.options.map((option, optionIndex) => `
                  <label style="display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--border-color, #ddd);border-radius:12px;cursor:pointer;">
                    <input type="radio"
                           name="question-${index}"
                           value="${optionIndex}"
                           required>
                    <span>${option}</span>
                  </label>
                `).join("")}
              </div>
            </div>
          `).join("")}

          <button type="submit" class="btn btn-primary"
                  style="margin-top:24px;width:100%;">
            Check my answers →
          </button>
        </form>

        <div id="reading-result" style="margin-top:20px;"></div>

        <button class="btn btn-secondary"
                type="button"
                data-reading-back
                style="margin-top:16px;">
          ← Back to Reading
        </button>
      </section>
    `;
  }

  // Reading activity navigation and answer checking.
  view.addEventListener("click", event => {
    const startButton = event.target.closest("[data-reading-start]");
    const backButton = event.target.closest("[data-reading-back]");

    if (startButton) {
      renderReadingActivity(startButton.dataset.readingStart);
    }

    if (backButton) {
      view.innerHTML = readingView();
    }
  });

  view.addEventListener("submit", event => {
    if (event.target.id !== "reading-quiz") return;

    event.preventDefault();

    const activity = readingActivities.find(
      item => item.id === event.target.dataset.readingId
    );

    if (!activity) return;

    const formData = new FormData(event.target);
    let score = 0;

    const feedback = activity.questions.map((question, index) => {
      const selected = Number(formData.get(`question-${index}`));
      const correct = selected === question.answer;

      if (correct) score++;

      return `
        <div style="padding:14px;border:1px solid var(--border-color, #ddd);border-radius:12px;margin-top:12px;">
          <strong>${index + 1}. ${correct ? "Correct ✓" : "Not quite ✕"}</strong>
          <p style="margin-top:8px;">Correct answer: <strong>${question.options[question.answer]}</strong></p>
          <p class="card-description" style="margin-top:6px;">${question.explanation}</p>
        </div>
      `;
    }).join("");

    readingCompleted.add(activity.id);
     localStorage.setItem(
  READING_STORAGE_KEY,
  JSON.stringify([...readingCompleted])
);

    const percentage = Math.round(
      score / activity.questions.length * 100
    );

    document.getElementById("reading-result").innerHTML = `
      <div class="card">
        <div class="eyebrow">YOUR RESULTS</div>
        <h2 style="margin-top:8px;">${score} / ${activity.questions.length}</h2>
        <p class="subtitle">${percentage}% correct</p>

        <div style="height:8px;background:var(--border-color, #ddd);border-radius:20px;overflow:hidden;margin-top:16px;">
          <div style="height:100%;width:${percentage}%;background:var(--accent, #4b8b68);"></div>
        </div>

        <h3 style="margin-top:24px;">Answer explanations</h3>
        ${feedback}
      </div>
    `;

    event.target.querySelectorAll("input").forEach(input => {
      input.disabled = true;
    });

    event.target.querySelector('button[type="submit"]').disabled = true;
     setTimeout(() => {
document.getElementById("reading-result").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}, 100);
  });

  function skillView(id) {
    if (id === "reading") {
      return readingView();
    }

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
      window.location.href = "test.html";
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
