// ---------- Utility functions ----------
function showError(id, message) {
  document.getElementById(id).textContent = message;
}

function clearError(id) {
  document.getElementById(id).textContent = "";
}

// ---------- FIELD LEVEL (BLUR) VALIDATION ----------

// Full Name
document.getElementById("name").addEventListener("blur", function () {
  if (this.value.trim() === "") {
    showError("nameError", "Full name is required");
  } else {
    clearError("nameError");
  }
});

// Email
document.getElementById("email").addEventListener("blur", function () {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (this.value.trim() === "") {
    showError("emailError", "Email is required");
  } else if (!emailRegex.test(this.value.trim())) {
    showError("emailError", "Enter a valid email");
  } else {
    clearError("emailError");
  }
});

// Password
document.getElementById("password").addEventListener("blur", function () {
  if (this.value.length < 6) {
    showError("passwordError", "Minimum 6 characters required");
  } else {
    clearError("passwordError");
  }
});

// Confirm Password
document
  .getElementById("confirmPassword")
  .addEventListener("blur", function () {
    const pwd = document.getElementById("password").value;

    if (this.value === "") {
      showError("confirmError", "Confirm your password");
    } else if (this.value !== pwd) {
      showError("confirmError", "Passwords do not match");
    } else {
      clearError("confirmError");
    }
  });

// Phone
document.getElementById("phone").addEventListener("blur", function () {
  const phone = this.value.replace(/\D/g, "");

  if (phone === "") {
    showError("phoneError", "Phone number is required");
  } else if (!/^\d{10,}$/.test(phone)) {
    showError("phoneError", "Enter valid phone number");
  } else {
    clearError("phoneError");
  }
});

// DOB
document.getElementById("dob").addEventListener("blur", function () {
  if (this.value === "") {
    showError("dobError", "Date of birth is required");
  } else {
    clearError("dobError");
  }
});

// Country
document.getElementById("country").addEventListener("blur", function () {
  if (this.value === "") {
    showError("countryError", "Please select country");
  } else {
    clearError("countryError");
  }
});

// Address
document.getElementById("address").addEventListener("blur", function () {
  const address = this.value.trim();
  const addressRegex = /^[a-zA-Z0-9\s,.-]*$/;

  if (address === "") {
    showError("addressError", "Address is required");
  } else if (!addressRegex.test(address)) {
    showError("addressError", "Address cannot contain special characters");
  } else if (address.length > 150) {
    showError("addressError", "Address must be maximum 150 characters");
  } else {
    clearError("addressError");
  }
});

// ---------- SUBMIT ----------
document.getElementById("regForm").addEventListener("submit", function (e) {
  e.preventDefault();
  let isValid = true;

  // Trigger blur validation for ALL fields
  document
    .querySelectorAll("#regForm input, #regForm textarea, #regForm select")
    .forEach((el) => el.dispatchEvent(new Event("blur")));

  // Gender
  const gender = document.querySelector("input[name='gender']:checked");
  if (!gender) {
    showError("genderError", "Please select gender");
    isValid = false;
  } else {
    clearError("genderError");
  }

  // Terms
  const terms = document.getElementById("terms").checked;
  if (!terms) {
    showError("termsError", "You must agree to the terms");
    isValid = false;
  } else {
    clearError("termsError");
  }

  // Check for ANY existing errors
  document.querySelectorAll(".text-danger").forEach((err) => {
    if (err.textContent !== "") isValid = false;
  });

  // ---------- OUTPUT ----------
  if (isValid) {
    document.getElementById("formCard").classList.add("d-none");
    document.getElementById("outputCard").classList.remove("d-none");

    document.getElementById("outName").textContent = document
      .getElementById("name")
      .value.trim();
    document.getElementById("outEmail").textContent = document
      .getElementById("email")
      .value.trim();
    document.getElementById("outPhone").textContent = document
      .getElementById("phone")
      .value.trim();
    document.getElementById("outDob").textContent =
      document.getElementById("dob").value;
    document.getElementById("outGender").textContent = gender.value;
    document.getElementById("outCountry").textContent =
      document.getElementById("country").value;
    document.getElementById("outAddress").textContent = document
      .getElementById("address")
      .value.trim();
  }
});
