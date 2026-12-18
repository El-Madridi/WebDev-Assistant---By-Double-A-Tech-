// Code page: set up Google Authenticator the first time, then check the 6-digit code
const pending = Auth.pending();
const user = pending && Auth.getUser(pending.email);
if (!user) location.replace("login.html");

const card = document.getElementById("card");
const otp = document.getElementById("otp");
const cells = [...otp.querySelectorAll(".cell")];
const inputs = cells.map((c) => c.querySelector("input"));
const digits = cells.map((c) => c.querySelector(".d"));
const bar = document.getElementById("bar");
const msg = document.getElementById("msg");
const verifyBtn = document.getElementById("verify");
const ring = document.getElementById("ring");
const secs = document.getElementById("secs");
const COLORS = ["#ff6a00", "#ff2d7a", "#1e90ff", "#ffb26b"];
let busyNow = false;
let fails = 0;
let lockedUntil = 0;

// ---------- first time: show the QR code ----------
const setupMode = user && !user.totpEnabled;
if (setupMode) {
  if (!user.totpSecret) {
    user.totpSecret = Auth.newSecret();
    Auth.saveUser(user);
  }
  document.getElementById("setup").hidden = false;
  document.getElementById("title").textContent = "Turn on two-step verification";
  document.getElementById("sub").textContent = "Hi " + user.name.split(" ")[0] + ", link Google Authenticator to protect your account.";
  verifyBtn.textContent = "Verify and turn on";
  document.getElementById("secret").textContent = user.totpSecret.match(/.{1,4}/g).join(" ");

  const qrBox = document.getElementById("qr");
  if (window.QRCode) {
    new QRCode(qrBox, {
      text: Auth.otpauthUrl(user),
      width: 320,
      height: 320,
      colorDark: "#0f172a",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.M,
    });
  } else {
    qrBox.classList.add("off");
    qrBox.textContent = "QR code needs an internet connection. Use the key below.";
  }

  const keyBtn = document.getElementById("key");
  keyBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(user.totpSecret);
      document.getElementById("copy-label").textContent = "Copied";
      setTimeout(() => (document.getElementById("copy-label").textContent = "Copy"), 1600);
    } catch (e) {
      Auth.toast("Couldn't copy. Select the key and copy it by hand.", "warn");
    }
  };
}

// ---------- the 30 second timer ring ----------
function tick() {
  const left = 30 - ((Date.now() / 1000) % 30);
  ring.style.strokeDashoffset = 100 - (left / 30) * 100;
  ring.closest(".badge").classList.toggle("late", left < 5);
  if (lockedUntil > Date.now()) {
    const s = Math.ceil((lockedUntil - Date.now()) / 1000);
    setMsg("Too many tries. Wait " + s + "s.", "bad", false);
  } else if (lockedUntil) {
    lockedUntil = 0;
    fails = 0;
    inputs.forEach((i) => (i.disabled = false));
    verifyBtn.disabled = false;
    setMsg("");
    inputs[0].focus();
  }
  secs.textContent = Math.ceil(left);
}
setInterval(tick, 250);
tick();

// ---------- typing the digits ----------
const code = () => inputs.map((i) => i.value).join("");

function paint() {
  const n = code().length;
  bar.style.transform = "scaleX(" + n / 6 + ")";
  cells.forEach((c, i) => c.classList.toggle("on", !!inputs[i].value));
}

function put(i, value) {
  inputs[i].value = value;
  digits[i].textContent = value;
  const cell = cells[i];
  cell.classList.remove("pop");
  if (value) {
    void cell.offsetWidth;
    cell.classList.add("pop");
    // Sparks from the box, relative to the card
    const a = cell.getBoundingClientRect();
    const b = card.getBoundingClientRect();
    Auth.sparks(card, a.left - b.left + a.width / 2, a.top - b.top + a.height / 2, COLORS, 9);
  }
}

function setMsg(text, kind = "", replay = true) {
  msg.textContent = text;
  msg.dataset.text = text;
  if (replay) msg.className = "otp-msg";
  if (kind) {
    if (replay) void msg.offsetWidth;
    msg.className = "otp-msg " + kind;
  }
}

function fill(from, text) {
  const nums = text.replace(/\D/g, "").slice(0, 6 - from).split("");
  nums.forEach((d, k) => setTimeout(() => {
    put(from + k, d);
    paint();
    if (from + k === 5 || k === nums.length - 1) {
      inputs[Math.min(from + k + 1, 5)].focus();
      if (code().length === 6) submit();
    }
  }, k * 70));
  return nums.length;
}

inputs.forEach((input, i) => {
  input.addEventListener("input", () => {
    if (busyNow) return;
    const text = input.value;
    if (!/\d/.test(text)) {
      input.value = digits[i].textContent; // letters are ignored
      return;
    }
    if (text.replace(/\D/g, "").length > 1) return fill(i, text); // autofill or paste
    setMsg("");
    put(i, text.replace(/\D/g, "").slice(-1));
    paint();
    if (i < 5) inputs[i + 1].focus();
    else if (code().length === 6) submit();
  });
  input.addEventListener("keydown", (e) => {
    if (busyNow) return;
    if (e.key === "Backspace") {
      e.preventDefault();
      if (input.value) put(i, "");
      else if (i > 0) {
        put(i - 1, "");
        inputs[i - 1].focus();
      }
      paint();
    } else if (e.key === "ArrowLeft" && i > 0) inputs[i - 1].focus();
    else if (e.key === "ArrowRight" && i < 5) inputs[i + 1].focus();
    else if (e.key === "Enter") submit();
  });
  input.addEventListener("paste", (e) => {
    e.preventDefault();
    if (busyNow) return;
    fill(i, (e.clipboardData || window.clipboardData).getData("text"));
  });
  input.addEventListener("focus", () => {
    cells.forEach((c) => c.classList.remove("focus"));
    cells[i].classList.add("focus");
    input.select(); // typing replaces the digit already there
  });
  input.addEventListener("blur", () => cells[i].classList.remove("focus"));
});

// ---------- checking the code ----------
const wait = (ms) => new Promise((r) => setTimeout(r, Auth.calm ? 0 : ms));

async function wrong(text) {
  // Glitch first, then the digits fall out one by one
  digits.forEach((d) => d.style.setProperty("--r", (Math.random() * 70 - 35).toFixed(0) + "deg"));
  setMsg(text, "bad");
  otp.classList.add("glitch");
  await wait(420);
  otp.classList.remove("glitch");
  otp.classList.add("fall");
  await wait(1000);
  otp.classList.remove("fall");
  inputs.forEach((_, i) => put(i, ""));
  paint();
}

async function submit() {
  if (busyNow || lockedUntil) return;
  const value = code();
  if (value.length < 6) {
    setMsg("Enter all 6 digits.", "bad");
    const first = inputs.findIndex((i) => !i.value);
    inputs[first < 0 ? 0 : first].focus();
    return;
  }
  busyNow = true;
  Auth.busy(verifyBtn, true);
  const step = await Auth.checkTotp(user.totpSecret, value);
  Auth.busy(verifyBtn, false);

  // Each code works once
  if (step < 0 || step <= (user.lastStep || 0)) {
    fails++;
    await wrong(step < 0 ? "That code isn't right. Try the new one in the app." : "That code was already used. Wait for the next one.");
    busyNow = false;
    if (fails >= 5) {
      lockedUntil = Date.now() + 30000;
      inputs.forEach((i) => (i.disabled = true));
      verifyBtn.disabled = true;
      tick();
    } else inputs[0].focus();
    return;
  }

  user.lastStep = step;
  user.totpEnabled = true;
  Auth.saveUser(user);
  Auth.finish(user);
  otp.classList.add("ok");
  card.classList.add("done");
  setMsg(setupMode ? "Two-step verification is on. Welcome, " + user.name.split(" ")[0] + "." : "Verified. Welcome back, " + user.name.split(" ")[0] + ".", "good");
  verifyBtn.disabled = true;
  const b = card.getBoundingClientRect();
  cells.forEach((c, i) => setTimeout(() => {
    const a = c.getBoundingClientRect();
    Auth.sparks(card, a.left - b.left + a.width / 2, a.top - b.top + a.height / 2, ["#22c55e", "#86efac", "#ffffff"], 10);
  }, i * 70));
  setTimeout(() => location.replace("index.html"), 1600);
}

document.getElementById("otp-form").addEventListener("submit", (e) => {
  e.preventDefault();
  submit();
});
document.getElementById("back").addEventListener("click", () => {
  try { sessionStorage.removeItem("aat_pending"); } catch (e) {}
});

if (user) inputs[0].focus();
