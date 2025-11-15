// Mật khẩu khớp //
const form = document.querySelector("#register");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmpassword");
const passwordError = document.querySelector("#passwordError");
const confirmError = document.querySelector("#confirmError");

// Chặn submit //
form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Reset lỗi //
  passwordError.textContent = "";
  confirmError.textContent = "";

  // Lấy giá trị //
  const pass = password.value.trim();
  const confirm = confirmPassword.value.trim();

  // Kiểm tra rỗng //
  if (!pass) {
    passwordError.textContent = "Please enter the password!";
    return;
  }

  if (!confirm) {
    confirmError.textContent = "Please enter confirm password!";
    return;
  }

  // Kiểm tra trùng khớp //
  if (pass !== confirm) {
    confirmError.textContent = "Password is incorect!";
    return;
  }

  const user = {
    name: document.querySelector("#name").value.trim(),
    email: document.querySelector("#email").value.trim(),
    password: pass,
  };

  const savedUser = localStorage.setItem("user", JSON.stringify(user));

  alert("Register success!");
  window.location.href = "login.html";
});
