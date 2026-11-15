const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const toast = document.getElementById("toast");

function switchScreen(screen) {
  const signup = screen === "signup";
  loginForm.classList.toggle("active", !signup);
  signupForm.classList.toggle("active", signup);
  (signup ? document.getElementById("fullName") : document.getElementById("loginEmail")).focus();
}
document.querySelectorAll("[data-screen]").forEach((button) => {
  button.addEventListener("click", () => switchScreen(button.dataset.screen));
});
document.querySelectorAll("[data-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.toggle);
    const reveal = input.type === "password";
    input.type = reveal ? "text" : "password";
    button.setAttribute("aria-label", reveal ? "Hide password" : "Show password");
    button.textContent = reveal ? "◎" : "◉";
  });
});
function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (loginForm.reportValidity()) notify("Demo login submitted.");
});
signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const password = document.getElementById("signupPassword").value;
  const confirm = document.getElementById("confirmPassword").value;
  const message = document.getElementById("signupMessage");
  if (!signupForm.reportValidity()) return;
  if (password !== confirm) {
    message.textContent = "Passwords do not match.";
    document.getElementById("confirmPassword").focus();
    return;
  }
  message.textContent = "";
  notify("Demo account created.");
  signupForm.reset();
});
document.getElementById("forgot").addEventListener("click", (event) => {
  event.preventDefault();
  notify("Connect this button to your password reset flow.");
});
