// Sign up: make the account, then set up Google Authenticator on the code page
const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmInput = document.getElementById("confirm");
const err = document.getElementById("err");
const submit = document.getElementById("submit");
const bars = document.querySelectorAll(".meter i");
const meterText = document.getElementById("meter-text");

Auth.typingFx(nameInput);
Auth.typingFx(email);
const pw = Auth.fancyPassword(password);
const pw2 = Auth.fancyPassword(confirmInput);

document.getElementById("google").onclick = Auth.googleSignIn;
document.getElementById("github").onclick = (e) => Auth.githubDemo(e.currentTarget);

// Password strength: length, upper and lower case, numbers, symbols
const LEVELS = [
  ["", ""],
  ["Weak", "#fb7185"],
  ["Fair", "#fbbf24"],
  ["Good", "#a78bfa"],
  ["Strong", "#2dd4bf"],
];
function strength(p) {
  if (!p) return 0;
  let s = p.length >= 8 ? 1 : 0;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p) || p.length >= 14) s++;
  return Math.max(1, s);
}
password.addEventListener("input", () => {
  const level = strength(password.value);
  bars.forEach((bar, i) => {
    bar.style.setProperty("--c", LEVELS[level][1]);
    bar.classList.toggle("on", i < level);
  });
  meterText.textContent = LEVELS[level][0];
});

function fail(text, field) {
  Auth.formError(err, text);
  if (field === "password") return pw.wave();
  if (field === "confirm") return pw2.wave();
  field.closest(".fld").classList.add("bad");
  form.classList.remove("shake");
  void form.offsetWidth;
  form.classList.add("shake");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  Auth.formError(err, "");
  if (nameInput.value.trim().length < 2) return fail("Enter your name.", nameInput);
  if (!email.value || !email.validity.valid) return fail("Enter a valid email address.", email);
  if (Auth.getUser(email.value)) return fail("That email already has an account. Sign in instead.", email);
  if (password.value.length < 8) return fail("Use at least 8 characters for the password.", "password");
  if (strength(password.value) < 2) return fail("Add capital letters, numbers or symbols to the password.", "password");
  if (confirmInput.value !== password.value) return fail("The two passwords don't match.", "confirm");

  Auth.busy(submit, true);
  const user = await Auth.createUser({
    name: nameInput.value,
    email: email.value,
    password: password.value,
    provider: "password",
  });
  Auth.toOtp(user);
});
