const PRESETS = [
  ["Email", "[\\w.+-]+@[\\w-]+\\.[\\w.-]+", "ali@example.com, sara.m@site.org\nnot-an-email"],
  ["Link (URL)", "https?:\\/\\/[\\w.-]+(?:\\/[\\w\\-./?%&=#]*)?", "Visit https://example.com/page?x=1 or http://site.org today"],
  ["Egyptian mobile", "\\b01[0125]\\d{8}\\b", "01012345678\n01198765432\n0131234567"],
  ["Date YYYY-MM-DD", "\\b\\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\\d|3[01])\\b", "2026-12-18 and 2025-13-40"],
  ["IPv4 address", "\\b(?:(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\b", "192.168.1.1 and 999.1.1.1"],
  ["Hex color", "#(?:[0-9a-fA-F]{3}){1,2}\\b", "#fff #ff6a00 #12"],
  ["Arabic words", "[\\u0600-\\u06FF]+", "مرحبا Hello يا عالم"],
  ["Numbers", "-?\\d+(?:\\.\\d+)?", "Price 12.5 EGP, qty 3, temp -4"],
  ["Strong password", "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$", "Abcdef12\nweakpass"],
];
const FLAGS = [["g", "Global: find all matches"], ["i", "Ignore case"], ["m", "Multiline: ^ and $ match every line"], ["s", "Dot matches new lines too"], ["u", "Unicode"], ["y", "Sticky"], ["d", "Match indices"]];
const TOKENS = [["\\d", "\\d"], ["\\w", "\\w"], ["\\s", "\\s"], ["\\b", "\\b"], [".", "."], ["^", "^"], ["$", "$"], ["[ ]", "[]", 1], ["( )", "()", 1], ["{ }", "{}", 1], ["*", "*"], ["+", "+"], ["?", "?"], ["|", "|"]];
const flags = new Set(["g", "m"]);
let tabCount = 1, active = 0;
const tabs = [{ text: "", n: 1 }];

// ---------- Engine helpers ----------
function compile() {
  if (!$("pat").value) return null;
  try {
    return new RegExp($("pat").value, [...flags].join(""));
  } catch (e) {
    return e;
  }
}

function findAll(re, text) {
  const r = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
  const list = [];
  let m;
  while ((m = r.exec(text)) && list.length < 2000) {
    list.push(m);
    if (!re.global) break;
    if (m[0] === "") r.lastIndex++;
  }
  return list;
}

async function copyText(button, text, label) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "Copied";
  } catch (e) {
    button.textContent = "Select and copy";
  }
  setTimeout(() => (button.textContent = label), 1500);
}

// ---------- Explanation of every part of the pattern ----------
const ESC = { d: "any digit (0-9)", D: "any character that is not a digit", w: "a letter, digit or underscore", W: "any character that is not a letter, digit or underscore", s: "a whitespace character (space, tab, new line)", S: "any character that is not whitespace", b: "a word boundary", B: "a position that is not a word boundary", n: "a new line", r: "a carriage return", t: "a tab", f: "a form feed", v: "a vertical tab", 0: "the null character" };
function quantity(t) {
  const lazy = t.length > 1 && t.endsWith("?");
  const core = lazy ? t.slice(0, -1) : t;
  let d;
  if (core === "*") d = "zero or more times";
  else if (core === "+") d = "one or more times";
  else if (core === "?") d = "zero or one time (optional)";
  else {
    const [a, b] = core.slice(1, -1).split(",");
    d = b === undefined ? "exactly " + a + " times" : b === "" ? a + " or more times" : "between " + a + " and " + b + " times";
  }
  return d + (lazy ? ", as few as possible" : ", as many as possible");
}
function explain(p, f) {
  const RULES = [
    [/^\(\?<=/, "start of a positive lookbehind: what comes before must be"],
    [/^\(\?<!/, "start of a negative lookbehind: what comes before must not be"],
    [/^\(\?<([A-Za-z_$][\w$]*)>/, (t) => 'start of the named group "' + t.slice(3, -1) + '"'],
    [/^\(\?:/, "start of a non-capturing group"],
    [/^\(\?=/, "start of a positive lookahead: what comes next must be"],
    [/^\(\?!/, "start of a negative lookahead: what comes next must not be"],
    [/^\(/, "start of a capturing group"],
    [/^\)/, "end of the group"],
    [/^\[\^?(?:\\.|[^\]\\])*\]/, (t) => (t[1] === "^" ? "one character NOT in: " + t.slice(2, -1) : "one character from: " + t.slice(1, -1))],
    [/^\\(?:u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2})/, "a character written by its code"],
    [/^\\[pP]\{[^}]+\}/, "a Unicode property (needs the u flag)"],
    [/^\\k<[^>]+>/, "the same text as the named group"],
    [/^\\[1-9]\d*/, (t) => "the same text as group " + t.slice(1)],
    [/^\\./, (t) => ESC[t[1]] || 'the character "' + t[1] + '"'],
    [/^(?:\*|\+|\?|\{\d+(?:,\d*)?\})\??/, quantity, true],
    [/^\|/, "OR: the left side or the right side"],
    [/^\^/, f.includes("m") ? "the start of a line" : "the start of the text"],
    [/^\$/, f.includes("m") ? "the end of a line" : "the end of the text"],
    [/^\./, f.includes("s") ? "any character, including new lines" : "any character except a new line"],
  ];
  const out = [];
  let lit = "", i = 0;
  const flush = () => {
    if (lit) out.push([lit, 'the text "' + lit + '"']);
    lit = "";
  };
  while (i < p.length && out.length < 80) {
    const rest = p.slice(i);
    const rule = RULES.find((r) => r[0].test(rest));
    if (!rule) {
      lit += p[i++];
      continue;
    }
    const t = rest.match(rule[0])[0];
    if (rule[2] && lit.length > 1) {
      out.push([lit.slice(0, -1), 'the text "' + lit.slice(0, -1) + '"']);
      lit = lit.slice(-1);
    }
    flush();
    out.push([t, typeof rule[1] === "function" ? rule[1](t) : rule[1]]);
    i += t.length;
  }
  flush();
  return out;
}

// ---------- JavaScript code + its output ----------
function codeFor(re, text, method, repl) {
  const f = method === "matchAll" && !re.flags.includes("g") ? re.flags + "g" : re.flags;
  const made = new RegExp(re.source, f);
  const head = "const regex = /" + made.source + "/" + made.flags + ";\nconst text = " + JSON.stringify(text) + ";\n\n";
  const body = {
    test: "console.log(regex.test(text));",
    match: "const result = text.match(regex);\nconsole.log(result);",
    matchAll: "for (const m of text.matchAll(regex)) {\n  console.log(m[0], m.index, m.groups);\n}",
    replace: "const result = text.replace(regex, " + JSON.stringify(repl) + ");\nconsole.log(result);",
    split: "const parts = text.split(regex);\nconsole.log(parts);",
  };
  return head + body[method];
}
function outputFor(re, text, method, repl) {
  const f = method === "matchAll" && !re.flags.includes("g") ? re.flags + "g" : re.flags;
  const r = new RegExp(re.source, f);
  if (method === "test") return String(r.test(text));
  if (method === "match") return JSON.stringify(text.match(r), null, 2);
  if (method === "matchAll") return Array.from(text.matchAll(r), (m) => JSON.stringify(m[0]) + "  at index " + m.index).join("\n") || "No matches";
  if (method === "replace") return text.replace(r, repl);
  return JSON.stringify(text.split(r), null, 2);
}

// ---------- Rendering ----------
function paint(text, list) {
  const nodes = [];
  let pos = 0;
  list.forEach((m, i) => {
    if (!m[0] || m.index < pos) return;
    nodes.push(text.slice(pos, m.index), el("mark", m[0], "m" + (i % 2)));
    pos = m.index + m[0].length;
  });
  nodes.push(text.slice(pos) + "\u200b");
  $("hl").replaceChildren(...nodes);
}

function renderTabs(re) {
  const items = tabs.map((t, i) => {
    const wrap = el("div", "", "re-tabwrap" + (i === active ? " active" : ""));
    const b = el("button", "", "re-tab");
    b.type = "button";
    let icon = "○", cls = "";
    if (re && t.text) {
      const hit = findAll(re, t.text).length > 0;
      icon = hit ? "✓" : "✗";
      cls = hit ? " ok" : " no";
    }
    b.append(el("span", icon, "re-ico" + cls), document.createTextNode("Input " + t.n));
    b.onclick = () => {
      active = i;
      $("text").value = t.text;
      update();
    };
    wrap.append(b);
    if (tabs.length > 1) {
      const x = el("button", "×", "re-x");
      x.type = "button";
      x.setAttribute("aria-label", "Close Input " + t.n);
      x.onclick = () => {
        tabs.splice(i, 1);
        active = Math.min(active > i ? active - 1 : active, tabs.length - 1);
        $("text").value = tabs[active].text;
        update();
      };
      wrap.append(x);
    }
    return wrap;
  });
  const plus = el("button", "+", "re-plus");
  plus.type = "button";
  plus.setAttribute("aria-label", "Add a test string");
  plus.onclick = () => {
    tabs.push({ text: "", n: ++tabCount });
    active = tabs.length - 1;
    $("text").value = "";
    update();
  };
  $("tabs").replaceChildren(...items, plus);
}

function renderMatches(list, ok) {
  const box = $("matches");
  if (!ok) return box.replaceChildren(el("p", "Matches will appear here."));
  if (!list.length) return box.replaceChildren(el("p", "No match in this text."));
  const rows = list.slice(0, 50).map((m, i) => {
    const row = el("div", "", "re-match");
    row.append(el("b", "Match " + (i + 1) + "  ·  index " + m.index + "–" + (m.index + m[0].length)), el("code", m[0] === "" ? "(empty match)" : m[0]));
    m.slice(1).forEach((g, j) => row.append(el("small", "Group " + (j + 1) + ": " + (g === undefined ? "(no match)" : g))));
    if (m.groups) Object.entries(m.groups).forEach(([k, v]) => row.append(el("small", k + ": " + (v === undefined ? "(no match)" : v))));
    return row;
  });
  if (list.length > 50) rows.push(el("p", "Showing the first 50 of " + list.length + " matches."));
  box.replaceChildren(...rows);
}

function renderExplain(re) {
  const box = $("explain");
  if (!$("pat").value) return box.replaceChildren(el("li", "Type a pattern to see what each part does."));
  if (re instanceof Error) return box.replaceChildren(el("li", "Fix the error first, then each part is explained here."));
  box.replaceChildren(
    ...explain($("pat").value, [...flags].join("")).map(([token, text]) => {
      const li = el("li");
      li.append(el("code", token), el("span", text));
      return li;
    })
  );
}

function renderCode(re, text) {
  $("replBox").hidden = $("method").value !== "replace";
  if (!(re && !(re instanceof Error))) {
    $("code").textContent = "// Write a valid regular expression to get the code.";
    return ($("result").textContent = "");
  }
  const m = $("method").value, r = $("repl").value;
  $("code").textContent = codeFor(re, text, m, r);
  try {
    $("result").textContent = outputFor(re, text, m, r);
  } catch (e) {
    $("result").textContent = "Error: " + e.message;
  }
}

function update() {
  const re = compile();
  const text = tabs[active].text;
  const ok = re && !(re instanceof Error);
  const list = ok ? findAll(re, text) : [];
  paint(text, list);
  renderTabs(ok ? re : null);
  renderMatches(list, ok);
  renderExplain(re);
  renderCode(re, text);
  const v = $("verdict");
  if (!re) {
    v.className = "re-verdict";
    v.textContent = "Type a regular expression to start.";
  } else if (re instanceof Error) {
    v.className = "re-verdict bad";
    v.textContent = "✗ Not valid: " + re.message;
  } else {
    v.className = "re-verdict ok";
    v.textContent = "✓ Valid expression. " + (list.length ? list.length + (list.length === 1 ? " match" : " matches") + " in Input " + tabs[active].n + "." : text ? "No match in Input " + tabs[active].n + "." : "Add a test string to try it.");
  }
  $("flags").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", flags.has(b.textContent)));
}

// ---------- Setup ----------
FLAGS.forEach(([f, hint]) => {
  const b = el("button", f);
  b.type = "button";
  b.title = hint;
  b.onclick = () => {
    flags.has(f) ? flags.delete(f) : flags.add(f);
    update();
  };
  $("flags").append(b);
});
$("preset").append(new Option("Choose a ready pattern...", ""));
PRESETS.forEach(([name], i) => $("preset").append(new Option(name, i)));
$("preset").onchange = () => {
  const p = PRESETS[$("preset").value];
  if (!p) return;
  $("pat").value = p[1];
  tabs[active].text = $("text").value = p[2];
  update();
};
TOKENS.forEach(([label, ins, back]) => {
  const b = el("button", label, "re-tok");
  b.type = "button";
  b.title = "Insert " + ins;
  b.onclick = () => {
    const p = $("pat");
    p.setRangeText(ins, p.selectionStart, p.selectionEnd, "end");
    p.setSelectionRange(p.selectionStart - (back || 0), p.selectionStart - (back || 0));
    p.focus();
    update();
  };
  $("tokens").append(b);
});
$("pat").oninput = $("method").onchange = $("repl").oninput = update;
$("text").oninput = () => {
  tabs[active].text = $("text").value;
  update();
};
$("text").onscroll = () => {
  $("hl").scrollTop = $("text").scrollTop;
  $("hl").scrollLeft = $("text").scrollLeft;
};
async function loadFile(f) {
  if (!f) return;
  tabs[active].text = $("text").value = (await f.text()).slice(0, 200000);
  update();
}
$("text").ondragover = (e) => e.preventDefault();
$("text").ondrop = (e) => {
  e.preventDefault();
  loadFile(e.dataTransfer.files[0]);
};
$("browse").onclick = () => $("file").click();
$("file").onchange = (e) => loadFile(e.target.files[0]);
$("copyRe").onclick = () => copyText($("copyRe"), "/" + $("pat").value + "/" + [...flags].join(""), "Copy");
$("copyCode").onclick = () => copyText($("copyCode"), $("code").textContent, "Copy code");

// Start with an example so the page is never empty
$("pat").value = PRESETS[0][1];
tabs[0].text = $("text").value = PRESETS[0][2];
update();
