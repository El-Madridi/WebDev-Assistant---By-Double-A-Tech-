// Shared code for login.html, signup.html and otp.html
// Accounts live in localStorage (no server). Passwords are hashed with PBKDF2,
// and two-step verification uses real TOTP codes (Google Authenticator).
const Auth = (() => {
  const USERS = "aat_users";
  const PENDING = "aat_pending";
  const SESSION = "aat_session";
  const enc = new TextEncoder();
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- storage ----------
  function read(store, key, fallback) {
    try {
      const value = JSON.parse(store.getItem(key));
      return value == null ? fallback : value;
    } catch (e) {
      return fallback;
    }
  }
  function write(store, key, value) {
    try {
      if (value == null) store.removeItem(key);
      else store.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }
  const users = () => read(localStorage, USERS, {});
  const getUser = (email) => users()[String(email).trim().toLowerCase()];
  function saveUser(user) {
    const all = users();
    all[user.email] = user;
    write(localStorage, USERS, all);
  }

  // ---------- bytes ----------
  const toHex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  const fromHex = (hex) => new Uint8Array(hex.match(/../g).map((h) => parseInt(h, 16)));
  const randomBytes = (n) => crypto.getRandomValues(new Uint8Array(n));

  async function hashPassword(password, saltHex) {
    const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt: fromHex(saltHex), iterations: 150000, hash: "SHA-256" },
      key,
      256
    );
    return toHex(bits);
  }

  // ---------- TOTP (RFC 6238), the codes Google Authenticator shows ----------
  const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  function base32Encode(bytes) {
    let bits = 0, value = 0, out = "";
    for (const b of bytes) {
      value = ((value << 8) | b) & 0xffff;
      bits += 8;
      while (bits >= 5) {
        out += B32[(value >>> (bits - 5)) & 31];
        bits -= 5;
      }
    }
    if (bits > 0) out += B32[(value << (5 - bits)) & 31];
    return out;
  }
  function base32Decode(text) {
    let bits = 0, value = 0;
    const out = [];
    for (const c of text.toUpperCase().replace(/[\s=]/g, "")) {
      const i = B32.indexOf(c);
      if (i < 0) continue;
      value = ((value << 5) | i) & 0xffff;
      bits += 5;
      if (bits >= 8) {
        out.push((value >>> (bits - 8)) & 255);
        bits -= 8;
      }
    }
    return new Uint8Array(out);
  }
  async function hotp(keyBytes, counter) {
    const msg = new ArrayBuffer(8);
    const view = new DataView(msg);
    view.setUint32(0, Math.floor(counter / 2 ** 32));
    view.setUint32(4, counter >>> 0);
    const key = await crypto.subtle.importKey("raw", keyBytes, { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
    const h = new Uint8Array(await crypto.subtle.sign("HMAC", key, msg));
    const o = h[h.length - 1] & 15;
    const n = ((h[o] & 127) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3];
    return String(n % 1000000).padStart(6, "0");
  }
  const newSecret = () => base32Encode(randomBytes(20));
  // Returns the time step the code matched, or -1. Accepts one step of clock drift.
  async function checkTotp(secret, code) {
    const key = base32Decode(secret);
    const now = Math.floor(Date.now() / 30000);
    for (const step of [now, now - 1, now + 1]) {
      if ((await hotp(key, step)) === code) return step;
    }
    return -1;
  }
  function otpauthUrl(user) {
    const issuer = AUTH_CONFIG.appName;
    const label = encodeURIComponent(issuer + ":" + user.email);
    return "otpauth://totp/" + label + "?secret=" + user.totpSecret +
      "&issuer=" + encodeURIComponent(issuer) + "&algorithm=SHA1&digits=6&period=30";
  }

  // ---------- accounts ----------
  async function createUser({ name, email, password, provider }) {
    email = email.trim().toLowerCase();
    const user = { name: name.trim(), email, provider, createdAt: Date.now(), totpSecret: "", totpEnabled: false, lastStep: 0 };
    if (password) {
      user.salt = toHex(randomBytes(16));
      user.hash = await hashPassword(password, user.salt);
    }
    saveUser(user);
    return user;
  }
  async function checkPassword(user, password) {
    if (!user || !user.hash) return false;
    return (await hashPassword(password, user.salt)) === user.hash;
  }

  // After the password (or Google / GitHub) step, go to the code page
  function toOtp(user) {
    write(sessionStorage, PENDING, { email: user.email, at: Date.now() });
    location.href = "otp.html";
  }
  function pending() {
    const p = read(sessionStorage, PENDING, null);
    // The code step must happen within 10 minutes of the password step
    if (!p || Date.now() - p.at > 10 * 60 * 1000) return null;
    return p;
  }
  function finish(user) {
    write(sessionStorage, PENDING, null);
    write(localStorage, SESSION, { email: user.email, name: user.name, at: Date.now() });
  }

  // Google or GitHub: find the account or make one, then the code step
  async function socialLogin({ email, name, provider }) {
    let user = getUser(email);
    if (!user) user = await createUser({ name: name || email, email, provider });
    toOtp(user);
  }

  // ---------- Google sign-in (Google Identity Services, popup) ----------
  let googleClient = null;
  function loadGoogle() {
    if (!AUTH_CONFIG.googleClientId || location.protocol === "file:") return;
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client";
    s.async = true;
    s.onload = () => {
      googleClient = google.accounts.oauth2.initTokenClient({
        client_id: AUTH_CONFIG.googleClientId,
        scope: "openid email profile",
        callback: async (res) => {
          if (res.error) return toast("Google sign-in was cancelled.", "warn");
          try {
            const r = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
              headers: { Authorization: "Bearer " + res.access_token },
            });
            const info = await r.json();
            if (!info.email) throw new Error("no email");
            await socialLogin({ email: info.email, name: info.name, provider: "google" });
          } catch (e) {
            toast("Couldn't read your Google account. Try again.", "err");
          }
        },
        error_callback: () => toast("Google sign-in was closed.", "warn"),
      });
    };
    document.head.append(s);
  }
  function googleSignIn() {
    if (!AUTH_CONFIG.googleClientId) {
      return toast("Google sign-in isn't set up yet. Add your Client ID in js/auth-config.js.", "warn");
    }
    if (location.protocol === "file:") {
      return toast("Google sign-in needs a local server (for example Live Server), not a file:// page.", "warn");
    }
    if (!googleClient) return toast("Google is still loading. Try again in a moment.", "warn");
    googleClient.requestAccessToken();
  }

  // GitHub sign-in needs a server to swap the code for a token, so this is a demo
  function githubDemo(button) {
    button.classList.add("loading");
    setTimeout(() => {
      socialLogin({ email: "github-demo@doubleatech.local", name: "GitHub demo user", provider: "github" });
    }, 900);
  }

  // ---------- effects ----------
  // Small sparks that fly out from a point inside `host`
  function sparks(host, x, y, colors, count = 7) {
    if (calm) return;
    for (let i = 0; i < count; i++) {
      const s = document.createElement("i");
      s.className = "spark";
      const angle = Math.random() * Math.PI * 2;
      const dist = 14 + Math.random() * 26;
      s.style.left = x + "px";
      s.style.top = y + "px";
      s.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      s.style.setProperty("--dy", Math.sin(angle) * dist + "px");
      s.style.setProperty("--c", colors[i % colors.length]);
      s.style.setProperty("--s", 3 + Math.random() * 4 + "px");
      s.addEventListener("animationend", () => s.remove());
      host.append(s);
    }
  }

  // Where the caret is inside a normal text input, in px from the input's left
  const ruler = document.createElement("canvas").getContext("2d");
  function caretX(input) {
    const cs = getComputedStyle(input);
    ruler.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
    const text = input.value.slice(0, input.selectionStart ?? input.value.length);
    const x = parseFloat(cs.paddingLeft) + ruler.measureText(text).width - input.scrollLeft;
    return Math.min(x, input.clientWidth - 8);
  }

  // Each letter typed into a normal field: sparks at the caret and a glow pulse
  const AURORA = ["#f472b6", "#a78bfa", "#2dd4bf", "#ff8a3d"];
  function typingFx(input) {
    const box = input.closest(".fld");
    let last = input.value.length;
    input.addEventListener("input", () => {
      const grew = input.value.length > last;
      last = input.value.length;
      box.classList.remove("bad");
      if (!grew) return;
      box.classList.remove("tick");
      void box.offsetWidth;
      box.classList.add("tick");
      sparks(box, input.offsetLeft + caretX(input), input.offsetTop + input.offsetHeight / 2, AURORA, 5);
    });
  }

  // Password field: the real input is invisible; a layer on top draws one
  // animated dot (or letter) per character, its own caret, and the wave on error.
  function fancyPassword(input) {
    const wrap = input.closest(".pw");
    const box = input.closest(".fld");
    const layer = document.createElement("div");
    layer.className = "pw-layer";
    layer.setAttribute("aria-hidden", "true");
    const track = document.createElement("div");
    track.className = "pw-track";
    layer.append(track);
    wrap.append(layer);
    const eye = wrap.querySelector(".pw-eye");
    let shown = false;
    let prev = "";
    const shift = () => parseFloat(track.style.transform.slice(11)) || 0;

    function render(fresh = []) {
      const v = input.value;
      const focused = document.activeElement === input;
      const a = input.selectionStart ?? v.length;
      const b = input.selectionEnd ?? v.length;
      track.textContent = "";
      for (let i = 0; i <= v.length; i++) {
        if (focused && i === a && a === b) {
          const c = document.createElement("span");
          c.className = "caret";
          track.append(c);
        }
        if (i === v.length) break;
        const ch = document.createElement("span");
        ch.className = "ch" + (shown ? "" : " dot") + (fresh.includes(i) ? " new" : "") + (i >= a && i < b ? " sel" : "");
        ch.style.setProperty("--i", i);
        if (shown) ch.textContent = v[i];
        track.append(ch);
      }
      // Keep the caret in view when the password is longer than the field
      const caret = track.querySelector(".caret") || track.lastChild;
      const room = layer.clientWidth - 12;
      const x = caret ? caret.offsetLeft + caret.offsetWidth : 0;
      track.style.transform = "translateX(" + Math.min(0, room - x) + "px)";
      wrap.classList.toggle("has", v.length > 0);
    }

    input.addEventListener("input", () => {
      const v = input.value;
      let p = 0;
      while (p < v.length && p < prev.length && v[p] === prev[p]) p++;
      let s = 0;
      while (s < v.length - p && s < prev.length - p && v[v.length - 1 - s] === prev[prev.length - 1 - s]) s++;
      const added = v.length - p - s;
      const removed = prev.length - p - s;
      const fresh = [];
      for (let i = 0; i < added; i++) fresh.push(p + i);
      box.classList.remove("bad");
      track.classList.remove("wave");
      // A falling ghost for each deleted character
      let ghostX = 0;
      if (removed > 0) {
        const old = track.querySelectorAll(".ch")[p];
        if (old) ghostX = layer.offsetLeft + old.offsetLeft + shift();
      }
      render(fresh);
      prev = v;
      if (removed > 0 && !calm) {
        for (let i = 0; i < Math.min(removed, 5); i++) {
          const g = document.createElement("span");
          g.className = "ghost";
          g.style.left = ghostX + i * 9 + "px";
          g.style.setProperty("--r", (Math.random() * 80 - 40).toFixed(0) + "deg");
          g.addEventListener("animationend", () => g.remove());
          wrap.append(g);
        }
      }
      if (added > 0) {
        box.classList.remove("tick");
        void box.offsetWidth;
        box.classList.add("tick");
        requestAnimationFrame(() => {
          const chars = track.querySelectorAll(".ch");
          fresh.slice(-3).forEach((i) => {
            const c = chars[i];
            if (c) sparks(wrap, layer.offsetLeft + c.offsetLeft + c.offsetWidth / 2 + shift(), wrap.clientHeight / 2, AURORA, 6);
          });
        });
      }
    });
    ["keyup", "click", "focus", "blur", "select"].forEach((e) => input.addEventListener(e, () => render()));
    document.addEventListener("selectionchange", () => {
      if (document.activeElement === input) render();
    });
    if (eye) {
      eye.addEventListener("click", () => {
        shown = !shown;
        eye.classList.toggle("on", shown);
        eye.setAttribute("aria-label", shown ? "Hide password" : "Show password");
        eye.setAttribute("aria-pressed", shown);
        render([...input.value].map((_, i) => i));
        input.focus();
      });
    }
    render();

    return {
      // Wrong password: the characters wave, turn red, then settle back
      wave() {
        box.classList.add("bad");
        track.classList.remove("wave");
        void track.offsetWidth;
        track.classList.add("wave");
        const n = input.value.length;
        setTimeout(() => track.classList.remove("wave"), 700 + n * 45);
      },
      render,
    };
  }

  // Message on the form, re-animated each time
  function formError(node, text) {
    node.textContent = text;
    node.classList.remove("show");
    void node.offsetWidth;
    if (text) node.classList.add("show");
  }

  let toastTimer;
  function toast(text, kind = "info") {
    let t = document.getElementById("toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.setAttribute("role", "status");
      document.body.append(t);
    }
    t.className = kind;
    t.textContent = text;
    void t.offsetWidth;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 4200);
  }

  function busy(button, on) {
    button.classList.toggle("loading", on);
    button.disabled = on;
  }

  loadGoogle();

  return {
    getUser, saveUser, createUser, checkPassword, toOtp, pending, finish,
    newSecret, checkTotp, otpauthUrl, googleSignIn, githubDemo,
    sparks, typingFx, fancyPassword, formError, toast, busy, calm,
    _hotp: hotp, _base32Decode: base32Decode,
  };
})();
