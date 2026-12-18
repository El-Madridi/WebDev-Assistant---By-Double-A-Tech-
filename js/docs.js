// Put your GitHub link here, for example:
// https://raw.githubusercontent.com/USER/REPO/main/components.json
const API_URL = "";

// Get the code from the API; use the local copy if there is no link or it fails
async function loadComponents() {
  if (!API_URL) return render(COMPONENTS);
  let list = COMPONENTS;
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const remote = await res.json();
    if (!remote[0]?.variants) throw new Error("old file format");
    list = remote;
  } catch (err) {
    console.warn("API failed, using local code:", err.message);
  }
  render(list);
}

async function copy(button, text) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "Copied";
  } catch (e) {
    button.textContent = "Select and copy";
  }
  setTimeout(() => (button.textContent = "Copy"), 1500);
}

let mode = "";

// One card: isolated preview + separate HTML, CSS and JS tabs
function card(v) {
  const box = el("article", "", "variant");
  box.dataset.mode = v.mode;
  const title = el("h3");
  title.append(el("span", v.style), el("small", v.mode));

  const frame = el("iframe");
  frame.title = v.style + " preview";
  frame.sandbox = "allow-scripts allow-forms allow-modals";
  const end = "<" + "/script>";
  // The preview reports its height so nothing is cut off on small screens
  const report = '<script>new ResizeObserver(() => parent.postMessage({ height: document.body.scrollHeight }, "*")).observe(document.body);' + end;
  frame.loading = "lazy";
  frame.srcdoc = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}body>div{min-height:240px}' + v.css + "</style>" + v.html + (v.js ? "<script>" + v.js + end : "") + report;

  const tabs = el("div", "", "tabs");
  const code = el("code");
  const pre = el("pre");
  pre.append(code);
  let current = v.html;
  [["HTML", v.html], ["CSS", v.css], ["JS", v.js]].forEach(([label, text]) => {
    if (!text) return;
    const tab = el("button", label, label === "HTML" ? "active" : "");
    tab.onclick = () => {
      tabs.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === tab));
      code.textContent = current = text;
    };
    tabs.append(tab);
  });
  code.textContent = current;
  const button = el("button", "Copy", "copy");
  button.onclick = () => copy(button, current);
  tabs.append(button);

  box.append(title, frame, tabs, pre);
  return box;
}

function filterMode() {
  document.querySelectorAll(".variant").forEach((v) => (v.hidden = mode && v.dataset.mode !== mode));
}

function toggleSide(force) {
  const open = $("sidePanel").classList.toggle("open", force);
  $("sideToggle").setAttribute("aria-expanded", open);
}

function render(list) {
  function open() {
    const item = list.find((c) => "#" + c.id === location.hash) || list[0];
    $("name").textContent = item.name;
    $("desc").textContent = item.description;
    $("variants").replaceChildren(...item.variants.map(card));
    $("menu").querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.hash === "#" + item.id));
    filterMode();
    window.scrollTo(0, 0);
  }

  function menu() {
    const query = $("search").value.trim().toLowerCase();
    const found = list.filter((c) => (c.name + " " + c.category).toLowerCase().includes(query));
    $("menu").replaceChildren();
    [...new Set(found.map((c) => c.category))].forEach((category) => {
      const heading = el("h4", category);
      heading.append(el("span", String(found.filter((c) => c.category === category).length)));
      $("menu").append(heading);
      found.filter((c) => c.category === category).forEach((c) => {
        const link = el("a", c.name, "#" + c.id === (location.hash || "#" + list[0].id) ? "active" : "");
        link.href = "#" + c.id;
        $("menu").append(link);
      });
    });
    if (!found.length) $("menu").append(el("p", "No components found."));
  }

  $("modes").querySelectorAll("button").forEach((b) => {
    b.onclick = () => {
      mode = b.dataset.mode;
      $("modes").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
      filterMode();
    };
  });
  $("total").textContent = list.length;
  $("sideToggle").onclick = () => toggleSide();
  // On phones, close the menu after choosing a component
  $("menu").onclick = (e) => {
    if (e.target.closest("a")) toggleSide(false);
  };
  $("search").oninput = menu;
  window.onhashchange = open;
  menu();
  open();
}

loadComponents();

addEventListener("message", (e) => {
  const frame = [...document.querySelectorAll(".variant iframe")].find((f) => f.contentWindow === e.source);
  const height = Number(e.data && e.data.height);
  if (frame && height) frame.style.height = Math.min(Math.max(height, 240), 600) + "px";
});
