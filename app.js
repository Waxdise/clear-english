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
   // LANGUAGE SYSTEM

  const translations = {
    en: {
      home: "Home",
      learn: "Learn",
      practice: "Practice",
      test: "Level test",
      progress: "Progress",
      settings: "Settings",
      workspace: "Workspace",
      journey: "Your journey",
      welcome: "Welcome to Morrow.",
      currentLevel: "Current level",
      learningStreak: "Learning streak",
      weeklyGoal: "Weekly goal",
welcomeEyebrow: "YOUR ENGLISH JOURNEY",
welcomeTitle: "Welcome to Morrow.",
welcomeSubtitle: "A little progress today makes a difference tomorrow.",
       currentLevelLabel: "CURRENT LEVEL",
notAssessed: "Not assessed yet",
yourEnglishLevel: "Your English level",
learningStreakLabel: "LEARNING STREAK",
streakDays: "0 days",
startJourney: "Start your journey today",
weeklyGoalLabel: "WEEKLY GOAL",
continueLearning: "CONTINUE LEARNING",
everyDayOpportunity: "Every day is a new opportunity.",
chooseSkill: "Choose a skill and take your next step.",
       exploreLearning: "Explore learning →",
    },

    ru: {
      home: "Главная",
      learn: "Обучение",
      practice: "Практика",
      test: "Тест уровня",
      progress: "Прогресс",
      settings: "Настройки",
      workspace: "Рабочее пространство",
      journey: "Твой путь",
      welcome: "Добро пожаловать в Morrow.",
      currentLevel: "Текущий уровень",
      learningStreak: "Учебная серия",
      weeklyGoal: "Цель на неделю",
       welcomeEyebrow: "ТВОЙ ПУТЬ В АНГЛИЙСКОМ",
welcomeTitle: "Добро пожаловать в Morrow.",
welcomeSubtitle: "Небольшой прогресс сегодня меняет завтрашний день.",
       currentLevelLabel: "ТЕКУЩИЙ УРОВЕНЬ",
notAssessed: "Пока не определён",
yourEnglishLevel: "Твой уровень английского",
learningStreakLabel: "СЕРИЯ ЗАНЯТИЙ",
streakDays: "0 дней",
startJourney: "Начни свой путь сегодня",
weeklyGoalLabel: "ЦЕЛЬ НА НЕДЕЛЮ",
continueLearning: "ПРОДОЛЖАЙ УЧИТЬСЯ",
everyDayOpportunity: "Каждый день — новая возможность.",
chooseSkill: "Выбери навык и сделай следующий шаг.",
       exploreLearning: "Начать обучение →",
    }
  };

  const LANGUAGE_STORAGE_KEY = "morrow_language";

  let currentLanguage =
    localStorage.getItem(LANGUAGE_STORAGE_KEY) || "en";

  function t(key) {
    return translations[currentLanguage][key] ||
           translations.en[key] ||
           key;
  }

   function applyTranslations(root = document) {
  root.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    element.textContent = t(key);
  });
   }

  function setLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;

    localStorage.setItem(
      LANGUAGE_STORAGE_KEY,
      language
    );

    document.documentElement.lang = language;
     applyTranslations();

    document.querySelectorAll(
      "#languageSwitcher [data-lang]"
    ).forEach(option => {
      option.classList.toggle(
        "active",
        option.dataset.lang === language
      );
    });

    document.dispatchEvent(
      new CustomEvent("morrow:languagechange", {
        detail: { language }
      })
    );
  }

  const languageSwitcher =
    document.getElementById("languageSwitcher");

  if (languageSwitcher) {
    languageSwitcher.addEventListener("click", event => {
      const option = event.target.closest("[data-lang]");

      if (option) {
        setLanguage(option.dataset.lang);
      }
    });
  }

  setLanguage(currentLanguage);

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
    },
     
    {
      id: "a2-01",
      level: "A2",
      title: "A Trip to London",
      type: "Extended reading",
      time: "7 min",
      text: `Last month, Daniel travelled to London with his older sister. They decided to spend three days in the city because Daniel wanted to visit some famous places.

On the first day, they went to the British Museum. Daniel was especially interested in the history section, while his sister enjoyed looking at the old paintings. After lunch, they walked through the city centre and took lots of photographs.

The next morning, they planned to visit the Tower of London. However, it started raining heavily, so they decided to spend some time in a shopping centre instead. In the afternoon, the weather improved and they went for a walk along the River Thames.

Daniel's favourite part of the trip was the final evening. They had dinner in a small Italian restaurant and watched the city lights from a bridge. He hopes to visit London again next summer.`,
      questions: [
        {
          question: "Why did Daniel travel to London?",
          options: [
            "To study at a university",
            "To visit famous places",
            "To meet his school friends"
          ],
          answer: 1,
          explanation: "Daniel wanted to visit some famous places in London."
        },
        {
          question: "What did Daniel enjoy at the British Museum?",
          options: [
            "The history section",
            "The old paintings",
            "The gift shop"
          ],
          answer: 0,
          explanation: "Daniel was especially interested in the history section."
        },
        {
          question: "Why did they change their plans on the second morning?",
          options: [
            "They missed their train",
            "The museum was closed",
            "It started raining heavily"
          ],
          answer: 2,
          explanation: "Heavy rain made them change their plans."
        },
        {
          question: "What did they do after the weather improved?",
          options: [
            "They visited a cinema",
            "They walked along the River Thames",
            "They returned to the hotel"
          ],
          answer: 1,
          explanation: "They went for a walk along the River Thames."
        },
        {
          question: "What was Daniel's favourite part of the trip?",
          options: [
            "The final evening",
            "The first morning",
            "Shopping in the city"
          ],
          answer: 0,
          explanation: "The text says his favourite part was the final evening."
        }
      ]
    },
    {
      id: "a2-02",
      level: "A2",
      title: "The New Job",
      type: "Practical reading",
      time: "6 min",
      text: `PART-TIME JOB AVAILABLE

Green Garden Café is looking for a friendly assistant to join our team.

Working hours:
Monday to Friday, 4 p.m. – 8 p.m.
Saturday, 10 a.m. – 4 p.m.

Your responsibilities:
- Welcome customers.
- Take orders and serve drinks.
- Keep tables clean.

Requirements:
- Good communication skills.
- Basic English.
- Previous experience is helpful but not necessary.

We offer:
- Free lunch during your shift.
- Friendly colleagues.
- Training for new employees.

To apply, send your name and a short description of yourself to jobs@greengarden.example before 30 June.

We look forward to hearing from you!`,
      questions: [
        {
          question: "What kind of worker does the café need?",
          options: [
            "A chef",
            "A café assistant",
            "A delivery driver"
          ],
          answer: 1,
          explanation: "The advertisement says the café needs a friendly assistant."
        },
        {
          question: "When does the assistant work on weekdays?",
          options: [
            "From 10 a.m. to 4 p.m.",
            "From 2 p.m. to 6 p.m.",
            "From 4 p.m. to 8 p.m."
          ],
          answer: 2,
          explanation: "The weekday working hours are 4 p.m. to 8 p.m."
        },
        {
          question: "Is previous experience necessary?",
          options: [
            "No, it is helpful but not necessary",
            "Yes, at least two years are required",
            "Only on Saturdays"
          ],
          answer: 0,
          explanation: "The advertisement clearly says experience is helpful but not necessary."
        },
        {
          question: "What does the café provide during a shift?",
          options: [
            "Free transport",
            "Free lunch",
            "Free English lessons"
          ],
          answer: 1,
          explanation: "Employees receive free lunch during their shift."
        },
        {
          question: "How can someone apply?",
          options: [
            "By calling the café",
            "By visiting the café on Saturday",
            "By sending an email"
          ],
          answer: 2,
          explanation: "Applicants must send their details by email."
        }
      ]
    },
    {
      id: "a2-03",
      level: "A2",
      title: "Messages from Friends",
      type: "Everyday communication",
      time: "6 min",
      text: `MESSAGE 1 — Sophie

Hi Alex! Are you free this Saturday? A few of us are going to the new sports centre. I want to try the swimming pool. You can come with us if you like. We're meeting at the main entrance at 11 a.m.

MESSAGE 2 — Alex

Hey Sophie! That sounds great, but I can't come in the morning. I have a piano lesson until 12.30. Could I meet you later? Maybe we could have lunch together after swimming.

MESSAGE 3 — Sophie

Of course! We'll probably finish swimming around 1 p.m. There's a small Italian restaurant near the sports centre. Let's meet there at 1.15. I'll send you the address.

MESSAGE 4 — Alex

Perfect! I'll take the bus because my parents need the car. See you on Saturday!`,
      questions: [
        {
          question: "What does Sophie want to do at the sports centre?",
          options: [
            "Play tennis",
            "Go swimming",
            "Use the gym"
          ],
          answer: 1,
          explanation: "Sophie says she wants to try the swimming pool."
        },
        {
          question: "Why can't Alex come at 11 a.m.?",
          options: [
            "He has a piano lesson",
            "He is visiting his grandparents",
            "He has to do his homework"
          ],
          answer: 0,
          explanation: "Alex has a piano lesson until 12.30."
        },
        {
          question: "Where will Sophie and Alex meet?",
          options: [
            "At the sports centre entrance",
            "At the bus station",
            "At an Italian restaurant"
          ],
          answer: 2,
          explanation: "They agree to meet at the Italian restaurant."
        },
        {
          question: "What time will they meet?",
          options: [
            "At 11 a.m.",
            "At 1.15 p.m.",
            "At 12.30 p.m."
          ],
          answer: 1,
          explanation: "Sophie suggests meeting at 1.15 p.m."
        },
        {
          question: "How will Alex travel there?",
          options: [
            "By bus",
            "By car",
            "By bicycle"
          ],
          answer: 0,
          explanation: "Alex says he will take the bus because his parents need the car."
        }
      ]
    },
    {
      id: "a2-04",
      level: "A2",
      title: "A Weekend Away",
      type: "Information matching",
      time: "7 min",
      text: `A WEEKEND IN BRIGHTON

TRAIN INFORMATION

Saturday:
London to Brighton
Departure: 9:20 a.m.
Arrival: 10:35 a.m.

Sunday:
Brighton to London
Departure: 5:15 p.m.
Arrival: 6:30 p.m.

HOTEL INFORMATION

Seaview Hotel
Check-in: From 2 p.m.
Check-out: Before 11 a.m.
Breakfast: 7:30 a.m. – 10 a.m.
Free Wi-Fi in all rooms.

THINGS TO DO

Brighton Beach:
Open all day. Free entry.

City Museum:
Open Tuesday to Sunday, 10 a.m. – 5 p.m.
Student tickets: £4.

Pier Café:
Open every day, 9 a.m. – 7 p.m.
Hot drinks and sandwiches available.

Emma and her brother are planning a weekend trip. They want to arrive before lunchtime, visit the museum on Saturday afternoon and have breakfast at their hotel on Sunday before returning home.`,
      questions: [
        {
          question: "What time does the train arrive in Brighton?",
          options: [
            "9:20 a.m.",
            "10:35 a.m.",
            "11:00 a.m."
          ],
          answer: 1,
          explanation: "The arrival time is 10:35 a.m."
        },
        {
          question: "When can Emma check into the hotel?",
          options: [
            "From 11 a.m.",
            "From 12 p.m.",
            "From 2 p.m."
          ],
          answer: 2,
          explanation: "Hotel check-in starts at 2 p.m."
        },
        {
          question: "Can Emma visit the City Museum on Saturday?",
          options: [
            "Yes, it is open on Saturday",
            "No, it is closed at weekends",
            "Only before 9 a.m."
          ],
          answer: 0,
          explanation: "The museum is open Tuesday to Sunday."
        },
        {
          question: "How much is a student ticket to the museum?",
          options: [
            "£2",
            "£4",
            "£7"
          ],
          answer: 1,
          explanation: "Student tickets cost £4."
        },
        {
          question: "What time does the return train leave?",
          options: [
            "4:15 p.m.",
            "5:15 p.m.",
            "6:30 p.m."
          ],
          answer: 1,
          explanation: "The Sunday departure time is 5:15 p.m."
        }
      ]
    },
    {
      id: "a2-05",
      level: "A2",
      title: "Learning Something New",
      type: "Reading comprehension",
      time: "7 min",
      text: `When Maria was younger, she was interested in photography, but she never had enough time to learn it properly. Last year, she decided to change that.

She joined a photography course at a local community centre. The lessons took place every Wednesday evening. At first, Maria found it difficult to understand the camera settings. She often took pictures that were too dark or out of focus.

Her teacher, Mr Brown, encouraged her to practise outside the classroom. Maria started taking photographs in the park near her home. She also watched online videos and read articles about photography.

After three months, she noticed a big improvement. Her friends liked her pictures, and one of them even asked her to photograph a birthday party.

Maria now wants to learn how to edit photographs. She believes there is always something new to discover.`,
      questions: [
        {
          question: "Why didn't Maria learn photography when she was younger?",
          options: [
            "She didn't have enough time",
            "She didn't like cameras",
            "There were no courses nearby"
          ],
          answer: 0,
          explanation: "The text says she never had enough time."
        },
        {
          question: "When did Maria's lessons take place?",
          options: [
            "Every Monday morning",
            "Every Wednesday evening",
            "Every Friday afternoon"
          ],
          answer: 1,
          explanation: "The course took place every Wednesday evening."
        },
        {
          question: "What problem did Maria have at first?",
          options: [
            "She couldn't find her camera",
            "She didn't have a teacher",
            "Her photographs were often too dark or out of focus"
          ],
          answer: 2,
          explanation: "She struggled with camera settings and picture quality."
        },
        {
          question: "How did Maria practise outside the classroom?",
          options: [
            "She took pictures in a nearby park",
            "She bought a new camera every week",
            "She travelled to another country"
          ],
          answer: 0,
          explanation: "Maria practised by taking photographs in the park near her home."
        },
        {
          question: "What does Maria want to learn next?",
          options: [
            "How to paint landscapes",
            "How to edit photographs",
            "How to teach children"
          ],
          answer: 1,
          explanation: "The final paragraph says she wants to learn photo editing."
        }
      ]
    },
    {
      id: "a2-06",
      level: "A2",
      title: "The Community Project",
      type: "Inference and details",
      time: "8 min",
      text: `Last spring, a group of students from Westfield School started a project to improve their local park. They noticed that the park was often full of rubbish, and some of the benches were damaged.

Their teacher, Mrs Green, helped them organise a clean-up day. At first, only twelve students wanted to take part. However, after they put posters around the school, more than thirty students joined the project.

On Saturday morning, the students collected rubbish, painted two old benches and planted flowers near the entrance. Some local residents brought food and drinks for the volunteers.

The project was a success. The park looked cleaner, and more families started visiting it. The students were proud of their work and decided to organise another community event in the autumn.

One student, Jack, said that he had learned an important lesson: even a small group of people can make a positive difference.`,
      questions: [
        {
          question: "Why did the students start the project?",
          options: [
            "They wanted to build a new school",
            "They wanted to improve the local park",
            "They needed a place to play football"
          ],
          answer: 1,
          explanation: "They noticed problems in the park and wanted to improve it."
        },
        {
          question: "How many students initially wanted to participate?",
          options: [
            "Twelve",
            "Twenty",
            "More than thirty"
          ],
          answer: 0,
          explanation: "At first, only twelve students wanted to take part."
        },
        {
          question: "What did the students do on Saturday?",
          options: [
            "Built a playground",
            "Organised a sports competition",
            "Collected rubbish, painted benches and planted flowers"
          ],
          answer: 2,
          explanation: "These were the three activities mentioned in the text."
        },
        {
          question: "How did local residents help?",
          options: [
            "They brought food and drinks",
            "They bought new benches",
            "They paid the students"
          ],
          answer: 0,
          explanation: "Some residents brought food and drinks for the volunteers."
        },
        {
          question: "What did Jack learn from the project?",
          options: [
            "Parks are difficult to look after",
            "Small groups can make a positive difference",
            "Students should organise fewer events"
          ],
          answer: 1,
          explanation: "Jack said even a small group can make a positive difference."
        }
      ]
    },

     // =========================
  // B1 — INTERMEDIATE
  // =========================
  {
    id: "b1-01",
    level: "B1",
    title: "The Quiet Library",
    type: "Reading comprehension",
    time: "8 min",
    text: `When the town council announced that the old library might close, many residents were surprised. The building was not particularly modern, and fewer people had been borrowing books in recent years. However, for some residents, the library was much more than a place to read.

Every Wednesday, volunteers organised free computer lessons for older people. Students used the quiet rooms to prepare for exams, while parents brought young children to story sessions on Saturday mornings. The library also provided a warm place where people could spend time without having to buy anything.

A local group decided to collect opinions from residents before the council made its final decision. They discovered that many people rarely borrowed books but still valued the building. As a result, the council agreed to keep it open for another year and review its services.

The library now plans to offer more community activities. Its manager hopes that this will attract new visitors and remind people that public spaces can serve many different purposes.`,
    questions: [
      {
        question: "Why was the possible closure of the library surprising to some residents?",
        options: [
          "They believed the building was still important to the town.",
          "They had recently asked the council to close it.",
          "They thought the library had become too expensive to visit."
        ],
        answer: 0,
        explanation: "The text describes several community services that made the library valuable beyond borrowing books."
      },
      {
        question: "What happened every Wednesday?",
        options: [
          "Children attended story sessions.",
          "Older people received free computer lessons.",
          "The council held public meetings."
        ],
        answer: 1,
        explanation: "Volunteers organised computer lessons for older people every Wednesday."
      },
      {
        question: "What did the residents' group discover?",
        options: [
          "Most residents wanted a completely new library.",
          "Only students were interested in keeping the building.",
          "People valued the library even when they did not borrow books."
        ],
        answer: 2,
        explanation: "The survey showed that borrowing books was only one reason people valued the library."
      },
      {
        question: "What decision did the council make?",
        options: [
          "It agreed to keep the library open for another year.",
          "It decided to move the library to a larger building.",
          "It replaced the library with a computer centre."
        ],
        answer: 0,
        explanation: "The council kept the library open for another year and planned to review its services."
      },
      {
        question: "What is the main idea of the text?",
        options: [
          "Libraries are useful only when people borrow books.",
          "A public library can support a community in several ways.",
          "Local councils should avoid asking residents for opinions."
        ],
        answer: 1,
        explanation: "The passage focuses on the different roles the library plays in community life."
      }
    ]
  },
  {
    id: "b1-02",
    level: "B1",
    title: "A Different Way to Commute",
    type: "Everyday life and environment",
    time: "8 min",
    text: `For years, Daniel drove to work because he thought cycling would take too much time. His office was only six kilometres from home, but the roads were often busy and he worried about arriving late. When the city opened a protected cycle route, he decided to try it for a week.

At first, Daniel found the journey less comfortable than driving. He had to leave home earlier, check the weather and carry a change of clothes. However, he soon noticed that the journey was more predictable. Traffic jams no longer affected his travel time, and he could avoid searching for a parking space.

After a month, Daniel was surprised by how much he enjoyed the routine. He felt more awake when he arrived at work and spent less money on fuel. He still uses his car when the weather is particularly bad or when he needs to transport heavy equipment.

Daniel does not believe that cycling is the right choice for everyone. He thinks cities should provide safe routes and reliable public transport so that people can choose the option that works best for them.`,
    questions: [
      {
        question: "Why had Daniel avoided cycling before?",
        options: [
          "He did not own a bicycle.",
          "He thought it might make him late and was concerned about traffic.",
          "His workplace did not allow employees to arrive by bicycle."
        ],
        answer: 1,
        explanation: "Daniel was worried that cycling would take too long and that busy roads would make the journey difficult."
      },
      {
        question: "What was one difficulty during his first few cycling journeys?",
        options: [
          "He needed to plan for the weather and carry extra clothes.",
          "He could not find a place to leave his bicycle.",
          "The protected route was much longer than the road."
        ],
        answer: 0,
        explanation: "The text says he had to check the weather and carry a change of clothes."
      },
      {
        question: "What did Daniel find more predictable?",
        options: [
          "The weather in the morning",
          "The amount of traffic near his office",
          "The time needed for his journey"
        ],
        answer: 2,
        explanation: "Cycling meant that traffic jams no longer changed his travel time."
      },
      {
        question: "When does Daniel still use his car?",
        options: [
          "Whenever he feels tired after work",
          "When the weather is very bad or he must carry heavy things",
          "Every Friday, because the cycle route is closed"
        ],
        answer: 1,
        explanation: "He keeps his car for situations when cycling is less practical."
      },
      {
        question: "What does Daniel believe cities should do?",
        options: [
          "Make everyone cycle to work",
          "Remove all parking spaces from city centres",
          "Offer safe cycling routes and dependable public transport"
        ],
        answer: 2,
        explanation: "Daniel supports giving people safe and practical travel choices rather than forcing everyone to cycle."
      }
    ]
  },
  {
    id: "b1-03",
    level: "B1",
    title: "The School Garden Project",
    type: "Community project",
    time: "8 min",
    text: `At the beginning of the school year, a science teacher suggested turning an unused area behind the classrooms into a garden. The idea sounded simple, but the students quickly discovered that the ground was full of stones and the soil was poor. They also had to agree on what to grow and how to share the work.

Rather than asking the school to pay for everything, the class contacted local businesses. A garden centre donated seeds and tools, while a nearby café promised to collect suitable food waste for compost. Families offered useful advice, and several parents came to help prepare the ground on a Saturday.

The first harvest was smaller than the students had expected. Some plants did not grow well, partly because the group had watered them too often. Instead of giving up, the students discussed what had gone wrong and changed their routine.

By the end of the year, the garden was producing enough vegetables for a small school lunch event. The teacher said the most valuable result was not the food itself, but the way students had learned to plan, cooperate and solve practical problems.`,
    questions: [
      {
        question: "What problem did the students discover when they started the project?",
        options: [
          "The area was unsuitable for planting without preparation.",
          "The school had already promised the land to a café.",
          "There was not enough sunlight anywhere in the school."
        ],
        answer: 0,
        explanation: "The ground contained many stones and the soil was poor, so it needed work before planting."
      },
      {
        question: "How did local businesses contribute?",
        options: [
          "They paid the students for their work.",
          "They provided seeds, tools and material for compost.",
          "They agreed to build a greenhouse at the school."
        ],
        answer: 1,
        explanation: "The garden centre donated seeds and tools, and the café offered suitable food waste for compost."
      },
      {
        question: "Why was the first harvest smaller than expected?",
        options: [
          "The students planted everything too late in the year.",
          "The local businesses stopped helping.",
          "Some plants were not cared for in the right way."
        ],
        answer: 2,
        explanation: "The text explains that some plants suffered because they had been watered too often."
      },
      {
        question: "How did the students respond to the disappointing harvest?",
        options: [
          "They reviewed their mistakes and adjusted their routine.",
          "They asked another class to take over the garden.",
          "They decided to grow only flowers in the future."
        ],
        answer: 0,
        explanation: "They discussed what had gone wrong and made changes instead of abandoning the project."
      },
      {
        question: "According to the teacher, what was the project's greatest benefit?",
        options: [
          "The school no longer needed to buy vegetables.",
          "Students developed teamwork and problem-solving skills.",
          "The garden became the largest in the town."
        ],
        answer: 1,
        explanation: "The teacher valued the practical skills students gained more than the amount of food produced."
      }
    ]
  },
  {
    id: "b1-04",
    level: "B1",
    title: "The Backpack on the Train",
    type: "Narrative reading",
    time: "8 min",
    text: `Maya noticed the backpack just as she was leaving the train. It was standing beside the door, and there was no one nearby who seemed to own it. Her first thought was that another passenger had forgotten it, but the train was already getting ready to leave the station.

She told a member of railway staff, who asked her to describe where she had found the bag. Maya was then asked to wait in a nearby office while the staff followed the lost-property procedure. She was slightly annoyed because she had planned to meet a friend, but she understood that the staff needed to deal with the situation carefully.

About twenty minutes later, a worried passenger arrived. He explained that the backpack contained a laptop and some documents needed for a presentation the next morning. After answering a few questions to confirm that it was his, he was able to collect it.

The man thanked Maya several times. She nearly missed her bus, but she later told her friend that the delay had been worthwhile. She had not done anything extraordinary; she had simply taken a moment to help someone avoid a much bigger problem.`,
    questions: [
      {
        question: "Where did Maya find the backpack?",
        options: [
          "In the railway office",
          "Beside the train door",
          "At the bus stop"
        ],
        answer: 1,
        explanation: "Maya saw the backpack standing beside the door as she was leaving the train."
      },
      {
        question: "Why did Maya speak to a railway employee?",
        options: [
          "She wanted to report a bag that appeared to have been left behind.",
          "She wanted to complain about the train being late.",
          "She needed directions to the bus station."
        ],
        answer: 0,
        explanation: "She could not identify the owner, so she informed railway staff."
      },
      {
        question: "Why did Maya have to wait?",
        options: [
          "The passenger asked her to stay for a reward.",
          "The train staff needed time to follow their lost-property procedure.",
          "The railway office was closed."
        ],
        answer: 1,
        explanation: "The staff needed to handle the report carefully and follow their procedure."
      },
      {
        question: "What made the backpack especially important to its owner?",
        options: [
          "It contained documents and a laptop needed for the next day.",
          "It held his passport and all his travel tickets.",
          "It contained a gift for Maya."
        ],
        answer: 0,
        explanation: "The owner explained that the laptop and documents were needed for a presentation."
      },
      {
        question: "How did Maya feel about the delay in the end?",
        options: [
          "She felt it had been a waste of time.",
          "She was angry that nobody had rewarded her.",
          "She felt the inconvenience had been worth helping someone."
        ],
        answer: 2,
        explanation: "She decided that the delay was worthwhile because the owner avoided a serious problem."
      }
    ]
  },
  {
    id: "b1-05",
    level: "B1",
    title: "Cooking Beyond the Recipe",
    type: "Learning and skills",
    time: "8 min",
    text: `When Oliver moved away from home to attend college, he realised that he knew very little about cooking. At first, he bought ready-made meals because they were quick and required almost no preparation. After a few weeks, however, he became bored with eating the same things and decided to learn some basic skills.

He signed up for a short evening course at a community centre. The instructor did not expect students to prepare complicated dishes. Instead, they learned how to choose fresh ingredients, use kitchen equipment safely and make a few simple meals. Oliver was surprised that the course included lessons on planning a weekly food budget.

At home, he began experimenting with the recipes. Some attempts were unsuccessful, but he gradually learned how to adjust cooking times and replace ingredients when necessary. He also started preparing larger portions so that he could take leftovers to college the next day.

Oliver still uses recipes, but he no longer follows them word for word. He says the course taught him to understand the basic principles of cooking, which makes it easier to try new dishes with confidence.`,
    questions: [
      {
        question: "Why did Oliver decide to learn to cook?",
        options: [
          "He wanted to become a professional chef.",
          "He was tired of eating the same ready-made meals.",
          "His college required him to attend a cooking course."
        ],
        answer: 1,
        explanation: "He became bored with the limited meals he was buying and wanted to learn basic cooking skills."
      },
      {
        question: "What was one unexpected part of the course?",
        options: [
          "It included advice about managing a food budget.",
          "Students had to prepare restaurant meals every evening.",
          "It focused mainly on international desserts."
        ],
        answer: 0,
        explanation: "Oliver was surprised that the course also taught students to plan a weekly food budget."
      },
      {
        question: "What did Oliver do after some unsuccessful attempts?",
        options: [
          "He stopped cooking and returned to ready-made meals.",
          "He changed the course instructor.",
          "He learned to adjust cooking times and ingredients."
        ],
        answer: 2,
        explanation: "He gradually learned to adapt recipes when his first attempts did not work."
      },
      {
        question: "Why did Oliver prepare larger portions?",
        options: [
          "So he could share meals with the instructor",
          "So he could take leftovers to college the next day",
          "So he could avoid buying kitchen equipment"
        ],
        answer: 1,
        explanation: "The text says he prepared extra food to take to college the following day."
      },
      {
        question: "What is the main lesson Oliver took from the course?",
        options: [
          "Understanding basic principles is more useful than memorising every step.",
          "Following recipes exactly is the only way to cook well.",
          "Cooking is too difficult to learn without professional equipment."
        ],
        answer: 0,
        explanation: "Oliver gained confidence because he understood how cooking works and could adapt recipes."
      }
    ]
  },
  {
    id: "b1-06",
    level: "B1",
    title: "A City with Fewer Cars",
    type: "Opinion and inference",
    time: "9 min",
    text: `The city of Brookdale is considering a plan to reduce the number of cars in its centre. Under the proposal, several streets would become pedestrian zones, and buses would run more frequently. The council says the changes could improve air quality and make the centre more pleasant for walking and cycling.

Not everyone supports the idea. Some shop owners are concerned that customers will find it harder to reach their businesses. A delivery company has also asked how it would transport goods to shops if certain streets were closed to ordinary traffic.

Supporters argue that the plan would not remove all vehicles. Delivery times could be introduced, and people with limited mobility would still have access. They also point out that other towns have attracted more visitors after creating safer public spaces.

The council has decided to run a trial before making a permanent decision. During the trial, it will collect information about traffic, public transport use and local business activity. Residents and business owners will be invited to share their experiences. The council says the final decision should be based on evidence rather than assumptions.`,
    questions: [
      {
        question: "What is the main purpose of the proposed changes?",
        options: [
          "To make the city centre more accessible to private cars",
          "To reduce traffic and improve the public environment",
          "To move all shops outside the city centre"
        ],
        answer: 1,
        explanation: "The council hopes to improve air quality and make the centre more pleasant for people."
      },
      {
        question: "Why are some shop owners worried?",
        options: [
          "They believe customers may have more difficulty reaching their shops.",
          "They think the council will increase shop rents.",
          "They are not allowed to open during the trial."
        ],
        answer: 0,
        explanation: "Shop owners are concerned that reducing car access could make shopping less convenient."
      },
      {
        question: "What do supporters say about deliveries and accessibility?",
        options: [
          "All vehicles will be banned without exception.",
          "Only bicycles will be allowed to enter the centre.",
          "Special arrangements can allow deliveries and access for people with limited mobility."
        ],
        answer: 2,
        explanation: "Supporters suggest delivery times and continued access for people with limited mobility."
      },
      {
        question: "Why will the council run a trial?",
        options: [
          "To collect information before deciding whether to make the changes permanent",
          "To prove that every resident supports the plan",
          "To avoid listening to local businesses"
        ],
        answer: 0,
        explanation: "The trial will provide evidence about traffic, transport and business activity."
      },
      {
        question: "What attitude does the final paragraph suggest the council wants to take?",
        options: [
          "It has already made its final decision.",
          "It wants to make a decision based on collected evidence.",
          "It plans to ignore the experiences of residents."
        ],
        answer: 1,
        explanation: "The council explicitly says that the final decision should be based on evidence, not assumptions."
      }
    ]
  },

     
    // =========================
    // B2 — UPPER-INTERMEDIATE
    // =========================
    {
      id: "b2-01",
      level: "B2",
      title: "The Cost of Convenience",
      type: "Critical reading",
      time: "9 min",
      text: `Modern technology has made everyday life more convenient than ever. People can order food, buy clothes and arrange transport without leaving their homes. While these services save time, some researchers argue that convenience has gradually changed the way people think about consumption.

One concern is that online shopping encourages people to make decisions too quickly. When products are only a click away, customers may spend money on things they had not originally planned to buy. The process can also make it harder to understand the environmental cost of packaging and delivery.

However, convenience itself is not necessarily harmful. Online services can be particularly useful for people with limited mobility or those living far from shops. The problem, according to several experts, is not the technology but the absence of thoughtful choices.

They suggest that consumers should pause before making purchases, compare alternatives and consider whether they genuinely need an item. Small changes in behaviour may help people benefit from modern services without becoming entirely dependent on them.`,
      questions: [
        {
          question: "What is the main concern discussed in the text?",
          options: [
            "Technology has made traditional shops impossible to operate.",
            "Convenient services may encourage unnecessary consumption.",
            "Online shopping is always more expensive than visiting shops."
          ],
          answer: 1,
          explanation: "The passage explores how convenience can encourage people to make unplanned purchases."
        },
        {
          question: "Why might online shopping lead to quicker decisions?",
          options: [
            "Products are easily accessible with very little effort.",
            "Customers are required to buy products immediately.",
            "Online shops provide fewer choices than physical shops."
          ],
          answer: 0,
          explanation: "The phrase 'only a click away' suggests that buying something requires very little effort."
        },
        {
          question: "What advantage of online services does the author mention?",
          options: [
            "They always reduce environmental damage.",
            "They eliminate the need to compare products.",
            "They help people who have difficulty reaching shops."
          ],
          answer: 2,
          explanation: "Online services can be especially useful for people with limited mobility or those living far from shops."
        },
        {
          question: "According to the experts, what is the real issue?",
          options: [
            "The lack of careful decision-making by consumers.",
            "The complete disappearance of physical shops.",
            "The high cost of modern technology."
          ],
          answer: 0,
          explanation: "The experts argue that technology is not necessarily the problem; thoughtful consumer behaviour matters."
        },
        {
          question: "What does the author recommend?",
          options: [
            "Avoiding all online services.",
            "Making more deliberate purchasing decisions.",
            "Buying products as quickly as possible."
          ],
          answer: 1,
          explanation: "The final paragraph recommends pausing, comparing alternatives and considering actual needs."
        }
      ]
    },
    {
      id: "b2-02",
      level: "B2",
      title: "The Changing Nature of Work",
      type: "Informative reading",
      time: "9 min",
      text: `Remote work was once considered an unusual arrangement, mainly available to a limited number of professionals. Today, however, many organisations allow employees to work from home at least part of the week. This change has affected not only where people work but also how companies organise their teams.

One major advantage is flexibility. Employees may save time by avoiding daily journeys to the office, while companies can recruit people from a wider geographical area. Some workers also report that they find it easier to concentrate when they can organise their working environment themselves.

Nevertheless, remote work presents challenges. Communication can become less spontaneous, and new employees may find it difficult to develop relationships with colleagues. Managers also need to make sure that expectations are clear and that workers do not feel pressured to be available at all times.

For these reasons, some organisations have adopted a hybrid model. Employees spend certain days in the office and work remotely on others. Although this arrangement does not solve every problem, it can combine the advantages of flexibility with opportunities for direct cooperation.

Ultimately, the most successful working arrangement may depend less on where employees sit and more on how effectively an organisation communicates and supports its staff.`,
      questions: [
        {
          question: "How does the author describe remote work today?",
          options: [
            "It has become more common in many organisations.",
            "It is mainly used by people working in technology.",
            "It has replaced traditional offices completely."
          ],
          answer: 0,
          explanation: "The text explains that many organisations now allow employees to work from home."
        },
        {
          question: "What benefit can companies gain from remote work?",
          options: [
            "They no longer need to communicate with employees.",
            "They can recruit people from a wider geographical area.",
            "They can guarantee higher productivity."
          ],
          answer: 1,
          explanation: "Remote arrangements allow companies to consider candidates who live further away."
        },
        {
          question: "Why might new employees struggle when working remotely?",
          options: [
            "They are not allowed to use company equipment.",
            "They have to travel more frequently.",
            "They may find it harder to build relationships with colleagues."
          ],
          answer: 2,
          explanation: "The text identifies relationship-building as a challenge for new employees."
        },
        {
          question: "What is the purpose of a hybrid working model?",
          options: [
            "To combine remote flexibility with direct cooperation.",
            "To make employees work longer hours.",
            "To remove the need for office communication."
          ],
          answer: 0,
          explanation: "Hybrid work combines time at home with opportunities to cooperate in person."
        },
        {
          question: "What does the final paragraph suggest?",
          options: [
            "Office attendance is the only measure of success.",
            "Good communication and employee support are especially important.",
            "Remote work should be avoided by large organisations."
          ],
          answer: 1,
          explanation: "The author concludes that effective communication and support matter more than the physical location."
        }
      ]
    },
    {
      id: "b2-03",
      level: "B2",
      title: "Why Cities Need Green Spaces",
      type: "Environment and society",
      time: "9 min",
      text: `As cities become more crowded, green spaces are sometimes treated as an optional luxury rather than an essential part of urban planning. Yet parks, gardens and tree-lined streets can influence the quality of life in ways that are not always immediately obvious.

Trees provide shade during hot weather and can help reduce the temperature of surrounding areas. Green spaces also offer places for exercise, relaxation and social interaction. For residents who live in small apartments, a nearby park may provide valuable access to the outdoors.

There are economic considerations as well. Attractive public spaces can encourage visitors and support nearby businesses. However, some researchers warn that improving an area may increase property prices, making it difficult for long-term residents to afford to remain there.

This creates a challenge for city planners. Building more parks is important, but it should be accompanied by policies that protect existing communities. Otherwise, the people who originally needed these spaces may eventually be unable to live nearby.

Successful urban planning therefore requires more than planting trees. It involves balancing environmental improvements with the needs of the people who call a neighbourhood home.`,
      questions: [
        {
          question: "What is the author's main argument?",
          options: [
            "Green spaces are useful only in wealthy neighbourhoods.",
            "Urban parks should replace all new buildings.",
            "Green spaces are an important part of healthy urban planning."
          ],
          answer: 2,
          explanation: "The text presents environmental, social and economic reasons why green spaces matter."
        },
        {
          question: "How can trees affect urban temperatures?",
          options: [
            "They can provide shade and help cool surrounding areas.",
            "They prevent all forms of air pollution.",
            "They make buildings use more energy."
          ],
          answer: 0,
          explanation: "Trees provide shade and can reduce temperatures in nearby areas."
        },
        {
          question: "What potential problem can arise when an area is improved?",
          options: [
            "Public transport always becomes less reliable.",
            "Property prices may rise and push out existing residents.",
            "Local businesses are required to close."
          ],
          answer: 1,
          explanation: "The text warns that rising property prices may make the neighbourhood unaffordable for long-term residents."
        },
        {
          question: "What does the author suggest city planners should consider?",
          options: [
            "Only the number of trees planted.",
            "The interests of tourists rather than residents.",
            "Both environmental improvements and community protection."
          ],
          answer: 2,
          explanation: "The author argues that green projects should be accompanied by policies protecting existing communities."
        },
        {
          question: "Which statement best reflects the author's attitude?",
          options: [
            "Supportive of green spaces but aware of possible social consequences.",
            "Completely opposed to urban development.",
            "Indifferent to the needs of local residents."
          ],
          answer: 0,
          explanation: "The author supports green spaces while recognising that improvements can create difficulties for residents."
        }
      ]
    },
    {
      id: "b2-04",
      level: "B2",
      title: "The Myth of Multitasking",
      type: "Psychology and learning",
      time: "9 min",
      text: `Many people believe that doing several things at once is a useful way to save time. A student might listen to a lecture while checking messages, or an office worker might answer emails during an online meeting. Although these activities may appear to happen simultaneously, the brain often has to switch rapidly between different tasks.

Researchers studying attention have found that frequent task-switching can reduce efficiency. Each time a person moves from one activity to another, they may need a short period to remember what they were doing and refocus. These small interruptions can accumulate, making a task take longer than expected.

This does not mean that every combination of activities is ineffective. Listening to familiar music while doing a simple household task, for example, may not create much difficulty. Problems are more likely when both activities require careful attention or complex thinking.

One possible solution is to organise work into focused periods. During these periods, people can concentrate on one important activity and check messages later. Taking short breaks between sessions may also help maintain attention.

Rather than trying to do everything at once, people may achieve better results by deciding which task deserves their attention first.`,
      questions: [
        {
          question: "What do researchers suggest about multitasking?",
          options: [
            "It always improves the quality of work.",
            "It often involves switching attention between activities.",
            "It allows the brain to process unlimited information."
          ],
          answer: 1,
          explanation: "The passage explains that the brain frequently switches between tasks rather than processing them all equally at once."
        },
        {
          question: "Why can switching tasks reduce efficiency?",
          options: [
            "People may need time to refocus on the new activity.",
            "Every task becomes more difficult after a short break.",
            "The brain stops remembering information permanently."
          ],
          answer: 0,
          explanation: "A person may need time to remember where they left off and concentrate again."
        },
        {
          question: "Which situation is presented as less problematic?",
          options: [
            "Writing an important report while answering messages.",
            "Studying a difficult subject while watching a film.",
            "Listening to familiar music while doing a simple household task."
          ],
          answer: 2,
          explanation: "The author says combining familiar music with a simple task may not cause much difficulty."
        },
        {
          question: "What strategy does the author recommend?",
          options: [
            "Keeping all notifications active.",
            "Working in focused periods and checking messages later.",
            "Avoiding breaks during the working day."
          ],
          answer: 1,
          explanation: "Focused work sessions and delayed message-checking are suggested as ways to improve concentration."
        },
        {
          question: "What is the main message of the text?",
          options: [
            "Prioritising tasks can be more effective than doing everything simultaneously.",
            "Multitasking is essential for academic success.",
            "People should avoid using digital devices completely."
          ],
          answer: 0,
          explanation: "The conclusion encourages people to focus on the most important task rather than attempting everything at once."
        }
      ]
    },
    {
      id: "b2-05",
      level: "B2",
      title: "When Tourism Changes a Town",
      type: "Society and culture",
      time: "10 min",
      text: `For many small towns, tourism represents an important source of income. Visitors support hotels, restaurants and local shops, while seasonal events can attract attention to regional traditions. In some places, tourism has helped create jobs and encouraged investment in public facilities.

However, a growing number of visitors can also place pressure on local communities. Streets may become crowded, housing can become more expensive and public services may struggle to meet demand during busy periods. Residents sometimes feel that their neighbourhoods are being organised mainly for visitors rather than for the people who live there throughout the year.

Some destinations have started looking for a more balanced approach. Instead of focusing only on increasing visitor numbers, they encourage longer stays, promote less crowded areas and support businesses owned by local people. These measures aim to distribute the benefits of tourism more fairly.

The challenge is not necessarily to attract fewer visitors, but to manage tourism in a way that respects the character of a place. When local residents are included in planning decisions, tourism can become more sustainable and beneficial for everyone involved.`,
      questions: [
        {
          question: "What positive effect of tourism does the text mention?",
          options: [
            "It removes the need for public investment.",
            "It can create jobs and support local businesses.",
            "It guarantees that housing prices will fall."
          ],
          answer: 1,
          explanation: "Tourism can provide income, create employment and encourage investment in public facilities."
        },
        {
          question: "Why might residents become dissatisfied with increasing tourism?",
          options: [
            "Visitors are not interested in local traditions.",
            "Tourism always reduces the number of available jobs.",
            "Their neighbourhoods may become focused more on visitors than residents."
          ],
          answer: 2,
          explanation: "The text describes residents feeling that their needs are becoming less important."
        },
        {
          question: "What does a more balanced tourism strategy involve?",
          options: [
            "Supporting local businesses and encouraging visitors to explore different areas.",
            "Building more hotels in every neighbourhood.",
            "Preventing tourists from staying for more than one day."
          ],
          answer: 0,
          explanation: "The proposed measures include promoting less crowded areas and supporting locally owned businesses."
        },
        {
          question: "According to the author, what is the main challenge?",
          options: [
            "Making every tourist visit free of charge.",
            "Managing tourism while respecting the local community.",
            "Replacing traditional businesses with international chains."
          ],
          answer: 1,
          explanation: "The author emphasises managing tourism in a way that respects the character of a place."
        },
        {
          question: "What role should local residents have?",
          options: [
            "They should have no influence on tourism decisions.",
            "They should be responsible for every visitor.",
            "They should be included in planning decisions."
          ],
          answer: 2,
          explanation: "The final paragraph says involving residents can help make tourism more sustainable."
        }
      ]
    },
    {
      id: "b2-06",
      level: "B2",
      title: "The Value of Making Mistakes",
      type: "Education and critical thinking",
      time: "10 min",
      text: `In many educational environments, mistakes are treated as something students should avoid. Tests often reward correct answers, while incorrect ones may lower a final grade. As a result, some learners become more concerned with appearing successful than with understanding why they have made an error.

Yet mistakes can provide valuable information. When a student answers a question incorrectly, the result may reveal a gap in their understanding. If they examine the reasoning behind the answer, they can identify what needs to be improved. Simply memorising the correct answer may not produce the same long-term benefit.

Teachers can encourage this process by creating an environment where students feel comfortable asking questions and discussing difficulties. This does not mean that accuracy is unimportant. Rather, it means that errors should be treated as opportunities to learn instead of reasons to stop trying.

The same principle applies outside education. People developing new skills often need to experiment, receive feedback and make adjustments. Progress may be slower than expected, but each attempt can provide useful experience.

Learning is therefore not simply a process of collecting correct answers. It also involves understanding the reasons behind unsuccessful attempts and using that knowledge to make better decisions in the future.`,
      questions: [
        {
          question: "Why do some students become afraid of making mistakes?",
          options: [
            "They believe mistakes are never useful.",
            "They are often judged by the number of correct answers they produce.",
            "Teachers do not allow them to ask questions."
          ],
          answer: 1,
          explanation: "The text explains that tests reward correct answers and mistakes can lower grades."
        },
        {
          question: "How can an incorrect answer help a student?",
          options: [
            "It can reveal gaps in their understanding.",
            "It guarantees a higher final grade.",
            "It removes the need for further practice."
          ],
          answer: 0,
          explanation: "An error can show which parts of a subject the student has not fully understood."
        },
        {
          question: "What does the author say teachers should encourage?",
          options: [
            "Students competing to avoid all errors.",
            "Students memorising answers without discussion.",
            "An environment where difficulties can be discussed openly."
          ],
          answer: 2,
          explanation: "The author recommends a supportive environment where students feel comfortable discussing problems."
        },
        {
          question: "Does the author suggest that accuracy is unimportant?",
          options: [
            "Yes, because only experimentation matters.",
            "No, but mistakes should also be used as learning opportunities.",
            "Yes, because grades should be removed completely."
          ],
          answer: 1,
          explanation: "The text clearly states that accuracy matters, while also arguing that errors can support learning."
        },
        {
          question: "What is the central message of the passage?",
          options: [
            "Understanding mistakes can contribute to long-term progress.",
            "Successful learners never make mistakes.",
            "Learning should focus only on examination results."
          ],
          answer: 0,
          explanation: "The conclusion emphasises learning from unsuccessful attempts and using that experience to improve."
        }
      ]
    },

     // =========================
    // C1 — ADVANCED
    // =========================
    {
      id: "c1-01",
      level: "C1",
      title: "The Paradox of Progress",
      type: "Advanced critical reading",
      time: "11 min",
      text: `Technological progress is frequently described as an uninterrupted improvement in the quality of human life. New inventions promise to eliminate inconvenience, increase productivity and provide solutions to problems that once seemed impossible to overcome. Yet the relationship between innovation and progress is considerably more complicated than such descriptions suggest.

Consider the widespread availability of digital communication. It has made information accessible across geographical boundaries and enabled people to maintain relationships despite considerable distances. At the same time, the expectation of constant availability has blurred the distinction between professional and private life. A technology designed to make communication easier can therefore create new demands on people's attention.

This does not imply that technological development should be regarded with suspicion. Rather, it suggests that innovation needs to be evaluated according to more than its immediate practical benefits. Questions about accessibility, social consequences and long-term sustainability deserve equal consideration.

Perhaps the central challenge of progress is not developing increasingly sophisticated tools, but deciding what purposes those tools should serve. Without such reflection, societies may become exceptionally efficient at achieving objectives that were never carefully examined in the first place.`,
      questions: [
        {
          question: "What is the central argument of the passage?",
          options: [
            "Technological innovation inevitably reduces quality of life.",
            "Progress should be evaluated by considering its wider consequences.",
            "Digital communication has made geographical distance irrelevant."
          ],
          answer: 1,
          explanation: "The author argues that innovation should be judged by its broader social and long-term effects, not merely immediate convenience."
        },
        {
          question: "What contradiction does the author identify in digital communication?",
          options: [
            "It improves connectivity while potentially increasing expectations of availability.",
            "It provides information while making all professional communication impossible.",
            "It reduces geographical distance but prevents personal relationships."
          ],
          answer: 0,
          explanation: "Communication technology makes contact easier but can also create pressure to remain constantly available."
        },
        {
          question: "What does the phrase 'blurred the distinction' imply?",
          options: [
            "The distinction has become more clearly defined.",
            "The distinction has become less obvious.",
            "The distinction has disappeared from all societies."
          ],
          answer: 1,
          explanation: "To blur a distinction means to make the difference between two things less clear."
        },
        {
          question: "What does the author suggest should accompany innovation?",
          options: [
            "An emphasis on immediate financial returns.",
            "A rejection of unfamiliar technologies.",
            "Reflection on accessibility, social effects and sustainability."
          ],
          answer: 2,
          explanation: "The third paragraph explicitly identifies these broader considerations."
        },
        {
          question: "What is implied by the final sentence?",
          options: [
            "Efficiency is valuable only when the objectives being pursued are worthwhile.",
            "Societies should stop setting long-term objectives.",
            "Technological tools are incapable of solving practical problems."
          ],
          answer: 0,
          explanation: "The author warns that efficiency alone is insufficient if society has not examined whether its goals are appropriate."
        }
      ]
    },
    {
      id: "c1-02",
      level: "C1",
      title: "The Architecture of Attention",
      type: "Advanced interpretation",
      time: "11 min",
      text: `Attention is often treated as an individual resource: something people either possess or fail to manage effectively. Advice on concentration consequently tends to focus on personal discipline, encouraging individuals to remove distractions and organise their schedules more carefully.

However, this perspective overlooks the environments in which attention operates. Digital platforms, workplaces and educational institutions all influence what people notice and how long they remain engaged with particular subjects. Their design can encourage sustained reflection, or alternatively reward rapid reactions and frequent changes of focus.

The distinction is significant. A person attempting to read a complex argument while receiving constant notifications is not necessarily demonstrating a lack of discipline. They are operating in an environment deliberately structured to compete for their attention. Personal responsibility remains relevant, but it cannot fully explain the difficulty.

A more comprehensive approach would therefore examine both individual habits and the systems surrounding them. Schools might reconsider how lessons are organised, employers could establish clearer communication expectations, and technology designers might give users greater control over interruptions.

Concentration is not simply a private achievement. It is also shaped by collective decisions about the environments in which thinking takes place.`,
      questions: [
        {
          question: "What assumption does the opening paragraph challenge?",
          options: [
            "Attention is influenced exclusively by educational institutions.",
            "Concentration is primarily a matter of individual responsibility.",
            "Digital platforms are incapable of influencing behaviour."
          ],
          answer: 1,
          explanation: "The author challenges the idea that concentration problems can be explained mainly through personal discipline."
        },
        {
          question: "What role do digital environments play, according to the author?",
          options: [
            "They influence how attention is directed and maintained.",
            "They completely determine what individuals think.",
            "They prevent people from engaging with complex subjects."
          ],
          answer: 0,
          explanation: "The passage explains that environments can encourage sustained thought or frequent changes of focus."
        },
        {
          question: "Why does the author mention constant notifications?",
          options: [
            "To argue that all notifications should be prohibited.",
            "To demonstrate that complex reading is no longer possible.",
            "To illustrate how environmental factors can interfere with concentration."
          ],
          answer: 2,
          explanation: "Notifications demonstrate that concentration difficulties may arise partly from the surrounding environment."
        },
        {
          question: "What does the author mean by a 'more comprehensive approach'?",
          options: [
            "Focusing exclusively on personal discipline.",
            "Considering both personal habits and environmental conditions.",
            "Replacing schools with digital learning platforms."
          ],
          answer: 1,
          explanation: "The author recommends examining individual behaviour alongside the systems that shape it."
        },
        {
          question: "Which statement best summarises the author's position?",
          options: [
            "Concentration is shaped by both individuals and the environments they inhabit.",
            "People have no responsibility for managing their attention.",
            "Technology is the only significant cause of distraction."
          ],
          answer: 0,
          explanation: "The conclusion presents concentration as both a personal and collective matter."
        }
      ]
    },
    {
      id: "c1-03",
      level: "C1",
      title: "Beyond the Numbers",
      type: "Academic and analytical reading",
      time: "11 min",
      text: `Statistics occupy an influential position in modern decision-making. Governments use numerical indicators to assess economic performance, schools measure academic achievement through examination results, and organisations rely on performance targets to evaluate their employees.

Numbers are attractive partly because they appear objective. They allow different situations to be compared and can reveal patterns that would otherwise remain unnoticed. Nevertheless, the apparent precision of a measurement should not be confused with a complete understanding of the reality it represents.

An examination score, for instance, may indicate how successfully a student answered a particular set of questions. It cannot necessarily capture curiosity, intellectual independence or the ability to apply knowledge in unfamiliar situations. Similarly, an economic indicator may describe overall growth while concealing substantial differences between social groups.

The problem is not measurement itself, but the tendency to treat measurable outcomes as the only outcomes that matter. Once an indicator becomes a target, people may begin organising their behaviour around improving the number rather than achieving the broader purpose it was intended to represent.

Responsible decision-making therefore requires numerical evidence to be interpreted alongside context, experience and qualitative information. Measurements are valuable tools, but they should inform judgement rather than replace it.`,
      questions: [
        {
          question: "What is the main limitation of statistics identified in the text?",
          options: [
            "They are generally too complicated for public use.",
            "They can represent only selected aspects of a broader reality.",
            "They cannot reveal patterns in large amounts of information."
          ],
          answer: 1,
          explanation: "The author argues that numerical indicators provide useful information but cannot capture every important dimension."
        },
        {
          question: "Why are numbers attractive to decision-makers?",
          options: [
            "They appear objective and allow comparisons.",
            "They eliminate the need for professional judgement.",
            "They guarantee that decisions will be successful."
          ],
          answer: 0,
          explanation: "Numbers seem objective and help reveal patterns and comparisons."
        },
        {
          question: "What does the examination-score example demonstrate?",
          options: [
            "Examinations should never be used in education.",
            "Students with high scores always lack creativity.",
            "A measurable result may fail to capture important abilities."
          ],
          answer: 2,
          explanation: "The author distinguishes examination performance from broader qualities such as curiosity and independent thinking."
        },
        {
          question: "What problem can arise when an indicator becomes a target?",
          options: [
            "People may prioritise improving the measurement over the original objective.",
            "The indicator immediately becomes impossible to calculate.",
            "Organisations stop collecting numerical information."
          ],
          answer: 0,
          explanation: "The text warns that people may focus on improving the number rather than achieving its underlying purpose."
        },
        {
          question: "What does the author recommend?",
          options: [
            "Replacing statistics with personal opinions.",
            "Using numerical evidence together with contextual and qualitative information.",
            "Avoiding comparisons between different situations."
          ],
          answer: 1,
          explanation: "The conclusion supports combining measurements with context and experience."
        }
      ]
    },
    {
      id: "c1-04",
      level: "C1",
      title: "The Hidden Cost of Certainty",
      type: "Argumentative reading",
      time: "12 min",
      text: `Certainty is frequently regarded as a sign of intellectual strength. People who express their opinions confidently may appear knowledgeable, while those who acknowledge uncertainty can be mistaken for lacking expertise. Yet the ability to recognise the limits of one's understanding is often an essential feature of sound reasoning.

Complex questions rarely have explanations that can be reduced to a single cause. Economic outcomes, historical developments and social behaviour are influenced by numerous interacting factors. An explanation that appears convincing because it is simple may therefore leave out precisely the information needed to understand the issue properly.

This does not mean that every opinion deserves equal consideration or that conclusions should never be reached. Evidence still matters, and some explanations are clearly better supported than others. Intellectual humility involves being willing to revise a conclusion when stronger evidence becomes available, not refusing to make decisions.

The difficulty is that uncertainty can be uncomfortable, particularly when people are expected to respond quickly. Public discussions may reward decisive statements more than carefully qualified arguments. As a result, confidence can sometimes become more persuasive than accuracy.

A mature approach to knowledge requires a balance: reaching conclusions when the evidence justifies them while remaining open to reconsideration when circumstances change.`,
      questions: [
        {
          question: "What distinction does the author make between confidence and intellectual strength?",
          options: [
            "Confidence always indicates expertise.",
            "Recognising uncertainty can be an important part of sound reasoning.",
            "Intellectual strength requires avoiding definite conclusions."
          ],
          answer: 1,
          explanation: "The author argues that acknowledging the limits of one's knowledge can demonstrate good reasoning."
        },
        {
          question: "Why can simple explanations be misleading?",
          options: [
            "They are always based on incorrect information.",
            "They cannot be communicated effectively.",
            "They may overlook interacting factors that influence complex issues."
          ],
          answer: 2,
          explanation: "Complex developments often have multiple causes, which overly simple explanations may ignore."
        },
        {
          question: "What does intellectual humility involve?",
          options: [
            "Being willing to revise conclusions when stronger evidence appears.",
            "Treating every opinion as equally reliable.",
            "Avoiding decisions whenever uncertainty exists."
          ],
          answer: 0,
          explanation: "The passage defines intellectual humility as openness to changing conclusions in response to better evidence."
        },
        {
          question: "Why might public discussions reward excessive confidence?",
          options: [
            "Careful arguments are always easier to understand.",
            "People are often expected to respond quickly and decisively.",
            "Evidence is never available during public debates."
          ],
          answer: 1,
          explanation: "The author suggests that the pressure to respond quickly can favour decisive statements over qualified arguments."
        },
        {
          question: "What balance does the final paragraph recommend?",
          options: [
            "Avoiding conclusions until complete certainty is possible.",
            "Accepting the first convincing explanation.",
            "Drawing evidence-based conclusions while remaining open to revision."
          ],
          answer: 2,
          explanation: "The conclusion combines justified decision-making with a willingness to reconsider."
        }
      ]
    },
    {
      id: "c1-05",
      level: "C1",
      title: "Preserving What Cannot Be Recreated",
      type: "Culture and critical analysis",
      time: "12 min",
      text: `The preservation of historical buildings is sometimes presented as a straightforward choice between protecting the past and allowing cities to develop. In reality, the issue is more complicated. Buildings are not merely physical structures; they can represent shared memories, local identities and the experiences of generations who have lived in a particular place.

Those who support preservation argue that historical architecture provides a connection with earlier periods that cannot be reproduced simply by constructing modern imitations. Even an accurate reconstruction may lack the authenticity of a building that has survived through changing social and political circumstances.

Critics, however, point out that preservation can be expensive. Older structures may require extensive repairs, and strict regulations can limit the ways in which they are adapted for modern use. In areas experiencing population growth, the decision to protect certain buildings may also restrict opportunities to provide additional housing.

A sensible approach need not treat preservation and development as opposing objectives. Some historical buildings can be adapted for new purposes, while carefully planned development can take place elsewhere. The important question is how to identify which features of a place deserve protection and how to balance those priorities against present needs.

Ultimately, the value of historical preservation lies not in preventing change altogether, but in ensuring that development does not erase everything that gives a place its distinctive character.`,
      questions: [
        {
          question: "What does the author suggest about historical buildings?",
          options: [
            "Their value extends beyond their physical appearance.",
            "They are valuable only when they remain unchanged.",
            "They should always be converted into museums."
          ],
          answer: 0,
          explanation: "The text associates historical buildings with shared memories, identity and collective experience."
        },
        {
          question: "Why might a reconstruction lack authenticity?",
          options: [
            "Modern materials are never suitable for construction.",
            "It does not have the same history of survival through changing circumstances.",
            "It is always more expensive than an original building."
          ],
          answer: 1,
          explanation: "The author argues that an original building carries a history that an imitation cannot reproduce."
        },
        {
          question: "What concern do critics raise?",
          options: [
            "Historical buildings attract too many visitors.",
            "Modern architecture is impossible to construct nearby.",
            "Preservation may be costly and restrict adaptation or housing development."
          ],
          answer: 2,
          explanation: "The passage identifies repair costs, restrictions on adaptation and possible housing limitations."
        },
        {
          question: "What approach does the author favour?",
          options: [
            "Balancing preservation with carefully planned development.",
            "Protecting every old building regardless of its condition.",
            "Replacing historical structures with modern imitations."
          ],
          answer: 0,
          explanation: "The author supports combining preservation with development where appropriate."
        },
        {
          question: "What is the author's underlying view of progress?",
          options: [
            "Progress requires removing visible reminders of the past.",
            "Development should preserve the distinctive character of places.",
            "Historical identity is less important than construction speed."
          ],
          answer: 1,
          explanation: "The conclusion argues that development should not erase the features that make a place distinctive."
        }
      ]
    },
    {
      id: "c1-06",
      level: "C1",
      title: "Knowledge in an Age of Information",
      type: "Advanced comprehension",
      time: "12 min",
      text: `Access to information has expanded dramatically over recent decades. A question that once required a visit to a library or consultation with a specialist can now often be investigated within seconds. This development has transformed education, research and everyday decision-making.

However, access to information should not be confused with the possession of knowledge. Finding an answer is only one stage of understanding. Individuals must also assess the reliability of sources, recognise the assumptions behind particular claims and determine how separate pieces of information relate to one another.

The abundance of available material can make this process more difficult rather than easier. When contradictory explanations appear side by side, readers may struggle to distinguish well-supported conclusions from persuasive but unreliable claims. Repeated exposure to an idea can also make it seem more credible, even when the evidence supporting it remains weak.

Education therefore faces a challenge that differs from simply teaching students to remember facts. Learners need opportunities to practise evaluating arguments, checking sources and revising their understanding when new evidence emerges.

In this context, the most valuable skill may not be the ability to find information quickly, but the judgement required to decide what deserves to be believed. Information creates possibilities; critical thinking determines how responsibly those possibilities are used.`,
      questions: [
        {
          question: "What distinction does the author make in the opening argument?",
          options: [
            "Information is more valuable than education.",
            "Accessing information is not the same as understanding it.",
            "Specialists are no longer needed in modern society."
          ],
          answer: 1,
          explanation: "The author distinguishes the ability to find information from the deeper process of developing knowledge."
        },
        {
          question: "Why can an abundance of information create difficulties?",
          options: [
            "It makes all reliable sources inaccessible.",
            "It prevents people from comparing different explanations.",
            "It can make evaluating conflicting claims more challenging."
          ],
          answer: 2,
          explanation: "The text explains that contradictory material can make it difficult to identify well-supported conclusions."
        },
        {
          question: "What does repeated exposure to an idea potentially do?",
          options: [
            "Make the idea seem more credible than its evidence justifies.",
            "Automatically prove that the idea is correct.",
            "Make readers less familiar with the subject."
          ],
          answer: 0,
          explanation: "The author warns that familiarity through repetition can be mistaken for credibility."
        },
        {
          question: "How should education respond to this challenge?",
          options: [
            "Focus exclusively on memorising larger amounts of information.",
            "Develop students' ability to evaluate arguments and sources.",
            "Discourage students from consulting online material."
          ],
          answer: 1,
          explanation: "The author recommends teaching source evaluation, argument analysis and the ability to revise understanding."
        },
        {
          question: "What is the main conclusion of the passage?",
          options: [
            "The fastest way to find information is the most important skill.",
            "Information should be accepted whenever several sources repeat it.",
            "Critical judgement is essential for using information responsibly."
          ],
          answer: 2,
          explanation: "The final sentence emphasises critical thinking as the basis for responsible use of information."
        }
      ]
    },

  ];

  const READING_STORAGE_KEY = "morrow_reading_completed";

const savedReadingProgress = JSON.parse(
  localStorage.getItem(READING_STORAGE_KEY) || "[]"
);

const readingCompleted = new Set(savedReadingProgress);

  function readingView() {
    const a1Activities = readingActivities.filter(
      activity => activity.id.startsWith("a1-")
    );

    const a2Activities = readingActivities.filter(
      activity => activity.level === "A2"
    );

    const levels = [
  {
    level: "A1",
    title: "A1 Beginner",
    activities: readingActivities.filter(
      activity => activity.id.startsWith("a1-")
    )
  },
  {
    level: "A2",
    title: "A2 Elementary",
    activities: readingActivities.filter(
      activity => activity.level === "A2"
    )
  },
  {
    level: "B1",
    title: "B1 Intermediate",
    activities: readingActivities.filter(
      activity => activity.level === "B1"
    )
  },
  {
    level: "B2",
    title: "B2 Upper-Intermediate",
    activities: readingActivities.filter(
      activity => activity.level === "B2"
    )
  },
  {
    level: "C1",
    title: "C1 Advanced",
    activities: readingActivities.filter(
      activity => activity.level === "C1"
    )
  }
];

    function renderProgress(level) {
  const completed = level.activities.filter(
    activity => readingCompleted.has(activity.id)
  ).length;

  const total = level.activities.length;
  const percentage = total ? completed / total * 100 : 0;

  return `
    <div class="card" style="padding:16px;width:100%;min-width:0;box-sizing:border-box;">
      <div class="eyebrow" style="font-size:10px;">
        LEVEL ${level.level}
      </div>

      <h3 style="font-size:16px;margin-top:6px;line-height:1.3;">
        ${level.title}
      </h3>

      <div style="font-size:22px;font-weight:700;margin-top:10px;">
        ${completed}/${total}
      </div>

      <div style="height:7px;background:var(--border-color, #e5e7eb);border-radius:20px;overflow:hidden;margin-top:12px;">
        <div style="height:100%;width:${percentage}%;background:var(--accent, #4b8b68);border-radius:20px;"></div>
      </div>

      <p class="card-description" style="font-size:12px;line-height:1.4;margin-top:10px;">
        ${completed === total && total > 0
          ? "Level completed!"
          : `Complete all ${total} activities.`}
      </p>
    </div>
  `;
    }

    function renderActivities(level, activities, title, description) {
      return `
        <div style="margin-top:34px;">
          <div class="eyebrow">LEVEL ${level}</div>
          <h2>${title}</h2>
          <p class="subtitle">${description}</p>
        </div>

        <div style="display:grid;gap:16px;margin-top:20px;">
          ${activities.map((activity, index) => `
            <div class="card">
              <div style="display:flex;justify-content:space-between;gap:10px;align-items:center;">
                <span class="eyebrow">ACTIVITY ${String(index + 1).padStart(2, "0")}</span>
                ${readingCompleted.has(activity.id)
                  ? `<span class="badge">Completed ✓</span>`
                  : `<span class="badge">${level}</span>`}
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
      `;
    }

    return `
      <section class="animate-in">
        <div class="eyebrow">PRACTICE CENTER / READING</div>
        <h1>Reading.</h1>
        <p class="subtitle">
          Improve your reading skills, one text at a time.
        </p>

        <div style="margin-top:28px;">
          <div class="eyebrow">YOUR READING PROGRESS</div>
          <h2 style="margin-top:8px;">Your development.</h2>

          <div style="
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:12px;
  margin-top:18px;
">
  ${levels.map((level, index) => `
    <div style="${index === 4 ? 'grid-column:1 / -1;' : ''}">
      ${renderProgress(level)}
    </div>
  `).join("")}
</div>
        </div>

        ${renderActivities(
          "A1",
          a1Activities,
          "Start with the basics.",
          "Three reading activities designed for beginners."
        )}

        ${renderActivities(
          "A2",
          a2Activities,
          "Build your reading skills.",
          "Six reading activities to develop your English skills."
        )}

        ${renderActivities(
          "B1",
          readingActivities.filter(activity => activity.level === "B1"),
          "Build your confidence.",
          "Six intermediate reading activities."
        )}

        ${renderActivities(
          "B2",
          readingActivities.filter(activity => activity.level === "B2"),
          "Develop deeper understanding.",
          "Six upper-intermediate reading activities."
        )}

        ${renderActivities(
          "C1",
          readingActivities.filter(activity => activity.level === "C1"),
          "Master advanced reading.",
          "Six advanced reading activities."
        )}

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
        <div class="eyebrow">READING / ${activity.level || "A1"} / ACTIVITY</div>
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

    // LISTENING ACTIVITIES

  const listeningActivities = [
    {
      id: "a1-meet-teachers",
      level: "A1",
      title: "Meet the Teachers",
      sourceUrl: "https://www.elllo.org/english/grammar/A1-01-Be-Verbs-Aimee-Todd-Introductions.htm",

      questions: [
        {
          question: "Where is Todd from?",
          options: [
            "San Francisco",
            "Glasgow",
            "Los Angeles"
          ],
          answer: 0,
          explanation: "Todd says he is from San Francisco."
        },
        {
          question: "What does Todd do?",
          options: [
            "He is a doctor.",
            "He is an English teacher.",
            "He is a shop manager."
          ],
          answer: 1,
          explanation: "Todd says that he is an English teacher."
        },
        {
          question: "Where is Aimee from?",
          options: [
            "London",
            "San Francisco",
            "Glasgow"
          ],
          answer: 2,
          explanation: "Aimee says she is from Glasgow."
        },
        {
          question: "What did Aimee's mother do before retiring?",
          options: [
            "She was a nurse.",
            "She was a manager.",
            "She was a shop assistant."
          ],
          answer: 0,
          explanation: "Aimee says her mother was a nurse."
        }
      ]
    }
  ];

   // ADDITIONAL LISTENING ACTIVITIES — PART 1

  const extraListeningActivitiesPart1 = [
    {
      id: "a1-colors",
      level: "A1",
      title: "Colors!",
      time: "5 min",
      sourceUrl: "https://www.elllo.org/english/grammar/A1-02-Be-Verbs-Meg-Todd-Colors.htm",
      embedUrl: "https://www.youtube.com/embed/EHdwR5tE9IU",
      questions: [
        {
          question: "Which things does Todd mention as red?",
          options: [
            "Tomatoes, strawberries and roses",
            "Apples, bananas and flowers",
            "Cars, houses and trees"
          ],
          answer: 0,
          explanation: "Todd mentions tomatoes, strawberries and roses."
        },
        {
          question: "What is Meg's favourite colour?",
          options: ["Green", "Orange", "Blue"],
          answer: 1,
          explanation: "Meg says her favourite colour is orange."
        },
        {
          question: "Which colours does Todd say he loves?",
          options: [
            "Red, yellow and orange",
            "Black, white and pink",
            "Green, blue and purple"
          ],
          answer: 2,
          explanation: "Todd says he loves green, blue and purple."
        },
        {
          question: "What colour does Todd say the grass is?",
          options: ["Green", "Yellow", "Brown"],
          answer: 0,
          explanation: "Todd and Meg agree that grass is green."
        }
      ]
    },

    {
      id: "a2-saving-money",
      level: "A2",
      title: "Saving Money",
      time: "6 min",
      sourceUrl: "https://elllo.org/english/grammar/A2-01-Present-Simple-Abidemi-Saving-Money.htm",
      embedUrl: "https://player.vimeo.com/video/673509305?h=fb9b0fe659",
      questions: [
        {
          question: "What does Todd say he wastes money on?",
          options: [
            "Books and clothes",
            "Computers and electronics",
            "Sports equipment"
          ],
          answer: 1,
          explanation: "Todd says he spends a lot of money on computers and electronics."
        },
        {
          question: "How does Abidemi try to save money?",
          options: [
            "She looks at prices and buys things on sale.",
            "She never goes shopping.",
            "She only buys expensive products."
          ],
          answer: 0,
          explanation: "Abidemi checks prices and often buys things on sale."
        },
        {
          question: "Does Abidemi usually use coupons?",
          options: [
            "Yes, every day.",
            "No, but she would use them if she saw some.",
            "She does not know what coupons are."
          ],
          answer: 1,
          explanation: "She says she does not use coupons, but would use them if she saw some."
        },
        {
          question: "What does Abidemi say she spends money on?",
          options: [
            "Travelling",
            "Video games",
            "Cars"
          ],
          answer: 0,
          explanation: "Abidemi says that travelling is one thing she spends money on."
        }
      ]
    },

    {
      id: "a2-where-is-everyone",
      level: "A2",
      title: "Where Is Everyone?",
      time: "6 min",
      sourceUrl: "https://elllo.org/english/grammar/A2-03-Present-Continuous-Hana-Daniel-Family.htm",
      embedUrl: "https://player.vimeo.com/video/650238239?h=a65a0b1341",
      questions: [
        {
          question: "What is John doing?",
          options: [
            "He is sleeping.",
            "He is shopping for food.",
            "He is playing football."
          ],
          answer: 1,
          explanation: "John is shopping and getting food."
        },
        {
          question: "Why is Emma studying?",
          options: [
            "She has an exam.",
            "She has a new job.",
            "She is preparing for a trip."
          ],
          answer: 0,
          explanation: "Hana says Emma is studying because she has an exam."
        },
        {
          question: "What is Alex doing?",
          options: [
            "He is cooking dinner.",
            "He is watching TV.",
            "He is preparing for the barbecue."
          ],
          answer: 2,
          explanation: "Alex is preparing for the barbecue."
        },
        {
          question: "Where is Daniel's sister?",
          options: [
            "At school, playing soccer.",
            "At the shopping centre.",
            "At home, sleeping."
          ],
          answer: 0,
          explanation: "Daniel says his sister is at school playing soccer."
        }
      ]
    }
  ];

  listeningActivities.push(...extraListeningActivitiesPart1);

   
  // ADDITIONAL LISTENING ACTIVITIES — PART 2A

  const extraListeningActivitiesPart2 = [
    {
      id: "b1-job-duties",
      level: "B1",
      title: "Job Duties",
      time: "8 min",
      sourceUrl: "https://www.elllo.org/english/grammar/B1-02-Causative-Verbs.htm",
      questions: [
        {
          question: "Where did Sarah teach for the State Department?",
          options: ["Mexico", "Japan", "Canada"],
          answer: 0,
          explanation: "Sarah says she taught in Mexico."
        },
        {
          question: "What kind of clothes could Sarah wear?",
          options: [
            "Anything, including jeans",
            "Professional clothes, but not jeans",
            "Only a formal suit"
          ],
          answer: 1,
          explanation: "She could wear professional clothes, but jeans were not allowed."
        },
        {
          question: "What did the government make Sarah do?",
          options: [
            "Complete a lot of paperwork",
            "Teach only children",
            "Move without her family"
          ],
          answer: 0,
          explanation: "Sarah explains that the job required many forms and documents."
        },
        {
          question: "Which job did Sarah like best?",
          options: [
            "The private language school",
            "The State Department",
            "The university"
          ],
          answer: 2,
          explanation: "Sarah says the university job was her favourite."
        }
      ]
    },

    {
      id: "b1-life-way-back",
      level: "B1",
      title: "Life Way Back When",
      time: "8 min",
      sourceUrl: "https://www.elllo.org/english/grammar/B1-03-Used-To.htm",
      questions: [
        {
          question: "What did Todd use to do in his grandfather's truck?",
          options: [
            "Ride in the back",
            "Drive the truck",
            "Sleep in the front"
          ],
          answer: 0,
          explanation: "Todd remembers riding in the back of his grandfather's pickup truck."
        },
        {
          question: "How many children were in Rachel's family?",
          options: ["Four", "Six", "Eight"],
          answer: 1,
          explanation: "Rachel says there were six children in her family."
        },
        {
          question: "What did Todd's family use to do with their rubbish?",
          options: [
            "Take it to a recycling centre",
            "Bury it in the garden",
            "Burn it in barrels"
          ],
          answer: 2,
          explanation: "Todd describes how his family used to burn rubbish in barrels."
        },
        {
          question: "What did Rachel's family grow?",
          options: [
            "Apples, lemons, peaches and grapes",
            "Only potatoes",
            "Rice and corn"
          ],
          answer: 0,
          explanation: "Rachel mentions several fruits growing in their garden."
        }
      ]
    }
  ];

  listeningActivities.push(...extraListeningActivitiesPart2);

   
  // ADDITIONAL LISTENING ACTIVITIES — PART 2B

  const extraListeningActivitiesPart2B = [
    {
      id: "b2-simple-passive",
      level: "B2",
      title: "Simple Passive",
      time: "8 min",
      sourceUrl: "https://elllo.org/class/B2/B2-01-Passive-Simple.html",
      questions: [
        {
          question: "How is the food at the Thai restaurant prepared?",
          options: [
            "With organic ingredients",
            "With imported ingredients",
            "Without any ingredients"
          ],
          answer: 0,
          explanation: "The woman says all the food is cooked with organic ingredients."
        },
        {
          question: "Why was the basketball game cancelled?",
          options: [
            "The players were ill.",
            "The recreation hall was reserved.",
            "The weather was bad."
          ],
          answer: 1,
          explanation: "The recreation hall was reserved for another event."
        },
        {
          question: "When will the report be finished?",
          options: [
            "The following week",
            "In a few hours",
            "Very soon"
          ],
          answer: 2,
          explanation: "The woman says it should be done very soon."
        },
        {
          question: "What does the man suggest doing with the broken chair?",
          options: [
            "Buying a new one",
            "Asking maintenance to fix it",
            "Taking it outside"
          ],
          answer: 1,
          explanation: "He says he will see if maintenance can fix it."
        }
      ]
    },
    {
      id: "b2-get-used-to",
      level: "B2",
      title: "Getting Used to New Things",
      time: "8 min",
      sourceUrl: "https://elllo.org/class/B2/B2-07-Get-Used-To.html",
      questions: [
        {
          question: "How long is the woman's daily commute?",
          options: [
            "One hour each way",
            "Three hours each way",
            "Thirty minutes each way"
          ],
          answer: 1,
          explanation: "She says her commute takes three hours each way."
        },
        {
          question: "What is difficult for the woman using her new computer?",
          options: [
            "Getting used to the new operating system",
            "Finding the power button",
            "Connecting to the internet"
          ],
          answer: 0,
          explanation: "She finds it hard to get used to the new operating system and keyboard shortcuts."
        },
        {
          question: "Where did the woman work overseas?",
          options: [
            "Canada",
            "Japan",
            "Australia"
          ],
          answer: 1,
          explanation: "She says she worked in Japan for two years."
        },
        {
          question: "What does the conversation suggest about getting used to something?",
          options: [
            "It always happens immediately.",
            "It is impossible after a certain age.",
            "It can take time, but people can eventually adapt."
          ],
          answer: 2,
          explanation: "The conversations describe people gradually adapting to new situations."
        }
      ]
    }
  ];

  listeningActivities.push(...extraListeningActivitiesPart2B);

   
const LISTENING_STORAGE_KEY = "morrow_listening_completed";

  let savedListeningProgress = [];

  try {
    const saved = JSON.parse(
      localStorage.getItem(LISTENING_STORAGE_KEY) || "[]"
    );

    if (Array.isArray(saved)) {
      savedListeningProgress = saved;
    }
  } catch (error) {
    console.warn("Could not load Listening progress.", error);
  }

   const LISTENING_ANSWERS_STORAGE_KEY = "morrow_listening_answers";

let savedListeningAnswers = {};

try {
  const savedAnswers = JSON.parse(
    localStorage.getItem(LISTENING_ANSWERS_STORAGE_KEY) || "{}"
  );

  if (savedAnswers && typeof savedAnswers === "object" && !Array.isArray(savedAnswers)) {
    savedListeningAnswers = savedAnswers;
  }
} catch (error) {
  console.warn("Could not load saved Listening answers.", error);
}

  const listeningCompleted = new Set(savedListeningProgress);

  let activeListeningActivityId = null;
   function listeningView() {
  const activity = listeningActivities[0];
      const completed = listeningCompleted.size;
const total = listeningActivities.length;
const percentage = total ? (completed / total) * 100 : 0;

  if (!activity) {
    return notFoundView();
  }

      const savedAnswers = savedListeningAnswers[activity.id] || [];
const isCompleted = listeningCompleted.has(activity.id);

  return `
    <section class="animate-in">

      <div class="eyebrow">PRACTICE CENTER / LISTENING</div>

      <h1>Listening.</h1>

      <p class="subtitle">
        Improve your listening skills, one audio at a time.
      </p>
      <div class="card" style="margin-top:28px;">
  <div class="eyebrow">YOUR LISTENING PROGRESS</div>
  <h2 style="margin-top:8px;">Your development.</h2>

  <div style="display:flex;justify-content:space-between;margin-top:16px;">
    <span class="card-description">Completed activities</span>
    <strong>${completed}/${total}</strong>
  </div>

  <div style="height:8px;background:var(--border-color, #e5e7eb);border-radius:20px;overflow:hidden;margin-top:12px;">
    <div style="height:100%;width:${percentage}%;background:var(--accent, #4b8b68);border-radius:20px;"></div>
  </div>

  <p class="card-description" style="margin-top:10px;">
    ${completed === total ? "Activity completed! Excellent work." : "Complete the activity to build your listening progress."}
  </p>
</div>

      <div class="card" style="margin-top:24px;">

        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
  <span class="eyebrow">${activity.level} BEGINNER</span>
  ${listeningCompleted.has(activity.id)
    ? `<span class="badge">Completed ✓</span>`
    : `<span class="badge">${activity.level}</span>`}
</div>

        <h2 style="margin-top:10px;">
          ${activity.title}
        </h2>

        <p class="card-description" style="margin-top:8px;">
          Listen to the conversation and answer the questions below.
        </p>

        <a
          href="${activity.sourceUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
          style="display:inline-flex;align-items:center;justify-content:center;margin-top:20px;white-space:nowrap;"
        >
          ♫ Open audio on ELLLO →
        </a>

        <p class="card-description" style="margin-top:12px;font-size:12px;">
          Audio source: ELLLO — Meet the Teachers.
        </p>

      </div>

      <form
        id="listening-quiz"
        data-listening-id="${activity.id}"
      >

        <div style="margin-top:28px;">
          <div class="eyebrow">COMPREHENSION</div>
          <h2>Check your understanding.</h2>
          <p class="subtitle">
            Choose the correct answer.
          </p>
        </div>

        ${activity.questions.map((question, index) => `
          <div class="card" style="margin-top:16px;">

            <div class="eyebrow">
              QUESTION ${index + 1} OF ${activity.questions.length}
            </div>

            <h3 style="margin-top:10px;">
              ${question.question}
            </h3>

            <div style="display:grid;gap:10px;margin-top:18px;">

              ${question.options.map((option, optionIndex) => {
  const isSelected = savedAnswers?.[index] === optionIndex;
  const isCorrect = question.answer === optionIndex;

  let answerStyle = "";

  if (isCompleted && isCorrect) {
    answerStyle = "border:2px solid #4caf82;background:rgba(76,175,130,0.12);";
  } else if (isCompleted && isSelected && !isCorrect) {
    answerStyle = "border:2px solid #e06b6b;background:rgba(224,107,107,0.12);";
  }

  return `
    <label style="
      display:flex;
      align-items:center;
      gap:12px;
      padding:12px;
      border:1px solid var(--border-color);
      border-radius:12px;
      cursor:pointer;
      ${answerStyle}
    ">
      <input
        type="radio"
        name="question-${index}"
        value="${optionIndex}"
        ${isSelected ? "checked" : ""}
        ${isCompleted ? "disabled" : ""}
        required
      >
      <span>${option}</span>
      ${isCompleted && isCorrect ? '<strong>✓</strong>' : ''}
      ${isCompleted && isSelected && !isCorrect ? '<strong>✗</strong>' : ''}
    </label>
  `;
}).join("")}

            </div>

          </div>
        `).join("")}

        <button
          type="submit"
          class="btn btn-primary"
          style="margin-top:24px;width:100%;"
        >
          Check my answers →
        </button>

      </form>

      <div id="listening-result" style="margin-top:20px;"></div>

      <a
        href="#practice"
        class="btn btn-secondary"
        style="margin-top:16px;"
      >
        ← Back to Practice
      </a>

    </section>
  `;
   }

   
  function renderListeningActivityV2(id) {
    const activity = listeningActivities.find(
      item => item.id === id
    );

    if (!activity) {
      view.innerHTML = listeningViewV2();
      return;
    }

    const savedAnswers = savedListeningAnswers[activity.id] || [];
    const isCompleted = listeningCompleted.has(activity.id);

    view.innerHTML = `
      <section class="animate-in">
        <div class="eyebrow">LISTENING / ${activity.level}</div>
        <h1>${activity.title}.</h1>
        <p class="subtitle">
          Listen carefully and answer the questions.
        </p>

        <div class="card" style="margin-top:24px;">
          <div class="eyebrow">AUDIO</div>

          ${activity.embedUrl ? `
            <div style="position:relative;width:100%;aspect-ratio:16/9;margin-top:16px;">
              <iframe
                src="${activity.embedUrl}"
                title="${activity.title}"
                style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px;"
                allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture"
                allowfullscreen>
              </iframe>
            </div>
          ` : `
            <a href="${activity.sourceUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
              style="display:inline-flex;margin-top:16px;">
              ♫ Open audio →
            </a>
          `}

          <p class="card-description" style="margin-top:12px;font-size:12px;">
            Listen to the audio before answering.
          </p>
        </div>

        <form id="listening-quiz" data-listening-id="${activity.id}">
          <div style="margin-top:28px;">
            <div class="eyebrow">COMPREHENSION</div>
            <h2>Check your understanding.</h2>
          </div>

          ${activity.questions.map((question, index) => `
            <div class="card" style="margin-top:16px;">
              <div class="eyebrow">
                QUESTION ${index + 1} OF ${activity.questions.length}
              </div>

              <h3 style="margin-top:10px;">
                ${question.question}
              </h3>

              <div style="display:grid;gap:10px;margin-top:18px;">
                ${question.options.map((option, optionIndex) => {
                  const selected = savedAnswers[index] === optionIndex;
                  const correct = question.answer === optionIndex;

                  let style = "";

                  if (isCompleted && correct) {
                    style = "border:2px solid #4caf82;background:rgba(76,175,130,.12);";
                  } else if (isCompleted && selected && !correct) {
                    style = "border:2px solid #e06b6b;background:rgba(224,107,107,.12);";
                  }

                  return `
                    <label style="display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--border-color, #ddd);border-radius:12px;cursor:pointer;${style}">
                      <input
                        type="radio"
                        name="question-${index}"
                        value="${optionIndex}"
                        ${selected ? "checked" : ""}
                        ${isCompleted ? "disabled" : ""}
                        required>
                      <span>${option}</span>
                      ${isCompleted && correct ? "<strong>✓</strong>" : ""}
                      ${isCompleted && selected && !correct ? "<strong>✗</strong>" : ""}
                    </label>
                  `;
                }).join("")}
              </div>
            </div>
          `).join("")}

          <button type="submit"
            class="btn btn-primary"
            style="margin-top:24px;width:100%;"
            ${isCompleted ? "disabled" : ""}>
            Check my answers →
          </button>
        </form>

        <div id="listening-result" style="margin-top:20px;"></div>

        <button type="button"
          class="btn btn-secondary"
          data-listening-back
          style="margin-top:16px;">
          ← Back to Listening
        </button>
      </section>
    `;
  }

  // Listening activity navigation.
  view.addEventListener("click", event => {
    const startButton = event.target.closest("[data-listening-start]");
    const backButton = event.target.closest("[data-listening-back]");

    if (startButton) {
      renderListeningActivityV2(
        startButton.dataset.listeningStart
      );
    }

    if (backButton) {
      view.innerHTML = listeningViewV2();
    }
  });


   
  // LISTENING SCREEN — NEW VERSION

  function listeningViewV2() {
    const levels = ["A1", "A2", "B1", "B2"];

    const totalCompleted = listeningActivities.filter(
      activity => listeningCompleted.has(activity.id)
    ).length;

    const totalActivities = listeningActivities.length;

    return `
      <section class="animate-in">
        <div class="eyebrow">PRACTICE CENTER / LISTENING</div>
        <h1>Listening.</h1>
        <p class="subtitle">
          Improve your listening skills, one audio at a time.
        </p>

        <div class="card" style="margin-top:28px;">
          <div class="eyebrow">YOUR LISTENING PROGRESS</div>
          <h2 style="margin-top:8px;">Your development.</h2>

          <div style="display:flex;justify-content:space-between;margin-top:16px;">
            <span class="card-description">Completed activities</span>
            <strong>${totalCompleted}/${totalActivities}</strong>
          </div>

          <div style="height:8px;background:var(--border-color, #e5e7eb);border-radius:20px;overflow:hidden;margin-top:12px;">
            <div style="height:100%;width:${totalActivities ? totalCompleted / totalActivities * 100 : 0}%;background:var(--accent, #4b8b68);border-radius:20px;"></div>
          </div>

          <p class="card-description" style="margin-top:10px;">
            ${totalCompleted === totalActivities
              ? "All activities completed! Excellent work."
              : "Keep going — every activity counts."}
          </p>
        </div>

        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:18px;">
          ${levels.map(level => {
            const activities = listeningActivities.filter(
              activity => activity.level === level
            );

            const completed = activities.filter(
              activity => listeningCompleted.has(activity.id)
            ).length;

            const percentage = activities.length
              ? completed / activities.length * 100
              : 0;

            return `
              <div class="card" style="padding:16px;min-width:0;">
                <div class="eyebrow">LEVEL ${level}</div>
                <h3 style="margin-top:8px;">${level}</h3>
                <div style="font-size:22px;font-weight:700;margin-top:8px;">
                  ${completed}/${activities.length}
                </div>
                <div style="height:7px;background:var(--border-color, #e5e7eb);border-radius:20px;overflow:hidden;margin-top:10px;">
                  <div style="height:100%;width:${percentage}%;background:var(--accent, #4b8b68);"></div>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        ${levels.map(level => {
          const activities = listeningActivities.filter(
            activity => activity.level === level
          );

          if (!activities.length) return "";

          return `
            <div style="margin-top:32px;">
              <div class="eyebrow">LEVEL ${level}</div>
              <h2 style="margin-top:8px;">${level} Listening</h2>

              <div style="display:grid;gap:14px;margin-top:16px;">
                ${activities.map((activity, index) => `
                  <div class="card">
                    <div style="display:flex;justify-content:space-between;gap:10px;align-items:center;">
                      <span class="eyebrow">ACTIVITY ${String(index + 1).padStart(2, "0")}</span>
                      ${listeningCompleted.has(activity.id)
                        ? '<span class="badge">Completed ✓</span>'
                        : `<span class="badge">${level}</span>`}
                    </div>

                    <h3 style="margin-top:12px;">${activity.title}</h3>

                    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px;">
                      <span class="card-description">${activity.questions.length} questions · ${activity.time}</span>
                      <button type="button"
                        class="btn btn-primary"
                        data-listening-start="${activity.id}">
                        ${listeningCompleted.has(activity.id) ? "Review →" : "Start →"}
                      </button>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          `;
        }).join("")}

        <a href="#practice" class="btn btn-secondary" style="margin-top:24px;">
          ← Back to Practice
        </a>
      </section>
    `;
  }


     // Listening activity answer checking.
  view.addEventListener("submit", event => {
    if (event.target.id !== "listening-quiz") return;

    event.preventDefault();

    const activity = listeningActivities.find(
      item => item.id === event.target.dataset.listeningId
    );

    if (!activity) return;

    const formData = new FormData(event.target);
    let score = 0;
     const selectedAnswers = activity.questions.map((question, index) =>
  Number(formData.get(`question-${index}`))
);

savedListeningAnswers[activity.id] = selectedAnswers;

localStorage.setItem(
  LISTENING_ANSWERS_STORAGE_KEY,
  JSON.stringify(savedListeningAnswers)
);

    const feedback = activity.questions.map((question, index) => {
      const selected = Number(
        formData.get(`question-${index}`)
      );

      const correct = selected === question.answer;

      if (correct) score++;

      return `
        <div style="
          padding:14px;
          border:1px solid var(--border-color, #ddd);
          border-radius:12px;
          margin-top:12px;
        ">
          <strong>
            ${index + 1}. ${correct ? "Correct ✓" : "Not quite ✕"}
          </strong>

          <p style="margin-top:8px;">
            Correct answer:
            <strong>${question.options[question.answer]}</strong>
          </p>

          <p class="card-description" style="margin-top:6px;">
            ${question.explanation}
          </p>
        </div>
      `;
    }).join("");

    listeningCompleted.add(activity.id);

    localStorage.setItem(
      LISTENING_STORAGE_KEY,
      JSON.stringify([...listeningCompleted])
    );

    const percentage = Math.round(
      score / activity.questions.length * 100
    );

    const result = view.querySelector("#listening-result");

    if (!result) return;

    result.innerHTML = `
      <div class="card">
        <div class="eyebrow">YOUR RESULTS</div>

        <h2 style="margin-top:8px;">
          ${score} / ${activity.questions.length}
        </h2>

        <p class="subtitle">${percentage}% correct</p>

        <div style="
          height:8px;
          background:var(--border-color, #ddd);
          border-radius:20px;
          overflow:hidden;
          margin-top:16px;
        ">
          <div style="
            height:100%;
            width:${percentage}%;
            background:var(--accent, #4b8b68);
          "></div>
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
      result.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 100);
  });
   function skillView(id) {
    if (id === "reading") {
      return readingView();
    }
      
      if (id === "listening") {
    return listeningViewV2();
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
