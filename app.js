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
    <div class="card" style="padding:16px;min-width:0;display:flex;flex-direction:column;">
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
    return listeningView();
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
