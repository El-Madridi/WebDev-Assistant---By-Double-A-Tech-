const $ = (id) => document.getElementById(id);

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

// Dark by default; remember the choice between pages
document.documentElement.dataset.theme = "dark";
try {
  document.documentElement.dataset.theme = localStorage.getItem("theme") || "dark";
} catch (e) {}


// Brand: click or tap swaps the colours of the two words
const brand = document.querySelector(".brand");
try {
  brand.classList.toggle("swap", localStorage.getItem("swap") === "1");
} catch (e) {}
brand.onclick = (e) => {
  e.preventDefault();
  const on = brand.classList.toggle("swap");
  try {
    localStorage.setItem("swap", on ? "1" : "0");
  } catch (err) {}
};

// ---- Appearance menu (the Light / Dark button): theme, font and background ----
(() => {
  const root = document.documentElement;
  const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } };

  // Fonts (all from Google Fonts). [name, fallback, weights]
  const FONTS = [
    ["Inter", "sans-serif", "400;600;800"], ["Cairo", "sans-serif", "400;700"], ["Tajawal", "sans-serif", "400;700"],
    ["Almarai", "sans-serif", "400;700"], ["Readex Pro", "sans-serif", "400;700"], ["IBM Plex Sans Arabic", "sans-serif", "400;700"],
    ["El Messiri", "sans-serif", "400;700"], ["Changa", "sans-serif", "400;700"], ["Amiri", "serif", "400;700"],
    ["Poppins", "sans-serif", "400;600;700"], ["Roboto", "sans-serif", "400;700"], ["Montserrat", "sans-serif", "400;700"],
    ["Open Sans", "sans-serif", "400;700"], ["Lato", "sans-serif", "400;700"], ["Nunito", "sans-serif", "400;700"],
    ["Rubik", "sans-serif", "400;700"], ["DM Sans", "sans-serif", "400;700"], ["Space Grotesk", "sans-serif", "400;700"],
    ["Manrope", "sans-serif", "400;700"], ["Playfair Display", "serif", "400;700"], ["Merriweather", "serif", "400;700"],
    ["Lora", "serif", "400;700"], ["Fira Code", "monospace", "400;700"], ["JetBrains Mono", "monospace", "400;700"],
  ];
  // Fonts the person picked on the Font page
  const mine = [];
  try {
    JSON.parse(get("fontSel") || "[]").forEach(([name, v]) => {
      if (FONTS.some((f) => f[0] === name)) return;
      const w = [...new Set((v || []).filter((x) => !x.endsWith("i")).map((x) => parseInt(x, 10)))].sort((a, b) => a - b);
      mine.push([name, "sans-serif", w.join(";")]);
    });
  } catch (e) {}
  const ALL = [...FONTS, ...mine];

  const BGS = [
    { id: "aurora", name: "Aurora" },
    { id: "code", name: "Code", img: "images/bg-code.svg" },
    { id: "network", name: "Network", img: "images/bg-network.svg" },
    { id: "layout", name: "Layout", img: "images/bg-layout.svg" },
  ];

  function applyFont(name) {
    const f = ALL.find((x) => x[0] === name) || FONTS[0];
    if (f[0] !== "Inter") {
      const id = "font-" + f[0].replace(/\W/g, "");
      if (!document.getElementById(id)) {
        const link = document.createElement("link");
        link.id = id;
        link.rel = "stylesheet";
        link.href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(f[0]).replaceAll("%20", "+") + (f[2] ? ":wght@" + f[2] : "") + "&display=swap";
        document.head.append(link);
      }
    }
    root.style.setProperty("--site-font", "'" + f[0] + "'");
    return f[0];
  }

  function applyBg(id, custom) {
    root.dataset.bg = id;
    if (id === "custom" && custom) root.style.setProperty("--bg-img", 'url("' + custom + '")');
    else root.style.removeProperty("--bg-img");
  }

  // Restore the saved choices on every page
  let font = applyFont(get("siteFont") || "Inter");
  let bg = get("siteBg") || "aurora";
  let custom = get("siteBgData");
  if (bg === "custom" && !custom) bg = "aurora";
  if (!BGS.some((b) => b.id === bg) && bg !== "custom") bg = "aurora";
  applyBg(bg, custom);

  // Build the panel
  const btn = $("theme");
  btn.setAttribute("aria-haspopup", "dialog");
  btn.setAttribute("aria-expanded", "false");
  const panel = el("div", "", "look-panel");
  panel.id = "look";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Appearance");
  panel.hidden = true;

  const section = (title) => {
    const box = el("div", "", "look-sec");
    box.append(el("h4", title));
    panel.append(box);
    return box;
  };

  // 1) Theme
  const themeBox = section("Theme");
  const seg = el("div", "", "look-seg");
  ["light", "dark"].forEach((t) => {
    const b = el("button", t === "light" ? "Light" : "Dark");
    b.type = "button";
    b.dataset.t = t;
    b.onclick = () => {
      root.dataset.theme = t;
      put("theme", t);
      paint();
    };
    seg.append(b);
  });
  themeBox.append(seg);

  // 2) Font
  const fontBox = section("Font");
  const select = el("select", "", "r-input");
  select.setAttribute("aria-label", "Site font");
  const group = (label, list) => {
    const g = document.createElement("optgroup");
    g.label = label;
    list.forEach(([name]) => {
      const o = el("option", name);
      o.value = name;
      g.append(o);
    });
    select.append(g);
  };
  if (mine.length) group("Picked on the Font page", mine);
  group("Fonts", FONTS);
  select.value = font;
  select.onchange = () => {
    font = applyFont(select.value);
    put("siteFont", font);
  };
  const more = el("a", "Browse all 1900+ fonts", "look-link");
  more.href = "font.html";
  fontBox.append(select, more);

  // 3) Background
  const bgBox = section("Background");
  const tiles = el("div", "", "look-tiles");
  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = "image/*";
  fileInput.hidden = true;
  const msg = el("small", "", "look-msg");
  msg.setAttribute("role", "status");

  const tile = (id, name, preview) => {
    const b = el("button", "", "look-tile");
    b.type = "button";
    b.dataset.bg = id;
    b.setAttribute("aria-label", name + " background");
    const pic = el("span", "", "look-pic");
    if (preview) pic.style.backgroundImage = preview;
    b.append(pic, el("span", name));
    tiles.append(b);
    return { b, pic };
  };
  BGS.forEach((x) => {
    const t = tile(x.id, x.name, x.img ? 'url("' + x.img + '")' : "");
    if (x.id === "aurora") t.pic.classList.add("aurora");
    t.b.onclick = () => {
      bg = x.id;
      applyBg(bg);
      put("siteBg", bg);
      msg.textContent = "";
      paint();
    };
  });
  const mineTile = tile("custom", "My image", custom ? 'url("' + custom + '")' : "");
  mineTile.pic.classList.add("plus");
  mineTile.b.onclick = () => {
    if (bg !== "custom" && custom) {
      bg = "custom";
      applyBg(bg, custom);
      put("siteBg", bg);
      paint();
    } else fileInput.click();
  };
  const change = el("button", "Choose image from device", "r-btn r-btn-outline");
  change.type = "button";
  change.onclick = () => fileInput.click();

  // Shrink the picture so it fits in browser storage
  function shrink(file, max, quality) {
    return new Promise((done, fail) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement("canvas");
        c.width = Math.round(img.naturalWidth * k);
        c.height = Math.round(img.naturalHeight * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        done(c.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => fail(new Error("bad image"));
      img.src = url;
    });
  }
  fileInput.onchange = async () => {
    const file = fileInput.files[0];
    fileInput.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return (msg.textContent = "Please choose an image file.");
    try {
      custom = await shrink(file, 1920, 0.82);
      let saved = put("siteBgData", custom);
      if (!saved) {
        custom = await shrink(file, 1280, 0.65);
        saved = put("siteBgData", custom);
      }
      bg = "custom";
      applyBg(bg, custom);
      if (saved) put("siteBg", bg);
      mineTile.pic.style.backgroundImage = 'url("' + custom + '")';
      msg.textContent = saved ? "" : "Image is too big to remember. It stays until you leave this page.";
      paint();
    } catch (e) {
      msg.textContent = "Your browser cannot read this image.";
    }
  };
  bgBox.append(tiles, change, msg, fileInput);

  const reset = el("button", "Reset to default", "look-reset");
  reset.type = "button";
  reset.onclick = () => {
    root.dataset.theme = "dark";
    put("theme", "dark");
    font = applyFont("Inter");
    put("siteFont", "Inter");
    select.value = "Inter";
    bg = "aurora";
    applyBg(bg);
    put("siteBg", bg);
    msg.textContent = "";
    paint();
  };
  panel.append(reset);
  document.body.append(panel);

  function paint() {
    seg.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.t === root.dataset.theme));
    tiles.querySelectorAll(".look-tile").forEach((b) => {
      b.classList.toggle("on", b.dataset.bg === bg);
      b.setAttribute("aria-pressed", b.dataset.bg === bg);
    });
    mineTile.pic.classList.toggle("plus", !custom);
    change.hidden = !custom;
  }

  function place() {
    const r = btn.getBoundingClientRect();
    panel.style.top = Math.round(r.bottom + 10) + "px";
    panel.style.right = Math.max(8, Math.round(innerWidth - r.right)) + "px";
  }
  function open(on) {
    panel.hidden = !on;
    btn.setAttribute("aria-expanded", on);
    if (on) {
      place();
      paint();
    }
  }
  btn.onclick = (e) => {
    e.stopPropagation();
    open(panel.hidden);
  };
  document.addEventListener("click", (e) => {
    if (!panel.hidden && !panel.contains(e.target)) open(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) {
      open(false);
      btn.focus();
    }
  });
  addEventListener("resize", () => !panel.hidden && place());
  paint();
})();
