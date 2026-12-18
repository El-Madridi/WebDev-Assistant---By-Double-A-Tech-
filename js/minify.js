const TABS = {
  html: { label: "HTML", fn: minHTML, ext: "html", mime: "text/html" },
  css: { label: "CSS", fn: minCSS, ext: "css", mime: "text/css" },
  js: { label: "JavaScript", fn: minJS, ext: "js", mime: "text/javascript" },
  json: { label: "JSON", fn: minJSON, ext: "json", mime: "application/json" },
  svg: { label: "SVG", fn: minHTML, ext: "svg", mime: "image/svg+xml" },
};
let tab = "html";
const saved = {};
const size = (text) => new Blob([text]).size;
const say = (t) => ($("status").textContent = t);

Object.entries(TABS).forEach(([key, t]) => {
  const b = el("button", t.label + " Minifier", key === tab ? "active" : "");
  b.dataset.tab = key;
  b.type = "button";
  $("tabs").append(b);
});

function ready() {
  $("download").disabled = $("copy").disabled = !$("out").value;
}

function show(next) {
  saved[tab] = { raw: $("raw").value, out: $("out").value, msg: $("status").textContent };
  tab = next;
  const s = saved[tab] || { raw: "", out: "", msg: "" };
  $("raw").value = s.raw;
  $("out").value = s.out;
  $("raw").placeholder = "Raw " + TABS[tab].label + " code";
  $("out").placeholder = "Minified " + TABS[tab].label + " code";
  $("tabs").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  say(s.msg);
  ready();
}
$("tabs").onclick = (e) => {
  const b = e.target.closest("button");
  if (b && b.dataset.tab !== tab) show(b.dataset.tab);
};

function run() {
  const text = $("raw").value;
  if (!text.trim()) return say("Paste some " + TABS[tab].label + " code first.");
  try {
    const result = TABS[tab].fn(text);
    $("out").value = result;
    const a = size(text), b = size(result);
    say(a.toLocaleString() + " B → " + b.toLocaleString() + " B · saved " + Math.max(0, Math.round((1 - b / a) * 100)) + "%");
  } catch (err) {
    $("out").value = "";
    say("Could not minify: " + err.message);
  }
  ready();
}
$("minify").onclick = run;
$("raw").onkeydown = (e) => {
  if (e.ctrlKey && e.key === "Enter") run();
};

$("reset").onclick = () => {
  $("raw").value = $("out").value = "";
  say("");
  ready();
};

$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("out").value);
  } catch (e) {
    $("out").select();
    document.execCommand("copy");
  }
  $("copy").textContent = "Copied";
  setTimeout(() => ($("copy").textContent = "Copy"), 1500);
};

$("download").onclick = () => {
  const a = el("a");
  a.href = URL.createObjectURL(new Blob([$("out").value], { type: TABS[tab].mime }));
  a.download = "min." + TABS[tab].ext;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
show(tab);
