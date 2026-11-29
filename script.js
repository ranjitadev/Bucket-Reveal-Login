const form = document.getElementById("loginForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const usernameInput = document.getElementById("username");
  const username = usernameInput.value.trim() || "Ranjura";

  localStorage.setItem("loggedInUser", username);
  window.location.href = "welcome.html";
});
