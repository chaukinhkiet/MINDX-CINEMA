const form = document.querySelector("#loginForm");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const error = document.querySelector("#error");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (!savedUser) {
    error.textContent = "Please register account!";
    return;
  }

  if (
    emailInput.value === savedUser.email &&
    passwordInput.value === savedUser.password
  ) {
    alert("Login success!");

    localStorage.setItem("loggedInUser", JSON.stringify(savedUser));
    window.location.href = "home.html";
  } else {
    error.textContent = "Email and Password are incorect.Please try again!";
  }
});
