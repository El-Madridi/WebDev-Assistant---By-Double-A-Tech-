const variants = COMPONENTS.flatMap((c) => c.variants);

// Summary cards
[
  ["Components", COMPONENTS.length],
  ["Total styles", variants.length],
  ["Light styles", variants.filter((v) => v.mode === "light").length],
  ["Dark styles", variants.filter((v) => v.mode === "dark").length],
].forEach(([label, value]) => {
  const card = el("div", "", "stat");
  card.append(el("span", label), el("b", String(value)));
  $("stats").append(card);
});

// Bar chart by category
const counts = {};
COMPONENTS.forEach((c) => (counts[c.category] = (counts[c.category] || 0) + 1));
const max = Math.max(...Object.values(counts));
Object.entries(counts).forEach(([name, count]) => {
  const row = el("div", "", "row");
  const track = el("div");
  const bar = el("i");
  bar.style.width = (count / max) * 100 + "%";
  track.append(bar);
  row.append(el("span", name), track, el("span", String(count)));
  $("chart").append(row);
});

// Searchable table
function table() {
  const query = $("search").value.trim().toLowerCase();
  const rows = COMPONENTS.filter((c) => (c.name + " " + c.category).toLowerCase().includes(query)).map((c) => {
    const tr = el("tr");
    const link = el("a", c.name);
    link.href = "docs.html#" + c.id;
    const name = el("td");
    name.append(link);
    tr.append(name, el("td", c.category), el("td", String(c.variants.length)), el("td", c.variants.some((v) => v.js) ? "Yes" : "No"));
    return tr;
  });
  $("rows").replaceChildren(...rows);
}
$("search").oninput = table;
table();
