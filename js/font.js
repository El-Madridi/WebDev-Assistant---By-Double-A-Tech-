// Font page: browse Google Fonts, pick weights, copy the HTML / CSS / JavaScript.
// Data comes from js/fonts-data.js (FONT_DATA, FONT_FEATURED). No API key is needed.
(() => {
  const CATS = { s: "Sans Serif", f: "Serif", d: "Display", h: "Handwriting", m: "Monospace" };
  const FALLBACK = { s: "sans-serif", f: "serif", d: "sans-serif", h: "cursive", m: "monospace" };
  const LANGS = [
    ["latin", "Latin"], ["arabic", "Arabic"], ["cyrillic", "Cyrillic"], ["greek", "Greek"], ["hebrew", "Hebrew"],
    ["devanagari", "Devanagari"], ["bengali", "Bengali"], ["thai", "Thai"], ["vietnamese", "Vietnamese"],
    ["japanese", "Japanese"], ["korean", "Korean"], ["chinese-simplified", "Chinese (Simplified)"], ["chinese-traditional", "Chinese (Traditional)"],
  ];
  const SAMPLES = {
    latin: "The quick brown fox jumps over the lazy dog",
    arabic: "الخط العربي جميل وواضح ١٢٣٤٥",
    cyrillic: "Съешь ещё этих мягких французских булок",
    greek: "Ξεσκεπάζω την ψυχοφθόρα βδελυγμία",
    hebrew: "שלום עולם, זה טקסט לדוגמה",
    devanagari: "नमस्ते दुनिया",
    bengali: "আমি বাংলায় গান গাই",
    thai: "สวัสดีชาวโลก",
    vietnamese: "Tôi yêu tiếng Việt",
    japanese: "日本語のフォントを試す",
    korean: "한글 글꼴 미리보기",
    "chinese-simplified": "你好，世界",
    "chinese-traditional": "你好，世界",
  };
  const TITLE = { latin: "Make your site stand out", arabic: "اجعل موقعك مميزاً" };
  const BODY = {
    latin: "Good typography makes reading easy. Pick one font for headings and one for text, and keep the weights few.",
    arabic: "الخط الجيد يجعل القراءة أسهل. اختر خطاً للعناوين وخطاً للنص، وقلّل عدد الأوزان.",
  };
  const WEIGHT_NAMES = { 100: "Thin", 200: "ExtraLight", 300: "Light", 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold", 800: "ExtraBold", 900: "Black" };
  const PAGE = 30; // cards added each time
  const MAX_PICK = 6; // fonts per selection

  // ---- Data ----------------------------------------------------------------
  const FONTS = FONT_DATA.map(([name, cat, v, subs, date]) => {
    const variants = v.split(",");
    return {
      name, cat, variants, date,
      weights: [...new Set(variants.map((x) => parseInt(x, 10)))].sort((a, b) => a - b),
      italic: variants.some((x) => x.endsWith("i")),
      subs: subs.split(","),
      search: (name + " " + subs.replaceAll(",", " ")).toLowerCase(),
      slug: encodeURIComponent(name).replaceAll("%20", "+"),
    };
  });
  const byName = new Map(FONTS.map((f) => [f.name, f]));
  const rank = new Map(FONT_FEATURED.map((n, i) => [n, i]));

  const isItalic = (v) => v.endsWith("i");
  const cmp = (a, b) => isItalic(a) - isItalic(b) || parseInt(a, 10) - parseInt(b, 10); // regular first, then italic
  const closest400 = (list) => list.reduce((a, b) => (Math.abs(b - 400) < Math.abs(a - 400) ? b : a));
  const vlabel = (v) => parseInt(v, 10) + " " + (WEIGHT_NAMES[parseInt(v, 10)] || "") + (isItalic(v) ? " Italic" : "");
  const stack = (f) => "'" + f.name + "', " + FALLBACK[f.cat];

  // ---- State ---------------------------------------------------------------
  const grid = $("grid"), moreBtn = $("more"), dlg = $("dlg");
  let cat = "all", list = [], shown = 0, tab = "HTML";
  const sel = new Map(); // font name -> Set of picked variants
  const ready = new Map(); // font name -> Promise (preview stylesheet loaded)
  const linked = new Set(); // stylesheet URLs already added to the page

  try {
    JSON.parse(localStorage.getItem("fontSel") || "[]").slice(0, MAX_PICK).forEach(([n, v]) => {
      const f = byName.get(n);
      const ok = f && Array.isArray(v) ? v.filter((x) => f.variants.includes(x)) : [];
      if (ok.length) sel.set(n, new Set(ok));
    });
  } catch (e) {}

  // ---- Helpers -------------------------------------------------------------
  const custom = () => $("txt").value.trim();

  // Which language sample suits this font (Arabic-only fonts must not show English)
  function langOf(f) {
    const want = $("lang").value;
    if (want && f.subs.includes(want)) return want;
    if (f.subs.includes("latin")) return "latin";
    return f.subs.find((s) => SAMPLES[s]) || "latin";
  }
  const sampleFor = (f) => custom() || SAMPLES[langOf(f)];

  function langNames(f) {
    const names = LANGS.filter(([id]) => f.subs.includes(id)).map(([, label]) => label);
    return (names.length ? names : ["Latin"]).slice(0, 3).join(", ");
  }

  function addLink(url) {
    if (linked.has(url)) return null;
    linked.add(url);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    document.head.append(link);
    return link;
  }

  // One Google Fonts "family" parameter for the chosen variants
  function familyParam(f, variants) {
    const parts = variants.map((v) => ({ w: parseInt(v, 10), i: isItalic(v) ? 1 : 0 }));
    if (parts.some((p) => p.i)) return "family=" + f.slug + ":ital,wght@" + parts.map((p) => p.i + "," + p.w).join(";");
    const ws = parts.map((p) => p.w);
    return "family=" + f.slug + (ws.length === 1 && ws[0] === 400 ? "" : ":wght@" + ws.join(";"));
  }

  function previewWeight(f) {
    const regular = f.variants.filter((v) => !isItalic(v)).map((v) => parseInt(v, 10));
    return regular.length ? closest400(regular) : null;
  }

  // Load the preview font for a card only when it comes near the screen
  function loadPreview(f, sample) {
    if (!ready.has(f.name)) {
      const w = previewWeight(f);
      const link = addLink("https://fonts.googleapis.com/css2?family=" + f.slug + (w ? ":wght@" + w : "") + "&display=swap");
      ready.set(f.name, new Promise((done) => {
        if (!link) return done();
        link.onload = link.onerror = () => done();
      }));
    }
    const timeout = new Promise((done) => setTimeout(done, 6000));
    Promise.race([
      ready.get(f.name).then(() => document.fonts.load((previewWeight(f) || 400) + " 1em " + stack(f), sample.textContent)),
      timeout,
    ]).catch(() => {}).finally(() => sample.classList.remove("wait"));
  }

  const lazy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      lazy.unobserve(entry.target);
      loadPreview(byName.get(entry.target.dataset.name), entry.target.querySelector(".font-sample"));
    });
  }, { rootMargin: "300px" });

  // ---- Cards ---------------------------------------------------------------
  function paint(box, f) {
    const on = sel.has(f.name);
    const btn = box.querySelector("button");
    box.classList.toggle("picked", on);
    btn.textContent = on ? "Selected \u2713" : "Select";
    btn.className = "r-btn" + (on ? "" : " r-btn-outline");
    btn.setAttribute("aria-pressed", on);
  }

  function card(f) {
    const box = el("article", "", "font-card");
    box.dataset.name = f.name;
    const head = el("div", "", "font-head");
    head.append(el("h3", f.name), el("span", CATS[f.cat], "r-badge font-cat"));
    const sample = el("div", sampleFor(f), "font-sample wait");
    sample.dir = "auto";
    sample.style.fontFamily = stack(f);
    sample.style.fontWeight = previewWeight(f) || 400;
    const n = f.weights.length;
    const meta = el("small", n + (n > 1 ? " weights" : " weight") + (f.italic ? " + italic" : "") + " \u00b7 " + langNames(f), "font-meta");
    const btn = el("button");
    btn.type = "button";
    btn.onclick = () => toggle(f);
    box.append(head, sample, meta, btn);
    paint(box, f);
    return box;
  }

  function more() {
    const next = list.slice(shown, shown + PAGE);
    next.forEach((f) => {
      const box = card(f);
      grid.append(box);
      lazy.observe(box);
    });
    shown += next.length;
    moreBtn.parentNode.hidden = shown >= list.length;
    // Look again: if the button is still on screen, load the next batch
    watchMore.unobserve(moreBtn);
    watchMore.observe(moreBtn);
  }
  const watchMore = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting) && shown < list.length) more();
  }, { rootMargin: "600px" });

  function render() {
    const words = $("q").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const lang = $("lang").value;
    const az = (a, b) => a.name.localeCompare(b.name);
    list = FONTS.filter((f) => (cat === "all" || f.cat === cat) && (!lang || f.subs.includes(lang)) && words.every((w) => f.search.includes(w)));
    const how = $("sort").value;
    if (how === "name") list.sort(az);
    else if (how === "new") list.sort((a, b) => b.date.localeCompare(a.date) || az(a, b));
    else if (how === "styles") list.sort((a, b) => b.variants.length - a.variants.length || az(a, b));
    else list.sort((a, b) => (rank.get(a.name) ?? 9999) - (rank.get(b.name) ?? 9999) || az(a, b));

    grid.replaceChildren();
    shown = 0;
    $("count").textContent = list.length
      ? list.length + " of " + FONTS.length + " fonts"
      : "No fonts found. Try another word, or press Reset.";
    more();
  }

  // Change only the preview text (fast, keeps the cards)
  function refreshText() {
    grid.querySelectorAll(".font-card").forEach((box) => {
      box.querySelector(".font-sample").textContent = sampleFor(byName.get(box.dataset.name));
    });
    if (dlg.open) renderPair();
  }

  // ---- Selection -----------------------------------------------------------
  function defaults(f) {
    const regular = f.variants.filter((v) => !isItalic(v));
    const pick = ["400", "700"].filter((v) => regular.includes(v));
    if (pick.length) return pick;
    const w = previewWeight(f);
    return [w ? String(w) : f.variants[0]];
  }

  let noteTimer;
  function note(text) {
    $("pickmsg").textContent = text;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => ($("pickmsg").textContent = ""), 3000);
  }

  function save() {
    try {
      localStorage.setItem("fontSel", JSON.stringify([...sel].map(([n, s]) => [n, [...s]])));
    } catch (e) {}
  }

  function toggle(f) {
    if (sel.has(f.name)) sel.delete(f.name);
    else if (sel.size >= MAX_PICK) return note("You can pick up to " + MAX_PICK + " fonts. Remove one first.");
    else sel.set(f.name, new Set(defaults(f)));
    commit();
  }

  function commit() {
    save();
    grid.querySelectorAll(".font-card").forEach((box) => paint(box, byName.get(box.dataset.name)));
    $("pickn").textContent = sel.size + (sel.size === 1 ? " font selected" : " fonts selected");
    $("pickbar").hidden = !sel.size;
    if (!dlg.open) return;
    if (sel.size) build();
    else dlg.close();
  }

  // ---- Code window ---------------------------------------------------------
  function items() {
    return [...sel].map(([n, s]) => ({ f: byName.get(n), v: [...s].sort(cmp) }));
  }

  function makeCode() {
    const list = items();
    const url = "https://fonts.googleapis.com/css2?" + list.map((x) => familyParam(x.f, x.v)).join("&") + "&display=swap";
    const role = (i) => (i === 0 ? "main" : i === 1 ? "heading" : String(i + 1));

    const html = [
      '<link rel="preconnect" href="https://fonts.googleapis.com">',
      '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
      '<link href="' + url + '" rel="stylesheet">',
    ].join("\n");

    let css = ":root {\n" + list.map((x, i) => "  --font-" + role(i) + ": " + stack(x.f) + ";").join("\n") + "\n}\n\n";
    css += "body {\n  font-family: var(--font-main);\n}\n";
    if (list.length > 1) css += "\nh1,\nh2,\nh3 {\n  font-family: var(--font-heading);\n}\n";
    css += "\n/* Weights you picked (use them with font-weight / font-style) */\n";
    css += list.map((x) => "/* " + x.f.name + ": " + x.v.map(vlabel).join(", ") + " */").join("\n") + "\n";

    const first = list[0];
    const firstV = first.v[0];
    let js = "// Load the fonts from Google Fonts and apply them to the page\n";
    js += "const FONT_URL = " + JSON.stringify(url) + ";\n\n";
    js += 'if (!document.querySelector(\'link[href="\' + FONT_URL + \'"]\')) {\n';
    js += '  const link = document.createElement("link");\n  link.rel = "stylesheet";\n  link.href = FONT_URL;\n  document.head.appendChild(link);\n}\n\n';
    js += "document.body.style.fontFamily = " + JSON.stringify(stack(first.f)) + ";\n";
    if (list.length > 1) {
      js += 'document.querySelectorAll("h1, h2, h3").forEach((h) => {\n  h.style.fontFamily = ' + JSON.stringify(stack(list[1].f)) + ";\n});\n";
    }
    list.slice(2).forEach((x) => {
      js += "// Extra font: document.querySelector(\".your-class\").style.fontFamily = " + JSON.stringify(stack(x.f)) + ";\n";
    });
    js += "\n// Optional: run code when the font is ready\n";
    js += "document.fonts.load(" + JSON.stringify(parseInt(firstV, 10) + " 1em " + stack(first.f)) + ").then(() => console.log(" + JSON.stringify(first.f.name + " is ready") + "));\n";

    return { url, HTML: html, CSS: css, JavaScript: js, "@import": '@import url("' + url + '");' };
  }

  const HINTS = {
    HTML: "Paste inside <head>, before your own CSS file.",
    CSS: "Paste into your CSS file. It needs the HTML link or the @import.",
    JavaScript: "Paste into your script file. It adds the link and applies the fonts.",
    "@import": "Put this on the very first line of your CSS file.",
  };

  function renderPair() {
    const list = items();
    if (!list.length) return;
    const main = list[0], head = list[1] || list[0];
    const style = (x, big) => {
      const regular = x.v.filter((v) => !isItalic(v)).map((v) => parseInt(v, 10));
      const all = regular.length ? regular : x.v.map((v) => parseInt(v, 10));
      return { w: big ? Math.max(...all) : closest400(all), italic: !regular.length };
    };
    const h = el("h3", custom() || TITLE[langOf(head.f)] || SAMPLES[langOf(head.f)]);
    const p = el("p", custom() || BODY[langOf(main.f)] || SAMPLES[langOf(main.f)]);
    [[h, head, true], [p, main, false]].forEach(([node, x, big]) => {
      const s = style(x, big);
      node.dir = "auto";
      node.style.fontFamily = stack(x.f);
      node.style.fontWeight = s.w;
      node.style.fontStyle = s.italic ? "italic" : "normal";
    });
    $("pair").replaceChildren(h, p);
  }

  function renderOut() {
    if (!sel.size) return;
    const code = makeCode();
    addLink(code.url); // so the preview below uses the exact link you will copy
    $("src").textContent = code[tab];
    $("hint").textContent = HINTS[tab];
    renderPair();
  }

  function build() {
    const rows = $("rows");
    rows.replaceChildren();
    sel.forEach((set, name) => {
      const f = byName.get(name);
      const row = el("div", "", "pick-row");
      const top = el("div", "", "pick-top");
      const title = el("strong", f.name, "pick-name");
      title.style.fontFamily = stack(f);
      const remove = el("button", "Remove", "r-btn r-btn-outline");
      remove.type = "button";
      remove.onclick = () => {
        sel.delete(name);
        commit();
      };
      top.append(title, el("span", CATS[f.cat], "r-badge font-cat"), remove);

      const chips = el("div", "", "chips");
      f.variants.slice().sort(cmp).forEach((v) => {
        const label = el("label", "", "vchip" + (set.has(v) ? " on" : ""));
        const box = document.createElement("input");
        box.type = "checkbox";
        box.checked = set.has(v);
        box.onchange = () => {
          if (box.checked) set.add(v);
          else if (set.size > 1) set.delete(v);
          else box.checked = true; // keep at least one style
          label.classList.toggle("on", box.checked);
          save();
          renderOut();
        };
        label.append(box, document.createTextNode(vlabel(v)));
        chips.append(label);
      });
      row.append(top, chips);
      rows.append(row);
    });
    renderOut();
  }

  ["HTML", "CSS", "JavaScript", "@import"].forEach((name) => {
    const b = el("button", name, name === tab ? "active" : "");
    b.type = "button";
    b.onclick = () => {
      tab = name;
      $("tabs").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
      renderOut();
    };
    $("tabs").append(b);
  });

  $("copy").onclick = async () => {
    const text = $("src").textContent, btn = $("copy");
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "Copied \u2713";
    } catch (e) {
      // Old browsers or file:// pages: select the text so Ctrl+C works
      const range = document.createRange();
      range.selectNodeContents($("src"));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      btn.textContent = "Press Ctrl+C";
    }
    setTimeout(() => (btn.textContent = "Copy code"), 1500);
  };

  $("open").onclick = () => {
    if (!sel.size) return;
    build();
    dlg.showModal();
  };
  $("dlgClose").onclick = () => dlg.close();
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
  $("clear").onclick = () => {
    sel.clear();
    commit();
  };

  // ---- Filters -------------------------------------------------------------
  $("total").textContent = FONTS.length.toLocaleString("en-US");

  const any = el("option", "Any language");
  any.value = "";
  $("lang").append(any);
  LANGS.forEach(([id, label]) => {
    const n = FONTS.filter((f) => f.subs.includes(id)).length;
    if (!n) return;
    const o = el("option", label + " (" + n + ")");
    o.value = id;
    $("lang").append(o);
  });

  [["all", "All"], ...Object.entries(CATS)].forEach(([id, label]) => {
    const b = el("button", label, id === cat ? "active" : "");
    b.type = "button";
    b.onclick = () => {
      cat = id;
      $("cats").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
      render();
    };
    $("cats").append(b);
  });

  const later = (fn, ms) => {
    let t;
    return () => {
      clearTimeout(t);
      t = setTimeout(fn, ms);
    };
  };
  $("q").oninput = later(render, 150);
  $("lang").onchange = () => {
    render();
  };
  $("sort").onchange = render;
  $("txt").oninput = later(refreshText, 150);
  $("size").oninput = () => {
    grid.style.setProperty("--fs", $("size").value + "px");
    $("sizeout").textContent = $("size").value + "px";
  };
  $("reset").onclick = () => {
    $("q").value = $("txt").value = "";
    $("lang").value = "";
    $("sort").value = "featured";
    $("size").value = 34;
    $("size").oninput();
    cat = "all";
    $("cats").querySelectorAll("button").forEach((x, i) => x.classList.toggle("active", i === 0));
    render();
  };
  moreBtn.onclick = more;

  $("size").oninput();
  commit();
  render();
})();
