const SIZES = [16, 24, 32, 48, 64, 128, 256];
let img = null, name = "icon", url = "", run = 0;
const say = (t) => ($("status").textContent = t);

// Size checkboxes
SIZES.forEach((s) => {
  const label = el("label", "", "chip");
  const box = el("input");
  box.type = "checkbox";
  box.value = s;
  box.checked = [16, 32, 48, 256].includes(s);
  box.onchange = convert;
  label.append(box, document.createTextNode(s + "×" + s));
  $("sizes").append(label);
});

// Load any image the browser can read
function load(file) {
  if (!file || !file.type.startsWith("image/")) return say("Please choose an image file (PNG, JPG, GIF, WEBP, BMP, SVG).");
  const src = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    URL.revokeObjectURL(src);
    img = image;
    name = file.name.replace(/\.[^.]+$/, "") || "icon";
    $("fromExt").textContent = (file.name.split(".").pop() || "IMG").toUpperCase().slice(0, 4);
    $("drop").hidden = true;
    $("result").hidden = false;
    say("");
    convert();
  };
  image.onerror = () => say("Your browser cannot read this image format.");
  image.src = src;
}

// Draw the image on a square canvas
function draw(size) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const x = c.getContext("2d");
  if ($("bg").value === "solid") {
    x.fillStyle = $("color").value;
    x.fillRect(0, 0, size, size);
  }
  const w = img.naturalWidth || 256, h = img.naturalHeight || 256, fit = $("fit").value;
  let dw = size, dh = size;
  if (fit !== "stretch") {
    const k = (fit === "cover" ? Math.max : Math.min)(size / w, size / h);
    dw = w * k;
    dh = h * k;
  }
  x.imageSmoothingQuality = "high";
  x.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh);
  return c;
}
const toPng = (c) => new Promise((ok) => c.toBlob(ok, "image/png"));

// Build the .ico file: header + directory + one PNG per size
async function convert() {
  if (!img) return;
  $("colorBox").hidden = $("bg").value !== "solid";
  const sizes = [...$("sizes").querySelectorAll("input:checked")].map((i) => +i.value);
  $("download").hidden = !sizes.length;
  $("tiles").replaceChildren();
  if (!sizes.length) return say("Select at least one size.");
  const id = ++run;
  const parts = [];
  for (const s of sizes) {
    const canvas = draw(s);
    parts.push({ s, canvas, data: new Uint8Array(await (await toPng(canvas)).arrayBuffer()) });
  }
  if (id !== run) return;

  let offset = 6 + 16 * parts.length;
  const out = new Uint8Array(offset + parts.reduce((n, p) => n + p.data.length, 0));
  const view = new DataView(out.buffer);
  view.setUint16(2, 1, true);
  view.setUint16(4, parts.length, true);
  parts.forEach((p, i) => {
    const o = 6 + 16 * i;
    out[o] = out[o + 1] = p.s >= 256 ? 0 : p.s;
    view.setUint16(o + 4, 1, true);
    view.setUint16(o + 6, 32, true);
    view.setUint32(o + 8, p.data.length, true);
    view.setUint32(o + 12, offset, true);
    out.set(p.data, offset);
    offset += p.data.length;
  });

  if (url) URL.revokeObjectURL(url);
  url = URL.createObjectURL(new Blob([out], { type: "image/x-icon" }));
  $("download").href = url;
  $("download").download = name + ".ico";
  $("tiles").replaceChildren(
    ...parts.map((p) => {
      const tile = el("figure", "", "tile");
      p.canvas.style.width = p.canvas.style.height = Math.min(Math.max(p.s, 32), 96) + "px";
      tile.append(p.canvas, el("figcaption", p.s + "×" + p.s));
      return tile;
    })
  );
  say(name + ".ico · " + parts.length + " sizes · " + (out.length / 1024).toFixed(1) + " KB");
}

// Events: button, drag and drop, paste
$("pick").onclick = () => $("file").click();
$("file").onchange = (e) => load(e.target.files[0]);
$("again").onclick = () => {
  $("file").value = "";
  $("result").hidden = true;
  $("drop").hidden = false;
  say("");
};
["fit", "bg", "color"].forEach((id) => ($(id).oninput = convert));
["dragenter", "dragover"].forEach((t) =>
  $("drop").addEventListener(t, (e) => {
    e.preventDefault();
    $("drop").classList.add("over");
  })
);
["dragleave", "drop"].forEach((t) => $("drop").addEventListener(t, () => $("drop").classList.remove("over")));
$("drop").addEventListener("drop", (e) => {
  e.preventDefault();
  load(e.dataTransfer.files[0]);
});
addEventListener("paste", (e) => {
  const item = [...(e.clipboardData?.files || [])].find((f) => f.type.startsWith("image/"));
  if (item) load(item);
});
