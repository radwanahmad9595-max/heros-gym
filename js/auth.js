const ADMIN = { username: "admin", password: "heros2024" };

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  if (username === ADMIN.username && password === ADMIN.password) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "dashboard.html";
  } else {
    errorMsg.style.display = "block";
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") login();
});
