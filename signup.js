function setCookie(name, value, maxAgeSeconds) {
  document.cookie = name + "=" + encodeURIComponent(value) +
    "; max-age=" + maxAgeSeconds + "; path=/";
}

function getCookie(name) {
  const cookies = document.cookie.split(";").map(c => c.trim());
  for (const c of cookies) {
    if (c.startsWith(name + "=")) {
      return decodeURIComponent(c.substring(name.length + 1));
    }
  }
  return null;
}

(function checkRegistered() {
  const email = getCookie("email");
  const password = getCookie("password");
  if (email && password) {
    window.location.href = "user.html";
  }
})();

const form = document.getElementById("signupForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  document.getElementById("emailError").textContent = "";
  document.getElementById("passwordError").textContent = "";
  document.getElementById("confirmPasswordError").textContent = "";

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  let isValid = true;

  if (!email) {
    document.getElementById("emailError").textContent = "Електронна пошта є обов'язковою.";
    isValid = false;
  } else {

    const emailRegex = /^[A-Za-z._-]{3,}@[A-Za-z.-]+\.[A-Za-z]{2,}$/;
    if (!emailRegex.test(email)) {
      document.getElementById("emailError").textContent =
        "Невірний формат email. Перед @ має бути мінімум 3 символи (літери, ., -, _).";
      isValid = false;
    }
  }

  if (!password) {
    document.getElementById("passwordError").textContent = "Пароль є обов'язковим.";
    isValid = false;
  } else {
    const lengthOk = password.length >= 6;
    const lowerOk = /[a-z]/.test(password);
    const upperOk = /[A-Z]/.test(password);
    const digitOk = /[0-9]/.test(password);

    if (!lengthOk || !lowerOk || !upperOk || !digitOk) {
      document.getElementById("passwordError").textContent =
        "Пароль має містити мінімум 6 символів, 1 маленьку літеру, 1 велику літеру та 1 цифру.";
      isValid = false;
    }
  }

  if (!confirmPassword) {
    document.getElementById("confirmPasswordError").textContent =
      "Підтвердження пароля є обов'язковим.";
    isValid = false;
  } else if (password !== confirmPassword) {
    document.getElementById("confirmPasswordError").textContent =
      "Паролі не збігаються.";
    isValid = false;
  }

  if (!isValid) return;

  const maxAge = 3600;
  setCookie("email", email, maxAge);
  setCookie("password", password, maxAge);

  setCookie("firstName", "", 0);
  setCookie("lastName", "", 0);
  setCookie("birthYear", "", 0);
  setCookie("gender", "", 0);
  setCookie("phone", "", 0);
  setCookie("viber", "", 0);

  window.location.href = "user.html";
});