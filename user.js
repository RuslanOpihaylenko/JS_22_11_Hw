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

function deleteCookie(name) {
  document.cookie = name + "=; max-age=0; path=/";
}

(function checkAccess() {
  const email = getCookie("email");
  const password = getCookie("password");
  if (!email || !password) {
    window.location.href = "signup.html";
  }
})();

function fillFormFromCookies() {
  const firstName = getCookie("firstName");
  const lastName = getCookie("lastName");
  const birthYear = getCookie("birthYear");
  const gender = getCookie("gender");
  const phone = getCookie("phone");
  const viber = getCookie("viber");

  if (firstName) document.getElementById("firstName").value = firstName;
  if (lastName) document.getElementById("lastName").value = lastName;
  if (birthYear) document.getElementById("birthYear").value = birthYear;
  if (gender) document.getElementById("gender").value = gender;
  if (phone) document.getElementById("phone").value = phone;
  if (viber) document.getElementById("viber").value = viber;
}

fillFormFromCookies();

document.getElementById("exitBtn").addEventListener("click", function () {
  deleteCookie("email");
  deleteCookie("password");
  deleteCookie("firstName");
  deleteCookie("lastName");
  deleteCookie("birthYear");
  deleteCookie("gender");
  deleteCookie("phone");
  deleteCookie("viber");

  window.location.href = "signup.html";
});

const form = document.getElementById("userForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  document.getElementById("firstNameError").textContent = "";
  document.getElementById("lastNameError").textContent = "";
  document.getElementById("birthYearError").textContent = "";
  document.getElementById("genderError").textContent = "";
  document.getElementById("phoneError").textContent = "";
  document.getElementById("viberError").textContent = "";

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const birthYear = document.getElementById("birthYear").value.trim();
  const gender = document.getElementById("gender").value;
  const phone = document.getElementById("phone").value.trim();
  const viber = document.getElementById("viber").value.trim();

  let isValid = true;

  if (!firstName) {
    document.getElementById("firstNameError").textContent = "Ім'я є обов'язковим.";
    isValid = false;
  } else {
    const nameRegex = /^[A-Za-zА-Яа-яІіЇїЄєҐґ]{1,20}$/;
    if (!nameRegex.test(firstName)) {
      document.getElementById("firstNameError").textContent =
        "Ім'я може містити тільки літери і максимум 20 символів.";
      isValid = false;
    }
  }

  if (!lastName) {
    document.getElementById("lastNameError").textContent = "Прізвище є обов'язковим.";
    isValid = false;
  } else {
    const nameRegex = /^[A-Za-zА-Яа-яІіЇїЄєҐґ]{1,20}$/;
    if (!nameRegex.test(lastName)) {
      document.getElementById("lastNameError").textContent =
        "Прізвище може містити тільки літери і максимум 20 символів.";
      isValid = false;
    }
  }

  const currentYear = new Date().getFullYear();
  const yearNumber = Number(birthYear);
  if (!birthYear) {
    document.getElementById("birthYearError").textContent =
      "Рік народження є обов'язковим.";
    isValid = false;
  } else if (isNaN(yearNumber) || yearNumber < 1900 || yearNumber > currentYear) {
    document.getElementById("birthYearError").textContent =
      "Рік народження має бути в діапазоні від 1900 до " + currentYear + ".";
    isValid = false;
  }

  if (!gender) {
    document.getElementById("genderError").textContent = "Стать є обов'язковою.";
    isValid = false;
  }

  if (phone) {
    const phoneRegex = /^[0-9\s()\-+]+$/;
    if (!phoneRegex.test(phone)) {
      document.getElementById("phoneError").textContent =
        "Телефон може містити тільки цифри, пробіли, круглі дужки та дефіс.";
      isValid = false;
    } else {
      const digitsCount = (phone.match(/[0-9]/g) || []).length;
      if (digitsCount < 10 || digitsCount > 12) {
        document.getElementById("phoneError").textContent =
          "У номері телефону має бути від 10 до 12 цифр.";
        isValid = false;
      }
    }
  }

  if (viber) {
    const viberRegex = /^[A-Za-zА-Яа-яІіЇїЄєҐґ0-9.-]*$/;
    if (!viberRegex.test(viber)) {
      document.getElementById("viberError").textContent =
        "Viber може містити літери, цифри, дефіс та крапку.";
      isValid = false;
    }
  }

  if (!isValid) return;

  const maxAge = 3600;
  setCookie("firstName", firstName, maxAge);
  setCookie("lastName", lastName, maxAge);
  setCookie("birthYear", yearNumber.toString(), maxAge);
  setCookie("gender", gender, maxAge);
  setCookie("phone", phone, maxAge);
  setCookie("viber", viber, maxAge);

  alert("Дані успішно збережено!");
});