const email = localStorage.getItem("loggedInUser");

if (!email) {
  window.location.href = "login.html";
}

const nameEl = document.getElementById("userName");
const emailEl = document.getElementById("userEmail");
const input = document.getElementById("nameInput");
const saveBtn = document.getElementById("saveBtn");

emailEl.innerText = email;

// load saved name
const savedName = localStorage.getItem("userName") || "Student";
nameEl.innerText = savedName;

saveBtn.addEventListener("click", () => {
  const newName = input.value.trim();
  if (newName) {
    localStorage.setItem("userName", newName);
    nameEl.innerText = newName;
    input.value = "";
  }
});
input.addEventListener("keyup", () => {
  saveBtn.disabled = input.value.trim() === "";
});