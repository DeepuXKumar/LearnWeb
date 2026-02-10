// ================= LOGIN CHECK =================
if (localStorage.getItem("isLoggedIn") !== "true") {
  alert("Please login to access this course");
  window.location.href = "login.html";
}

// ================= COURSE DATA =================
const courses = {
  html: {
    title: "HTML Full Course",
    desc: "Learn HTML from basics to advanced.",
    lessons: [
      {
        title: "Introduction to HTML",
        video: "https://www.youtube.com/embed/i94zoNYSFik",
        notes: `
          <ul>
            <li>HTML = Hyper Text Markup Language</li>
            <li>Used to structure web pages</li>
            <li>HTML uses tags</li>
          </ul>
        `,
        quiz: {
          q: "HTML stands for?",
          options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Markup"
          ],
          ans: 0
        }
      },
      {
        title: "HTML Tags & Elements",
        video: "https://www.youtube.com/embed/jNN08DbgAGQ",
        notes: `
          <ul>
            <li>Tags are written inside &lt;&gt;</li>
            <li>Elements = opening + content + closing tag</li>
            <li>Example: &lt;p&gt;Hello&lt;/p&gt;</li>
          </ul>
        `,
        quiz: {
          q: "Which tag is for paragraph?",
          options: ["<p>", "<div>", "<span>"],
          ans: 0
        }
      },
      {
        title: "Forms & Tables",
        video: "https://www.youtube.com/embed/KqJikDzb3l4",
        notes: `
          <ul>
            <li>Forms collect user data</li>
            <li>Tables display data in rows & columns</li>
            <li>Important tags: input, table, tr, td</li>
          </ul>
        `,
        quiz: {
          q: "Which tag creates input field?",
          options: ["<input>", "<form>", "<table>"],
          ans: 0
        }
      },
      {
        title: "Semantic HTML",
        video: "https://www.youtube.com/embed/fhoDRB53DwY",
        notes: `
          <ul>
            <li>Semantic tags improve readability</li>
            <li>Examples: header, footer, section</li>
            <li>Helps SEO</li>
          </ul>
        `,
        quiz: {
          q: "Which is a semantic tag?",
          options: ["<div>", "<span>", "<header>"],
          ans: 2
        }
      }
    ]
  },

  css: {
    title: "CSS Mastery Course",
    desc: "Design beautiful websites.",
    lessons: [
      {
        title: "CSS Basics",
        video: "https://www.youtube.com/embed/AP3_V7KXHs4",
        notes: `
          <ul>
            <li>CSS styles HTML elements</li>
            <li>Controls colors, fonts, layout</li>
            <li>Written using selectors</li>
          </ul>
        `,
        quiz: {
          q: "CSS stands for?",
          options: [
            "Cascading Style Sheets",
            "Creative Style System",
            "Color Styling Sheet"
          ],
          ans: 0
        }
      },
      {
        title: "Flexbox",
        video: "https://www.youtube.com/embed/DWk2mndNTHY",
        notes: `
          <ul>
            <li>Flexbox creates flexible layouts</li>
            <li>Main axis & cross axis</li>
            <li>Properties: justify-content, align-items</li>
          </ul>
        `,
        quiz: {
          q: "Which property aligns items horizontally?",
          options: ["align-items", "justify-content", "flex-wrap"],
          ans: 1
        }
      },
      {
        title: "Grid Layout",
        video: "https://www.youtube.com/embed/7AgEjgUtho4",
        notes: `
          <ul>
            <li>CSS Grid is 2D layout system</li>
            <li>Uses rows and columns</li>
            <li>More powerful than flexbox</li>
          </ul>
        `,
        quiz: {
          q: "Grid layout is?",
          options: ["1D", "2D", "3D"],
          ans: 1
        }
      }
    ]
  },

  javascript: {
    title: "JavaScript Full Course",
    desc: "Make websites interactive.",
    lessons: [
      {
        title: "JavaScript Basics",
        video: "https://www.youtube.com/embed/0vL_EhRMFN0",
        notes: `
          <ul>
            <li>JavaScript adds logic</li>
            <li>Runs in browser</li>
            <li>Used for events & actions</li>
          </ul>
        `,
        quiz: {
          q: "JavaScript is used for?",
          options: ["Styling", "Logic", "Structure"],
          ans: 1
        }
      },
      {
        title: "DOM Manipulation",
        video: "https://www.youtube.com/embed/oxO1Z5L5S4c",
        notes: `
          <ul>
            <li>DOM = Document Object Model</li>
            <li>JS can change HTML content</li>
            <li>Used with querySelector</li>
          </ul>
        `,
        quiz: {
          q: "DOM allows JS to?",
          options: ["Style CSS", "Access HTML", "Create server"],
          ans: 1
        }
      },
      {
        title: "ES6 Features",
        video: "https://www.youtube.com/embed/D8HyB-W7ToI",
        notes: `
          <ul>
            <li>Introduced let & const</li>
            <li>Arrow functions</li>
            <li>Template literals</li>
          </ul>
        `,
        quiz: {
          q: "Which keyword is block scoped?",
          options: ["var", "let", "function"],
          ans: 1
        }
      }
    ]
  },

  web: {
    title: "Web Development Course",
    desc: "Complete frontend roadmap.",
    lessons: [
      {
        title: "Web Development Overview",
        video: "https://www.youtube.com/embed/HVjjoMvutj4",
        notes: `
          <ul>
            <li>Frontend + Backend</li>
            <li>Uses HTML, CSS, JS</li>
            <li>Projects are important</li>
          </ul>
        `,
        quiz: {
          q: "Frontend includes?",
          options: ["HTML", "Database", "Server"],
          ans: 0
        }
      }
    ]
  }
};

// ================= LOAD COURSE =================
const params = new URLSearchParams(window.location.search);
const courseKey = params.get("course");

const titleEl = document.getElementById("courseTitle");
const descEl = document.getElementById("courseDesc");
const lessonList = document.getElementById("lessonList");
const videoFrame = document.getElementById("courseVideo");
const notesBox = document.getElementById("lessonNotes");
const quizQ = document.getElementById("quizQuestion");
const quizOpt = document.getElementById("quizOptions");
const quizResult = document.getElementById("quizResult");
const progressText = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");

const course = courses[courseKey];
titleEl.innerText = course.title;
descEl.innerText = course.desc;

let currentLesson = 0;

// ================= LESSON LIST =================
lessonList.innerHTML = "";
course.lessons.forEach((lesson, index) => {
  const li = document.createElement("li");
  li.innerText = lesson.title;
  if (index === 0) li.classList.add("active");

  li.onclick = () => {
    document.querySelectorAll(".lesson-list li")
      .forEach(i => i.classList.remove("active"));
    li.classList.add("active");
    currentLesson = index;
    loadLesson();
  };

  lessonList.appendChild(li);
});

// ================= LOAD LESSON =================
function loadLesson() {
  const lesson = course.lessons[currentLesson];
  videoFrame.src = lesson.video;
  notesBox.innerHTML = lesson.notes;
  loadQuiz();
  updateProgress();
}

// ================= QUIZ =================
function loadQuiz() {
  const quiz = course.lessons[currentLesson].quiz;
  quizQ.innerText = quiz.q;
  quizOpt.innerHTML = "";
  quizResult.innerText = "";

  quiz.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => {
      quizResult.innerText =
        i === quiz.ans ? "✅ Correct!" : "❌ Wrong!";
    };
    quizOpt.appendChild(btn);
  });
}

// ================= PROGRESS =================
function updateProgress() {
  const total = course.lessons.length;
  const percent = Math.round(((currentLesson + 1) / total) * 100);

  progressText.innerText = percent + "%";
  progressFill.style.width = percent + "%";

  progress = percent;
  checkCertificateUnlock();
}

const certificateBtn = document.getElementById("certificateBtn");

function checkCertificateUnlock() {
  if (progress >= 100) {
    certificateBtn.style.display = "inline-block";
    certificateBtn.href = `certificate.html?course=${course.title}`;
  }
}

// first load
loadLesson();
localStorage.setItem("recentCourse", courseKey);
