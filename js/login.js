// Login: email and password, or Google / GitHub, then the code page
const form = document.getElementById("form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const err = document.getElementById("err");
const submit = document.getElementById("submit");

Auth.typingFx(email);
const pw = Auth.fancyPassword(password);

document.getElementById("google").onclick = Auth.googleSignIn;
document.getElementById("github").onclick = (e) => Auth.githubDemo(e.currentTarget);

function fail(text, field) {
  Auth.formError(err, text);
  if (field === "password") pw.wave();
  else {
    email.closest(".fld").classList.add("bad");
    form.classList.remove("shake");
    void form.offsetWidth;
    form.classList.add("shake");
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  Auth.formError(err, "");
  if (!email.validity.valid || !email.value) return fail("Enter a valid email address.", "email");
  if (!password.value) return fail("Enter your password.", "password");

  Auth.busy(submit, true);
  const user = Auth.getUser(email.value);
  const ok = await Auth.checkPassword(user, password.value);
  Auth.busy(submit, false);

  if (user && !user.hash) {
    return fail("This account signs in with " + (user.provider === "github" ? "GitHub" : "Google") + ".", "email");
  }
  if (!ok) return fail("Email or password is wrong.", "password");
  Auth.toOtp(user);
});
