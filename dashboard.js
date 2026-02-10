// 🔐 AUTH CHECK (ONLY ON PAGE LOAD)
const user = localStorage.getItem("loggedInUser");

if (!user) {
  window.location.href = "login.html";
}

// 👤 SHOW USER EMAIL
const emailBox = document.getElementById("userEmail");
if (emailBox) {
  emailBox.textContent = `Logged in as: ${user}`;
}

// 🚪 LOGOUT
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
  });
}

// 🔍 COURSE SEARCH
const searchInput = document.getElementById("courseSearch");
const courses = document.querySelectorAll(".course-card");

if (searchInput) {
  searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    courses.forEach(course => {
      const name = course.dataset.name.toLowerCase();
      course.style.display = name.includes(value) ? "block" : "none";
    });
  });
}

// 🕒 RECENT COURSE
const recent = localStorage.getItem("recentCourse");
const text = document.getElementById("recentCourseText");
const link = document.getElementById("recentCourseLink");

if (text && link) {
  if (recent) {
    const names = {
      html: "HTML Full Course",
      css: "CSS Mastery",
      javascript: "JavaScript Course",
      web: "Web Development Course"
      
    };

    text.innerText = names[recent];
    link.style.display = "inline-block";
    link.href = `course.html?course=${recent}`;
  } else {
    text.innerText = "No course opened yet";
  }
}
