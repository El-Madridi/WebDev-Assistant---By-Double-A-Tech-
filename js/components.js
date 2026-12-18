// Local copy of components.json
const COMPONENTS = [
 {
  "id": "buttons",
  "name": "Buttons",
  "category": "Basics",
  "description": "Primary, outline and loading states.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-buttons\">\n  <button class=\"btn\">Save</button>\n  <button class=\"btn outline\">Cancel</button>\n  <button class=\"btn loading\">Click me</button>\n</div>",
    "css": ".clean-buttons{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-buttons *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-buttons .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-buttons .btn:hover{filter:brightness(1.12)}\n.clean-buttons .btn.outline{background:transparent;color:var(--brand)}",
    "js": "document.querySelectorAll(\".clean-buttons\").forEach((R) => {\n  const b = R.querySelector(\".loading\");\n  b.onclick = () => {\n    b.textContent = \"Loading...\";\n    setTimeout(() => (b.textContent = \"Click me\"), 1200);\n  };\n});"
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-buttons\">\n  <button class=\"btn\">Save</button>\n  <button class=\"btn outline\">Cancel</button>\n  <button class=\"btn loading\">Click me</button>\n</div>",
    "css": ".soft-buttons{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-buttons *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-buttons .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-buttons .btn:hover{filter:brightness(1.12)}\n.soft-buttons .btn.outline{background:transparent;color:var(--brand)}\n.soft-buttons .btn{border-radius:99px}",
    "js": "document.querySelectorAll(\".soft-buttons\").forEach((R) => {\n  const b = R.querySelector(\".loading\");\n  b.onclick = () => {\n    b.textContent = \"Loading...\";\n    setTimeout(() => (b.textContent = \"Click me\"), 1200);\n  };\n});"
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-buttons\">\n  <button class=\"btn\">Save</button>\n  <button class=\"btn outline\">Cancel</button>\n  <button class=\"btn loading\">Click me</button>\n</div>",
    "css": ".sharp-buttons{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-buttons *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-buttons .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-buttons .btn:hover{filter:brightness(1.12)}\n.sharp-buttons .btn.outline{background:transparent;color:var(--brand)}\n.sharp-buttons .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}",
    "js": "document.querySelectorAll(\".sharp-buttons\").forEach((R) => {\n  const b = R.querySelector(\".loading\");\n  b.onclick = () => {\n    b.textContent = \"Loading...\";\n    setTimeout(() => (b.textContent = \"Click me\"), 1200);\n  };\n});"
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-buttons\">\n  <button class=\"btn\">Save</button>\n  <button class=\"btn outline\">Cancel</button>\n  <button class=\"btn loading\">Click me</button>\n</div>",
    "css": ".midnight-buttons{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-buttons *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-buttons .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-buttons .btn:hover{filter:brightness(1.12)}\n.midnight-buttons .btn.outline{background:transparent;color:var(--brand)}",
    "js": "document.querySelectorAll(\".midnight-buttons\").forEach((R) => {\n  const b = R.querySelector(\".loading\");\n  b.onclick = () => {\n    b.textContent = \"Loading...\";\n    setTimeout(() => (b.textContent = \"Click me\"), 1200);\n  };\n});"
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-buttons\">\n  <button class=\"btn\">Save</button>\n  <button class=\"btn outline\">Cancel</button>\n  <button class=\"btn loading\">Click me</button>\n</div>",
    "css": ".neon-buttons{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-buttons *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-buttons .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-buttons .btn:hover{filter:brightness(1.12)}\n.neon-buttons .btn.outline{background:transparent;color:var(--brand)}\n.neon-buttons .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}",
    "js": "document.querySelectorAll(\".neon-buttons\").forEach((R) => {\n  const b = R.querySelector(\".loading\");\n  b.onclick = () => {\n    b.textContent = \"Loading...\";\n    setTimeout(() => (b.textContent = \"Click me\"), 1200);\n  };\n});"
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-buttons\">\n  <button class=\"btn\">Save</button>\n  <button class=\"btn outline\">Cancel</button>\n  <button class=\"btn loading\">Click me</button>\n</div>",
    "css": ".aurora-buttons{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-buttons *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-buttons .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-buttons .btn:hover{filter:brightness(1.12)}\n.aurora-buttons .btn.outline{background:transparent;color:var(--brand)}\n.aurora-buttons .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}",
    "js": "document.querySelectorAll(\".aurora-buttons\").forEach((R) => {\n  const b = R.querySelector(\".loading\");\n  b.onclick = () => {\n    b.textContent = \"Loading...\";\n    setTimeout(() => (b.textContent = \"Click me\"), 1200);\n  };\n});"
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-buttons-v2\">\n  <button class=\"btn\">Save</button>\n  <button class=\"btn outline\">Cancel</button>\n  <button class=\"btn loading\">Click me</button>\n</div>",
    "css": ".clean-buttons-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-buttons-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-buttons-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-buttons-v2 .btn:hover{filter:brightness(1.12)}\n.clean-buttons-v2 .btn.outline{background:transparent;color:var(--brand)}\n.clean-buttons-v2 .btn{border-width:0 0 5px;border-color:#0005;min-width:7rem}\n.clean-buttons-v2 .btn:active{transform:translateY(3px);border-bottom-width:2px}\n.clean-buttons-v2 .btn.outline{border:2px dashed var(--brand)}",
    "js": "document.querySelectorAll(\".clean-buttons-v2\").forEach((R) => {\n  const b = R.querySelector(\".loading\");\n  b.onclick = () => {\n    b.textContent = \"Loading...\";\n    setTimeout(() => (b.textContent = \"Click me\"), 1200);\n  };\n});"
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-buttons-v2\">\n  <button class=\"btn\">Save</button>\n  <button class=\"btn outline\">Cancel</button>\n  <button class=\"btn loading\">Click me</button>\n</div>",
    "css": ".soft-buttons-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-buttons-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-buttons-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-buttons-v2 .btn:hover{filter:brightness(1.12)}\n.soft-buttons-v2 .btn.outline{background:transparent;color:var(--brand)}\n.soft-buttons-v2 .btn{border-radius:99px}\n.soft-buttons-v2 .btn{border-width:0 0 5px;border-color:#0005;min-width:7rem}\n.soft-buttons-v2 .btn:active{transform:translateY(3px);border-bottom-width:2px}\n.soft-buttons-v2 .btn.outline{border:2px dashed var(--brand)}",
    "js": "document.querySelectorAll(\".soft-buttons-v2\").forEach((R) => {\n  const b = R.querySelector(\".loading\");\n  b.onclick = () => {\n    b.textContent = \"Loading...\";\n    setTimeout(() => (b.textContent = \"Click me\"), 1200);\n  };\n});"
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-buttons-v2\">\n  <button class=\"btn\">Save</button>\n  <button class=\"btn outline\">Cancel</button>\n  <button class=\"btn loading\">Click me</button>\n</div>",
    "css": ".sharp-buttons-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-buttons-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-buttons-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-buttons-v2 .btn:hover{filter:brightness(1.12)}\n.sharp-buttons-v2 .btn.outline{background:transparent;color:var(--brand)}\n.sharp-buttons-v2 .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}\n.sharp-buttons-v2 .btn{border-width:0 0 5px;border-color:#0005;min-width:7rem}\n.sharp-buttons-v2 .btn:active{transform:translateY(3px);border-bottom-width:2px}\n.sharp-buttons-v2 .btn.outline{border:2px dashed var(--brand)}",
    "js": "document.querySelectorAll(\".sharp-buttons-v2\").forEach((R) => {\n  const b = R.querySelector(\".loading\");\n  b.onclick = () => {\n    b.textContent = \"Loading...\";\n    setTimeout(() => (b.textContent = \"Click me\"), 1200);\n  };\n});"
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-buttons-v2\">\n  <button class=\"btn\">Save</button>\n  <button class=\"btn outline\">Cancel</button>\n  <button class=\"btn loading\">Click me</button>\n</div>",
    "css": ".midnight-buttons-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-buttons-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-buttons-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-buttons-v2 .btn:hover{filter:brightness(1.12)}\n.midnight-buttons-v2 .btn.outline{background:transparent;color:var(--brand)}\n.midnight-buttons-v2 .btn{border-width:0 0 5px;border-color:#0005;min-width:7rem}\n.midnight-buttons-v2 .btn:active{transform:translateY(3px);border-bottom-width:2px}\n.midnight-buttons-v2 .btn.outline{border:2px dashed var(--brand)}",
    "js": "document.querySelectorAll(\".midnight-buttons-v2\").forEach((R) => {\n  const b = R.querySelector(\".loading\");\n  b.onclick = () => {\n    b.textContent = \"Loading...\";\n    setTimeout(() => (b.textContent = \"Click me\"), 1200);\n  };\n});"
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-buttons-v2\">\n  <button class=\"btn\">Save</button>\n  <button class=\"btn outline\">Cancel</button>\n  <button class=\"btn loading\">Click me</button>\n</div>",
    "css": ".neon-buttons-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-buttons-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-buttons-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-buttons-v2 .btn:hover{filter:brightness(1.12)}\n.neon-buttons-v2 .btn.outline{background:transparent;color:var(--brand)}\n.neon-buttons-v2 .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}\n.neon-buttons-v2 .btn{border-width:0 0 5px;border-color:#0005;min-width:7rem}\n.neon-buttons-v2 .btn:active{transform:translateY(3px);border-bottom-width:2px}\n.neon-buttons-v2 .btn.outline{border:2px dashed var(--brand)}",
    "js": "document.querySelectorAll(\".neon-buttons-v2\").forEach((R) => {\n  const b = R.querySelector(\".loading\");\n  b.onclick = () => {\n    b.textContent = \"Loading...\";\n    setTimeout(() => (b.textContent = \"Click me\"), 1200);\n  };\n});"
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-buttons-v2\">\n  <button class=\"btn\">Save</button>\n  <button class=\"btn outline\">Cancel</button>\n  <button class=\"btn loading\">Click me</button>\n</div>",
    "css": ".aurora-buttons-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-buttons-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-buttons-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-buttons-v2 .btn:hover{filter:brightness(1.12)}\n.aurora-buttons-v2 .btn.outline{background:transparent;color:var(--brand)}\n.aurora-buttons-v2 .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}\n.aurora-buttons-v2 .btn{border-width:0 0 5px;border-color:#0005;min-width:7rem}\n.aurora-buttons-v2 .btn:active{transform:translateY(3px);border-bottom-width:2px}\n.aurora-buttons-v2 .btn.outline{border:2px dashed var(--brand)}",
    "js": "document.querySelectorAll(\".aurora-buttons-v2\").forEach((R) => {\n  const b = R.querySelector(\".loading\");\n  b.onclick = () => {\n    b.textContent = \"Loading...\";\n    setTimeout(() => (b.textContent = \"Click me\"), 1200);\n  };\n});"
   }
  ]
 },
 {
  "id": "badges",
  "name": "Badges",
  "category": "Basics",
  "description": "Small status labels.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-badges\">\n  <span class=\"badge\">New</span>\n  <span class=\"badge ghost\">Draft</span>\n  <span class=\"badge\">12</span>\n</div>",
    "css": ".clean-badges{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-badges *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-badges .badge{display:inline-block;padding:.2rem .7rem;margin:.2rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font-size:.8rem;font-weight:700}\n.clean-badges .badge.ghost{background:transparent;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-badges\">\n  <span class=\"badge\">New</span>\n  <span class=\"badge ghost\">Draft</span>\n  <span class=\"badge\">12</span>\n</div>",
    "css": ".soft-badges{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-badges *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-badges .badge{display:inline-block;padding:.2rem .7rem;margin:.2rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font-size:.8rem;font-weight:700}\n.soft-badges .badge.ghost{background:transparent;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-badges\">\n  <span class=\"badge\">New</span>\n  <span class=\"badge ghost\">Draft</span>\n  <span class=\"badge\">12</span>\n</div>",
    "css": ".sharp-badges{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-badges *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-badges .badge{display:inline-block;padding:.2rem .7rem;margin:.2rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font-size:.8rem;font-weight:700}\n.sharp-badges .badge.ghost{background:transparent;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-badges\">\n  <span class=\"badge\">New</span>\n  <span class=\"badge ghost\">Draft</span>\n  <span class=\"badge\">12</span>\n</div>",
    "css": ".midnight-badges{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-badges *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-badges .badge{display:inline-block;padding:.2rem .7rem;margin:.2rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font-size:.8rem;font-weight:700}\n.midnight-badges .badge.ghost{background:transparent;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-badges\">\n  <span class=\"badge\">New</span>\n  <span class=\"badge ghost\">Draft</span>\n  <span class=\"badge\">12</span>\n</div>",
    "css": ".neon-badges{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-badges *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-badges .badge{display:inline-block;padding:.2rem .7rem;margin:.2rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font-size:.8rem;font-weight:700}\n.neon-badges .badge.ghost{background:transparent;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-badges\">\n  <span class=\"badge\">New</span>\n  <span class=\"badge ghost\">Draft</span>\n  <span class=\"badge\">12</span>\n</div>",
    "css": ".aurora-badges{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-badges *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-badges .badge{display:inline-block;padding:.2rem .7rem;margin:.2rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font-size:.8rem;font-weight:700}\n.aurora-badges .badge.ghost{background:transparent;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-badges-v2\">\n  <span class=\"badge\">New</span>\n  <span class=\"badge ghost\">Draft</span>\n  <span class=\"badge\">12</span>\n</div>",
    "css": ".clean-badges-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-badges-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-badges-v2 .badge{display:inline-block;padding:.2rem .7rem;margin:.2rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font-size:.8rem;font-weight:700}\n.clean-badges-v2 .badge.ghost{background:transparent;color:var(--brand)}\n.clean-badges-v2 .badge{background:var(--surface);color:var(--text);border-color:var(--line)}\n.clean-badges-v2 .badge::before{content:'';display:inline-block;width:.55rem;height:.55rem;margin-right:.4rem;border-radius:50%;background:var(--brand)}\n.clean-badges-v2 .badge.ghost{border-style:dashed}",
    "js": ""
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-badges-v2\">\n  <span class=\"badge\">New</span>\n  <span class=\"badge ghost\">Draft</span>\n  <span class=\"badge\">12</span>\n</div>",
    "css": ".soft-badges-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-badges-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-badges-v2 .badge{display:inline-block;padding:.2rem .7rem;margin:.2rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font-size:.8rem;font-weight:700}\n.soft-badges-v2 .badge.ghost{background:transparent;color:var(--brand)}\n.soft-badges-v2 .badge{background:var(--surface);color:var(--text);border-color:var(--line)}\n.soft-badges-v2 .badge::before{content:'';display:inline-block;width:.55rem;height:.55rem;margin-right:.4rem;border-radius:50%;background:var(--brand)}\n.soft-badges-v2 .badge.ghost{border-style:dashed}",
    "js": ""
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-badges-v2\">\n  <span class=\"badge\">New</span>\n  <span class=\"badge ghost\">Draft</span>\n  <span class=\"badge\">12</span>\n</div>",
    "css": ".sharp-badges-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-badges-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-badges-v2 .badge{display:inline-block;padding:.2rem .7rem;margin:.2rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font-size:.8rem;font-weight:700}\n.sharp-badges-v2 .badge.ghost{background:transparent;color:var(--brand)}\n.sharp-badges-v2 .badge{background:var(--surface);color:var(--text);border-color:var(--line)}\n.sharp-badges-v2 .badge::before{content:'';display:inline-block;width:.55rem;height:.55rem;margin-right:.4rem;border-radius:50%;background:var(--brand)}\n.sharp-badges-v2 .badge.ghost{border-style:dashed}",
    "js": ""
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-badges-v2\">\n  <span class=\"badge\">New</span>\n  <span class=\"badge ghost\">Draft</span>\n  <span class=\"badge\">12</span>\n</div>",
    "css": ".midnight-badges-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-badges-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-badges-v2 .badge{display:inline-block;padding:.2rem .7rem;margin:.2rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font-size:.8rem;font-weight:700}\n.midnight-badges-v2 .badge.ghost{background:transparent;color:var(--brand)}\n.midnight-badges-v2 .badge{background:var(--surface);color:var(--text);border-color:var(--line)}\n.midnight-badges-v2 .badge::before{content:'';display:inline-block;width:.55rem;height:.55rem;margin-right:.4rem;border-radius:50%;background:var(--brand)}\n.midnight-badges-v2 .badge.ghost{border-style:dashed}",
    "js": ""
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-badges-v2\">\n  <span class=\"badge\">New</span>\n  <span class=\"badge ghost\">Draft</span>\n  <span class=\"badge\">12</span>\n</div>",
    "css": ".neon-badges-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-badges-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-badges-v2 .badge{display:inline-block;padding:.2rem .7rem;margin:.2rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font-size:.8rem;font-weight:700}\n.neon-badges-v2 .badge.ghost{background:transparent;color:var(--brand)}\n.neon-badges-v2 .badge{background:var(--surface);color:var(--text);border-color:var(--line)}\n.neon-badges-v2 .badge::before{content:'';display:inline-block;width:.55rem;height:.55rem;margin-right:.4rem;border-radius:50%;background:var(--brand)}\n.neon-badges-v2 .badge.ghost{border-style:dashed}",
    "js": ""
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-badges-v2\">\n  <span class=\"badge\">New</span>\n  <span class=\"badge ghost\">Draft</span>\n  <span class=\"badge\">12</span>\n</div>",
    "css": ".aurora-badges-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-badges-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-badges-v2 .badge{display:inline-block;padding:.2rem .7rem;margin:.2rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font-size:.8rem;font-weight:700}\n.aurora-badges-v2 .badge.ghost{background:transparent;color:var(--brand)}\n.aurora-badges-v2 .badge{background:var(--surface);color:var(--text);border-color:var(--line)}\n.aurora-badges-v2 .badge::before{content:'';display:inline-block;width:.55rem;height:.55rem;margin-right:.4rem;border-radius:50%;background:var(--brand)}\n.aurora-badges-v2 .badge.ghost{border-style:dashed}",
    "js": ""
   }
  ]
 },
 {
  "id": "alerts",
  "name": "Alerts",
  "category": "Feedback",
  "description": "A dismissible message.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-alerts\">\n  <div class=\"box alert\" role=\"alert\">\n    <span>Saved successfully.</span>\n    <button class=\"close\" aria-label=\"Close\">&times;</button>\n  </div>\n</div>",
    "css": ".clean-alerts{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-alerts *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-alerts .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-alerts .alert{display:flex;justify-content:space-between;gap:1rem;border-left:6px solid var(--brand)}\n.clean-alerts .close{background:none;border:0;color:inherit;font-size:1.3rem;cursor:pointer}",
    "js": "document.querySelectorAll(\".clean-alerts\").forEach((R) => {\n  R.querySelector(\".close\").onclick = () => R.querySelector(\".alert\").remove();\n});"
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-alerts\">\n  <div class=\"box alert\" role=\"alert\">\n    <span>Saved successfully.</span>\n    <button class=\"close\" aria-label=\"Close\">&times;</button>\n  </div>\n</div>",
    "css": ".soft-alerts{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-alerts *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-alerts .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-alerts .alert{display:flex;justify-content:space-between;gap:1rem;border-left:6px solid var(--brand)}\n.soft-alerts .close{background:none;border:0;color:inherit;font-size:1.3rem;cursor:pointer}",
    "js": "document.querySelectorAll(\".soft-alerts\").forEach((R) => {\n  R.querySelector(\".close\").onclick = () => R.querySelector(\".alert\").remove();\n});"
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-alerts\">\n  <div class=\"box alert\" role=\"alert\">\n    <span>Saved successfully.</span>\n    <button class=\"close\" aria-label=\"Close\">&times;</button>\n  </div>\n</div>",
    "css": ".sharp-alerts{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-alerts *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-alerts .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-alerts .alert{display:flex;justify-content:space-between;gap:1rem;border-left:6px solid var(--brand)}\n.sharp-alerts .close{background:none;border:0;color:inherit;font-size:1.3rem;cursor:pointer}",
    "js": "document.querySelectorAll(\".sharp-alerts\").forEach((R) => {\n  R.querySelector(\".close\").onclick = () => R.querySelector(\".alert\").remove();\n});"
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-alerts\">\n  <div class=\"box alert\" role=\"alert\">\n    <span>Saved successfully.</span>\n    <button class=\"close\" aria-label=\"Close\">&times;</button>\n  </div>\n</div>",
    "css": ".midnight-alerts{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-alerts *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-alerts .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-alerts .alert{display:flex;justify-content:space-between;gap:1rem;border-left:6px solid var(--brand)}\n.midnight-alerts .close{background:none;border:0;color:inherit;font-size:1.3rem;cursor:pointer}",
    "js": "document.querySelectorAll(\".midnight-alerts\").forEach((R) => {\n  R.querySelector(\".close\").onclick = () => R.querySelector(\".alert\").remove();\n});"
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-alerts\">\n  <div class=\"box alert\" role=\"alert\">\n    <span>Saved successfully.</span>\n    <button class=\"close\" aria-label=\"Close\">&times;</button>\n  </div>\n</div>",
    "css": ".neon-alerts{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-alerts *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-alerts .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-alerts .alert{display:flex;justify-content:space-between;gap:1rem;border-left:6px solid var(--brand)}\n.neon-alerts .close{background:none;border:0;color:inherit;font-size:1.3rem;cursor:pointer}",
    "js": "document.querySelectorAll(\".neon-alerts\").forEach((R) => {\n  R.querySelector(\".close\").onclick = () => R.querySelector(\".alert\").remove();\n});"
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-alerts\">\n  <div class=\"box alert\" role=\"alert\">\n    <span>Saved successfully.</span>\n    <button class=\"close\" aria-label=\"Close\">&times;</button>\n  </div>\n</div>",
    "css": ".aurora-alerts{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-alerts *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-alerts .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-alerts .alert{display:flex;justify-content:space-between;gap:1rem;border-left:6px solid var(--brand)}\n.aurora-alerts .close{background:none;border:0;color:inherit;font-size:1.3rem;cursor:pointer}",
    "js": "document.querySelectorAll(\".aurora-alerts\").forEach((R) => {\n  R.querySelector(\".close\").onclick = () => R.querySelector(\".alert\").remove();\n});"
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-alerts-v2\">\n  <div class=\"box alert\" role=\"alert\">\n    <span>Saved successfully.</span>\n    <button class=\"close\" aria-label=\"Close\">&times;</button>\n  </div>\n</div>",
    "css": ".clean-alerts-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-alerts-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-alerts-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-alerts-v2 .alert{display:flex;justify-content:space-between;gap:1rem;border-left:6px solid var(--brand)}\n.clean-alerts-v2 .close{background:none;border:0;color:inherit;font-size:1.3rem;cursor:pointer}\n.clean-alerts-v2 .alert{background:var(--brand);color:var(--on);border-left-width:var(--bw);align-items:center}\n.clean-alerts-v2 .alert span::before{content:'\\2713';display:inline-grid;place-items:center;width:1.8rem;height:1.8rem;margin-right:.6rem;border-radius:50%;background:var(--on);color:var(--brand)}",
    "js": "document.querySelectorAll(\".clean-alerts-v2\").forEach((R) => {\n  R.querySelector(\".close\").onclick = () => R.querySelector(\".alert\").remove();\n});"
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-alerts-v2\">\n  <div class=\"box alert\" role=\"alert\">\n    <span>Saved successfully.</span>\n    <button class=\"close\" aria-label=\"Close\">&times;</button>\n  </div>\n</div>",
    "css": ".soft-alerts-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-alerts-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-alerts-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-alerts-v2 .alert{display:flex;justify-content:space-between;gap:1rem;border-left:6px solid var(--brand)}\n.soft-alerts-v2 .close{background:none;border:0;color:inherit;font-size:1.3rem;cursor:pointer}\n.soft-alerts-v2 .alert{background:var(--brand);color:var(--on);border-left-width:var(--bw);align-items:center}\n.soft-alerts-v2 .alert span::before{content:'\\2713';display:inline-grid;place-items:center;width:1.8rem;height:1.8rem;margin-right:.6rem;border-radius:50%;background:var(--on);color:var(--brand)}",
    "js": "document.querySelectorAll(\".soft-alerts-v2\").forEach((R) => {\n  R.querySelector(\".close\").onclick = () => R.querySelector(\".alert\").remove();\n});"
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-alerts-v2\">\n  <div class=\"box alert\" role=\"alert\">\n    <span>Saved successfully.</span>\n    <button class=\"close\" aria-label=\"Close\">&times;</button>\n  </div>\n</div>",
    "css": ".sharp-alerts-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-alerts-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-alerts-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-alerts-v2 .alert{display:flex;justify-content:space-between;gap:1rem;border-left:6px solid var(--brand)}\n.sharp-alerts-v2 .close{background:none;border:0;color:inherit;font-size:1.3rem;cursor:pointer}\n.sharp-alerts-v2 .alert{background:var(--brand);color:var(--on);border-left-width:var(--bw);align-items:center}\n.sharp-alerts-v2 .alert span::before{content:'\\2713';display:inline-grid;place-items:center;width:1.8rem;height:1.8rem;margin-right:.6rem;border-radius:50%;background:var(--on);color:var(--brand)}",
    "js": "document.querySelectorAll(\".sharp-alerts-v2\").forEach((R) => {\n  R.querySelector(\".close\").onclick = () => R.querySelector(\".alert\").remove();\n});"
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-alerts-v2\">\n  <div class=\"box alert\" role=\"alert\">\n    <span>Saved successfully.</span>\n    <button class=\"close\" aria-label=\"Close\">&times;</button>\n  </div>\n</div>",
    "css": ".midnight-alerts-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-alerts-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-alerts-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-alerts-v2 .alert{display:flex;justify-content:space-between;gap:1rem;border-left:6px solid var(--brand)}\n.midnight-alerts-v2 .close{background:none;border:0;color:inherit;font-size:1.3rem;cursor:pointer}\n.midnight-alerts-v2 .alert{background:var(--brand);color:var(--on);border-left-width:var(--bw);align-items:center}\n.midnight-alerts-v2 .alert span::before{content:'\\2713';display:inline-grid;place-items:center;width:1.8rem;height:1.8rem;margin-right:.6rem;border-radius:50%;background:var(--on);color:var(--brand)}",
    "js": "document.querySelectorAll(\".midnight-alerts-v2\").forEach((R) => {\n  R.querySelector(\".close\").onclick = () => R.querySelector(\".alert\").remove();\n});"
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-alerts-v2\">\n  <div class=\"box alert\" role=\"alert\">\n    <span>Saved successfully.</span>\n    <button class=\"close\" aria-label=\"Close\">&times;</button>\n  </div>\n</div>",
    "css": ".neon-alerts-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-alerts-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-alerts-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-alerts-v2 .alert{display:flex;justify-content:space-between;gap:1rem;border-left:6px solid var(--brand)}\n.neon-alerts-v2 .close{background:none;border:0;color:inherit;font-size:1.3rem;cursor:pointer}\n.neon-alerts-v2 .alert{background:var(--brand);color:var(--on);border-left-width:var(--bw);align-items:center}\n.neon-alerts-v2 .alert span::before{content:'\\2713';display:inline-grid;place-items:center;width:1.8rem;height:1.8rem;margin-right:.6rem;border-radius:50%;background:var(--on);color:var(--brand)}",
    "js": "document.querySelectorAll(\".neon-alerts-v2\").forEach((R) => {\n  R.querySelector(\".close\").onclick = () => R.querySelector(\".alert\").remove();\n});"
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-alerts-v2\">\n  <div class=\"box alert\" role=\"alert\">\n    <span>Saved successfully.</span>\n    <button class=\"close\" aria-label=\"Close\">&times;</button>\n  </div>\n</div>",
    "css": ".aurora-alerts-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-alerts-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-alerts-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-alerts-v2 .alert{display:flex;justify-content:space-between;gap:1rem;border-left:6px solid var(--brand)}\n.aurora-alerts-v2 .close{background:none;border:0;color:inherit;font-size:1.3rem;cursor:pointer}\n.aurora-alerts-v2 .alert{background:var(--brand);color:var(--on);border-left-width:var(--bw);align-items:center}\n.aurora-alerts-v2 .alert span::before{content:'\\2713';display:inline-grid;place-items:center;width:1.8rem;height:1.8rem;margin-right:.6rem;border-radius:50%;background:var(--on);color:var(--brand)}",
    "js": "document.querySelectorAll(\".aurora-alerts-v2\").forEach((R) => {\n  R.querySelector(\".close\").onclick = () => R.querySelector(\".alert\").remove();\n});"
   }
  ]
 },
 {
  "id": "cards",
  "name": "Cards",
  "category": "Layout",
  "description": "A responsive card grid.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-cards\">\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Design</h4><p>Sample content.</p></div>\n    <div class=\"box\"><h4>Build</h4><p>Sample content.</p></div>\n  </div>\n</div>",
    "css": ".clean-cards{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-cards *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-cards .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-cards .grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.clean-cards h4{margin:0;color:var(--brand)}\n.clean-cards .box{transition:transform .2s}\n.clean-cards .box:hover{transform:translateY(-4px)}",
    "js": ""
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-cards\">\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Design</h4><p>Sample content.</p></div>\n    <div class=\"box\"><h4>Build</h4><p>Sample content.</p></div>\n  </div>\n</div>",
    "css": ".soft-cards{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-cards *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-cards .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-cards .grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.soft-cards h4{margin:0;color:var(--brand)}\n.soft-cards .box{transition:transform .2s}\n.soft-cards .box:hover{transform:translateY(-4px)}",
    "js": ""
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-cards\">\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Design</h4><p>Sample content.</p></div>\n    <div class=\"box\"><h4>Build</h4><p>Sample content.</p></div>\n  </div>\n</div>",
    "css": ".sharp-cards{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-cards *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-cards .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-cards .grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.sharp-cards h4{margin:0;color:var(--brand)}\n.sharp-cards .box{transition:transform .2s}\n.sharp-cards .box:hover{transform:translateY(-4px)}",
    "js": ""
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-cards\">\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Design</h4><p>Sample content.</p></div>\n    <div class=\"box\"><h4>Build</h4><p>Sample content.</p></div>\n  </div>\n</div>",
    "css": ".midnight-cards{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-cards *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-cards .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-cards .grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.midnight-cards h4{margin:0;color:var(--brand)}\n.midnight-cards .box{transition:transform .2s}\n.midnight-cards .box:hover{transform:translateY(-4px)}",
    "js": ""
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-cards\">\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Design</h4><p>Sample content.</p></div>\n    <div class=\"box\"><h4>Build</h4><p>Sample content.</p></div>\n  </div>\n</div>",
    "css": ".neon-cards{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-cards *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-cards .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-cards .grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.neon-cards h4{margin:0;color:var(--brand)}\n.neon-cards .box{transition:transform .2s}\n.neon-cards .box:hover{transform:translateY(-4px)}",
    "js": ""
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-cards\">\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Design</h4><p>Sample content.</p></div>\n    <div class=\"box\"><h4>Build</h4><p>Sample content.</p></div>\n  </div>\n</div>",
    "css": ".aurora-cards{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-cards *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-cards .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-cards .grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.aurora-cards h4{margin:0;color:var(--brand)}\n.aurora-cards .box{transition:transform .2s}\n.aurora-cards .box:hover{transform:translateY(-4px)}",
    "js": ""
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-cards-v2\">\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Design</h4><p>Sample content.</p></div>\n    <div class=\"box\"><h4>Build</h4><p>Sample content.</p></div>\n  </div>\n</div>",
    "css": ".clean-cards-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-cards-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-cards-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-cards-v2 .grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.clean-cards-v2 h4{margin:0;color:var(--brand)}\n.clean-cards-v2 .box{transition:transform .2s}\n.clean-cards-v2 .box:hover{transform:translateY(-4px)}\n.clean-cards-v2 .grid{grid-template-columns:1fr;counter-reset:n}\n.clean-cards-v2 .box{display:flex;align-items:center;gap:1rem;counter-increment:n}\n.clean-cards-v2 .box::before{content:counter(n);font-size:2.4rem;font-weight:800;color:var(--brand)}\n.clean-cards-v2 .box p{margin:0 0 0 auto}\n.clean-cards-v2 .box:hover{transform:translateX(6px)}",
    "js": ""
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-cards-v2\">\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Design</h4><p>Sample content.</p></div>\n    <div class=\"box\"><h4>Build</h4><p>Sample content.</p></div>\n  </div>\n</div>",
    "css": ".soft-cards-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-cards-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-cards-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-cards-v2 .grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.soft-cards-v2 h4{margin:0;color:var(--brand)}\n.soft-cards-v2 .box{transition:transform .2s}\n.soft-cards-v2 .box:hover{transform:translateY(-4px)}\n.soft-cards-v2 .grid{grid-template-columns:1fr;counter-reset:n}\n.soft-cards-v2 .box{display:flex;align-items:center;gap:1rem;counter-increment:n}\n.soft-cards-v2 .box::before{content:counter(n);font-size:2.4rem;font-weight:800;color:var(--brand)}\n.soft-cards-v2 .box p{margin:0 0 0 auto}\n.soft-cards-v2 .box:hover{transform:translateX(6px)}",
    "js": ""
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-cards-v2\">\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Design</h4><p>Sample content.</p></div>\n    <div class=\"box\"><h4>Build</h4><p>Sample content.</p></div>\n  </div>\n</div>",
    "css": ".sharp-cards-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-cards-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-cards-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-cards-v2 .grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.sharp-cards-v2 h4{margin:0;color:var(--brand)}\n.sharp-cards-v2 .box{transition:transform .2s}\n.sharp-cards-v2 .box:hover{transform:translateY(-4px)}\n.sharp-cards-v2 .grid{grid-template-columns:1fr;counter-reset:n}\n.sharp-cards-v2 .box{display:flex;align-items:center;gap:1rem;counter-increment:n}\n.sharp-cards-v2 .box::before{content:counter(n);font-size:2.4rem;font-weight:800;color:var(--brand)}\n.sharp-cards-v2 .box p{margin:0 0 0 auto}\n.sharp-cards-v2 .box:hover{transform:translateX(6px)}",
    "js": ""
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-cards-v2\">\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Design</h4><p>Sample content.</p></div>\n    <div class=\"box\"><h4>Build</h4><p>Sample content.</p></div>\n  </div>\n</div>",
    "css": ".midnight-cards-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-cards-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-cards-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-cards-v2 .grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.midnight-cards-v2 h4{margin:0;color:var(--brand)}\n.midnight-cards-v2 .box{transition:transform .2s}\n.midnight-cards-v2 .box:hover{transform:translateY(-4px)}\n.midnight-cards-v2 .grid{grid-template-columns:1fr;counter-reset:n}\n.midnight-cards-v2 .box{display:flex;align-items:center;gap:1rem;counter-increment:n}\n.midnight-cards-v2 .box::before{content:counter(n);font-size:2.4rem;font-weight:800;color:var(--brand)}\n.midnight-cards-v2 .box p{margin:0 0 0 auto}\n.midnight-cards-v2 .box:hover{transform:translateX(6px)}",
    "js": ""
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-cards-v2\">\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Design</h4><p>Sample content.</p></div>\n    <div class=\"box\"><h4>Build</h4><p>Sample content.</p></div>\n  </div>\n</div>",
    "css": ".neon-cards-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-cards-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-cards-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-cards-v2 .grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.neon-cards-v2 h4{margin:0;color:var(--brand)}\n.neon-cards-v2 .box{transition:transform .2s}\n.neon-cards-v2 .box:hover{transform:translateY(-4px)}\n.neon-cards-v2 .grid{grid-template-columns:1fr;counter-reset:n}\n.neon-cards-v2 .box{display:flex;align-items:center;gap:1rem;counter-increment:n}\n.neon-cards-v2 .box::before{content:counter(n);font-size:2.4rem;font-weight:800;color:var(--brand)}\n.neon-cards-v2 .box p{margin:0 0 0 auto}\n.neon-cards-v2 .box:hover{transform:translateX(6px)}",
    "js": ""
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-cards-v2\">\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Design</h4><p>Sample content.</p></div>\n    <div class=\"box\"><h4>Build</h4><p>Sample content.</p></div>\n  </div>\n</div>",
    "css": ".aurora-cards-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-cards-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-cards-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-cards-v2 .grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.aurora-cards-v2 h4{margin:0;color:var(--brand)}\n.aurora-cards-v2 .box{transition:transform .2s}\n.aurora-cards-v2 .box:hover{transform:translateY(-4px)}\n.aurora-cards-v2 .grid{grid-template-columns:1fr;counter-reset:n}\n.aurora-cards-v2 .box{display:flex;align-items:center;gap:1rem;counter-increment:n}\n.aurora-cards-v2 .box::before{content:counter(n);font-size:2.4rem;font-weight:800;color:var(--brand)}\n.aurora-cards-v2 .box p{margin:0 0 0 auto}\n.aurora-cards-v2 .box:hover{transform:translateX(6px)}",
    "js": ""
   }
  ]
 },
 {
  "id": "forms",
  "name": "Form",
  "category": "Forms",
  "description": "A subscribe form with a message.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-forms\">\n  <form class=\"box\">\n    <label>Email<input class=\"field\" type=\"email\" required placeholder=\"name@example.com\"></label>\n    <button class=\"btn\">Subscribe</button>\n    <p class=\"msg\" role=\"status\"></p>\n  </form>\n</div>",
    "css": ".clean-forms{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-forms *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-forms .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-forms .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-forms .btn:hover{filter:brightness(1.12)}\n.clean-forms .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}",
    "js": "document.querySelectorAll(\".clean-forms\").forEach((R) => {\n  R.querySelector(\"form\").onsubmit = (e) => {\n    e.preventDefault();\n    R.querySelector(\".msg\").textContent = \"Demo only: nothing was sent.\";\n  };\n});"
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-forms\">\n  <form class=\"box\">\n    <label>Email<input class=\"field\" type=\"email\" required placeholder=\"name@example.com\"></label>\n    <button class=\"btn\">Subscribe</button>\n    <p class=\"msg\" role=\"status\"></p>\n  </form>\n</div>",
    "css": ".soft-forms{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-forms *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-forms .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-forms .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-forms .btn:hover{filter:brightness(1.12)}\n.soft-forms .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.soft-forms .btn{border-radius:99px}",
    "js": "document.querySelectorAll(\".soft-forms\").forEach((R) => {\n  R.querySelector(\"form\").onsubmit = (e) => {\n    e.preventDefault();\n    R.querySelector(\".msg\").textContent = \"Demo only: nothing was sent.\";\n  };\n});"
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-forms\">\n  <form class=\"box\">\n    <label>Email<input class=\"field\" type=\"email\" required placeholder=\"name@example.com\"></label>\n    <button class=\"btn\">Subscribe</button>\n    <p class=\"msg\" role=\"status\"></p>\n  </form>\n</div>",
    "css": ".sharp-forms{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-forms *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-forms .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-forms .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-forms .btn:hover{filter:brightness(1.12)}\n.sharp-forms .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.sharp-forms .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}",
    "js": "document.querySelectorAll(\".sharp-forms\").forEach((R) => {\n  R.querySelector(\"form\").onsubmit = (e) => {\n    e.preventDefault();\n    R.querySelector(\".msg\").textContent = \"Demo only: nothing was sent.\";\n  };\n});"
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-forms\">\n  <form class=\"box\">\n    <label>Email<input class=\"field\" type=\"email\" required placeholder=\"name@example.com\"></label>\n    <button class=\"btn\">Subscribe</button>\n    <p class=\"msg\" role=\"status\"></p>\n  </form>\n</div>",
    "css": ".midnight-forms{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-forms *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-forms .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-forms .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-forms .btn:hover{filter:brightness(1.12)}\n.midnight-forms .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}",
    "js": "document.querySelectorAll(\".midnight-forms\").forEach((R) => {\n  R.querySelector(\"form\").onsubmit = (e) => {\n    e.preventDefault();\n    R.querySelector(\".msg\").textContent = \"Demo only: nothing was sent.\";\n  };\n});"
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-forms\">\n  <form class=\"box\">\n    <label>Email<input class=\"field\" type=\"email\" required placeholder=\"name@example.com\"></label>\n    <button class=\"btn\">Subscribe</button>\n    <p class=\"msg\" role=\"status\"></p>\n  </form>\n</div>",
    "css": ".neon-forms{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-forms *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-forms .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-forms .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-forms .btn:hover{filter:brightness(1.12)}\n.neon-forms .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.neon-forms .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}",
    "js": "document.querySelectorAll(\".neon-forms\").forEach((R) => {\n  R.querySelector(\"form\").onsubmit = (e) => {\n    e.preventDefault();\n    R.querySelector(\".msg\").textContent = \"Demo only: nothing was sent.\";\n  };\n});"
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-forms\">\n  <form class=\"box\">\n    <label>Email<input class=\"field\" type=\"email\" required placeholder=\"name@example.com\"></label>\n    <button class=\"btn\">Subscribe</button>\n    <p class=\"msg\" role=\"status\"></p>\n  </form>\n</div>",
    "css": ".aurora-forms{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-forms *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-forms .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-forms .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-forms .btn:hover{filter:brightness(1.12)}\n.aurora-forms .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.aurora-forms .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}",
    "js": "document.querySelectorAll(\".aurora-forms\").forEach((R) => {\n  R.querySelector(\"form\").onsubmit = (e) => {\n    e.preventDefault();\n    R.querySelector(\".msg\").textContent = \"Demo only: nothing was sent.\";\n  };\n});"
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-forms-v2\">\n  <form class=\"box\">\n    <label>Email<input class=\"field\" type=\"email\" required placeholder=\"name@example.com\"></label>\n    <button class=\"btn\">Subscribe</button>\n    <p class=\"msg\" role=\"status\"></p>\n  </form>\n</div>",
    "css": ".clean-forms-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-forms-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-forms-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-forms-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-forms-v2 .btn:hover{filter:brightness(1.12)}\n.clean-forms-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.clean-forms-v2 form{text-align:center;border-top:8px solid var(--brand)}\n.clean-forms-v2 .field{text-align:center;border-width:0 0 3px;border-radius:0;border-color:var(--brand)}\n.clean-forms-v2 .btn{width:100%;margin:0}",
    "js": "document.querySelectorAll(\".clean-forms-v2\").forEach((R) => {\n  R.querySelector(\"form\").onsubmit = (e) => {\n    e.preventDefault();\n    R.querySelector(\".msg\").textContent = \"Demo only: nothing was sent.\";\n  };\n});"
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-forms-v2\">\n  <form class=\"box\">\n    <label>Email<input class=\"field\" type=\"email\" required placeholder=\"name@example.com\"></label>\n    <button class=\"btn\">Subscribe</button>\n    <p class=\"msg\" role=\"status\"></p>\n  </form>\n</div>",
    "css": ".soft-forms-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-forms-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-forms-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-forms-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-forms-v2 .btn:hover{filter:brightness(1.12)}\n.soft-forms-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.soft-forms-v2 .btn{border-radius:99px}\n.soft-forms-v2 form{text-align:center;border-top:8px solid var(--brand)}\n.soft-forms-v2 .field{text-align:center;border-width:0 0 3px;border-radius:0;border-color:var(--brand)}\n.soft-forms-v2 .btn{width:100%;margin:0}",
    "js": "document.querySelectorAll(\".soft-forms-v2\").forEach((R) => {\n  R.querySelector(\"form\").onsubmit = (e) => {\n    e.preventDefault();\n    R.querySelector(\".msg\").textContent = \"Demo only: nothing was sent.\";\n  };\n});"
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-forms-v2\">\n  <form class=\"box\">\n    <label>Email<input class=\"field\" type=\"email\" required placeholder=\"name@example.com\"></label>\n    <button class=\"btn\">Subscribe</button>\n    <p class=\"msg\" role=\"status\"></p>\n  </form>\n</div>",
    "css": ".sharp-forms-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-forms-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-forms-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-forms-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-forms-v2 .btn:hover{filter:brightness(1.12)}\n.sharp-forms-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.sharp-forms-v2 .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}\n.sharp-forms-v2 form{text-align:center;border-top:8px solid var(--brand)}\n.sharp-forms-v2 .field{text-align:center;border-width:0 0 3px;border-radius:0;border-color:var(--brand)}\n.sharp-forms-v2 .btn{width:100%;margin:0}",
    "js": "document.querySelectorAll(\".sharp-forms-v2\").forEach((R) => {\n  R.querySelector(\"form\").onsubmit = (e) => {\n    e.preventDefault();\n    R.querySelector(\".msg\").textContent = \"Demo only: nothing was sent.\";\n  };\n});"
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-forms-v2\">\n  <form class=\"box\">\n    <label>Email<input class=\"field\" type=\"email\" required placeholder=\"name@example.com\"></label>\n    <button class=\"btn\">Subscribe</button>\n    <p class=\"msg\" role=\"status\"></p>\n  </form>\n</div>",
    "css": ".midnight-forms-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-forms-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-forms-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-forms-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-forms-v2 .btn:hover{filter:brightness(1.12)}\n.midnight-forms-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.midnight-forms-v2 form{text-align:center;border-top:8px solid var(--brand)}\n.midnight-forms-v2 .field{text-align:center;border-width:0 0 3px;border-radius:0;border-color:var(--brand)}\n.midnight-forms-v2 .btn{width:100%;margin:0}",
    "js": "document.querySelectorAll(\".midnight-forms-v2\").forEach((R) => {\n  R.querySelector(\"form\").onsubmit = (e) => {\n    e.preventDefault();\n    R.querySelector(\".msg\").textContent = \"Demo only: nothing was sent.\";\n  };\n});"
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-forms-v2\">\n  <form class=\"box\">\n    <label>Email<input class=\"field\" type=\"email\" required placeholder=\"name@example.com\"></label>\n    <button class=\"btn\">Subscribe</button>\n    <p class=\"msg\" role=\"status\"></p>\n  </form>\n</div>",
    "css": ".neon-forms-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-forms-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-forms-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-forms-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-forms-v2 .btn:hover{filter:brightness(1.12)}\n.neon-forms-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.neon-forms-v2 .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}\n.neon-forms-v2 form{text-align:center;border-top:8px solid var(--brand)}\n.neon-forms-v2 .field{text-align:center;border-width:0 0 3px;border-radius:0;border-color:var(--brand)}\n.neon-forms-v2 .btn{width:100%;margin:0}",
    "js": "document.querySelectorAll(\".neon-forms-v2\").forEach((R) => {\n  R.querySelector(\"form\").onsubmit = (e) => {\n    e.preventDefault();\n    R.querySelector(\".msg\").textContent = \"Demo only: nothing was sent.\";\n  };\n});"
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-forms-v2\">\n  <form class=\"box\">\n    <label>Email<input class=\"field\" type=\"email\" required placeholder=\"name@example.com\"></label>\n    <button class=\"btn\">Subscribe</button>\n    <p class=\"msg\" role=\"status\"></p>\n  </form>\n</div>",
    "css": ".aurora-forms-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-forms-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-forms-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-forms-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-forms-v2 .btn:hover{filter:brightness(1.12)}\n.aurora-forms-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.aurora-forms-v2 .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}\n.aurora-forms-v2 form{text-align:center;border-top:8px solid var(--brand)}\n.aurora-forms-v2 .field{text-align:center;border-width:0 0 3px;border-radius:0;border-color:var(--brand)}\n.aurora-forms-v2 .btn{width:100%;margin:0}",
    "js": "document.querySelectorAll(\".aurora-forms-v2\").forEach((R) => {\n  R.querySelector(\"form\").onsubmit = (e) => {\n    e.preventDefault();\n    R.querySelector(\".msg\").textContent = \"Demo only: nothing was sent.\";\n  };\n});"
   }
  ]
 },
 {
  "id": "navbar",
  "name": "Navbar",
  "category": "Navigation",
  "description": "Collapses into a menu on small screens.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-navbar\">\n  <nav class=\"box nav\">\n    <strong>Brand</strong>\n    <button class=\"btn toggle\" aria-expanded=\"false\">Menu</button>\n    <div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">Docs</a><a href=\"#\">About</a></div>\n  </nav>\n</div>",
    "css": ".clean-navbar{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-navbar *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-navbar .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-navbar .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-navbar .btn:hover{filter:brightness(1.12)}\n.clean-navbar .nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}\n.clean-navbar .links{display:flex;gap:1rem}\n.clean-navbar a{color:var(--text);text-decoration:none}\n.clean-navbar .toggle{display:none}\n@media(max-width:480px){.clean-navbar .toggle{display:block}.clean-navbar .links{display:none;width:100%;flex-direction:column}.clean-navbar .links.open{display:flex}}",
    "js": "document.querySelectorAll(\".clean-navbar\").forEach((R) => {\n  const t = R.querySelector(\".toggle\");\n  t.onclick = () => t.setAttribute(\"aria-expanded\", R.querySelector(\".links\").classList.toggle(\"open\"));\n  R.querySelectorAll(\"a\").forEach((a) => (a.onclick = (e) => e.preventDefault()));\n});"
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-navbar\">\n  <nav class=\"box nav\">\n    <strong>Brand</strong>\n    <button class=\"btn toggle\" aria-expanded=\"false\">Menu</button>\n    <div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">Docs</a><a href=\"#\">About</a></div>\n  </nav>\n</div>",
    "css": ".soft-navbar{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-navbar *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-navbar .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-navbar .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-navbar .btn:hover{filter:brightness(1.12)}\n.soft-navbar .nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}\n.soft-navbar .links{display:flex;gap:1rem}\n.soft-navbar a{color:var(--text);text-decoration:none}\n.soft-navbar .toggle{display:none}\n@media(max-width:480px){.soft-navbar .toggle{display:block}.soft-navbar .links{display:none;width:100%;flex-direction:column}.soft-navbar .links.open{display:flex}}\n.soft-navbar .btn{border-radius:99px}",
    "js": "document.querySelectorAll(\".soft-navbar\").forEach((R) => {\n  const t = R.querySelector(\".toggle\");\n  t.onclick = () => t.setAttribute(\"aria-expanded\", R.querySelector(\".links\").classList.toggle(\"open\"));\n  R.querySelectorAll(\"a\").forEach((a) => (a.onclick = (e) => e.preventDefault()));\n});"
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-navbar\">\n  <nav class=\"box nav\">\n    <strong>Brand</strong>\n    <button class=\"btn toggle\" aria-expanded=\"false\">Menu</button>\n    <div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">Docs</a><a href=\"#\">About</a></div>\n  </nav>\n</div>",
    "css": ".sharp-navbar{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-navbar *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-navbar .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-navbar .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-navbar .btn:hover{filter:brightness(1.12)}\n.sharp-navbar .nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}\n.sharp-navbar .links{display:flex;gap:1rem}\n.sharp-navbar a{color:var(--text);text-decoration:none}\n.sharp-navbar .toggle{display:none}\n@media(max-width:480px){.sharp-navbar .toggle{display:block}.sharp-navbar .links{display:none;width:100%;flex-direction:column}.sharp-navbar .links.open{display:flex}}\n.sharp-navbar .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}",
    "js": "document.querySelectorAll(\".sharp-navbar\").forEach((R) => {\n  const t = R.querySelector(\".toggle\");\n  t.onclick = () => t.setAttribute(\"aria-expanded\", R.querySelector(\".links\").classList.toggle(\"open\"));\n  R.querySelectorAll(\"a\").forEach((a) => (a.onclick = (e) => e.preventDefault()));\n});"
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-navbar\">\n  <nav class=\"box nav\">\n    <strong>Brand</strong>\n    <button class=\"btn toggle\" aria-expanded=\"false\">Menu</button>\n    <div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">Docs</a><a href=\"#\">About</a></div>\n  </nav>\n</div>",
    "css": ".midnight-navbar{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-navbar *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-navbar .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-navbar .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-navbar .btn:hover{filter:brightness(1.12)}\n.midnight-navbar .nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}\n.midnight-navbar .links{display:flex;gap:1rem}\n.midnight-navbar a{color:var(--text);text-decoration:none}\n.midnight-navbar .toggle{display:none}\n@media(max-width:480px){.midnight-navbar .toggle{display:block}.midnight-navbar .links{display:none;width:100%;flex-direction:column}.midnight-navbar .links.open{display:flex}}",
    "js": "document.querySelectorAll(\".midnight-navbar\").forEach((R) => {\n  const t = R.querySelector(\".toggle\");\n  t.onclick = () => t.setAttribute(\"aria-expanded\", R.querySelector(\".links\").classList.toggle(\"open\"));\n  R.querySelectorAll(\"a\").forEach((a) => (a.onclick = (e) => e.preventDefault()));\n});"
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-navbar\">\n  <nav class=\"box nav\">\n    <strong>Brand</strong>\n    <button class=\"btn toggle\" aria-expanded=\"false\">Menu</button>\n    <div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">Docs</a><a href=\"#\">About</a></div>\n  </nav>\n</div>",
    "css": ".neon-navbar{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-navbar *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-navbar .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-navbar .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-navbar .btn:hover{filter:brightness(1.12)}\n.neon-navbar .nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}\n.neon-navbar .links{display:flex;gap:1rem}\n.neon-navbar a{color:var(--text);text-decoration:none}\n.neon-navbar .toggle{display:none}\n@media(max-width:480px){.neon-navbar .toggle{display:block}.neon-navbar .links{display:none;width:100%;flex-direction:column}.neon-navbar .links.open{display:flex}}\n.neon-navbar .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}",
    "js": "document.querySelectorAll(\".neon-navbar\").forEach((R) => {\n  const t = R.querySelector(\".toggle\");\n  t.onclick = () => t.setAttribute(\"aria-expanded\", R.querySelector(\".links\").classList.toggle(\"open\"));\n  R.querySelectorAll(\"a\").forEach((a) => (a.onclick = (e) => e.preventDefault()));\n});"
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-navbar\">\n  <nav class=\"box nav\">\n    <strong>Brand</strong>\n    <button class=\"btn toggle\" aria-expanded=\"false\">Menu</button>\n    <div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">Docs</a><a href=\"#\">About</a></div>\n  </nav>\n</div>",
    "css": ".aurora-navbar{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-navbar *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-navbar .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-navbar .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-navbar .btn:hover{filter:brightness(1.12)}\n.aurora-navbar .nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}\n.aurora-navbar .links{display:flex;gap:1rem}\n.aurora-navbar a{color:var(--text);text-decoration:none}\n.aurora-navbar .toggle{display:none}\n@media(max-width:480px){.aurora-navbar .toggle{display:block}.aurora-navbar .links{display:none;width:100%;flex-direction:column}.aurora-navbar .links.open{display:flex}}\n.aurora-navbar .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}",
    "js": "document.querySelectorAll(\".aurora-navbar\").forEach((R) => {\n  const t = R.querySelector(\".toggle\");\n  t.onclick = () => t.setAttribute(\"aria-expanded\", R.querySelector(\".links\").classList.toggle(\"open\"));\n  R.querySelectorAll(\"a\").forEach((a) => (a.onclick = (e) => e.preventDefault()));\n});"
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-navbar-v2\">\n  <nav class=\"box nav\">\n    <strong>Brand</strong>\n    <button class=\"btn toggle\" aria-expanded=\"false\">Menu</button>\n    <div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">Docs</a><a href=\"#\">About</a></div>\n  </nav>\n</div>",
    "css": ".clean-navbar-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-navbar-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-navbar-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-navbar-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-navbar-v2 .btn:hover{filter:brightness(1.12)}\n.clean-navbar-v2 .nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}\n.clean-navbar-v2 .links{display:flex;gap:1rem}\n.clean-navbar-v2 a{color:var(--text);text-decoration:none}\n.clean-navbar-v2 .toggle{display:none}\n@media(max-width:480px){.clean-navbar-v2 .toggle{display:block}.clean-navbar-v2 .links{display:none;width:100%;flex-direction:column}.clean-navbar-v2 .links.open{display:flex}}\n.clean-navbar-v2 .nav{flex-direction:column;border-width:0 0 4px;border-color:var(--brand)}\n.clean-navbar-v2 strong{font-size:1.4rem;letter-spacing:.15em}\n.clean-navbar-v2 a{padding-bottom:.2rem;border-bottom:2px solid transparent}\n.clean-navbar-v2 a:hover{border-color:var(--brand)}@media(max-width:480px){.clean-navbar-v2 .links{align-items:center}}",
    "js": "document.querySelectorAll(\".clean-navbar-v2\").forEach((R) => {\n  const t = R.querySelector(\".toggle\");\n  t.onclick = () => t.setAttribute(\"aria-expanded\", R.querySelector(\".links\").classList.toggle(\"open\"));\n  R.querySelectorAll(\"a\").forEach((a) => (a.onclick = (e) => e.preventDefault()));\n});"
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-navbar-v2\">\n  <nav class=\"box nav\">\n    <strong>Brand</strong>\n    <button class=\"btn toggle\" aria-expanded=\"false\">Menu</button>\n    <div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">Docs</a><a href=\"#\">About</a></div>\n  </nav>\n</div>",
    "css": ".soft-navbar-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-navbar-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-navbar-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-navbar-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-navbar-v2 .btn:hover{filter:brightness(1.12)}\n.soft-navbar-v2 .nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}\n.soft-navbar-v2 .links{display:flex;gap:1rem}\n.soft-navbar-v2 a{color:var(--text);text-decoration:none}\n.soft-navbar-v2 .toggle{display:none}\n@media(max-width:480px){.soft-navbar-v2 .toggle{display:block}.soft-navbar-v2 .links{display:none;width:100%;flex-direction:column}.soft-navbar-v2 .links.open{display:flex}}\n.soft-navbar-v2 .btn{border-radius:99px}\n.soft-navbar-v2 .nav{flex-direction:column;border-width:0 0 4px;border-color:var(--brand)}\n.soft-navbar-v2 strong{font-size:1.4rem;letter-spacing:.15em}\n.soft-navbar-v2 a{padding-bottom:.2rem;border-bottom:2px solid transparent}\n.soft-navbar-v2 a:hover{border-color:var(--brand)}@media(max-width:480px){.soft-navbar-v2 .links{align-items:center}}",
    "js": "document.querySelectorAll(\".soft-navbar-v2\").forEach((R) => {\n  const t = R.querySelector(\".toggle\");\n  t.onclick = () => t.setAttribute(\"aria-expanded\", R.querySelector(\".links\").classList.toggle(\"open\"));\n  R.querySelectorAll(\"a\").forEach((a) => (a.onclick = (e) => e.preventDefault()));\n});"
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-navbar-v2\">\n  <nav class=\"box nav\">\n    <strong>Brand</strong>\n    <button class=\"btn toggle\" aria-expanded=\"false\">Menu</button>\n    <div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">Docs</a><a href=\"#\">About</a></div>\n  </nav>\n</div>",
    "css": ".sharp-navbar-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-navbar-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-navbar-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-navbar-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-navbar-v2 .btn:hover{filter:brightness(1.12)}\n.sharp-navbar-v2 .nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}\n.sharp-navbar-v2 .links{display:flex;gap:1rem}\n.sharp-navbar-v2 a{color:var(--text);text-decoration:none}\n.sharp-navbar-v2 .toggle{display:none}\n@media(max-width:480px){.sharp-navbar-v2 .toggle{display:block}.sharp-navbar-v2 .links{display:none;width:100%;flex-direction:column}.sharp-navbar-v2 .links.open{display:flex}}\n.sharp-navbar-v2 .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}\n.sharp-navbar-v2 .nav{flex-direction:column;border-width:0 0 4px;border-color:var(--brand)}\n.sharp-navbar-v2 strong{font-size:1.4rem;letter-spacing:.15em}\n.sharp-navbar-v2 a{padding-bottom:.2rem;border-bottom:2px solid transparent}\n.sharp-navbar-v2 a:hover{border-color:var(--brand)}@media(max-width:480px){.sharp-navbar-v2 .links{align-items:center}}",
    "js": "document.querySelectorAll(\".sharp-navbar-v2\").forEach((R) => {\n  const t = R.querySelector(\".toggle\");\n  t.onclick = () => t.setAttribute(\"aria-expanded\", R.querySelector(\".links\").classList.toggle(\"open\"));\n  R.querySelectorAll(\"a\").forEach((a) => (a.onclick = (e) => e.preventDefault()));\n});"
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-navbar-v2\">\n  <nav class=\"box nav\">\n    <strong>Brand</strong>\n    <button class=\"btn toggle\" aria-expanded=\"false\">Menu</button>\n    <div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">Docs</a><a href=\"#\">About</a></div>\n  </nav>\n</div>",
    "css": ".midnight-navbar-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-navbar-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-navbar-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-navbar-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-navbar-v2 .btn:hover{filter:brightness(1.12)}\n.midnight-navbar-v2 .nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}\n.midnight-navbar-v2 .links{display:flex;gap:1rem}\n.midnight-navbar-v2 a{color:var(--text);text-decoration:none}\n.midnight-navbar-v2 .toggle{display:none}\n@media(max-width:480px){.midnight-navbar-v2 .toggle{display:block}.midnight-navbar-v2 .links{display:none;width:100%;flex-direction:column}.midnight-navbar-v2 .links.open{display:flex}}\n.midnight-navbar-v2 .nav{flex-direction:column;border-width:0 0 4px;border-color:var(--brand)}\n.midnight-navbar-v2 strong{font-size:1.4rem;letter-spacing:.15em}\n.midnight-navbar-v2 a{padding-bottom:.2rem;border-bottom:2px solid transparent}\n.midnight-navbar-v2 a:hover{border-color:var(--brand)}@media(max-width:480px){.midnight-navbar-v2 .links{align-items:center}}",
    "js": "document.querySelectorAll(\".midnight-navbar-v2\").forEach((R) => {\n  const t = R.querySelector(\".toggle\");\n  t.onclick = () => t.setAttribute(\"aria-expanded\", R.querySelector(\".links\").classList.toggle(\"open\"));\n  R.querySelectorAll(\"a\").forEach((a) => (a.onclick = (e) => e.preventDefault()));\n});"
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-navbar-v2\">\n  <nav class=\"box nav\">\n    <strong>Brand</strong>\n    <button class=\"btn toggle\" aria-expanded=\"false\">Menu</button>\n    <div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">Docs</a><a href=\"#\">About</a></div>\n  </nav>\n</div>",
    "css": ".neon-navbar-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-navbar-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-navbar-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-navbar-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-navbar-v2 .btn:hover{filter:brightness(1.12)}\n.neon-navbar-v2 .nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}\n.neon-navbar-v2 .links{display:flex;gap:1rem}\n.neon-navbar-v2 a{color:var(--text);text-decoration:none}\n.neon-navbar-v2 .toggle{display:none}\n@media(max-width:480px){.neon-navbar-v2 .toggle{display:block}.neon-navbar-v2 .links{display:none;width:100%;flex-direction:column}.neon-navbar-v2 .links.open{display:flex}}\n.neon-navbar-v2 .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}\n.neon-navbar-v2 .nav{flex-direction:column;border-width:0 0 4px;border-color:var(--brand)}\n.neon-navbar-v2 strong{font-size:1.4rem;letter-spacing:.15em}\n.neon-navbar-v2 a{padding-bottom:.2rem;border-bottom:2px solid transparent}\n.neon-navbar-v2 a:hover{border-color:var(--brand)}@media(max-width:480px){.neon-navbar-v2 .links{align-items:center}}",
    "js": "document.querySelectorAll(\".neon-navbar-v2\").forEach((R) => {\n  const t = R.querySelector(\".toggle\");\n  t.onclick = () => t.setAttribute(\"aria-expanded\", R.querySelector(\".links\").classList.toggle(\"open\"));\n  R.querySelectorAll(\"a\").forEach((a) => (a.onclick = (e) => e.preventDefault()));\n});"
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-navbar-v2\">\n  <nav class=\"box nav\">\n    <strong>Brand</strong>\n    <button class=\"btn toggle\" aria-expanded=\"false\">Menu</button>\n    <div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">Docs</a><a href=\"#\">About</a></div>\n  </nav>\n</div>",
    "css": ".aurora-navbar-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-navbar-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-navbar-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-navbar-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-navbar-v2 .btn:hover{filter:brightness(1.12)}\n.aurora-navbar-v2 .nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}\n.aurora-navbar-v2 .links{display:flex;gap:1rem}\n.aurora-navbar-v2 a{color:var(--text);text-decoration:none}\n.aurora-navbar-v2 .toggle{display:none}\n@media(max-width:480px){.aurora-navbar-v2 .toggle{display:block}.aurora-navbar-v2 .links{display:none;width:100%;flex-direction:column}.aurora-navbar-v2 .links.open{display:flex}}\n.aurora-navbar-v2 .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}\n.aurora-navbar-v2 .nav{flex-direction:column;border-width:0 0 4px;border-color:var(--brand)}\n.aurora-navbar-v2 strong{font-size:1.4rem;letter-spacing:.15em}\n.aurora-navbar-v2 a{padding-bottom:.2rem;border-bottom:2px solid transparent}\n.aurora-navbar-v2 a:hover{border-color:var(--brand)}@media(max-width:480px){.aurora-navbar-v2 .links{align-items:center}}",
    "js": "document.querySelectorAll(\".aurora-navbar-v2\").forEach((R) => {\n  const t = R.querySelector(\".toggle\");\n  t.onclick = () => t.setAttribute(\"aria-expanded\", R.querySelector(\".links\").classList.toggle(\"open\"));\n  R.querySelectorAll(\"a\").forEach((a) => (a.onclick = (e) => e.preventDefault()));\n});"
   }
  ]
 },
 {
  "id": "tables",
  "name": "Table",
  "category": "Layout",
  "description": "Click Grade to sort (sample data).",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-tables\">\n  <table class=\"box\">\n    <thead><tr><th>Name</th><th><button class=\"sort\">Grade &#8597;</button></th></tr></thead>\n    <tbody><tr><td>Student 1</td><td>85</td></tr><tr><td>Student 2</td><td>92</td></tr><tr><td>Student 3</td><td>78</td></tr></tbody>\n  </table>\n</div>",
    "css": ".clean-tables{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-tables *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-tables .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-tables table{width:100%;border-collapse:separate;border-spacing:0}\n.clean-tables th,.clean-tables td{text-align:left;padding:.5rem;border-bottom:1px solid var(--line)}\n.clean-tables .sort{background:none;border:0;color:var(--brand);font:inherit;font-weight:700;cursor:pointer}",
    "js": "document.querySelectorAll(\".clean-tables\").forEach((R) => {\n  let up = false;\n  R.querySelector(\".sort\").onclick = () => {\n    up = !up;\n    const body = R.querySelector(\"tbody\");\n    const value = (row) => Number(row.cells[1].textContent);\n    body.append(...[...body.rows].sort((a, b) => (up ? value(a) - value(b) : value(b) - value(a))));\n  };\n});"
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-tables\">\n  <table class=\"box\">\n    <thead><tr><th>Name</th><th><button class=\"sort\">Grade &#8597;</button></th></tr></thead>\n    <tbody><tr><td>Student 1</td><td>85</td></tr><tr><td>Student 2</td><td>92</td></tr><tr><td>Student 3</td><td>78</td></tr></tbody>\n  </table>\n</div>",
    "css": ".soft-tables{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-tables *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-tables .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-tables table{width:100%;border-collapse:separate;border-spacing:0}\n.soft-tables th,.soft-tables td{text-align:left;padding:.5rem;border-bottom:1px solid var(--line)}\n.soft-tables .sort{background:none;border:0;color:var(--brand);font:inherit;font-weight:700;cursor:pointer}",
    "js": "document.querySelectorAll(\".soft-tables\").forEach((R) => {\n  let up = false;\n  R.querySelector(\".sort\").onclick = () => {\n    up = !up;\n    const body = R.querySelector(\"tbody\");\n    const value = (row) => Number(row.cells[1].textContent);\n    body.append(...[...body.rows].sort((a, b) => (up ? value(a) - value(b) : value(b) - value(a))));\n  };\n});"
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-tables\">\n  <table class=\"box\">\n    <thead><tr><th>Name</th><th><button class=\"sort\">Grade &#8597;</button></th></tr></thead>\n    <tbody><tr><td>Student 1</td><td>85</td></tr><tr><td>Student 2</td><td>92</td></tr><tr><td>Student 3</td><td>78</td></tr></tbody>\n  </table>\n</div>",
    "css": ".sharp-tables{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-tables *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-tables .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-tables table{width:100%;border-collapse:separate;border-spacing:0}\n.sharp-tables th,.sharp-tables td{text-align:left;padding:.5rem;border-bottom:1px solid var(--line)}\n.sharp-tables .sort{background:none;border:0;color:var(--brand);font:inherit;font-weight:700;cursor:pointer}",
    "js": "document.querySelectorAll(\".sharp-tables\").forEach((R) => {\n  let up = false;\n  R.querySelector(\".sort\").onclick = () => {\n    up = !up;\n    const body = R.querySelector(\"tbody\");\n    const value = (row) => Number(row.cells[1].textContent);\n    body.append(...[...body.rows].sort((a, b) => (up ? value(a) - value(b) : value(b) - value(a))));\n  };\n});"
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-tables\">\n  <table class=\"box\">\n    <thead><tr><th>Name</th><th><button class=\"sort\">Grade &#8597;</button></th></tr></thead>\n    <tbody><tr><td>Student 1</td><td>85</td></tr><tr><td>Student 2</td><td>92</td></tr><tr><td>Student 3</td><td>78</td></tr></tbody>\n  </table>\n</div>",
    "css": ".midnight-tables{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-tables *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-tables .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-tables table{width:100%;border-collapse:separate;border-spacing:0}\n.midnight-tables th,.midnight-tables td{text-align:left;padding:.5rem;border-bottom:1px solid var(--line)}\n.midnight-tables .sort{background:none;border:0;color:var(--brand);font:inherit;font-weight:700;cursor:pointer}",
    "js": "document.querySelectorAll(\".midnight-tables\").forEach((R) => {\n  let up = false;\n  R.querySelector(\".sort\").onclick = () => {\n    up = !up;\n    const body = R.querySelector(\"tbody\");\n    const value = (row) => Number(row.cells[1].textContent);\n    body.append(...[...body.rows].sort((a, b) => (up ? value(a) - value(b) : value(b) - value(a))));\n  };\n});"
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-tables\">\n  <table class=\"box\">\n    <thead><tr><th>Name</th><th><button class=\"sort\">Grade &#8597;</button></th></tr></thead>\n    <tbody><tr><td>Student 1</td><td>85</td></tr><tr><td>Student 2</td><td>92</td></tr><tr><td>Student 3</td><td>78</td></tr></tbody>\n  </table>\n</div>",
    "css": ".neon-tables{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-tables *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-tables .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-tables table{width:100%;border-collapse:separate;border-spacing:0}\n.neon-tables th,.neon-tables td{text-align:left;padding:.5rem;border-bottom:1px solid var(--line)}\n.neon-tables .sort{background:none;border:0;color:var(--brand);font:inherit;font-weight:700;cursor:pointer}",
    "js": "document.querySelectorAll(\".neon-tables\").forEach((R) => {\n  let up = false;\n  R.querySelector(\".sort\").onclick = () => {\n    up = !up;\n    const body = R.querySelector(\"tbody\");\n    const value = (row) => Number(row.cells[1].textContent);\n    body.append(...[...body.rows].sort((a, b) => (up ? value(a) - value(b) : value(b) - value(a))));\n  };\n});"
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-tables\">\n  <table class=\"box\">\n    <thead><tr><th>Name</th><th><button class=\"sort\">Grade &#8597;</button></th></tr></thead>\n    <tbody><tr><td>Student 1</td><td>85</td></tr><tr><td>Student 2</td><td>92</td></tr><tr><td>Student 3</td><td>78</td></tr></tbody>\n  </table>\n</div>",
    "css": ".aurora-tables{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-tables *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-tables .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-tables table{width:100%;border-collapse:separate;border-spacing:0}\n.aurora-tables th,.aurora-tables td{text-align:left;padding:.5rem;border-bottom:1px solid var(--line)}\n.aurora-tables .sort{background:none;border:0;color:var(--brand);font:inherit;font-weight:700;cursor:pointer}",
    "js": "document.querySelectorAll(\".aurora-tables\").forEach((R) => {\n  let up = false;\n  R.querySelector(\".sort\").onclick = () => {\n    up = !up;\n    const body = R.querySelector(\"tbody\");\n    const value = (row) => Number(row.cells[1].textContent);\n    body.append(...[...body.rows].sort((a, b) => (up ? value(a) - value(b) : value(b) - value(a))));\n  };\n});"
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-tables-v2\">\n  <table class=\"box\">\n    <thead><tr><th>Name</th><th><button class=\"sort\">Grade &#8597;</button></th></tr></thead>\n    <tbody><tr><td>Student 1</td><td>85</td></tr><tr><td>Student 2</td><td>92</td></tr><tr><td>Student 3</td><td>78</td></tr></tbody>\n  </table>\n</div>",
    "css": ".clean-tables-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-tables-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-tables-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-tables-v2 table{width:100%;border-collapse:separate;border-spacing:0}\n.clean-tables-v2 th,.clean-tables-v2 td{text-align:left;padding:.5rem;border-bottom:1px solid var(--line)}\n.clean-tables-v2 .sort{background:none;border:0;color:var(--brand);font:inherit;font-weight:700;cursor:pointer}\n.clean-tables-v2 table{background:transparent;border:0;box-shadow:none;border-spacing:0 .5rem;padding:0}\n.clean-tables-v2 tbody td{background:var(--surface);border-block:var(--bw) solid var(--line)}\n.clean-tables-v2 tbody tr:hover td{background:var(--brand);color:var(--on)}",
    "js": "document.querySelectorAll(\".clean-tables-v2\").forEach((R) => {\n  let up = false;\n  R.querySelector(\".sort\").onclick = () => {\n    up = !up;\n    const body = R.querySelector(\"tbody\");\n    const value = (row) => Number(row.cells[1].textContent);\n    body.append(...[...body.rows].sort((a, b) => (up ? value(a) - value(b) : value(b) - value(a))));\n  };\n});"
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-tables-v2\">\n  <table class=\"box\">\n    <thead><tr><th>Name</th><th><button class=\"sort\">Grade &#8597;</button></th></tr></thead>\n    <tbody><tr><td>Student 1</td><td>85</td></tr><tr><td>Student 2</td><td>92</td></tr><tr><td>Student 3</td><td>78</td></tr></tbody>\n  </table>\n</div>",
    "css": ".soft-tables-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-tables-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-tables-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-tables-v2 table{width:100%;border-collapse:separate;border-spacing:0}\n.soft-tables-v2 th,.soft-tables-v2 td{text-align:left;padding:.5rem;border-bottom:1px solid var(--line)}\n.soft-tables-v2 .sort{background:none;border:0;color:var(--brand);font:inherit;font-weight:700;cursor:pointer}\n.soft-tables-v2 table{background:transparent;border:0;box-shadow:none;border-spacing:0 .5rem;padding:0}\n.soft-tables-v2 tbody td{background:var(--surface);border-block:var(--bw) solid var(--line)}\n.soft-tables-v2 tbody tr:hover td{background:var(--brand);color:var(--on)}",
    "js": "document.querySelectorAll(\".soft-tables-v2\").forEach((R) => {\n  let up = false;\n  R.querySelector(\".sort\").onclick = () => {\n    up = !up;\n    const body = R.querySelector(\"tbody\");\n    const value = (row) => Number(row.cells[1].textContent);\n    body.append(...[...body.rows].sort((a, b) => (up ? value(a) - value(b) : value(b) - value(a))));\n  };\n});"
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-tables-v2\">\n  <table class=\"box\">\n    <thead><tr><th>Name</th><th><button class=\"sort\">Grade &#8597;</button></th></tr></thead>\n    <tbody><tr><td>Student 1</td><td>85</td></tr><tr><td>Student 2</td><td>92</td></tr><tr><td>Student 3</td><td>78</td></tr></tbody>\n  </table>\n</div>",
    "css": ".sharp-tables-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-tables-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-tables-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-tables-v2 table{width:100%;border-collapse:separate;border-spacing:0}\n.sharp-tables-v2 th,.sharp-tables-v2 td{text-align:left;padding:.5rem;border-bottom:1px solid var(--line)}\n.sharp-tables-v2 .sort{background:none;border:0;color:var(--brand);font:inherit;font-weight:700;cursor:pointer}\n.sharp-tables-v2 table{background:transparent;border:0;box-shadow:none;border-spacing:0 .5rem;padding:0}\n.sharp-tables-v2 tbody td{background:var(--surface);border-block:var(--bw) solid var(--line)}\n.sharp-tables-v2 tbody tr:hover td{background:var(--brand);color:var(--on)}",
    "js": "document.querySelectorAll(\".sharp-tables-v2\").forEach((R) => {\n  let up = false;\n  R.querySelector(\".sort\").onclick = () => {\n    up = !up;\n    const body = R.querySelector(\"tbody\");\n    const value = (row) => Number(row.cells[1].textContent);\n    body.append(...[...body.rows].sort((a, b) => (up ? value(a) - value(b) : value(b) - value(a))));\n  };\n});"
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-tables-v2\">\n  <table class=\"box\">\n    <thead><tr><th>Name</th><th><button class=\"sort\">Grade &#8597;</button></th></tr></thead>\n    <tbody><tr><td>Student 1</td><td>85</td></tr><tr><td>Student 2</td><td>92</td></tr><tr><td>Student 3</td><td>78</td></tr></tbody>\n  </table>\n</div>",
    "css": ".midnight-tables-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-tables-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-tables-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-tables-v2 table{width:100%;border-collapse:separate;border-spacing:0}\n.midnight-tables-v2 th,.midnight-tables-v2 td{text-align:left;padding:.5rem;border-bottom:1px solid var(--line)}\n.midnight-tables-v2 .sort{background:none;border:0;color:var(--brand);font:inherit;font-weight:700;cursor:pointer}\n.midnight-tables-v2 table{background:transparent;border:0;box-shadow:none;border-spacing:0 .5rem;padding:0}\n.midnight-tables-v2 tbody td{background:var(--surface);border-block:var(--bw) solid var(--line)}\n.midnight-tables-v2 tbody tr:hover td{background:var(--brand);color:var(--on)}",
    "js": "document.querySelectorAll(\".midnight-tables-v2\").forEach((R) => {\n  let up = false;\n  R.querySelector(\".sort\").onclick = () => {\n    up = !up;\n    const body = R.querySelector(\"tbody\");\n    const value = (row) => Number(row.cells[1].textContent);\n    body.append(...[...body.rows].sort((a, b) => (up ? value(a) - value(b) : value(b) - value(a))));\n  };\n});"
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-tables-v2\">\n  <table class=\"box\">\n    <thead><tr><th>Name</th><th><button class=\"sort\">Grade &#8597;</button></th></tr></thead>\n    <tbody><tr><td>Student 1</td><td>85</td></tr><tr><td>Student 2</td><td>92</td></tr><tr><td>Student 3</td><td>78</td></tr></tbody>\n  </table>\n</div>",
    "css": ".neon-tables-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-tables-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-tables-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-tables-v2 table{width:100%;border-collapse:separate;border-spacing:0}\n.neon-tables-v2 th,.neon-tables-v2 td{text-align:left;padding:.5rem;border-bottom:1px solid var(--line)}\n.neon-tables-v2 .sort{background:none;border:0;color:var(--brand);font:inherit;font-weight:700;cursor:pointer}\n.neon-tables-v2 table{background:transparent;border:0;box-shadow:none;border-spacing:0 .5rem;padding:0}\n.neon-tables-v2 tbody td{background:var(--surface);border-block:var(--bw) solid var(--line)}\n.neon-tables-v2 tbody tr:hover td{background:var(--brand);color:var(--on)}",
    "js": "document.querySelectorAll(\".neon-tables-v2\").forEach((R) => {\n  let up = false;\n  R.querySelector(\".sort\").onclick = () => {\n    up = !up;\n    const body = R.querySelector(\"tbody\");\n    const value = (row) => Number(row.cells[1].textContent);\n    body.append(...[...body.rows].sort((a, b) => (up ? value(a) - value(b) : value(b) - value(a))));\n  };\n});"
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-tables-v2\">\n  <table class=\"box\">\n    <thead><tr><th>Name</th><th><button class=\"sort\">Grade &#8597;</button></th></tr></thead>\n    <tbody><tr><td>Student 1</td><td>85</td></tr><tr><td>Student 2</td><td>92</td></tr><tr><td>Student 3</td><td>78</td></tr></tbody>\n  </table>\n</div>",
    "css": ".aurora-tables-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-tables-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-tables-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-tables-v2 table{width:100%;border-collapse:separate;border-spacing:0}\n.aurora-tables-v2 th,.aurora-tables-v2 td{text-align:left;padding:.5rem;border-bottom:1px solid var(--line)}\n.aurora-tables-v2 .sort{background:none;border:0;color:var(--brand);font:inherit;font-weight:700;cursor:pointer}\n.aurora-tables-v2 table{background:transparent;border:0;box-shadow:none;border-spacing:0 .5rem;padding:0}\n.aurora-tables-v2 tbody td{background:var(--surface);border-block:var(--bw) solid var(--line)}\n.aurora-tables-v2 tbody tr:hover td{background:var(--brand);color:var(--on)}",
    "js": "document.querySelectorAll(\".aurora-tables-v2\").forEach((R) => {\n  let up = false;\n  R.querySelector(\".sort\").onclick = () => {\n    up = !up;\n    const body = R.querySelector(\"tbody\");\n    const value = (row) => Number(row.cells[1].textContent);\n    body.append(...[...body.rows].sort((a, b) => (up ? value(a) - value(b) : value(b) - value(a))));\n  };\n});"
   }
  ]
 },
 {
  "id": "accordion",
  "name": "Accordion",
  "category": "Layout",
  "description": "Built with details, no JavaScript.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-accordion\">\n  <details class=\"box\" open><summary>What is this?</summary><p>A small UI component.</p></details>\n  <details class=\"box\"><summary>Is it free?</summary><p>Yes, it is part of this project.</p></details>\n</div>",
    "css": ".clean-accordion{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-accordion *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-accordion .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-accordion details{margin-bottom:.6rem}\n.clean-accordion summary{cursor:pointer;font-weight:700;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-accordion\">\n  <details class=\"box\" open><summary>What is this?</summary><p>A small UI component.</p></details>\n  <details class=\"box\"><summary>Is it free?</summary><p>Yes, it is part of this project.</p></details>\n</div>",
    "css": ".soft-accordion{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-accordion *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-accordion .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-accordion details{margin-bottom:.6rem}\n.soft-accordion summary{cursor:pointer;font-weight:700;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-accordion\">\n  <details class=\"box\" open><summary>What is this?</summary><p>A small UI component.</p></details>\n  <details class=\"box\"><summary>Is it free?</summary><p>Yes, it is part of this project.</p></details>\n</div>",
    "css": ".sharp-accordion{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-accordion *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-accordion .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-accordion details{margin-bottom:.6rem}\n.sharp-accordion summary{cursor:pointer;font-weight:700;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-accordion\">\n  <details class=\"box\" open><summary>What is this?</summary><p>A small UI component.</p></details>\n  <details class=\"box\"><summary>Is it free?</summary><p>Yes, it is part of this project.</p></details>\n</div>",
    "css": ".midnight-accordion{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-accordion *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-accordion .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-accordion details{margin-bottom:.6rem}\n.midnight-accordion summary{cursor:pointer;font-weight:700;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-accordion\">\n  <details class=\"box\" open><summary>What is this?</summary><p>A small UI component.</p></details>\n  <details class=\"box\"><summary>Is it free?</summary><p>Yes, it is part of this project.</p></details>\n</div>",
    "css": ".neon-accordion{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-accordion *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-accordion .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-accordion details{margin-bottom:.6rem}\n.neon-accordion summary{cursor:pointer;font-weight:700;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-accordion\">\n  <details class=\"box\" open><summary>What is this?</summary><p>A small UI component.</p></details>\n  <details class=\"box\"><summary>Is it free?</summary><p>Yes, it is part of this project.</p></details>\n</div>",
    "css": ".aurora-accordion{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-accordion *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-accordion .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-accordion details{margin-bottom:.6rem}\n.aurora-accordion summary{cursor:pointer;font-weight:700;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-accordion-v2\">\n  <details class=\"box\" open><summary>What is this?</summary><p>A small UI component.</p></details>\n  <details class=\"box\"><summary>Is it free?</summary><p>Yes, it is part of this project.</p></details>\n</div>",
    "css": ".clean-accordion-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-accordion-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-accordion-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-accordion-v2 details{margin-bottom:.6rem}\n.clean-accordion-v2 summary{cursor:pointer;font-weight:700;color:var(--brand)}\n.clean-accordion-v2 details{margin:0;border-width:0 0 2px;box-shadow:none;border-radius:0}\n.clean-accordion-v2 summary{list-style:none;display:flex;justify-content:space-between}\n.clean-accordion-v2 summary::after{content:'+';font-size:1.4rem}\n.clean-accordion-v2 details[open] summary::after{content:'\\2212'}",
    "js": ""
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-accordion-v2\">\n  <details class=\"box\" open><summary>What is this?</summary><p>A small UI component.</p></details>\n  <details class=\"box\"><summary>Is it free?</summary><p>Yes, it is part of this project.</p></details>\n</div>",
    "css": ".soft-accordion-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-accordion-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-accordion-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-accordion-v2 details{margin-bottom:.6rem}\n.soft-accordion-v2 summary{cursor:pointer;font-weight:700;color:var(--brand)}\n.soft-accordion-v2 details{margin:0;border-width:0 0 2px;box-shadow:none;border-radius:0}\n.soft-accordion-v2 summary{list-style:none;display:flex;justify-content:space-between}\n.soft-accordion-v2 summary::after{content:'+';font-size:1.4rem}\n.soft-accordion-v2 details[open] summary::after{content:'\\2212'}",
    "js": ""
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-accordion-v2\">\n  <details class=\"box\" open><summary>What is this?</summary><p>A small UI component.</p></details>\n  <details class=\"box\"><summary>Is it free?</summary><p>Yes, it is part of this project.</p></details>\n</div>",
    "css": ".sharp-accordion-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-accordion-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-accordion-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-accordion-v2 details{margin-bottom:.6rem}\n.sharp-accordion-v2 summary{cursor:pointer;font-weight:700;color:var(--brand)}\n.sharp-accordion-v2 details{margin:0;border-width:0 0 2px;box-shadow:none;border-radius:0}\n.sharp-accordion-v2 summary{list-style:none;display:flex;justify-content:space-between}\n.sharp-accordion-v2 summary::after{content:'+';font-size:1.4rem}\n.sharp-accordion-v2 details[open] summary::after{content:'\\2212'}",
    "js": ""
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-accordion-v2\">\n  <details class=\"box\" open><summary>What is this?</summary><p>A small UI component.</p></details>\n  <details class=\"box\"><summary>Is it free?</summary><p>Yes, it is part of this project.</p></details>\n</div>",
    "css": ".midnight-accordion-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-accordion-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-accordion-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-accordion-v2 details{margin-bottom:.6rem}\n.midnight-accordion-v2 summary{cursor:pointer;font-weight:700;color:var(--brand)}\n.midnight-accordion-v2 details{margin:0;border-width:0 0 2px;box-shadow:none;border-radius:0}\n.midnight-accordion-v2 summary{list-style:none;display:flex;justify-content:space-between}\n.midnight-accordion-v2 summary::after{content:'+';font-size:1.4rem}\n.midnight-accordion-v2 details[open] summary::after{content:'\\2212'}",
    "js": ""
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-accordion-v2\">\n  <details class=\"box\" open><summary>What is this?</summary><p>A small UI component.</p></details>\n  <details class=\"box\"><summary>Is it free?</summary><p>Yes, it is part of this project.</p></details>\n</div>",
    "css": ".neon-accordion-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-accordion-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-accordion-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-accordion-v2 details{margin-bottom:.6rem}\n.neon-accordion-v2 summary{cursor:pointer;font-weight:700;color:var(--brand)}\n.neon-accordion-v2 details{margin:0;border-width:0 0 2px;box-shadow:none;border-radius:0}\n.neon-accordion-v2 summary{list-style:none;display:flex;justify-content:space-between}\n.neon-accordion-v2 summary::after{content:'+';font-size:1.4rem}\n.neon-accordion-v2 details[open] summary::after{content:'\\2212'}",
    "js": ""
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-accordion-v2\">\n  <details class=\"box\" open><summary>What is this?</summary><p>A small UI component.</p></details>\n  <details class=\"box\"><summary>Is it free?</summary><p>Yes, it is part of this project.</p></details>\n</div>",
    "css": ".aurora-accordion-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-accordion-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-accordion-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-accordion-v2 details{margin-bottom:.6rem}\n.aurora-accordion-v2 summary{cursor:pointer;font-weight:700;color:var(--brand)}\n.aurora-accordion-v2 details{margin:0;border-width:0 0 2px;box-shadow:none;border-radius:0}\n.aurora-accordion-v2 summary{list-style:none;display:flex;justify-content:space-between}\n.aurora-accordion-v2 summary::after{content:'+';font-size:1.4rem}\n.aurora-accordion-v2 details[open] summary::after{content:'\\2212'}",
    "js": ""
   }
  ]
 },
 {
  "id": "modal",
  "name": "Modal",
  "category": "Feedback",
  "description": "A dialog window.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-modal\">\n  <button class=\"btn open\">Open modal</button>\n  <dialog class=\"box\">\n    <h4>Welcome</h4><p>This is a modal.</p>\n    <form method=\"dialog\"><button class=\"btn\">Close</button></form>\n  </dialog>\n</div>",
    "css": ".clean-modal{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-modal *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-modal .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-modal .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-modal .btn:hover{filter:brightness(1.12)}\n.clean-modal dialog{color:var(--text);max-width:16rem}\n.clean-modal dialog::backdrop{background:#0009}\n.clean-modal h4{margin:0}",
    "js": "document.querySelectorAll(\".clean-modal\").forEach((R) => {\n  R.querySelector(\".open\").onclick = () => R.querySelector(\"dialog\").showModal();\n});"
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-modal\">\n  <button class=\"btn open\">Open modal</button>\n  <dialog class=\"box\">\n    <h4>Welcome</h4><p>This is a modal.</p>\n    <form method=\"dialog\"><button class=\"btn\">Close</button></form>\n  </dialog>\n</div>",
    "css": ".soft-modal{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-modal *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-modal .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-modal .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-modal .btn:hover{filter:brightness(1.12)}\n.soft-modal dialog{color:var(--text);max-width:16rem}\n.soft-modal dialog::backdrop{background:#0009}\n.soft-modal h4{margin:0}\n.soft-modal .btn{border-radius:99px}",
    "js": "document.querySelectorAll(\".soft-modal\").forEach((R) => {\n  R.querySelector(\".open\").onclick = () => R.querySelector(\"dialog\").showModal();\n});"
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-modal\">\n  <button class=\"btn open\">Open modal</button>\n  <dialog class=\"box\">\n    <h4>Welcome</h4><p>This is a modal.</p>\n    <form method=\"dialog\"><button class=\"btn\">Close</button></form>\n  </dialog>\n</div>",
    "css": ".sharp-modal{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-modal *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-modal .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-modal .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-modal .btn:hover{filter:brightness(1.12)}\n.sharp-modal dialog{color:var(--text);max-width:16rem}\n.sharp-modal dialog::backdrop{background:#0009}\n.sharp-modal h4{margin:0}\n.sharp-modal .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}",
    "js": "document.querySelectorAll(\".sharp-modal\").forEach((R) => {\n  R.querySelector(\".open\").onclick = () => R.querySelector(\"dialog\").showModal();\n});"
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-modal\">\n  <button class=\"btn open\">Open modal</button>\n  <dialog class=\"box\">\n    <h4>Welcome</h4><p>This is a modal.</p>\n    <form method=\"dialog\"><button class=\"btn\">Close</button></form>\n  </dialog>\n</div>",
    "css": ".midnight-modal{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-modal *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-modal .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-modal .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-modal .btn:hover{filter:brightness(1.12)}\n.midnight-modal dialog{color:var(--text);max-width:16rem}\n.midnight-modal dialog::backdrop{background:#0009}\n.midnight-modal h4{margin:0}",
    "js": "document.querySelectorAll(\".midnight-modal\").forEach((R) => {\n  R.querySelector(\".open\").onclick = () => R.querySelector(\"dialog\").showModal();\n});"
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-modal\">\n  <button class=\"btn open\">Open modal</button>\n  <dialog class=\"box\">\n    <h4>Welcome</h4><p>This is a modal.</p>\n    <form method=\"dialog\"><button class=\"btn\">Close</button></form>\n  </dialog>\n</div>",
    "css": ".neon-modal{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-modal *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-modal .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-modal .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-modal .btn:hover{filter:brightness(1.12)}\n.neon-modal dialog{color:var(--text);max-width:16rem}\n.neon-modal dialog::backdrop{background:#0009}\n.neon-modal h4{margin:0}\n.neon-modal .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}",
    "js": "document.querySelectorAll(\".neon-modal\").forEach((R) => {\n  R.querySelector(\".open\").onclick = () => R.querySelector(\"dialog\").showModal();\n});"
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-modal\">\n  <button class=\"btn open\">Open modal</button>\n  <dialog class=\"box\">\n    <h4>Welcome</h4><p>This is a modal.</p>\n    <form method=\"dialog\"><button class=\"btn\">Close</button></form>\n  </dialog>\n</div>",
    "css": ".aurora-modal{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-modal *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-modal .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-modal .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-modal .btn:hover{filter:brightness(1.12)}\n.aurora-modal dialog{color:var(--text);max-width:16rem}\n.aurora-modal dialog::backdrop{background:#0009}\n.aurora-modal h4{margin:0}\n.aurora-modal .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}",
    "js": "document.querySelectorAll(\".aurora-modal\").forEach((R) => {\n  R.querySelector(\".open\").onclick = () => R.querySelector(\"dialog\").showModal();\n});"
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-modal-v2\">\n  <button class=\"btn open\">Open modal</button>\n  <dialog class=\"box\">\n    <h4>Welcome</h4><p>This is a modal.</p>\n    <form method=\"dialog\"><button class=\"btn\">Close</button></form>\n  </dialog>\n</div>",
    "css": ".clean-modal-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-modal-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-modal-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-modal-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-modal-v2 .btn:hover{filter:brightness(1.12)}\n.clean-modal-v2 dialog{color:var(--text);max-width:16rem}\n.clean-modal-v2 dialog::backdrop{background:#0009}\n.clean-modal-v2 h4{margin:0}\n.clean-modal-v2 dialog{width:100%;max-width:100%;margin:auto 0 0;text-align:center;border-width:6px 0 0;border-color:var(--brand);border-radius:var(--radius) var(--radius) 0 0}",
    "js": "document.querySelectorAll(\".clean-modal-v2\").forEach((R) => {\n  R.querySelector(\".open\").onclick = () => R.querySelector(\"dialog\").showModal();\n});"
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-modal-v2\">\n  <button class=\"btn open\">Open modal</button>\n  <dialog class=\"box\">\n    <h4>Welcome</h4><p>This is a modal.</p>\n    <form method=\"dialog\"><button class=\"btn\">Close</button></form>\n  </dialog>\n</div>",
    "css": ".soft-modal-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-modal-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-modal-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-modal-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-modal-v2 .btn:hover{filter:brightness(1.12)}\n.soft-modal-v2 dialog{color:var(--text);max-width:16rem}\n.soft-modal-v2 dialog::backdrop{background:#0009}\n.soft-modal-v2 h4{margin:0}\n.soft-modal-v2 .btn{border-radius:99px}\n.soft-modal-v2 dialog{width:100%;max-width:100%;margin:auto 0 0;text-align:center;border-width:6px 0 0;border-color:var(--brand);border-radius:var(--radius) var(--radius) 0 0}",
    "js": "document.querySelectorAll(\".soft-modal-v2\").forEach((R) => {\n  R.querySelector(\".open\").onclick = () => R.querySelector(\"dialog\").showModal();\n});"
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-modal-v2\">\n  <button class=\"btn open\">Open modal</button>\n  <dialog class=\"box\">\n    <h4>Welcome</h4><p>This is a modal.</p>\n    <form method=\"dialog\"><button class=\"btn\">Close</button></form>\n  </dialog>\n</div>",
    "css": ".sharp-modal-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-modal-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-modal-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-modal-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-modal-v2 .btn:hover{filter:brightness(1.12)}\n.sharp-modal-v2 dialog{color:var(--text);max-width:16rem}\n.sharp-modal-v2 dialog::backdrop{background:#0009}\n.sharp-modal-v2 h4{margin:0}\n.sharp-modal-v2 .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}\n.sharp-modal-v2 dialog{width:100%;max-width:100%;margin:auto 0 0;text-align:center;border-width:6px 0 0;border-color:var(--brand);border-radius:var(--radius) var(--radius) 0 0}",
    "js": "document.querySelectorAll(\".sharp-modal-v2\").forEach((R) => {\n  R.querySelector(\".open\").onclick = () => R.querySelector(\"dialog\").showModal();\n});"
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-modal-v2\">\n  <button class=\"btn open\">Open modal</button>\n  <dialog class=\"box\">\n    <h4>Welcome</h4><p>This is a modal.</p>\n    <form method=\"dialog\"><button class=\"btn\">Close</button></form>\n  </dialog>\n</div>",
    "css": ".midnight-modal-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-modal-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-modal-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-modal-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-modal-v2 .btn:hover{filter:brightness(1.12)}\n.midnight-modal-v2 dialog{color:var(--text);max-width:16rem}\n.midnight-modal-v2 dialog::backdrop{background:#0009}\n.midnight-modal-v2 h4{margin:0}\n.midnight-modal-v2 dialog{width:100%;max-width:100%;margin:auto 0 0;text-align:center;border-width:6px 0 0;border-color:var(--brand);border-radius:var(--radius) var(--radius) 0 0}",
    "js": "document.querySelectorAll(\".midnight-modal-v2\").forEach((R) => {\n  R.querySelector(\".open\").onclick = () => R.querySelector(\"dialog\").showModal();\n});"
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-modal-v2\">\n  <button class=\"btn open\">Open modal</button>\n  <dialog class=\"box\">\n    <h4>Welcome</h4><p>This is a modal.</p>\n    <form method=\"dialog\"><button class=\"btn\">Close</button></form>\n  </dialog>\n</div>",
    "css": ".neon-modal-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-modal-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-modal-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-modal-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-modal-v2 .btn:hover{filter:brightness(1.12)}\n.neon-modal-v2 dialog{color:var(--text);max-width:16rem}\n.neon-modal-v2 dialog::backdrop{background:#0009}\n.neon-modal-v2 h4{margin:0}\n.neon-modal-v2 .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}\n.neon-modal-v2 dialog{width:100%;max-width:100%;margin:auto 0 0;text-align:center;border-width:6px 0 0;border-color:var(--brand);border-radius:var(--radius) var(--radius) 0 0}",
    "js": "document.querySelectorAll(\".neon-modal-v2\").forEach((R) => {\n  R.querySelector(\".open\").onclick = () => R.querySelector(\"dialog\").showModal();\n});"
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-modal-v2\">\n  <button class=\"btn open\">Open modal</button>\n  <dialog class=\"box\">\n    <h4>Welcome</h4><p>This is a modal.</p>\n    <form method=\"dialog\"><button class=\"btn\">Close</button></form>\n  </dialog>\n</div>",
    "css": ".aurora-modal-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-modal-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-modal-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-modal-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-modal-v2 .btn:hover{filter:brightness(1.12)}\n.aurora-modal-v2 dialog{color:var(--text);max-width:16rem}\n.aurora-modal-v2 dialog::backdrop{background:#0009}\n.aurora-modal-v2 h4{margin:0}\n.aurora-modal-v2 .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}\n.aurora-modal-v2 dialog{width:100%;max-width:100%;margin:auto 0 0;text-align:center;border-width:6px 0 0;border-color:var(--brand);border-radius:var(--radius) var(--radius) 0 0}",
    "js": "document.querySelectorAll(\".aurora-modal-v2\").forEach((R) => {\n  R.querySelector(\".open\").onclick = () => R.querySelector(\"dialog\").showModal();\n});"
   }
  ]
 },
 {
  "id": "progress",
  "name": "Progress bar",
  "category": "Feedback",
  "description": "Press the button to advance.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-progress\">\n  <div class=\"bar\" role=\"progressbar\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"><span></span></div>\n  <button class=\"btn\">Add 20%</button>\n</div>",
    "css": ".clean-progress{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-progress *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-progress .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-progress .btn:hover{filter:brightness(1.12)}\n.clean-progress .bar{height:1rem;margin-bottom:.8rem;background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);overflow:hidden}\n.clean-progress .bar span{display:block;height:100%;width:40%;background:var(--brand);transition:width .4s}",
    "js": "document.querySelectorAll(\".clean-progress\").forEach((R) => {\n  let value = 40;\n  R.querySelector(\".btn\").onclick = () => {\n    value = value >= 100 ? 0 : value + 20;\n    R.querySelector(\".bar span\").style.width = value + \"%\";\n    R.querySelector(\".bar\").setAttribute(\"aria-valuenow\", value);\n  };\n});"
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-progress\">\n  <div class=\"bar\" role=\"progressbar\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"><span></span></div>\n  <button class=\"btn\">Add 20%</button>\n</div>",
    "css": ".soft-progress{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-progress *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-progress .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-progress .btn:hover{filter:brightness(1.12)}\n.soft-progress .bar{height:1rem;margin-bottom:.8rem;background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);overflow:hidden}\n.soft-progress .bar span{display:block;height:100%;width:40%;background:var(--brand);transition:width .4s}\n.soft-progress .btn{border-radius:99px}",
    "js": "document.querySelectorAll(\".soft-progress\").forEach((R) => {\n  let value = 40;\n  R.querySelector(\".btn\").onclick = () => {\n    value = value >= 100 ? 0 : value + 20;\n    R.querySelector(\".bar span\").style.width = value + \"%\";\n    R.querySelector(\".bar\").setAttribute(\"aria-valuenow\", value);\n  };\n});"
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-progress\">\n  <div class=\"bar\" role=\"progressbar\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"><span></span></div>\n  <button class=\"btn\">Add 20%</button>\n</div>",
    "css": ".sharp-progress{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-progress *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-progress .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-progress .btn:hover{filter:brightness(1.12)}\n.sharp-progress .bar{height:1rem;margin-bottom:.8rem;background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);overflow:hidden}\n.sharp-progress .bar span{display:block;height:100%;width:40%;background:var(--brand);transition:width .4s}\n.sharp-progress .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}",
    "js": "document.querySelectorAll(\".sharp-progress\").forEach((R) => {\n  let value = 40;\n  R.querySelector(\".btn\").onclick = () => {\n    value = value >= 100 ? 0 : value + 20;\n    R.querySelector(\".bar span\").style.width = value + \"%\";\n    R.querySelector(\".bar\").setAttribute(\"aria-valuenow\", value);\n  };\n});"
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-progress\">\n  <div class=\"bar\" role=\"progressbar\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"><span></span></div>\n  <button class=\"btn\">Add 20%</button>\n</div>",
    "css": ".midnight-progress{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-progress *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-progress .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-progress .btn:hover{filter:brightness(1.12)}\n.midnight-progress .bar{height:1rem;margin-bottom:.8rem;background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);overflow:hidden}\n.midnight-progress .bar span{display:block;height:100%;width:40%;background:var(--brand);transition:width .4s}",
    "js": "document.querySelectorAll(\".midnight-progress\").forEach((R) => {\n  let value = 40;\n  R.querySelector(\".btn\").onclick = () => {\n    value = value >= 100 ? 0 : value + 20;\n    R.querySelector(\".bar span\").style.width = value + \"%\";\n    R.querySelector(\".bar\").setAttribute(\"aria-valuenow\", value);\n  };\n});"
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-progress\">\n  <div class=\"bar\" role=\"progressbar\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"><span></span></div>\n  <button class=\"btn\">Add 20%</button>\n</div>",
    "css": ".neon-progress{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-progress *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-progress .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-progress .btn:hover{filter:brightness(1.12)}\n.neon-progress .bar{height:1rem;margin-bottom:.8rem;background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);overflow:hidden}\n.neon-progress .bar span{display:block;height:100%;width:40%;background:var(--brand);transition:width .4s}\n.neon-progress .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}",
    "js": "document.querySelectorAll(\".neon-progress\").forEach((R) => {\n  let value = 40;\n  R.querySelector(\".btn\").onclick = () => {\n    value = value >= 100 ? 0 : value + 20;\n    R.querySelector(\".bar span\").style.width = value + \"%\";\n    R.querySelector(\".bar\").setAttribute(\"aria-valuenow\", value);\n  };\n});"
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-progress\">\n  <div class=\"bar\" role=\"progressbar\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"><span></span></div>\n  <button class=\"btn\">Add 20%</button>\n</div>",
    "css": ".aurora-progress{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-progress *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-progress .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-progress .btn:hover{filter:brightness(1.12)}\n.aurora-progress .bar{height:1rem;margin-bottom:.8rem;background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);overflow:hidden}\n.aurora-progress .bar span{display:block;height:100%;width:40%;background:var(--brand);transition:width .4s}\n.aurora-progress .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}",
    "js": "document.querySelectorAll(\".aurora-progress\").forEach((R) => {\n  let value = 40;\n  R.querySelector(\".btn\").onclick = () => {\n    value = value >= 100 ? 0 : value + 20;\n    R.querySelector(\".bar span\").style.width = value + \"%\";\n    R.querySelector(\".bar\").setAttribute(\"aria-valuenow\", value);\n  };\n});"
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-progress-v2\">\n  <div class=\"bar\" role=\"progressbar\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"><span></span></div>\n  <button class=\"btn\">Add 20%</button>\n</div>",
    "css": ".clean-progress-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-progress-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-progress-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-progress-v2 .btn:hover{filter:brightness(1.12)}\n.clean-progress-v2 .bar{height:1rem;margin-bottom:.8rem;background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);overflow:hidden}\n.clean-progress-v2 .bar span{display:block;height:100%;width:40%;background:var(--brand);transition:width .4s}\n.clean-progress-v2 .bar{height:2rem}\n.clean-progress-v2 .bar span{background-image:repeating-linear-gradient(45deg,#fff4 0 10px,transparent 10px 20px);animation:clean-progress-v2-move 1s linear infinite;background-size:28px 28px}@keyframes clean-progress-v2-move{to{background-position:28px 0}}",
    "js": "document.querySelectorAll(\".clean-progress-v2\").forEach((R) => {\n  let value = 40;\n  R.querySelector(\".btn\").onclick = () => {\n    value = value >= 100 ? 0 : value + 20;\n    R.querySelector(\".bar span\").style.width = value + \"%\";\n    R.querySelector(\".bar\").setAttribute(\"aria-valuenow\", value);\n  };\n});"
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-progress-v2\">\n  <div class=\"bar\" role=\"progressbar\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"><span></span></div>\n  <button class=\"btn\">Add 20%</button>\n</div>",
    "css": ".soft-progress-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-progress-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-progress-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-progress-v2 .btn:hover{filter:brightness(1.12)}\n.soft-progress-v2 .bar{height:1rem;margin-bottom:.8rem;background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);overflow:hidden}\n.soft-progress-v2 .bar span{display:block;height:100%;width:40%;background:var(--brand);transition:width .4s}\n.soft-progress-v2 .btn{border-radius:99px}\n.soft-progress-v2 .bar{height:2rem}\n.soft-progress-v2 .bar span{background-image:repeating-linear-gradient(45deg,#fff4 0 10px,transparent 10px 20px);animation:soft-progress-v2-move 1s linear infinite;background-size:28px 28px}@keyframes soft-progress-v2-move{to{background-position:28px 0}}",
    "js": "document.querySelectorAll(\".soft-progress-v2\").forEach((R) => {\n  let value = 40;\n  R.querySelector(\".btn\").onclick = () => {\n    value = value >= 100 ? 0 : value + 20;\n    R.querySelector(\".bar span\").style.width = value + \"%\";\n    R.querySelector(\".bar\").setAttribute(\"aria-valuenow\", value);\n  };\n});"
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-progress-v2\">\n  <div class=\"bar\" role=\"progressbar\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"><span></span></div>\n  <button class=\"btn\">Add 20%</button>\n</div>",
    "css": ".sharp-progress-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-progress-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-progress-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-progress-v2 .btn:hover{filter:brightness(1.12)}\n.sharp-progress-v2 .bar{height:1rem;margin-bottom:.8rem;background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);overflow:hidden}\n.sharp-progress-v2 .bar span{display:block;height:100%;width:40%;background:var(--brand);transition:width .4s}\n.sharp-progress-v2 .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}\n.sharp-progress-v2 .bar{height:2rem}\n.sharp-progress-v2 .bar span{background-image:repeating-linear-gradient(45deg,#fff4 0 10px,transparent 10px 20px);animation:sharp-progress-v2-move 1s linear infinite;background-size:28px 28px}@keyframes sharp-progress-v2-move{to{background-position:28px 0}}",
    "js": "document.querySelectorAll(\".sharp-progress-v2\").forEach((R) => {\n  let value = 40;\n  R.querySelector(\".btn\").onclick = () => {\n    value = value >= 100 ? 0 : value + 20;\n    R.querySelector(\".bar span\").style.width = value + \"%\";\n    R.querySelector(\".bar\").setAttribute(\"aria-valuenow\", value);\n  };\n});"
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-progress-v2\">\n  <div class=\"bar\" role=\"progressbar\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"><span></span></div>\n  <button class=\"btn\">Add 20%</button>\n</div>",
    "css": ".midnight-progress-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-progress-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-progress-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-progress-v2 .btn:hover{filter:brightness(1.12)}\n.midnight-progress-v2 .bar{height:1rem;margin-bottom:.8rem;background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);overflow:hidden}\n.midnight-progress-v2 .bar span{display:block;height:100%;width:40%;background:var(--brand);transition:width .4s}\n.midnight-progress-v2 .bar{height:2rem}\n.midnight-progress-v2 .bar span{background-image:repeating-linear-gradient(45deg,#fff4 0 10px,transparent 10px 20px);animation:midnight-progress-v2-move 1s linear infinite;background-size:28px 28px}@keyframes midnight-progress-v2-move{to{background-position:28px 0}}",
    "js": "document.querySelectorAll(\".midnight-progress-v2\").forEach((R) => {\n  let value = 40;\n  R.querySelector(\".btn\").onclick = () => {\n    value = value >= 100 ? 0 : value + 20;\n    R.querySelector(\".bar span\").style.width = value + \"%\";\n    R.querySelector(\".bar\").setAttribute(\"aria-valuenow\", value);\n  };\n});"
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-progress-v2\">\n  <div class=\"bar\" role=\"progressbar\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"><span></span></div>\n  <button class=\"btn\">Add 20%</button>\n</div>",
    "css": ".neon-progress-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-progress-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-progress-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-progress-v2 .btn:hover{filter:brightness(1.12)}\n.neon-progress-v2 .bar{height:1rem;margin-bottom:.8rem;background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);overflow:hidden}\n.neon-progress-v2 .bar span{display:block;height:100%;width:40%;background:var(--brand);transition:width .4s}\n.neon-progress-v2 .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}\n.neon-progress-v2 .bar{height:2rem}\n.neon-progress-v2 .bar span{background-image:repeating-linear-gradient(45deg,#fff4 0 10px,transparent 10px 20px);animation:neon-progress-v2-move 1s linear infinite;background-size:28px 28px}@keyframes neon-progress-v2-move{to{background-position:28px 0}}",
    "js": "document.querySelectorAll(\".neon-progress-v2\").forEach((R) => {\n  let value = 40;\n  R.querySelector(\".btn\").onclick = () => {\n    value = value >= 100 ? 0 : value + 20;\n    R.querySelector(\".bar span\").style.width = value + \"%\";\n    R.querySelector(\".bar\").setAttribute(\"aria-valuenow\", value);\n  };\n});"
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-progress-v2\">\n  <div class=\"bar\" role=\"progressbar\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"><span></span></div>\n  <button class=\"btn\">Add 20%</button>\n</div>",
    "css": ".aurora-progress-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-progress-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-progress-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-progress-v2 .btn:hover{filter:brightness(1.12)}\n.aurora-progress-v2 .bar{height:1rem;margin-bottom:.8rem;background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);overflow:hidden}\n.aurora-progress-v2 .bar span{display:block;height:100%;width:40%;background:var(--brand);transition:width .4s}\n.aurora-progress-v2 .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}\n.aurora-progress-v2 .bar{height:2rem}\n.aurora-progress-v2 .bar span{background-image:repeating-linear-gradient(45deg,#fff4 0 10px,transparent 10px 20px);animation:aurora-progress-v2-move 1s linear infinite;background-size:28px 28px}@keyframes aurora-progress-v2-move{to{background-position:28px 0}}",
    "js": "document.querySelectorAll(\".aurora-progress-v2\").forEach((R) => {\n  let value = 40;\n  R.querySelector(\".btn\").onclick = () => {\n    value = value >= 100 ? 0 : value + 20;\n    R.querySelector(\".bar span\").style.width = value + \"%\";\n    R.querySelector(\".bar\").setAttribute(\"aria-valuenow\", value);\n  };\n});"
   }
  ]
 },
 {
  "id": "spinner",
  "name": "Spinner",
  "category": "Feedback",
  "description": "Loading indicators.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-spinner\">\n  <span class=\"spin\" role=\"status\" aria-label=\"Loading\"></span>\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n</div>",
    "css": ".clean-spinner{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-spinner *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-spinner .spin{display:inline-block;width:2.6rem;height:2.6rem;border:4px solid var(--line);border-top-color:var(--brand);border-radius:50%;animation:clean-spinner-spin 1s linear infinite;margin-right:1.5rem}\n.clean-spinner .dots i{display:inline-block;width:.8rem;height:.8rem;margin:.15rem;border-radius:var(--radius);background:var(--brand);animation:clean-spinner-blink 1s infinite alternate}\n.clean-spinner .dots i:nth-child(2){animation-delay:.3s}\n.clean-spinner .dots i:nth-child(3){animation-delay:.6s}\n@keyframes clean-spinner-spin{to{transform:rotate(360deg)}}\n@keyframes clean-spinner-blink{to{opacity:.2}}",
    "js": ""
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-spinner\">\n  <span class=\"spin\" role=\"status\" aria-label=\"Loading\"></span>\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n</div>",
    "css": ".soft-spinner{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-spinner *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-spinner .spin{display:inline-block;width:2.6rem;height:2.6rem;border:4px solid var(--line);border-top-color:var(--brand);border-radius:50%;animation:soft-spinner-spin 1s linear infinite;margin-right:1.5rem}\n.soft-spinner .dots i{display:inline-block;width:.8rem;height:.8rem;margin:.15rem;border-radius:var(--radius);background:var(--brand);animation:soft-spinner-blink 1s infinite alternate}\n.soft-spinner .dots i:nth-child(2){animation-delay:.3s}\n.soft-spinner .dots i:nth-child(3){animation-delay:.6s}\n@keyframes soft-spinner-spin{to{transform:rotate(360deg)}}\n@keyframes soft-spinner-blink{to{opacity:.2}}",
    "js": ""
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-spinner\">\n  <span class=\"spin\" role=\"status\" aria-label=\"Loading\"></span>\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n</div>",
    "css": ".sharp-spinner{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-spinner *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-spinner .spin{display:inline-block;width:2.6rem;height:2.6rem;border:4px solid var(--line);border-top-color:var(--brand);border-radius:50%;animation:sharp-spinner-spin 1s linear infinite;margin-right:1.5rem}\n.sharp-spinner .dots i{display:inline-block;width:.8rem;height:.8rem;margin:.15rem;border-radius:var(--radius);background:var(--brand);animation:sharp-spinner-blink 1s infinite alternate}\n.sharp-spinner .dots i:nth-child(2){animation-delay:.3s}\n.sharp-spinner .dots i:nth-child(3){animation-delay:.6s}\n@keyframes sharp-spinner-spin{to{transform:rotate(360deg)}}\n@keyframes sharp-spinner-blink{to{opacity:.2}}",
    "js": ""
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-spinner\">\n  <span class=\"spin\" role=\"status\" aria-label=\"Loading\"></span>\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n</div>",
    "css": ".midnight-spinner{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-spinner *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-spinner .spin{display:inline-block;width:2.6rem;height:2.6rem;border:4px solid var(--line);border-top-color:var(--brand);border-radius:50%;animation:midnight-spinner-spin 1s linear infinite;margin-right:1.5rem}\n.midnight-spinner .dots i{display:inline-block;width:.8rem;height:.8rem;margin:.15rem;border-radius:var(--radius);background:var(--brand);animation:midnight-spinner-blink 1s infinite alternate}\n.midnight-spinner .dots i:nth-child(2){animation-delay:.3s}\n.midnight-spinner .dots i:nth-child(3){animation-delay:.6s}\n@keyframes midnight-spinner-spin{to{transform:rotate(360deg)}}\n@keyframes midnight-spinner-blink{to{opacity:.2}}",
    "js": ""
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-spinner\">\n  <span class=\"spin\" role=\"status\" aria-label=\"Loading\"></span>\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n</div>",
    "css": ".neon-spinner{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-spinner *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-spinner .spin{display:inline-block;width:2.6rem;height:2.6rem;border:4px solid var(--line);border-top-color:var(--brand);border-radius:50%;animation:neon-spinner-spin 1s linear infinite;margin-right:1.5rem}\n.neon-spinner .dots i{display:inline-block;width:.8rem;height:.8rem;margin:.15rem;border-radius:var(--radius);background:var(--brand);animation:neon-spinner-blink 1s infinite alternate}\n.neon-spinner .dots i:nth-child(2){animation-delay:.3s}\n.neon-spinner .dots i:nth-child(3){animation-delay:.6s}\n@keyframes neon-spinner-spin{to{transform:rotate(360deg)}}\n@keyframes neon-spinner-blink{to{opacity:.2}}",
    "js": ""
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-spinner\">\n  <span class=\"spin\" role=\"status\" aria-label=\"Loading\"></span>\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n</div>",
    "css": ".aurora-spinner{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-spinner *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-spinner .spin{display:inline-block;width:2.6rem;height:2.6rem;border:4px solid var(--line);border-top-color:var(--brand);border-radius:50%;animation:aurora-spinner-spin 1s linear infinite;margin-right:1.5rem}\n.aurora-spinner .dots i{display:inline-block;width:.8rem;height:.8rem;margin:.15rem;border-radius:var(--radius);background:var(--brand);animation:aurora-spinner-blink 1s infinite alternate}\n.aurora-spinner .dots i:nth-child(2){animation-delay:.3s}\n.aurora-spinner .dots i:nth-child(3){animation-delay:.6s}\n@keyframes aurora-spinner-spin{to{transform:rotate(360deg)}}\n@keyframes aurora-spinner-blink{to{opacity:.2}}",
    "js": ""
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-spinner-v2\">\n  <span class=\"spin\" role=\"status\" aria-label=\"Loading\"></span>\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n</div>",
    "css": ".clean-spinner-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-spinner-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-spinner-v2 .spin{display:inline-block;width:2.6rem;height:2.6rem;border:4px solid var(--line);border-top-color:var(--brand);border-radius:50%;animation:clean-spinner-v2-spin 1s linear infinite;margin-right:1.5rem}\n.clean-spinner-v2 .dots i{display:inline-block;width:.8rem;height:.8rem;margin:.15rem;border-radius:var(--radius);background:var(--brand);animation:clean-spinner-v2-blink 1s infinite alternate}\n.clean-spinner-v2 .dots i:nth-child(2){animation-delay:.3s}\n.clean-spinner-v2 .dots i:nth-child(3){animation-delay:.6s}\n@keyframes clean-spinner-v2-spin{to{transform:rotate(360deg)}}\n@keyframes clean-spinner-v2-blink{to{opacity:.2}}\n.clean-spinner-v2 .spin{border:6px double var(--brand);border-left-color:transparent;border-right-color:transparent}\n.clean-spinner-v2 .dots i{width:.5rem;height:2.4rem;animation-name:clean-spinner-v2-grow}@keyframes clean-spinner-v2-grow{to{transform:scaleY(.25)}}",
    "js": ""
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-spinner-v2\">\n  <span class=\"spin\" role=\"status\" aria-label=\"Loading\"></span>\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n</div>",
    "css": ".soft-spinner-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-spinner-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-spinner-v2 .spin{display:inline-block;width:2.6rem;height:2.6rem;border:4px solid var(--line);border-top-color:var(--brand);border-radius:50%;animation:soft-spinner-v2-spin 1s linear infinite;margin-right:1.5rem}\n.soft-spinner-v2 .dots i{display:inline-block;width:.8rem;height:.8rem;margin:.15rem;border-radius:var(--radius);background:var(--brand);animation:soft-spinner-v2-blink 1s infinite alternate}\n.soft-spinner-v2 .dots i:nth-child(2){animation-delay:.3s}\n.soft-spinner-v2 .dots i:nth-child(3){animation-delay:.6s}\n@keyframes soft-spinner-v2-spin{to{transform:rotate(360deg)}}\n@keyframes soft-spinner-v2-blink{to{opacity:.2}}\n.soft-spinner-v2 .spin{border:6px double var(--brand);border-left-color:transparent;border-right-color:transparent}\n.soft-spinner-v2 .dots i{width:.5rem;height:2.4rem;animation-name:soft-spinner-v2-grow}@keyframes soft-spinner-v2-grow{to{transform:scaleY(.25)}}",
    "js": ""
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-spinner-v2\">\n  <span class=\"spin\" role=\"status\" aria-label=\"Loading\"></span>\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n</div>",
    "css": ".sharp-spinner-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-spinner-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-spinner-v2 .spin{display:inline-block;width:2.6rem;height:2.6rem;border:4px solid var(--line);border-top-color:var(--brand);border-radius:50%;animation:sharp-spinner-v2-spin 1s linear infinite;margin-right:1.5rem}\n.sharp-spinner-v2 .dots i{display:inline-block;width:.8rem;height:.8rem;margin:.15rem;border-radius:var(--radius);background:var(--brand);animation:sharp-spinner-v2-blink 1s infinite alternate}\n.sharp-spinner-v2 .dots i:nth-child(2){animation-delay:.3s}\n.sharp-spinner-v2 .dots i:nth-child(3){animation-delay:.6s}\n@keyframes sharp-spinner-v2-spin{to{transform:rotate(360deg)}}\n@keyframes sharp-spinner-v2-blink{to{opacity:.2}}\n.sharp-spinner-v2 .spin{border:6px double var(--brand);border-left-color:transparent;border-right-color:transparent}\n.sharp-spinner-v2 .dots i{width:.5rem;height:2.4rem;animation-name:sharp-spinner-v2-grow}@keyframes sharp-spinner-v2-grow{to{transform:scaleY(.25)}}",
    "js": ""
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-spinner-v2\">\n  <span class=\"spin\" role=\"status\" aria-label=\"Loading\"></span>\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n</div>",
    "css": ".midnight-spinner-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-spinner-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-spinner-v2 .spin{display:inline-block;width:2.6rem;height:2.6rem;border:4px solid var(--line);border-top-color:var(--brand);border-radius:50%;animation:midnight-spinner-v2-spin 1s linear infinite;margin-right:1.5rem}\n.midnight-spinner-v2 .dots i{display:inline-block;width:.8rem;height:.8rem;margin:.15rem;border-radius:var(--radius);background:var(--brand);animation:midnight-spinner-v2-blink 1s infinite alternate}\n.midnight-spinner-v2 .dots i:nth-child(2){animation-delay:.3s}\n.midnight-spinner-v2 .dots i:nth-child(3){animation-delay:.6s}\n@keyframes midnight-spinner-v2-spin{to{transform:rotate(360deg)}}\n@keyframes midnight-spinner-v2-blink{to{opacity:.2}}\n.midnight-spinner-v2 .spin{border:6px double var(--brand);border-left-color:transparent;border-right-color:transparent}\n.midnight-spinner-v2 .dots i{width:.5rem;height:2.4rem;animation-name:midnight-spinner-v2-grow}@keyframes midnight-spinner-v2-grow{to{transform:scaleY(.25)}}",
    "js": ""
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-spinner-v2\">\n  <span class=\"spin\" role=\"status\" aria-label=\"Loading\"></span>\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n</div>",
    "css": ".neon-spinner-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-spinner-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-spinner-v2 .spin{display:inline-block;width:2.6rem;height:2.6rem;border:4px solid var(--line);border-top-color:var(--brand);border-radius:50%;animation:neon-spinner-v2-spin 1s linear infinite;margin-right:1.5rem}\n.neon-spinner-v2 .dots i{display:inline-block;width:.8rem;height:.8rem;margin:.15rem;border-radius:var(--radius);background:var(--brand);animation:neon-spinner-v2-blink 1s infinite alternate}\n.neon-spinner-v2 .dots i:nth-child(2){animation-delay:.3s}\n.neon-spinner-v2 .dots i:nth-child(3){animation-delay:.6s}\n@keyframes neon-spinner-v2-spin{to{transform:rotate(360deg)}}\n@keyframes neon-spinner-v2-blink{to{opacity:.2}}\n.neon-spinner-v2 .spin{border:6px double var(--brand);border-left-color:transparent;border-right-color:transparent}\n.neon-spinner-v2 .dots i{width:.5rem;height:2.4rem;animation-name:neon-spinner-v2-grow}@keyframes neon-spinner-v2-grow{to{transform:scaleY(.25)}}",
    "js": ""
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-spinner-v2\">\n  <span class=\"spin\" role=\"status\" aria-label=\"Loading\"></span>\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n</div>",
    "css": ".aurora-spinner-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-spinner-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-spinner-v2 .spin{display:inline-block;width:2.6rem;height:2.6rem;border:4px solid var(--line);border-top-color:var(--brand);border-radius:50%;animation:aurora-spinner-v2-spin 1s linear infinite;margin-right:1.5rem}\n.aurora-spinner-v2 .dots i{display:inline-block;width:.8rem;height:.8rem;margin:.15rem;border-radius:var(--radius);background:var(--brand);animation:aurora-spinner-v2-blink 1s infinite alternate}\n.aurora-spinner-v2 .dots i:nth-child(2){animation-delay:.3s}\n.aurora-spinner-v2 .dots i:nth-child(3){animation-delay:.6s}\n@keyframes aurora-spinner-v2-spin{to{transform:rotate(360deg)}}\n@keyframes aurora-spinner-v2-blink{to{opacity:.2}}\n.aurora-spinner-v2 .spin{border:6px double var(--brand);border-left-color:transparent;border-right-color:transparent}\n.aurora-spinner-v2 .dots i{width:.5rem;height:2.4rem;animation-name:aurora-spinner-v2-grow}@keyframes aurora-spinner-v2-grow{to{transform:scaleY(.25)}}",
    "js": ""
   }
  ]
 },
 {
  "id": "tooltip",
  "name": "Tooltip",
  "category": "Feedback",
  "description": "A hint on hover or focus.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-tooltip\">\n  <button class=\"btn tip\" data-tip=\"Saves your work\">Hover me</button>\n</div>",
    "css": ".clean-tooltip{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-tooltip *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-tooltip .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-tooltip .btn:hover{filter:brightness(1.12)}\n.clean-tooltip{padding-top:3.5rem}\n.clean-tooltip .tip{position:relative}\n.clean-tooltip .tip:hover::after,.clean-tooltip .tip:focus::after{content:attr(data-tip);position:absolute;bottom:130%;left:0;padding:.3rem .7rem;border-radius:min(var(--radius),10px);background:var(--text);color:var(--bg);font-size:.8rem;white-space:nowrap;text-transform:none}",
    "js": ""
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-tooltip\">\n  <button class=\"btn tip\" data-tip=\"Saves your work\">Hover me</button>\n</div>",
    "css": ".soft-tooltip{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-tooltip *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-tooltip .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-tooltip .btn:hover{filter:brightness(1.12)}\n.soft-tooltip{padding-top:3.5rem}\n.soft-tooltip .tip{position:relative}\n.soft-tooltip .tip:hover::after,.soft-tooltip .tip:focus::after{content:attr(data-tip);position:absolute;bottom:130%;left:0;padding:.3rem .7rem;border-radius:min(var(--radius),10px);background:var(--text);color:var(--bg);font-size:.8rem;white-space:nowrap;text-transform:none}\n.soft-tooltip .btn{border-radius:99px}",
    "js": ""
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-tooltip\">\n  <button class=\"btn tip\" data-tip=\"Saves your work\">Hover me</button>\n</div>",
    "css": ".sharp-tooltip{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-tooltip *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-tooltip .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-tooltip .btn:hover{filter:brightness(1.12)}\n.sharp-tooltip{padding-top:3.5rem}\n.sharp-tooltip .tip{position:relative}\n.sharp-tooltip .tip:hover::after,.sharp-tooltip .tip:focus::after{content:attr(data-tip);position:absolute;bottom:130%;left:0;padding:.3rem .7rem;border-radius:min(var(--radius),10px);background:var(--text);color:var(--bg);font-size:.8rem;white-space:nowrap;text-transform:none}\n.sharp-tooltip .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}",
    "js": ""
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-tooltip\">\n  <button class=\"btn tip\" data-tip=\"Saves your work\">Hover me</button>\n</div>",
    "css": ".midnight-tooltip{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-tooltip *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-tooltip .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-tooltip .btn:hover{filter:brightness(1.12)}\n.midnight-tooltip{padding-top:3.5rem}\n.midnight-tooltip .tip{position:relative}\n.midnight-tooltip .tip:hover::after,.midnight-tooltip .tip:focus::after{content:attr(data-tip);position:absolute;bottom:130%;left:0;padding:.3rem .7rem;border-radius:min(var(--radius),10px);background:var(--text);color:var(--bg);font-size:.8rem;white-space:nowrap;text-transform:none}",
    "js": ""
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-tooltip\">\n  <button class=\"btn tip\" data-tip=\"Saves your work\">Hover me</button>\n</div>",
    "css": ".neon-tooltip{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-tooltip *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-tooltip .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-tooltip .btn:hover{filter:brightness(1.12)}\n.neon-tooltip{padding-top:3.5rem}\n.neon-tooltip .tip{position:relative}\n.neon-tooltip .tip:hover::after,.neon-tooltip .tip:focus::after{content:attr(data-tip);position:absolute;bottom:130%;left:0;padding:.3rem .7rem;border-radius:min(var(--radius),10px);background:var(--text);color:var(--bg);font-size:.8rem;white-space:nowrap;text-transform:none}\n.neon-tooltip .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}",
    "js": ""
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-tooltip\">\n  <button class=\"btn tip\" data-tip=\"Saves your work\">Hover me</button>\n</div>",
    "css": ".aurora-tooltip{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-tooltip *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-tooltip .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-tooltip .btn:hover{filter:brightness(1.12)}\n.aurora-tooltip{padding-top:3.5rem}\n.aurora-tooltip .tip{position:relative}\n.aurora-tooltip .tip:hover::after,.aurora-tooltip .tip:focus::after{content:attr(data-tip);position:absolute;bottom:130%;left:0;padding:.3rem .7rem;border-radius:min(var(--radius),10px);background:var(--text);color:var(--bg);font-size:.8rem;white-space:nowrap;text-transform:none}\n.aurora-tooltip .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}",
    "js": ""
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-tooltip-v2\">\n  <button class=\"btn tip\" data-tip=\"Saves your work\">Hover me</button>\n</div>",
    "css": ".clean-tooltip-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-tooltip-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-tooltip-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-tooltip-v2 .btn:hover{filter:brightness(1.12)}\n.clean-tooltip-v2{padding-top:3.5rem}\n.clean-tooltip-v2 .tip{position:relative}\n.clean-tooltip-v2 .tip:hover::after,.clean-tooltip-v2 .tip:focus::after{content:attr(data-tip);position:absolute;bottom:130%;left:0;padding:.3rem .7rem;border-radius:min(var(--radius),10px);background:var(--text);color:var(--bg);font-size:.8rem;white-space:nowrap;text-transform:none}\n.clean-tooltip-v2{text-align:center}\n.clean-tooltip-v2 .tip:hover::after,.clean-tooltip-v2 .tip:focus::after{bottom:auto;top:135%;left:50%;translate:-50% 0;background:var(--brand);color:var(--on)}\n.clean-tooltip-v2 .tip{border-style:dashed}",
    "js": ""
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-tooltip-v2\">\n  <button class=\"btn tip\" data-tip=\"Saves your work\">Hover me</button>\n</div>",
    "css": ".soft-tooltip-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-tooltip-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-tooltip-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-tooltip-v2 .btn:hover{filter:brightness(1.12)}\n.soft-tooltip-v2{padding-top:3.5rem}\n.soft-tooltip-v2 .tip{position:relative}\n.soft-tooltip-v2 .tip:hover::after,.soft-tooltip-v2 .tip:focus::after{content:attr(data-tip);position:absolute;bottom:130%;left:0;padding:.3rem .7rem;border-radius:min(var(--radius),10px);background:var(--text);color:var(--bg);font-size:.8rem;white-space:nowrap;text-transform:none}\n.soft-tooltip-v2 .btn{border-radius:99px}\n.soft-tooltip-v2{text-align:center}\n.soft-tooltip-v2 .tip:hover::after,.soft-tooltip-v2 .tip:focus::after{bottom:auto;top:135%;left:50%;translate:-50% 0;background:var(--brand);color:var(--on)}\n.soft-tooltip-v2 .tip{border-style:dashed}",
    "js": ""
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-tooltip-v2\">\n  <button class=\"btn tip\" data-tip=\"Saves your work\">Hover me</button>\n</div>",
    "css": ".sharp-tooltip-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-tooltip-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-tooltip-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-tooltip-v2 .btn:hover{filter:brightness(1.12)}\n.sharp-tooltip-v2{padding-top:3.5rem}\n.sharp-tooltip-v2 .tip{position:relative}\n.sharp-tooltip-v2 .tip:hover::after,.sharp-tooltip-v2 .tip:focus::after{content:attr(data-tip);position:absolute;bottom:130%;left:0;padding:.3rem .7rem;border-radius:min(var(--radius),10px);background:var(--text);color:var(--bg);font-size:.8rem;white-space:nowrap;text-transform:none}\n.sharp-tooltip-v2 .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}\n.sharp-tooltip-v2{text-align:center}\n.sharp-tooltip-v2 .tip:hover::after,.sharp-tooltip-v2 .tip:focus::after{bottom:auto;top:135%;left:50%;translate:-50% 0;background:var(--brand);color:var(--on)}\n.sharp-tooltip-v2 .tip{border-style:dashed}",
    "js": ""
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-tooltip-v2\">\n  <button class=\"btn tip\" data-tip=\"Saves your work\">Hover me</button>\n</div>",
    "css": ".midnight-tooltip-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-tooltip-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-tooltip-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-tooltip-v2 .btn:hover{filter:brightness(1.12)}\n.midnight-tooltip-v2{padding-top:3.5rem}\n.midnight-tooltip-v2 .tip{position:relative}\n.midnight-tooltip-v2 .tip:hover::after,.midnight-tooltip-v2 .tip:focus::after{content:attr(data-tip);position:absolute;bottom:130%;left:0;padding:.3rem .7rem;border-radius:min(var(--radius),10px);background:var(--text);color:var(--bg);font-size:.8rem;white-space:nowrap;text-transform:none}\n.midnight-tooltip-v2{text-align:center}\n.midnight-tooltip-v2 .tip:hover::after,.midnight-tooltip-v2 .tip:focus::after{bottom:auto;top:135%;left:50%;translate:-50% 0;background:var(--brand);color:var(--on)}\n.midnight-tooltip-v2 .tip{border-style:dashed}",
    "js": ""
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-tooltip-v2\">\n  <button class=\"btn tip\" data-tip=\"Saves your work\">Hover me</button>\n</div>",
    "css": ".neon-tooltip-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-tooltip-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-tooltip-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-tooltip-v2 .btn:hover{filter:brightness(1.12)}\n.neon-tooltip-v2{padding-top:3.5rem}\n.neon-tooltip-v2 .tip{position:relative}\n.neon-tooltip-v2 .tip:hover::after,.neon-tooltip-v2 .tip:focus::after{content:attr(data-tip);position:absolute;bottom:130%;left:0;padding:.3rem .7rem;border-radius:min(var(--radius),10px);background:var(--text);color:var(--bg);font-size:.8rem;white-space:nowrap;text-transform:none}\n.neon-tooltip-v2 .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}\n.neon-tooltip-v2{text-align:center}\n.neon-tooltip-v2 .tip:hover::after,.neon-tooltip-v2 .tip:focus::after{bottom:auto;top:135%;left:50%;translate:-50% 0;background:var(--brand);color:var(--on)}\n.neon-tooltip-v2 .tip{border-style:dashed}",
    "js": ""
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-tooltip-v2\">\n  <button class=\"btn tip\" data-tip=\"Saves your work\">Hover me</button>\n</div>",
    "css": ".aurora-tooltip-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-tooltip-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-tooltip-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-tooltip-v2 .btn:hover{filter:brightness(1.12)}\n.aurora-tooltip-v2{padding-top:3.5rem}\n.aurora-tooltip-v2 .tip{position:relative}\n.aurora-tooltip-v2 .tip:hover::after,.aurora-tooltip-v2 .tip:focus::after{content:attr(data-tip);position:absolute;bottom:130%;left:0;padding:.3rem .7rem;border-radius:min(var(--radius),10px);background:var(--text);color:var(--bg);font-size:.8rem;white-space:nowrap;text-transform:none}\n.aurora-tooltip-v2 .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}\n.aurora-tooltip-v2{text-align:center}\n.aurora-tooltip-v2 .tip:hover::after,.aurora-tooltip-v2 .tip:focus::after{bottom:auto;top:135%;left:50%;translate:-50% 0;background:var(--brand);color:var(--on)}\n.aurora-tooltip-v2 .tip{border-style:dashed}",
    "js": ""
   }
  ]
 },
 {
  "id": "breadcrumb",
  "name": "Breadcrumb",
  "category": "Navigation",
  "description": "Shows the current location.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-breadcrumb\">\n  <ol class=\"box crumbs\"><li>Home</li><li>Docs</li><li aria-current=\"page\">Breadcrumb</li></ol>\n</div>",
    "css": ".clean-breadcrumb{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-breadcrumb *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-breadcrumb .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-breadcrumb .crumbs{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;margin:0}\n.clean-breadcrumb li+li::before{content:\"/\";margin-right:.6rem;opacity:.5}\n.clean-breadcrumb li:last-child{color:var(--brand);font-weight:700}",
    "js": ""
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-breadcrumb\">\n  <ol class=\"box crumbs\"><li>Home</li><li>Docs</li><li aria-current=\"page\">Breadcrumb</li></ol>\n</div>",
    "css": ".soft-breadcrumb{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-breadcrumb *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-breadcrumb .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-breadcrumb .crumbs{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;margin:0}\n.soft-breadcrumb li+li::before{content:\"/\";margin-right:.6rem;opacity:.5}\n.soft-breadcrumb li:last-child{color:var(--brand);font-weight:700}",
    "js": ""
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-breadcrumb\">\n  <ol class=\"box crumbs\"><li>Home</li><li>Docs</li><li aria-current=\"page\">Breadcrumb</li></ol>\n</div>",
    "css": ".sharp-breadcrumb{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-breadcrumb *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-breadcrumb .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-breadcrumb .crumbs{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;margin:0}\n.sharp-breadcrumb li+li::before{content:\"/\";margin-right:.6rem;opacity:.5}\n.sharp-breadcrumb li:last-child{color:var(--brand);font-weight:700}",
    "js": ""
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-breadcrumb\">\n  <ol class=\"box crumbs\"><li>Home</li><li>Docs</li><li aria-current=\"page\">Breadcrumb</li></ol>\n</div>",
    "css": ".midnight-breadcrumb{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-breadcrumb *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-breadcrumb .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-breadcrumb .crumbs{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;margin:0}\n.midnight-breadcrumb li+li::before{content:\"/\";margin-right:.6rem;opacity:.5}\n.midnight-breadcrumb li:last-child{color:var(--brand);font-weight:700}",
    "js": ""
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-breadcrumb\">\n  <ol class=\"box crumbs\"><li>Home</li><li>Docs</li><li aria-current=\"page\">Breadcrumb</li></ol>\n</div>",
    "css": ".neon-breadcrumb{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-breadcrumb *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-breadcrumb .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-breadcrumb .crumbs{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;margin:0}\n.neon-breadcrumb li+li::before{content:\"/\";margin-right:.6rem;opacity:.5}\n.neon-breadcrumb li:last-child{color:var(--brand);font-weight:700}",
    "js": ""
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-breadcrumb\">\n  <ol class=\"box crumbs\"><li>Home</li><li>Docs</li><li aria-current=\"page\">Breadcrumb</li></ol>\n</div>",
    "css": ".aurora-breadcrumb{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-breadcrumb *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-breadcrumb .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-breadcrumb .crumbs{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;margin:0}\n.aurora-breadcrumb li+li::before{content:\"/\";margin-right:.6rem;opacity:.5}\n.aurora-breadcrumb li:last-child{color:var(--brand);font-weight:700}",
    "js": ""
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-breadcrumb-v2\">\n  <ol class=\"box crumbs\"><li>Home</li><li>Docs</li><li aria-current=\"page\">Breadcrumb</li></ol>\n</div>",
    "css": ".clean-breadcrumb-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-breadcrumb-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-breadcrumb-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-breadcrumb-v2 .crumbs{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;margin:0}\n.clean-breadcrumb-v2 li+li::before{content:\"/\";margin-right:.6rem;opacity:.5}\n.clean-breadcrumb-v2 li:last-child{color:var(--brand);font-weight:700}\n.clean-breadcrumb-v2 .crumbs{gap:.3rem;padding:.5rem}\n.clean-breadcrumb-v2 li{padding:.3rem 1.1rem;background:var(--line);color:var(--text);clip-path:polygon(0 0,88% 0,100% 50%,88% 100%,0 100%)}\n.clean-breadcrumb-v2 li+li::before{content:none}\n.clean-breadcrumb-v2 li:last-child{background:var(--brand);color:var(--on)}",
    "js": ""
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-breadcrumb-v2\">\n  <ol class=\"box crumbs\"><li>Home</li><li>Docs</li><li aria-current=\"page\">Breadcrumb</li></ol>\n</div>",
    "css": ".soft-breadcrumb-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-breadcrumb-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-breadcrumb-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-breadcrumb-v2 .crumbs{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;margin:0}\n.soft-breadcrumb-v2 li+li::before{content:\"/\";margin-right:.6rem;opacity:.5}\n.soft-breadcrumb-v2 li:last-child{color:var(--brand);font-weight:700}\n.soft-breadcrumb-v2 .crumbs{gap:.3rem;padding:.5rem}\n.soft-breadcrumb-v2 li{padding:.3rem 1.1rem;background:var(--line);color:var(--text);clip-path:polygon(0 0,88% 0,100% 50%,88% 100%,0 100%)}\n.soft-breadcrumb-v2 li+li::before{content:none}\n.soft-breadcrumb-v2 li:last-child{background:var(--brand);color:var(--on)}",
    "js": ""
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-breadcrumb-v2\">\n  <ol class=\"box crumbs\"><li>Home</li><li>Docs</li><li aria-current=\"page\">Breadcrumb</li></ol>\n</div>",
    "css": ".sharp-breadcrumb-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-breadcrumb-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-breadcrumb-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-breadcrumb-v2 .crumbs{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;margin:0}\n.sharp-breadcrumb-v2 li+li::before{content:\"/\";margin-right:.6rem;opacity:.5}\n.sharp-breadcrumb-v2 li:last-child{color:var(--brand);font-weight:700}\n.sharp-breadcrumb-v2 .crumbs{gap:.3rem;padding:.5rem}\n.sharp-breadcrumb-v2 li{padding:.3rem 1.1rem;background:var(--line);color:var(--text);clip-path:polygon(0 0,88% 0,100% 50%,88% 100%,0 100%)}\n.sharp-breadcrumb-v2 li+li::before{content:none}\n.sharp-breadcrumb-v2 li:last-child{background:var(--brand);color:var(--on)}",
    "js": ""
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-breadcrumb-v2\">\n  <ol class=\"box crumbs\"><li>Home</li><li>Docs</li><li aria-current=\"page\">Breadcrumb</li></ol>\n</div>",
    "css": ".midnight-breadcrumb-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-breadcrumb-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-breadcrumb-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-breadcrumb-v2 .crumbs{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;margin:0}\n.midnight-breadcrumb-v2 li+li::before{content:\"/\";margin-right:.6rem;opacity:.5}\n.midnight-breadcrumb-v2 li:last-child{color:var(--brand);font-weight:700}\n.midnight-breadcrumb-v2 .crumbs{gap:.3rem;padding:.5rem}\n.midnight-breadcrumb-v2 li{padding:.3rem 1.1rem;background:var(--line);color:var(--text);clip-path:polygon(0 0,88% 0,100% 50%,88% 100%,0 100%)}\n.midnight-breadcrumb-v2 li+li::before{content:none}\n.midnight-breadcrumb-v2 li:last-child{background:var(--brand);color:var(--on)}",
    "js": ""
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-breadcrumb-v2\">\n  <ol class=\"box crumbs\"><li>Home</li><li>Docs</li><li aria-current=\"page\">Breadcrumb</li></ol>\n</div>",
    "css": ".neon-breadcrumb-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-breadcrumb-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-breadcrumb-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-breadcrumb-v2 .crumbs{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;margin:0}\n.neon-breadcrumb-v2 li+li::before{content:\"/\";margin-right:.6rem;opacity:.5}\n.neon-breadcrumb-v2 li:last-child{color:var(--brand);font-weight:700}\n.neon-breadcrumb-v2 .crumbs{gap:.3rem;padding:.5rem}\n.neon-breadcrumb-v2 li{padding:.3rem 1.1rem;background:var(--line);color:var(--text);clip-path:polygon(0 0,88% 0,100% 50%,88% 100%,0 100%)}\n.neon-breadcrumb-v2 li+li::before{content:none}\n.neon-breadcrumb-v2 li:last-child{background:var(--brand);color:var(--on)}",
    "js": ""
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-breadcrumb-v2\">\n  <ol class=\"box crumbs\"><li>Home</li><li>Docs</li><li aria-current=\"page\">Breadcrumb</li></ol>\n</div>",
    "css": ".aurora-breadcrumb-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-breadcrumb-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-breadcrumb-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-breadcrumb-v2 .crumbs{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;margin:0}\n.aurora-breadcrumb-v2 li+li::before{content:\"/\";margin-right:.6rem;opacity:.5}\n.aurora-breadcrumb-v2 li:last-child{color:var(--brand);font-weight:700}\n.aurora-breadcrumb-v2 .crumbs{gap:.3rem;padding:.5rem}\n.aurora-breadcrumb-v2 li{padding:.3rem 1.1rem;background:var(--line);color:var(--text);clip-path:polygon(0 0,88% 0,100% 50%,88% 100%,0 100%)}\n.aurora-breadcrumb-v2 li+li::before{content:none}\n.aurora-breadcrumb-v2 li:last-child{background:var(--brand);color:var(--on)}",
    "js": ""
   }
  ]
 },
 {
  "id": "pagination",
  "name": "Pagination",
  "category": "Navigation",
  "description": "Click a page number.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-pagination\">\n  <nav aria-label=\"Pages\"><button class=\"btn page active\">1</button><button class=\"btn page\">2</button><button class=\"btn page\">3</button></nav>\n</div>",
    "css": ".clean-pagination{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-pagination *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-pagination .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-pagination .btn:hover{filter:brightness(1.12)}\n.clean-pagination .page:not(.active){background:var(--surface);color:var(--text);border-color:var(--line)}",
    "js": "document.querySelectorAll(\".clean-pagination\").forEach((R) => {\n  const pages = R.querySelectorAll(\".page\");\n  pages.forEach((p) => {\n    p.onclick = () => pages.forEach((x) => x.classList.toggle(\"active\", x === p));\n  });\n});"
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-pagination\">\n  <nav aria-label=\"Pages\"><button class=\"btn page active\">1</button><button class=\"btn page\">2</button><button class=\"btn page\">3</button></nav>\n</div>",
    "css": ".soft-pagination{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-pagination *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-pagination .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-pagination .btn:hover{filter:brightness(1.12)}\n.soft-pagination .page:not(.active){background:var(--surface);color:var(--text);border-color:var(--line)}\n.soft-pagination .btn{border-radius:99px}",
    "js": "document.querySelectorAll(\".soft-pagination\").forEach((R) => {\n  const pages = R.querySelectorAll(\".page\");\n  pages.forEach((p) => {\n    p.onclick = () => pages.forEach((x) => x.classList.toggle(\"active\", x === p));\n  });\n});"
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-pagination\">\n  <nav aria-label=\"Pages\"><button class=\"btn page active\">1</button><button class=\"btn page\">2</button><button class=\"btn page\">3</button></nav>\n</div>",
    "css": ".sharp-pagination{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-pagination *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-pagination .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-pagination .btn:hover{filter:brightness(1.12)}\n.sharp-pagination .page:not(.active){background:var(--surface);color:var(--text);border-color:var(--line)}\n.sharp-pagination .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}",
    "js": "document.querySelectorAll(\".sharp-pagination\").forEach((R) => {\n  const pages = R.querySelectorAll(\".page\");\n  pages.forEach((p) => {\n    p.onclick = () => pages.forEach((x) => x.classList.toggle(\"active\", x === p));\n  });\n});"
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-pagination\">\n  <nav aria-label=\"Pages\"><button class=\"btn page active\">1</button><button class=\"btn page\">2</button><button class=\"btn page\">3</button></nav>\n</div>",
    "css": ".midnight-pagination{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-pagination *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-pagination .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-pagination .btn:hover{filter:brightness(1.12)}\n.midnight-pagination .page:not(.active){background:var(--surface);color:var(--text);border-color:var(--line)}",
    "js": "document.querySelectorAll(\".midnight-pagination\").forEach((R) => {\n  const pages = R.querySelectorAll(\".page\");\n  pages.forEach((p) => {\n    p.onclick = () => pages.forEach((x) => x.classList.toggle(\"active\", x === p));\n  });\n});"
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-pagination\">\n  <nav aria-label=\"Pages\"><button class=\"btn page active\">1</button><button class=\"btn page\">2</button><button class=\"btn page\">3</button></nav>\n</div>",
    "css": ".neon-pagination{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-pagination *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-pagination .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-pagination .btn:hover{filter:brightness(1.12)}\n.neon-pagination .page:not(.active){background:var(--surface);color:var(--text);border-color:var(--line)}\n.neon-pagination .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}",
    "js": "document.querySelectorAll(\".neon-pagination\").forEach((R) => {\n  const pages = R.querySelectorAll(\".page\");\n  pages.forEach((p) => {\n    p.onclick = () => pages.forEach((x) => x.classList.toggle(\"active\", x === p));\n  });\n});"
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-pagination\">\n  <nav aria-label=\"Pages\"><button class=\"btn page active\">1</button><button class=\"btn page\">2</button><button class=\"btn page\">3</button></nav>\n</div>",
    "css": ".aurora-pagination{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-pagination *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-pagination .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-pagination .btn:hover{filter:brightness(1.12)}\n.aurora-pagination .page:not(.active){background:var(--surface);color:var(--text);border-color:var(--line)}\n.aurora-pagination .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}",
    "js": "document.querySelectorAll(\".aurora-pagination\").forEach((R) => {\n  const pages = R.querySelectorAll(\".page\");\n  pages.forEach((p) => {\n    p.onclick = () => pages.forEach((x) => x.classList.toggle(\"active\", x === p));\n  });\n});"
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-pagination-v2\">\n  <nav aria-label=\"Pages\"><button class=\"btn page active\">1</button><button class=\"btn page\">2</button><button class=\"btn page\">3</button></nav>\n</div>",
    "css": ".clean-pagination-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-pagination-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-pagination-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-pagination-v2 .btn:hover{filter:brightness(1.12)}\n.clean-pagination-v2 .page:not(.active){background:var(--surface);color:var(--text);border-color:var(--line)}\n.clean-pagination-v2 nav{display:flex;justify-content:center}\n.clean-pagination-v2 .page{margin:0;min-width:3.2rem;border-radius:0;box-shadow:none}\n.clean-pagination-v2 .page:first-child{border-radius:var(--radius) 0 0 var(--radius)}\n.clean-pagination-v2 .page:last-child{border-radius:0 var(--radius) var(--radius) 0}",
    "js": "document.querySelectorAll(\".clean-pagination-v2\").forEach((R) => {\n  const pages = R.querySelectorAll(\".page\");\n  pages.forEach((p) => {\n    p.onclick = () => pages.forEach((x) => x.classList.toggle(\"active\", x === p));\n  });\n});"
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-pagination-v2\">\n  <nav aria-label=\"Pages\"><button class=\"btn page active\">1</button><button class=\"btn page\">2</button><button class=\"btn page\">3</button></nav>\n</div>",
    "css": ".soft-pagination-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-pagination-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-pagination-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-pagination-v2 .btn:hover{filter:brightness(1.12)}\n.soft-pagination-v2 .page:not(.active){background:var(--surface);color:var(--text);border-color:var(--line)}\n.soft-pagination-v2 .btn{border-radius:99px}\n.soft-pagination-v2 nav{display:flex;justify-content:center}\n.soft-pagination-v2 .page{margin:0;min-width:3.2rem;border-radius:0;box-shadow:none}\n.soft-pagination-v2 .page:first-child{border-radius:var(--radius) 0 0 var(--radius)}\n.soft-pagination-v2 .page:last-child{border-radius:0 var(--radius) var(--radius) 0}",
    "js": "document.querySelectorAll(\".soft-pagination-v2\").forEach((R) => {\n  const pages = R.querySelectorAll(\".page\");\n  pages.forEach((p) => {\n    p.onclick = () => pages.forEach((x) => x.classList.toggle(\"active\", x === p));\n  });\n});"
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-pagination-v2\">\n  <nav aria-label=\"Pages\"><button class=\"btn page active\">1</button><button class=\"btn page\">2</button><button class=\"btn page\">3</button></nav>\n</div>",
    "css": ".sharp-pagination-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-pagination-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-pagination-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-pagination-v2 .btn:hover{filter:brightness(1.12)}\n.sharp-pagination-v2 .page:not(.active){background:var(--surface);color:var(--text);border-color:var(--line)}\n.sharp-pagination-v2 .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}\n.sharp-pagination-v2 nav{display:flex;justify-content:center}\n.sharp-pagination-v2 .page{margin:0;min-width:3.2rem;border-radius:0;box-shadow:none}\n.sharp-pagination-v2 .page:first-child{border-radius:var(--radius) 0 0 var(--radius)}\n.sharp-pagination-v2 .page:last-child{border-radius:0 var(--radius) var(--radius) 0}",
    "js": "document.querySelectorAll(\".sharp-pagination-v2\").forEach((R) => {\n  const pages = R.querySelectorAll(\".page\");\n  pages.forEach((p) => {\n    p.onclick = () => pages.forEach((x) => x.classList.toggle(\"active\", x === p));\n  });\n});"
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-pagination-v2\">\n  <nav aria-label=\"Pages\"><button class=\"btn page active\">1</button><button class=\"btn page\">2</button><button class=\"btn page\">3</button></nav>\n</div>",
    "css": ".midnight-pagination-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-pagination-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-pagination-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-pagination-v2 .btn:hover{filter:brightness(1.12)}\n.midnight-pagination-v2 .page:not(.active){background:var(--surface);color:var(--text);border-color:var(--line)}\n.midnight-pagination-v2 nav{display:flex;justify-content:center}\n.midnight-pagination-v2 .page{margin:0;min-width:3.2rem;border-radius:0;box-shadow:none}\n.midnight-pagination-v2 .page:first-child{border-radius:var(--radius) 0 0 var(--radius)}\n.midnight-pagination-v2 .page:last-child{border-radius:0 var(--radius) var(--radius) 0}",
    "js": "document.querySelectorAll(\".midnight-pagination-v2\").forEach((R) => {\n  const pages = R.querySelectorAll(\".page\");\n  pages.forEach((p) => {\n    p.onclick = () => pages.forEach((x) => x.classList.toggle(\"active\", x === p));\n  });\n});"
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-pagination-v2\">\n  <nav aria-label=\"Pages\"><button class=\"btn page active\">1</button><button class=\"btn page\">2</button><button class=\"btn page\">3</button></nav>\n</div>",
    "css": ".neon-pagination-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-pagination-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-pagination-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-pagination-v2 .btn:hover{filter:brightness(1.12)}\n.neon-pagination-v2 .page:not(.active){background:var(--surface);color:var(--text);border-color:var(--line)}\n.neon-pagination-v2 .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}\n.neon-pagination-v2 nav{display:flex;justify-content:center}\n.neon-pagination-v2 .page{margin:0;min-width:3.2rem;border-radius:0;box-shadow:none}\n.neon-pagination-v2 .page:first-child{border-radius:var(--radius) 0 0 var(--radius)}\n.neon-pagination-v2 .page:last-child{border-radius:0 var(--radius) var(--radius) 0}",
    "js": "document.querySelectorAll(\".neon-pagination-v2\").forEach((R) => {\n  const pages = R.querySelectorAll(\".page\");\n  pages.forEach((p) => {\n    p.onclick = () => pages.forEach((x) => x.classList.toggle(\"active\", x === p));\n  });\n});"
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-pagination-v2\">\n  <nav aria-label=\"Pages\"><button class=\"btn page active\">1</button><button class=\"btn page\">2</button><button class=\"btn page\">3</button></nav>\n</div>",
    "css": ".aurora-pagination-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-pagination-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-pagination-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-pagination-v2 .btn:hover{filter:brightness(1.12)}\n.aurora-pagination-v2 .page:not(.active){background:var(--surface);color:var(--text);border-color:var(--line)}\n.aurora-pagination-v2 .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}\n.aurora-pagination-v2 nav{display:flex;justify-content:center}\n.aurora-pagination-v2 .page{margin:0;min-width:3.2rem;border-radius:0;box-shadow:none}\n.aurora-pagination-v2 .page:first-child{border-radius:var(--radius) 0 0 var(--radius)}\n.aurora-pagination-v2 .page:last-child{border-radius:0 var(--radius) var(--radius) 0}",
    "js": "document.querySelectorAll(\".aurora-pagination-v2\").forEach((R) => {\n  const pages = R.querySelectorAll(\".page\");\n  pages.forEach((p) => {\n    p.onclick = () => pages.forEach((x) => x.classList.toggle(\"active\", x === p));\n  });\n});"
   }
  ]
 },
 {
  "id": "footer",
  "name": "Footer",
  "category": "Navigation",
  "description": "A page footer.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-footer\">\n  <footer class=\"box foot\"><strong>Brand</strong><span>Graduation project</span><span>Contact: team@example.com</span></footer>\n</div>",
    "css": ".clean-footer{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-footer *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-footer .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-footer .foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.8rem;border-top:4px solid var(--brand)}",
    "js": ""
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-footer\">\n  <footer class=\"box foot\"><strong>Brand</strong><span>Graduation project</span><span>Contact: team@example.com</span></footer>\n</div>",
    "css": ".soft-footer{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-footer *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-footer .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-footer .foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.8rem;border-top:4px solid var(--brand)}",
    "js": ""
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-footer\">\n  <footer class=\"box foot\"><strong>Brand</strong><span>Graduation project</span><span>Contact: team@example.com</span></footer>\n</div>",
    "css": ".sharp-footer{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-footer *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-footer .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-footer .foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.8rem;border-top:4px solid var(--brand)}",
    "js": ""
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-footer\">\n  <footer class=\"box foot\"><strong>Brand</strong><span>Graduation project</span><span>Contact: team@example.com</span></footer>\n</div>",
    "css": ".midnight-footer{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-footer *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-footer .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-footer .foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.8rem;border-top:4px solid var(--brand)}",
    "js": ""
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-footer\">\n  <footer class=\"box foot\"><strong>Brand</strong><span>Graduation project</span><span>Contact: team@example.com</span></footer>\n</div>",
    "css": ".neon-footer{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-footer *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-footer .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-footer .foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.8rem;border-top:4px solid var(--brand)}",
    "js": ""
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-footer\">\n  <footer class=\"box foot\"><strong>Brand</strong><span>Graduation project</span><span>Contact: team@example.com</span></footer>\n</div>",
    "css": ".aurora-footer{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-footer *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-footer .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-footer .foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.8rem;border-top:4px solid var(--brand)}",
    "js": ""
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-footer-v2\">\n  <footer class=\"box foot\"><strong>Brand</strong><span>Graduation project</span><span>Contact: team@example.com</span></footer>\n</div>",
    "css": ".clean-footer-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-footer-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-footer-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-footer-v2 .foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.8rem;border-top:4px solid var(--brand)}\n.clean-footer-v2 .foot{flex-direction:column;align-items:center;text-align:center;border-top-width:var(--bw);border-bottom:8px solid var(--brand)}\n.clean-footer-v2 strong{font-size:1.6rem;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-footer-v2\">\n  <footer class=\"box foot\"><strong>Brand</strong><span>Graduation project</span><span>Contact: team@example.com</span></footer>\n</div>",
    "css": ".soft-footer-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-footer-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-footer-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-footer-v2 .foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.8rem;border-top:4px solid var(--brand)}\n.soft-footer-v2 .foot{flex-direction:column;align-items:center;text-align:center;border-top-width:var(--bw);border-bottom:8px solid var(--brand)}\n.soft-footer-v2 strong{font-size:1.6rem;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-footer-v2\">\n  <footer class=\"box foot\"><strong>Brand</strong><span>Graduation project</span><span>Contact: team@example.com</span></footer>\n</div>",
    "css": ".sharp-footer-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-footer-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-footer-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-footer-v2 .foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.8rem;border-top:4px solid var(--brand)}\n.sharp-footer-v2 .foot{flex-direction:column;align-items:center;text-align:center;border-top-width:var(--bw);border-bottom:8px solid var(--brand)}\n.sharp-footer-v2 strong{font-size:1.6rem;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-footer-v2\">\n  <footer class=\"box foot\"><strong>Brand</strong><span>Graduation project</span><span>Contact: team@example.com</span></footer>\n</div>",
    "css": ".midnight-footer-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-footer-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-footer-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-footer-v2 .foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.8rem;border-top:4px solid var(--brand)}\n.midnight-footer-v2 .foot{flex-direction:column;align-items:center;text-align:center;border-top-width:var(--bw);border-bottom:8px solid var(--brand)}\n.midnight-footer-v2 strong{font-size:1.6rem;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-footer-v2\">\n  <footer class=\"box foot\"><strong>Brand</strong><span>Graduation project</span><span>Contact: team@example.com</span></footer>\n</div>",
    "css": ".neon-footer-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-footer-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-footer-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-footer-v2 .foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.8rem;border-top:4px solid var(--brand)}\n.neon-footer-v2 .foot{flex-direction:column;align-items:center;text-align:center;border-top-width:var(--bw);border-bottom:8px solid var(--brand)}\n.neon-footer-v2 strong{font-size:1.6rem;color:var(--brand)}",
    "js": ""
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-footer-v2\">\n  <footer class=\"box foot\"><strong>Brand</strong><span>Graduation project</span><span>Contact: team@example.com</span></footer>\n</div>",
    "css": ".aurora-footer-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-footer-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-footer-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-footer-v2 .foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.8rem;border-top:4px solid var(--brand)}\n.aurora-footer-v2 .foot{flex-direction:column;align-items:center;text-align:center;border-top-width:var(--bw);border-bottom:8px solid var(--brand)}\n.aurora-footer-v2 strong{font-size:1.6rem;color:var(--brand)}",
    "js": ""
   }
  ]
 },
 {
  "id": "avatar",
  "name": "Avatar",
  "category": "Basics",
  "description": "Initials with a status dot.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-avatar\">\n  <span class=\"av\">AB</span>\n  <span class=\"av\">CD</span>\n  <span class=\"av\">EF</span>\n</div>",
    "css": ".clean-avatar{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-avatar *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-avatar .av{position:relative;display:inline-grid;place-items:center;width:3.4rem;height:3.4rem;margin:.3rem;border-radius:var(--radius);background:var(--brand);color:var(--on);font-weight:700;box-shadow:var(--shadow)}\n.clean-avatar .av::after{content:\"\";position:absolute;right:-3px;bottom:-3px;width:.8rem;height:.8rem;border-radius:50%;background:#22c55e;border:2px solid var(--bg)}",
    "js": ""
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-avatar\">\n  <span class=\"av\">AB</span>\n  <span class=\"av\">CD</span>\n  <span class=\"av\">EF</span>\n</div>",
    "css": ".soft-avatar{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-avatar *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-avatar .av{position:relative;display:inline-grid;place-items:center;width:3.4rem;height:3.4rem;margin:.3rem;border-radius:var(--radius);background:var(--brand);color:var(--on);font-weight:700;box-shadow:var(--shadow)}\n.soft-avatar .av::after{content:\"\";position:absolute;right:-3px;bottom:-3px;width:.8rem;height:.8rem;border-radius:50%;background:#22c55e;border:2px solid var(--bg)}",
    "js": ""
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-avatar\">\n  <span class=\"av\">AB</span>\n  <span class=\"av\">CD</span>\n  <span class=\"av\">EF</span>\n</div>",
    "css": ".sharp-avatar{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-avatar *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-avatar .av{position:relative;display:inline-grid;place-items:center;width:3.4rem;height:3.4rem;margin:.3rem;border-radius:var(--radius);background:var(--brand);color:var(--on);font-weight:700;box-shadow:var(--shadow)}\n.sharp-avatar .av::after{content:\"\";position:absolute;right:-3px;bottom:-3px;width:.8rem;height:.8rem;border-radius:50%;background:#22c55e;border:2px solid var(--bg)}",
    "js": ""
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-avatar\">\n  <span class=\"av\">AB</span>\n  <span class=\"av\">CD</span>\n  <span class=\"av\">EF</span>\n</div>",
    "css": ".midnight-avatar{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-avatar *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-avatar .av{position:relative;display:inline-grid;place-items:center;width:3.4rem;height:3.4rem;margin:.3rem;border-radius:var(--radius);background:var(--brand);color:var(--on);font-weight:700;box-shadow:var(--shadow)}\n.midnight-avatar .av::after{content:\"\";position:absolute;right:-3px;bottom:-3px;width:.8rem;height:.8rem;border-radius:50%;background:#22c55e;border:2px solid var(--bg)}",
    "js": ""
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-avatar\">\n  <span class=\"av\">AB</span>\n  <span class=\"av\">CD</span>\n  <span class=\"av\">EF</span>\n</div>",
    "css": ".neon-avatar{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-avatar *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-avatar .av{position:relative;display:inline-grid;place-items:center;width:3.4rem;height:3.4rem;margin:.3rem;border-radius:var(--radius);background:var(--brand);color:var(--on);font-weight:700;box-shadow:var(--shadow)}\n.neon-avatar .av::after{content:\"\";position:absolute;right:-3px;bottom:-3px;width:.8rem;height:.8rem;border-radius:50%;background:#22c55e;border:2px solid var(--bg)}",
    "js": ""
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-avatar\">\n  <span class=\"av\">AB</span>\n  <span class=\"av\">CD</span>\n  <span class=\"av\">EF</span>\n</div>",
    "css": ".aurora-avatar{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-avatar *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-avatar .av{position:relative;display:inline-grid;place-items:center;width:3.4rem;height:3.4rem;margin:.3rem;border-radius:var(--radius);background:var(--brand);color:var(--on);font-weight:700;box-shadow:var(--shadow)}\n.aurora-avatar .av::after{content:\"\";position:absolute;right:-3px;bottom:-3px;width:.8rem;height:.8rem;border-radius:50%;background:#22c55e;border:2px solid var(--bg)}",
    "js": ""
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-avatar-v2\">\n  <span class=\"av\">AB</span>\n  <span class=\"av\">CD</span>\n  <span class=\"av\">EF</span>\n</div>",
    "css": ".clean-avatar-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-avatar-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-avatar-v2 .av{position:relative;display:inline-grid;place-items:center;width:3.4rem;height:3.4rem;margin:.3rem;border-radius:var(--radius);background:var(--brand);color:var(--on);font-weight:700;box-shadow:var(--shadow)}\n.clean-avatar-v2 .av::after{content:\"\";position:absolute;right:-3px;bottom:-3px;width:.8rem;height:.8rem;border-radius:50%;background:#22c55e;border:2px solid var(--bg)}\n.clean-avatar-v2 .av{margin:0 0 0 -14px;width:4.2rem;height:4.2rem;border:3px solid var(--bg);transition:transform .2s}\n.clean-avatar-v2 .av:first-child{margin-left:0}\n.clean-avatar-v2 .av:hover{transform:translateY(-8px)}\n.clean-avatar-v2 .av::after{display:none}",
    "js": ""
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-avatar-v2\">\n  <span class=\"av\">AB</span>\n  <span class=\"av\">CD</span>\n  <span class=\"av\">EF</span>\n</div>",
    "css": ".soft-avatar-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-avatar-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-avatar-v2 .av{position:relative;display:inline-grid;place-items:center;width:3.4rem;height:3.4rem;margin:.3rem;border-radius:var(--radius);background:var(--brand);color:var(--on);font-weight:700;box-shadow:var(--shadow)}\n.soft-avatar-v2 .av::after{content:\"\";position:absolute;right:-3px;bottom:-3px;width:.8rem;height:.8rem;border-radius:50%;background:#22c55e;border:2px solid var(--bg)}\n.soft-avatar-v2 .av{margin:0 0 0 -14px;width:4.2rem;height:4.2rem;border:3px solid var(--bg);transition:transform .2s}\n.soft-avatar-v2 .av:first-child{margin-left:0}\n.soft-avatar-v2 .av:hover{transform:translateY(-8px)}\n.soft-avatar-v2 .av::after{display:none}",
    "js": ""
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-avatar-v2\">\n  <span class=\"av\">AB</span>\n  <span class=\"av\">CD</span>\n  <span class=\"av\">EF</span>\n</div>",
    "css": ".sharp-avatar-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-avatar-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-avatar-v2 .av{position:relative;display:inline-grid;place-items:center;width:3.4rem;height:3.4rem;margin:.3rem;border-radius:var(--radius);background:var(--brand);color:var(--on);font-weight:700;box-shadow:var(--shadow)}\n.sharp-avatar-v2 .av::after{content:\"\";position:absolute;right:-3px;bottom:-3px;width:.8rem;height:.8rem;border-radius:50%;background:#22c55e;border:2px solid var(--bg)}\n.sharp-avatar-v2 .av{margin:0 0 0 -14px;width:4.2rem;height:4.2rem;border:3px solid var(--bg);transition:transform .2s}\n.sharp-avatar-v2 .av:first-child{margin-left:0}\n.sharp-avatar-v2 .av:hover{transform:translateY(-8px)}\n.sharp-avatar-v2 .av::after{display:none}",
    "js": ""
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-avatar-v2\">\n  <span class=\"av\">AB</span>\n  <span class=\"av\">CD</span>\n  <span class=\"av\">EF</span>\n</div>",
    "css": ".midnight-avatar-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-avatar-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-avatar-v2 .av{position:relative;display:inline-grid;place-items:center;width:3.4rem;height:3.4rem;margin:.3rem;border-radius:var(--radius);background:var(--brand);color:var(--on);font-weight:700;box-shadow:var(--shadow)}\n.midnight-avatar-v2 .av::after{content:\"\";position:absolute;right:-3px;bottom:-3px;width:.8rem;height:.8rem;border-radius:50%;background:#22c55e;border:2px solid var(--bg)}\n.midnight-avatar-v2 .av{margin:0 0 0 -14px;width:4.2rem;height:4.2rem;border:3px solid var(--bg);transition:transform .2s}\n.midnight-avatar-v2 .av:first-child{margin-left:0}\n.midnight-avatar-v2 .av:hover{transform:translateY(-8px)}\n.midnight-avatar-v2 .av::after{display:none}",
    "js": ""
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-avatar-v2\">\n  <span class=\"av\">AB</span>\n  <span class=\"av\">CD</span>\n  <span class=\"av\">EF</span>\n</div>",
    "css": ".neon-avatar-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-avatar-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-avatar-v2 .av{position:relative;display:inline-grid;place-items:center;width:3.4rem;height:3.4rem;margin:.3rem;border-radius:var(--radius);background:var(--brand);color:var(--on);font-weight:700;box-shadow:var(--shadow)}\n.neon-avatar-v2 .av::after{content:\"\";position:absolute;right:-3px;bottom:-3px;width:.8rem;height:.8rem;border-radius:50%;background:#22c55e;border:2px solid var(--bg)}\n.neon-avatar-v2 .av{margin:0 0 0 -14px;width:4.2rem;height:4.2rem;border:3px solid var(--bg);transition:transform .2s}\n.neon-avatar-v2 .av:first-child{margin-left:0}\n.neon-avatar-v2 .av:hover{transform:translateY(-8px)}\n.neon-avatar-v2 .av::after{display:none}",
    "js": ""
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-avatar-v2\">\n  <span class=\"av\">AB</span>\n  <span class=\"av\">CD</span>\n  <span class=\"av\">EF</span>\n</div>",
    "css": ".aurora-avatar-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-avatar-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-avatar-v2 .av{position:relative;display:inline-grid;place-items:center;width:3.4rem;height:3.4rem;margin:.3rem;border-radius:var(--radius);background:var(--brand);color:var(--on);font-weight:700;box-shadow:var(--shadow)}\n.aurora-avatar-v2 .av::after{content:\"\";position:absolute;right:-3px;bottom:-3px;width:.8rem;height:.8rem;border-radius:50%;background:#22c55e;border:2px solid var(--bg)}\n.aurora-avatar-v2 .av{margin:0 0 0 -14px;width:4.2rem;height:4.2rem;border:3px solid var(--bg);transition:transform .2s}\n.aurora-avatar-v2 .av:first-child{margin-left:0}\n.aurora-avatar-v2 .av:hover{transform:translateY(-8px)}\n.aurora-avatar-v2 .av::after{display:none}",
    "js": ""
   }
  ]
 },
 {
  "id": "list",
  "name": "List group",
  "category": "Layout",
  "description": "Click an item to select it.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-list\">\n  <div class=\"box list\"><button class=\"item active\">Dashboard</button><button class=\"item\">Projects</button><button class=\"item\">Settings</button></div>\n</div>",
    "css": ".clean-list{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-list *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-list .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-list .item{display:block;width:100%;text-align:left;padding:.6rem .8rem;border:0;border-radius:min(var(--radius),12px);background:transparent;color:var(--text);font:inherit;cursor:pointer}\n.clean-list .item.active{background:var(--brand);color:var(--on)}",
    "js": "document.querySelectorAll(\".clean-list\").forEach((R) => {\n  const items = R.querySelectorAll(\".item\");\n  items.forEach((item) => {\n    item.onclick = () => items.forEach((x) => x.classList.toggle(\"active\", x === item));\n  });\n});"
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-list\">\n  <div class=\"box list\"><button class=\"item active\">Dashboard</button><button class=\"item\">Projects</button><button class=\"item\">Settings</button></div>\n</div>",
    "css": ".soft-list{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-list *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-list .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-list .item{display:block;width:100%;text-align:left;padding:.6rem .8rem;border:0;border-radius:min(var(--radius),12px);background:transparent;color:var(--text);font:inherit;cursor:pointer}\n.soft-list .item.active{background:var(--brand);color:var(--on)}",
    "js": "document.querySelectorAll(\".soft-list\").forEach((R) => {\n  const items = R.querySelectorAll(\".item\");\n  items.forEach((item) => {\n    item.onclick = () => items.forEach((x) => x.classList.toggle(\"active\", x === item));\n  });\n});"
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-list\">\n  <div class=\"box list\"><button class=\"item active\">Dashboard</button><button class=\"item\">Projects</button><button class=\"item\">Settings</button></div>\n</div>",
    "css": ".sharp-list{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-list *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-list .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-list .item{display:block;width:100%;text-align:left;padding:.6rem .8rem;border:0;border-radius:min(var(--radius),12px);background:transparent;color:var(--text);font:inherit;cursor:pointer}\n.sharp-list .item.active{background:var(--brand);color:var(--on)}",
    "js": "document.querySelectorAll(\".sharp-list\").forEach((R) => {\n  const items = R.querySelectorAll(\".item\");\n  items.forEach((item) => {\n    item.onclick = () => items.forEach((x) => x.classList.toggle(\"active\", x === item));\n  });\n});"
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-list\">\n  <div class=\"box list\"><button class=\"item active\">Dashboard</button><button class=\"item\">Projects</button><button class=\"item\">Settings</button></div>\n</div>",
    "css": ".midnight-list{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-list *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-list .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-list .item{display:block;width:100%;text-align:left;padding:.6rem .8rem;border:0;border-radius:min(var(--radius),12px);background:transparent;color:var(--text);font:inherit;cursor:pointer}\n.midnight-list .item.active{background:var(--brand);color:var(--on)}",
    "js": "document.querySelectorAll(\".midnight-list\").forEach((R) => {\n  const items = R.querySelectorAll(\".item\");\n  items.forEach((item) => {\n    item.onclick = () => items.forEach((x) => x.classList.toggle(\"active\", x === item));\n  });\n});"
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-list\">\n  <div class=\"box list\"><button class=\"item active\">Dashboard</button><button class=\"item\">Projects</button><button class=\"item\">Settings</button></div>\n</div>",
    "css": ".neon-list{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-list *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-list .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-list .item{display:block;width:100%;text-align:left;padding:.6rem .8rem;border:0;border-radius:min(var(--radius),12px);background:transparent;color:var(--text);font:inherit;cursor:pointer}\n.neon-list .item.active{background:var(--brand);color:var(--on)}",
    "js": "document.querySelectorAll(\".neon-list\").forEach((R) => {\n  const items = R.querySelectorAll(\".item\");\n  items.forEach((item) => {\n    item.onclick = () => items.forEach((x) => x.classList.toggle(\"active\", x === item));\n  });\n});"
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-list\">\n  <div class=\"box list\"><button class=\"item active\">Dashboard</button><button class=\"item\">Projects</button><button class=\"item\">Settings</button></div>\n</div>",
    "css": ".aurora-list{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-list *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-list .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-list .item{display:block;width:100%;text-align:left;padding:.6rem .8rem;border:0;border-radius:min(var(--radius),12px);background:transparent;color:var(--text);font:inherit;cursor:pointer}\n.aurora-list .item.active{background:var(--brand);color:var(--on)}",
    "js": "document.querySelectorAll(\".aurora-list\").forEach((R) => {\n  const items = R.querySelectorAll(\".item\");\n  items.forEach((item) => {\n    item.onclick = () => items.forEach((x) => x.classList.toggle(\"active\", x === item));\n  });\n});"
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-list-v2\">\n  <div class=\"box list\"><button class=\"item active\">Dashboard</button><button class=\"item\">Projects</button><button class=\"item\">Settings</button></div>\n</div>",
    "css": ".clean-list-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-list-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-list-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-list-v2 .item{display:block;width:100%;text-align:left;padding:.6rem .8rem;border:0;border-radius:min(var(--radius),12px);background:transparent;color:var(--text);font:inherit;cursor:pointer}\n.clean-list-v2 .item.active{background:var(--brand);color:var(--on)}\n.clean-list-v2 .list{background:transparent;border:0;box-shadow:none;padding:0;counter-reset:n}\n.clean-list-v2 .item{margin-bottom:.5rem;border:var(--bw) solid var(--line);background:var(--surface);counter-increment:n}\n.clean-list-v2 .item::before{content:counter(n,decimal-leading-zero);margin-right:1rem;font-weight:800;opacity:.6}",
    "js": "document.querySelectorAll(\".clean-list-v2\").forEach((R) => {\n  const items = R.querySelectorAll(\".item\");\n  items.forEach((item) => {\n    item.onclick = () => items.forEach((x) => x.classList.toggle(\"active\", x === item));\n  });\n});"
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-list-v2\">\n  <div class=\"box list\"><button class=\"item active\">Dashboard</button><button class=\"item\">Projects</button><button class=\"item\">Settings</button></div>\n</div>",
    "css": ".soft-list-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-list-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-list-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-list-v2 .item{display:block;width:100%;text-align:left;padding:.6rem .8rem;border:0;border-radius:min(var(--radius),12px);background:transparent;color:var(--text);font:inherit;cursor:pointer}\n.soft-list-v2 .item.active{background:var(--brand);color:var(--on)}\n.soft-list-v2 .list{background:transparent;border:0;box-shadow:none;padding:0;counter-reset:n}\n.soft-list-v2 .item{margin-bottom:.5rem;border:var(--bw) solid var(--line);background:var(--surface);counter-increment:n}\n.soft-list-v2 .item::before{content:counter(n,decimal-leading-zero);margin-right:1rem;font-weight:800;opacity:.6}",
    "js": "document.querySelectorAll(\".soft-list-v2\").forEach((R) => {\n  const items = R.querySelectorAll(\".item\");\n  items.forEach((item) => {\n    item.onclick = () => items.forEach((x) => x.classList.toggle(\"active\", x === item));\n  });\n});"
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-list-v2\">\n  <div class=\"box list\"><button class=\"item active\">Dashboard</button><button class=\"item\">Projects</button><button class=\"item\">Settings</button></div>\n</div>",
    "css": ".sharp-list-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-list-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-list-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-list-v2 .item{display:block;width:100%;text-align:left;padding:.6rem .8rem;border:0;border-radius:min(var(--radius),12px);background:transparent;color:var(--text);font:inherit;cursor:pointer}\n.sharp-list-v2 .item.active{background:var(--brand);color:var(--on)}\n.sharp-list-v2 .list{background:transparent;border:0;box-shadow:none;padding:0;counter-reset:n}\n.sharp-list-v2 .item{margin-bottom:.5rem;border:var(--bw) solid var(--line);background:var(--surface);counter-increment:n}\n.sharp-list-v2 .item::before{content:counter(n,decimal-leading-zero);margin-right:1rem;font-weight:800;opacity:.6}",
    "js": "document.querySelectorAll(\".sharp-list-v2\").forEach((R) => {\n  const items = R.querySelectorAll(\".item\");\n  items.forEach((item) => {\n    item.onclick = () => items.forEach((x) => x.classList.toggle(\"active\", x === item));\n  });\n});"
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-list-v2\">\n  <div class=\"box list\"><button class=\"item active\">Dashboard</button><button class=\"item\">Projects</button><button class=\"item\">Settings</button></div>\n</div>",
    "css": ".midnight-list-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-list-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-list-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-list-v2 .item{display:block;width:100%;text-align:left;padding:.6rem .8rem;border:0;border-radius:min(var(--radius),12px);background:transparent;color:var(--text);font:inherit;cursor:pointer}\n.midnight-list-v2 .item.active{background:var(--brand);color:var(--on)}\n.midnight-list-v2 .list{background:transparent;border:0;box-shadow:none;padding:0;counter-reset:n}\n.midnight-list-v2 .item{margin-bottom:.5rem;border:var(--bw) solid var(--line);background:var(--surface);counter-increment:n}\n.midnight-list-v2 .item::before{content:counter(n,decimal-leading-zero);margin-right:1rem;font-weight:800;opacity:.6}",
    "js": "document.querySelectorAll(\".midnight-list-v2\").forEach((R) => {\n  const items = R.querySelectorAll(\".item\");\n  items.forEach((item) => {\n    item.onclick = () => items.forEach((x) => x.classList.toggle(\"active\", x === item));\n  });\n});"
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-list-v2\">\n  <div class=\"box list\"><button class=\"item active\">Dashboard</button><button class=\"item\">Projects</button><button class=\"item\">Settings</button></div>\n</div>",
    "css": ".neon-list-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-list-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-list-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-list-v2 .item{display:block;width:100%;text-align:left;padding:.6rem .8rem;border:0;border-radius:min(var(--radius),12px);background:transparent;color:var(--text);font:inherit;cursor:pointer}\n.neon-list-v2 .item.active{background:var(--brand);color:var(--on)}\n.neon-list-v2 .list{background:transparent;border:0;box-shadow:none;padding:0;counter-reset:n}\n.neon-list-v2 .item{margin-bottom:.5rem;border:var(--bw) solid var(--line);background:var(--surface);counter-increment:n}\n.neon-list-v2 .item::before{content:counter(n,decimal-leading-zero);margin-right:1rem;font-weight:800;opacity:.6}",
    "js": "document.querySelectorAll(\".neon-list-v2\").forEach((R) => {\n  const items = R.querySelectorAll(\".item\");\n  items.forEach((item) => {\n    item.onclick = () => items.forEach((x) => x.classList.toggle(\"active\", x === item));\n  });\n});"
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-list-v2\">\n  <div class=\"box list\"><button class=\"item active\">Dashboard</button><button class=\"item\">Projects</button><button class=\"item\">Settings</button></div>\n</div>",
    "css": ".aurora-list-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-list-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-list-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-list-v2 .item{display:block;width:100%;text-align:left;padding:.6rem .8rem;border:0;border-radius:min(var(--radius),12px);background:transparent;color:var(--text);font:inherit;cursor:pointer}\n.aurora-list-v2 .item.active{background:var(--brand);color:var(--on)}\n.aurora-list-v2 .list{background:transparent;border:0;box-shadow:none;padding:0;counter-reset:n}\n.aurora-list-v2 .item{margin-bottom:.5rem;border:var(--bw) solid var(--line);background:var(--surface);counter-increment:n}\n.aurora-list-v2 .item::before{content:counter(n,decimal-leading-zero);margin-right:1rem;font-weight:800;opacity:.6}",
    "js": "document.querySelectorAll(\".aurora-list-v2\").forEach((R) => {\n  const items = R.querySelectorAll(\".item\");\n  items.forEach((item) => {\n    item.onclick = () => items.forEach((x) => x.classList.toggle(\"active\", x === item));\n  });\n});"
   }
  ]
 },
 {
  "id": "switch",
  "name": "Switch",
  "category": "Forms",
  "description": "An on or off control.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-switch\">\n  <label><input type=\"checkbox\" class=\"switch\" checked> <span class=\"state\">On</span></label>\n</div>",
    "css": ".clean-switch{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-switch *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-switch .switch{appearance:none;position:relative;width:3.2rem;height:1.7rem;vertical-align:middle;border:var(--bw) solid var(--line);border-radius:var(--radius);background:var(--surface);cursor:pointer}\n.clean-switch .switch::after{content:\"\";position:absolute;top:2px;left:2px;width:1.25rem;height:1.25rem;border-radius:var(--radius);background:var(--brand);transition:left .2s}\n.clean-switch .switch:checked{background:var(--brand)}\n.clean-switch .switch:checked::after{left:1.6rem;background:var(--on)}",
    "js": "document.querySelectorAll(\".clean-switch\").forEach((R) => {\n  R.querySelector(\".switch\").onchange = (e) => {\n    R.querySelector(\".state\").textContent = e.target.checked ? \"On\" : \"Off\";\n  };\n});"
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-switch\">\n  <label><input type=\"checkbox\" class=\"switch\" checked> <span class=\"state\">On</span></label>\n</div>",
    "css": ".soft-switch{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-switch *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-switch .switch{appearance:none;position:relative;width:3.2rem;height:1.7rem;vertical-align:middle;border:var(--bw) solid var(--line);border-radius:var(--radius);background:var(--surface);cursor:pointer}\n.soft-switch .switch::after{content:\"\";position:absolute;top:2px;left:2px;width:1.25rem;height:1.25rem;border-radius:var(--radius);background:var(--brand);transition:left .2s}\n.soft-switch .switch:checked{background:var(--brand)}\n.soft-switch .switch:checked::after{left:1.6rem;background:var(--on)}",
    "js": "document.querySelectorAll(\".soft-switch\").forEach((R) => {\n  R.querySelector(\".switch\").onchange = (e) => {\n    R.querySelector(\".state\").textContent = e.target.checked ? \"On\" : \"Off\";\n  };\n});"
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-switch\">\n  <label><input type=\"checkbox\" class=\"switch\" checked> <span class=\"state\">On</span></label>\n</div>",
    "css": ".sharp-switch{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-switch *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-switch .switch{appearance:none;position:relative;width:3.2rem;height:1.7rem;vertical-align:middle;border:var(--bw) solid var(--line);border-radius:var(--radius);background:var(--surface);cursor:pointer}\n.sharp-switch .switch::after{content:\"\";position:absolute;top:2px;left:2px;width:1.25rem;height:1.25rem;border-radius:var(--radius);background:var(--brand);transition:left .2s}\n.sharp-switch .switch:checked{background:var(--brand)}\n.sharp-switch .switch:checked::after{left:1.6rem;background:var(--on)}",
    "js": "document.querySelectorAll(\".sharp-switch\").forEach((R) => {\n  R.querySelector(\".switch\").onchange = (e) => {\n    R.querySelector(\".state\").textContent = e.target.checked ? \"On\" : \"Off\";\n  };\n});"
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-switch\">\n  <label><input type=\"checkbox\" class=\"switch\" checked> <span class=\"state\">On</span></label>\n</div>",
    "css": ".midnight-switch{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-switch *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-switch .switch{appearance:none;position:relative;width:3.2rem;height:1.7rem;vertical-align:middle;border:var(--bw) solid var(--line);border-radius:var(--radius);background:var(--surface);cursor:pointer}\n.midnight-switch .switch::after{content:\"\";position:absolute;top:2px;left:2px;width:1.25rem;height:1.25rem;border-radius:var(--radius);background:var(--brand);transition:left .2s}\n.midnight-switch .switch:checked{background:var(--brand)}\n.midnight-switch .switch:checked::after{left:1.6rem;background:var(--on)}",
    "js": "document.querySelectorAll(\".midnight-switch\").forEach((R) => {\n  R.querySelector(\".switch\").onchange = (e) => {\n    R.querySelector(\".state\").textContent = e.target.checked ? \"On\" : \"Off\";\n  };\n});"
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-switch\">\n  <label><input type=\"checkbox\" class=\"switch\" checked> <span class=\"state\">On</span></label>\n</div>",
    "css": ".neon-switch{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-switch *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-switch .switch{appearance:none;position:relative;width:3.2rem;height:1.7rem;vertical-align:middle;border:var(--bw) solid var(--line);border-radius:var(--radius);background:var(--surface);cursor:pointer}\n.neon-switch .switch::after{content:\"\";position:absolute;top:2px;left:2px;width:1.25rem;height:1.25rem;border-radius:var(--radius);background:var(--brand);transition:left .2s}\n.neon-switch .switch:checked{background:var(--brand)}\n.neon-switch .switch:checked::after{left:1.6rem;background:var(--on)}",
    "js": "document.querySelectorAll(\".neon-switch\").forEach((R) => {\n  R.querySelector(\".switch\").onchange = (e) => {\n    R.querySelector(\".state\").textContent = e.target.checked ? \"On\" : \"Off\";\n  };\n});"
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-switch\">\n  <label><input type=\"checkbox\" class=\"switch\" checked> <span class=\"state\">On</span></label>\n</div>",
    "css": ".aurora-switch{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-switch *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-switch .switch{appearance:none;position:relative;width:3.2rem;height:1.7rem;vertical-align:middle;border:var(--bw) solid var(--line);border-radius:var(--radius);background:var(--surface);cursor:pointer}\n.aurora-switch .switch::after{content:\"\";position:absolute;top:2px;left:2px;width:1.25rem;height:1.25rem;border-radius:var(--radius);background:var(--brand);transition:left .2s}\n.aurora-switch .switch:checked{background:var(--brand)}\n.aurora-switch .switch:checked::after{left:1.6rem;background:var(--on)}",
    "js": "document.querySelectorAll(\".aurora-switch\").forEach((R) => {\n  R.querySelector(\".switch\").onchange = (e) => {\n    R.querySelector(\".state\").textContent = e.target.checked ? \"On\" : \"Off\";\n  };\n});"
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-switch-v2\">\n  <label><input type=\"checkbox\" class=\"switch\" checked> <span class=\"state\">On</span></label>\n</div>",
    "css": ".clean-switch-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-switch-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-switch-v2 .switch{appearance:none;position:relative;width:3.2rem;height:1.7rem;vertical-align:middle;border:var(--bw) solid var(--line);border-radius:var(--radius);background:var(--surface);cursor:pointer}\n.clean-switch-v2 .switch::after{content:\"\";position:absolute;top:2px;left:2px;width:1.25rem;height:1.25rem;border-radius:var(--radius);background:var(--brand);transition:left .2s}\n.clean-switch-v2 .switch:checked{background:var(--brand)}\n.clean-switch-v2 .switch:checked::after{left:1.6rem;background:var(--on)}\n.clean-switch-v2 .switch{width:5rem;height:2.4rem}\n.clean-switch-v2 .switch::after{width:2rem;height:2rem;box-shadow:0 2px 8px #0006}\n.clean-switch-v2 .switch:checked::after{left:2.7rem}\n.clean-switch-v2 .state{font-size:1.4rem;font-weight:800;color:var(--brand)}",
    "js": "document.querySelectorAll(\".clean-switch-v2\").forEach((R) => {\n  R.querySelector(\".switch\").onchange = (e) => {\n    R.querySelector(\".state\").textContent = e.target.checked ? \"On\" : \"Off\";\n  };\n});"
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-switch-v2\">\n  <label><input type=\"checkbox\" class=\"switch\" checked> <span class=\"state\">On</span></label>\n</div>",
    "css": ".soft-switch-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-switch-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-switch-v2 .switch{appearance:none;position:relative;width:3.2rem;height:1.7rem;vertical-align:middle;border:var(--bw) solid var(--line);border-radius:var(--radius);background:var(--surface);cursor:pointer}\n.soft-switch-v2 .switch::after{content:\"\";position:absolute;top:2px;left:2px;width:1.25rem;height:1.25rem;border-radius:var(--radius);background:var(--brand);transition:left .2s}\n.soft-switch-v2 .switch:checked{background:var(--brand)}\n.soft-switch-v2 .switch:checked::after{left:1.6rem;background:var(--on)}\n.soft-switch-v2 .switch{width:5rem;height:2.4rem}\n.soft-switch-v2 .switch::after{width:2rem;height:2rem;box-shadow:0 2px 8px #0006}\n.soft-switch-v2 .switch:checked::after{left:2.7rem}\n.soft-switch-v2 .state{font-size:1.4rem;font-weight:800;color:var(--brand)}",
    "js": "document.querySelectorAll(\".soft-switch-v2\").forEach((R) => {\n  R.querySelector(\".switch\").onchange = (e) => {\n    R.querySelector(\".state\").textContent = e.target.checked ? \"On\" : \"Off\";\n  };\n});"
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-switch-v2\">\n  <label><input type=\"checkbox\" class=\"switch\" checked> <span class=\"state\">On</span></label>\n</div>",
    "css": ".sharp-switch-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-switch-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-switch-v2 .switch{appearance:none;position:relative;width:3.2rem;height:1.7rem;vertical-align:middle;border:var(--bw) solid var(--line);border-radius:var(--radius);background:var(--surface);cursor:pointer}\n.sharp-switch-v2 .switch::after{content:\"\";position:absolute;top:2px;left:2px;width:1.25rem;height:1.25rem;border-radius:var(--radius);background:var(--brand);transition:left .2s}\n.sharp-switch-v2 .switch:checked{background:var(--brand)}\n.sharp-switch-v2 .switch:checked::after{left:1.6rem;background:var(--on)}\n.sharp-switch-v2 .switch{width:5rem;height:2.4rem}\n.sharp-switch-v2 .switch::after{width:2rem;height:2rem;box-shadow:0 2px 8px #0006}\n.sharp-switch-v2 .switch:checked::after{left:2.7rem}\n.sharp-switch-v2 .state{font-size:1.4rem;font-weight:800;color:var(--brand)}",
    "js": "document.querySelectorAll(\".sharp-switch-v2\").forEach((R) => {\n  R.querySelector(\".switch\").onchange = (e) => {\n    R.querySelector(\".state\").textContent = e.target.checked ? \"On\" : \"Off\";\n  };\n});"
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-switch-v2\">\n  <label><input type=\"checkbox\" class=\"switch\" checked> <span class=\"state\">On</span></label>\n</div>",
    "css": ".midnight-switch-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-switch-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-switch-v2 .switch{appearance:none;position:relative;width:3.2rem;height:1.7rem;vertical-align:middle;border:var(--bw) solid var(--line);border-radius:var(--radius);background:var(--surface);cursor:pointer}\n.midnight-switch-v2 .switch::after{content:\"\";position:absolute;top:2px;left:2px;width:1.25rem;height:1.25rem;border-radius:var(--radius);background:var(--brand);transition:left .2s}\n.midnight-switch-v2 .switch:checked{background:var(--brand)}\n.midnight-switch-v2 .switch:checked::after{left:1.6rem;background:var(--on)}\n.midnight-switch-v2 .switch{width:5rem;height:2.4rem}\n.midnight-switch-v2 .switch::after{width:2rem;height:2rem;box-shadow:0 2px 8px #0006}\n.midnight-switch-v2 .switch:checked::after{left:2.7rem}\n.midnight-switch-v2 .state{font-size:1.4rem;font-weight:800;color:var(--brand)}",
    "js": "document.querySelectorAll(\".midnight-switch-v2\").forEach((R) => {\n  R.querySelector(\".switch\").onchange = (e) => {\n    R.querySelector(\".state\").textContent = e.target.checked ? \"On\" : \"Off\";\n  };\n});"
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-switch-v2\">\n  <label><input type=\"checkbox\" class=\"switch\" checked> <span class=\"state\">On</span></label>\n</div>",
    "css": ".neon-switch-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-switch-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-switch-v2 .switch{appearance:none;position:relative;width:3.2rem;height:1.7rem;vertical-align:middle;border:var(--bw) solid var(--line);border-radius:var(--radius);background:var(--surface);cursor:pointer}\n.neon-switch-v2 .switch::after{content:\"\";position:absolute;top:2px;left:2px;width:1.25rem;height:1.25rem;border-radius:var(--radius);background:var(--brand);transition:left .2s}\n.neon-switch-v2 .switch:checked{background:var(--brand)}\n.neon-switch-v2 .switch:checked::after{left:1.6rem;background:var(--on)}\n.neon-switch-v2 .switch{width:5rem;height:2.4rem}\n.neon-switch-v2 .switch::after{width:2rem;height:2rem;box-shadow:0 2px 8px #0006}\n.neon-switch-v2 .switch:checked::after{left:2.7rem}\n.neon-switch-v2 .state{font-size:1.4rem;font-weight:800;color:var(--brand)}",
    "js": "document.querySelectorAll(\".neon-switch-v2\").forEach((R) => {\n  R.querySelector(\".switch\").onchange = (e) => {\n    R.querySelector(\".state\").textContent = e.target.checked ? \"On\" : \"Off\";\n  };\n});"
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-switch-v2\">\n  <label><input type=\"checkbox\" class=\"switch\" checked> <span class=\"state\">On</span></label>\n</div>",
    "css": ".aurora-switch-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-switch-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-switch-v2 .switch{appearance:none;position:relative;width:3.2rem;height:1.7rem;vertical-align:middle;border:var(--bw) solid var(--line);border-radius:var(--radius);background:var(--surface);cursor:pointer}\n.aurora-switch-v2 .switch::after{content:\"\";position:absolute;top:2px;left:2px;width:1.25rem;height:1.25rem;border-radius:var(--radius);background:var(--brand);transition:left .2s}\n.aurora-switch-v2 .switch:checked{background:var(--brand)}\n.aurora-switch-v2 .switch:checked::after{left:1.6rem;background:var(--on)}\n.aurora-switch-v2 .switch{width:5rem;height:2.4rem}\n.aurora-switch-v2 .switch::after{width:2rem;height:2rem;box-shadow:0 2px 8px #0006}\n.aurora-switch-v2 .switch:checked::after{left:2.7rem}\n.aurora-switch-v2 .state{font-size:1.4rem;font-weight:800;color:var(--brand)}",
    "js": "document.querySelectorAll(\".aurora-switch-v2\").forEach((R) => {\n  R.querySelector(\".switch\").onchange = (e) => {\n    R.querySelector(\".state\").textContent = e.target.checked ? \"On\" : \"Off\";\n  };\n});"
   }
  ]
 },
 {
  "id": "select",
  "name": "Select and textarea",
  "category": "Forms",
  "description": "With a character counter.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-select\">\n  <div class=\"box\">\n    <label>Level<select class=\"field\"><option>Beginner</option><option>Advanced</option></select></label>\n    <label>Message<textarea class=\"field\" rows=\"2\" maxlength=\"100\"></textarea></label>\n    <small class=\"count\">0 / 100</small>\n  </div>\n</div>",
    "css": ".clean-select{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-select *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-select .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-select .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}",
    "js": "document.querySelectorAll(\".clean-select\").forEach((R) => {\n  R.querySelector(\"textarea\").oninput = (e) => {\n    R.querySelector(\".count\").textContent = e.target.value.length + \" / 100\";\n  };\n});"
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-select\">\n  <div class=\"box\">\n    <label>Level<select class=\"field\"><option>Beginner</option><option>Advanced</option></select></label>\n    <label>Message<textarea class=\"field\" rows=\"2\" maxlength=\"100\"></textarea></label>\n    <small class=\"count\">0 / 100</small>\n  </div>\n</div>",
    "css": ".soft-select{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-select *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-select .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-select .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}",
    "js": "document.querySelectorAll(\".soft-select\").forEach((R) => {\n  R.querySelector(\"textarea\").oninput = (e) => {\n    R.querySelector(\".count\").textContent = e.target.value.length + \" / 100\";\n  };\n});"
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-select\">\n  <div class=\"box\">\n    <label>Level<select class=\"field\"><option>Beginner</option><option>Advanced</option></select></label>\n    <label>Message<textarea class=\"field\" rows=\"2\" maxlength=\"100\"></textarea></label>\n    <small class=\"count\">0 / 100</small>\n  </div>\n</div>",
    "css": ".sharp-select{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-select *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-select .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-select .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}",
    "js": "document.querySelectorAll(\".sharp-select\").forEach((R) => {\n  R.querySelector(\"textarea\").oninput = (e) => {\n    R.querySelector(\".count\").textContent = e.target.value.length + \" / 100\";\n  };\n});"
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-select\">\n  <div class=\"box\">\n    <label>Level<select class=\"field\"><option>Beginner</option><option>Advanced</option></select></label>\n    <label>Message<textarea class=\"field\" rows=\"2\" maxlength=\"100\"></textarea></label>\n    <small class=\"count\">0 / 100</small>\n  </div>\n</div>",
    "css": ".midnight-select{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-select *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-select .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-select .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}",
    "js": "document.querySelectorAll(\".midnight-select\").forEach((R) => {\n  R.querySelector(\"textarea\").oninput = (e) => {\n    R.querySelector(\".count\").textContent = e.target.value.length + \" / 100\";\n  };\n});"
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-select\">\n  <div class=\"box\">\n    <label>Level<select class=\"field\"><option>Beginner</option><option>Advanced</option></select></label>\n    <label>Message<textarea class=\"field\" rows=\"2\" maxlength=\"100\"></textarea></label>\n    <small class=\"count\">0 / 100</small>\n  </div>\n</div>",
    "css": ".neon-select{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-select *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-select .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-select .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}",
    "js": "document.querySelectorAll(\".neon-select\").forEach((R) => {\n  R.querySelector(\"textarea\").oninput = (e) => {\n    R.querySelector(\".count\").textContent = e.target.value.length + \" / 100\";\n  };\n});"
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-select\">\n  <div class=\"box\">\n    <label>Level<select class=\"field\"><option>Beginner</option><option>Advanced</option></select></label>\n    <label>Message<textarea class=\"field\" rows=\"2\" maxlength=\"100\"></textarea></label>\n    <small class=\"count\">0 / 100</small>\n  </div>\n</div>",
    "css": ".aurora-select{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-select *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-select .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-select .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}",
    "js": "document.querySelectorAll(\".aurora-select\").forEach((R) => {\n  R.querySelector(\"textarea\").oninput = (e) => {\n    R.querySelector(\".count\").textContent = e.target.value.length + \" / 100\";\n  };\n});"
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-select-v2\">\n  <div class=\"box\">\n    <label>Level<select class=\"field\"><option>Beginner</option><option>Advanced</option></select></label>\n    <label>Message<textarea class=\"field\" rows=\"2\" maxlength=\"100\"></textarea></label>\n    <small class=\"count\">0 / 100</small>\n  </div>\n</div>",
    "css": ".clean-select-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-select-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-select-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-select-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.clean-select-v2 .box{border-left:8px solid var(--brand)}\n.clean-select-v2 label{display:block;font-weight:700;color:var(--brand)}\n.clean-select-v2 .field{border-style:dashed}\n.clean-select-v2 .count{display:block;text-align:right}",
    "js": "document.querySelectorAll(\".clean-select-v2\").forEach((R) => {\n  R.querySelector(\"textarea\").oninput = (e) => {\n    R.querySelector(\".count\").textContent = e.target.value.length + \" / 100\";\n  };\n});"
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-select-v2\">\n  <div class=\"box\">\n    <label>Level<select class=\"field\"><option>Beginner</option><option>Advanced</option></select></label>\n    <label>Message<textarea class=\"field\" rows=\"2\" maxlength=\"100\"></textarea></label>\n    <small class=\"count\">0 / 100</small>\n  </div>\n</div>",
    "css": ".soft-select-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-select-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-select-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-select-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.soft-select-v2 .box{border-left:8px solid var(--brand)}\n.soft-select-v2 label{display:block;font-weight:700;color:var(--brand)}\n.soft-select-v2 .field{border-style:dashed}\n.soft-select-v2 .count{display:block;text-align:right}",
    "js": "document.querySelectorAll(\".soft-select-v2\").forEach((R) => {\n  R.querySelector(\"textarea\").oninput = (e) => {\n    R.querySelector(\".count\").textContent = e.target.value.length + \" / 100\";\n  };\n});"
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-select-v2\">\n  <div class=\"box\">\n    <label>Level<select class=\"field\"><option>Beginner</option><option>Advanced</option></select></label>\n    <label>Message<textarea class=\"field\" rows=\"2\" maxlength=\"100\"></textarea></label>\n    <small class=\"count\">0 / 100</small>\n  </div>\n</div>",
    "css": ".sharp-select-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-select-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-select-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-select-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.sharp-select-v2 .box{border-left:8px solid var(--brand)}\n.sharp-select-v2 label{display:block;font-weight:700;color:var(--brand)}\n.sharp-select-v2 .field{border-style:dashed}\n.sharp-select-v2 .count{display:block;text-align:right}",
    "js": "document.querySelectorAll(\".sharp-select-v2\").forEach((R) => {\n  R.querySelector(\"textarea\").oninput = (e) => {\n    R.querySelector(\".count\").textContent = e.target.value.length + \" / 100\";\n  };\n});"
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-select-v2\">\n  <div class=\"box\">\n    <label>Level<select class=\"field\"><option>Beginner</option><option>Advanced</option></select></label>\n    <label>Message<textarea class=\"field\" rows=\"2\" maxlength=\"100\"></textarea></label>\n    <small class=\"count\">0 / 100</small>\n  </div>\n</div>",
    "css": ".midnight-select-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-select-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-select-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-select-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.midnight-select-v2 .box{border-left:8px solid var(--brand)}\n.midnight-select-v2 label{display:block;font-weight:700;color:var(--brand)}\n.midnight-select-v2 .field{border-style:dashed}\n.midnight-select-v2 .count{display:block;text-align:right}",
    "js": "document.querySelectorAll(\".midnight-select-v2\").forEach((R) => {\n  R.querySelector(\"textarea\").oninput = (e) => {\n    R.querySelector(\".count\").textContent = e.target.value.length + \" / 100\";\n  };\n});"
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-select-v2\">\n  <div class=\"box\">\n    <label>Level<select class=\"field\"><option>Beginner</option><option>Advanced</option></select></label>\n    <label>Message<textarea class=\"field\" rows=\"2\" maxlength=\"100\"></textarea></label>\n    <small class=\"count\">0 / 100</small>\n  </div>\n</div>",
    "css": ".neon-select-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-select-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-select-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-select-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.neon-select-v2 .box{border-left:8px solid var(--brand)}\n.neon-select-v2 label{display:block;font-weight:700;color:var(--brand)}\n.neon-select-v2 .field{border-style:dashed}\n.neon-select-v2 .count{display:block;text-align:right}",
    "js": "document.querySelectorAll(\".neon-select-v2\").forEach((R) => {\n  R.querySelector(\"textarea\").oninput = (e) => {\n    R.querySelector(\".count\").textContent = e.target.value.length + \" / 100\";\n  };\n});"
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-select-v2\">\n  <div class=\"box\">\n    <label>Level<select class=\"field\"><option>Beginner</option><option>Advanced</option></select></label>\n    <label>Message<textarea class=\"field\" rows=\"2\" maxlength=\"100\"></textarea></label>\n    <small class=\"count\">0 / 100</small>\n  </div>\n</div>",
    "css": ".aurora-select-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-select-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-select-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-select-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.aurora-select-v2 .box{border-left:8px solid var(--brand)}\n.aurora-select-v2 label{display:block;font-weight:700;color:var(--brand)}\n.aurora-select-v2 .field{border-style:dashed}\n.aurora-select-v2 .count{display:block;text-align:right}",
    "js": "document.querySelectorAll(\".aurora-select-v2\").forEach((R) => {\n  R.querySelector(\"textarea\").oninput = (e) => {\n    R.querySelector(\".count\").textContent = e.target.value.length + \" / 100\";\n  };\n});"
   }
  ]
 },
 {
  "id": "login",
  "name": "Login card",
  "category": "Templates",
  "description": "Demo layout with show password.",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-login\">\n  <form class=\"box card\">\n    <h4>Sign in (demo)</h4>\n    <input class=\"field\" type=\"email\" placeholder=\"Email\" aria-label=\"Email\">\n    <input class=\"field pass\" type=\"password\" placeholder=\"Password\" aria-label=\"Password\">\n    <label><input type=\"checkbox\" class=\"show\"> Show password</label><br>\n    <button class=\"btn\" type=\"button\">Sign in</button>\n  </form>\n</div>",
    "css": ".clean-login{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-login *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-login .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-login .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-login .btn:hover{filter:brightness(1.12)}\n.clean-login .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.clean-login .card{max-width:17rem}\n.clean-login h4{margin:0 0 .5rem}",
    "js": "document.querySelectorAll(\".clean-login\").forEach((R) => {\n  R.querySelector(\".show\").onchange = (e) => {\n    R.querySelector(\".pass\").type = e.target.checked ? \"text\" : \"password\";\n  };\n});"
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-login\">\n  <form class=\"box card\">\n    <h4>Sign in (demo)</h4>\n    <input class=\"field\" type=\"email\" placeholder=\"Email\" aria-label=\"Email\">\n    <input class=\"field pass\" type=\"password\" placeholder=\"Password\" aria-label=\"Password\">\n    <label><input type=\"checkbox\" class=\"show\"> Show password</label><br>\n    <button class=\"btn\" type=\"button\">Sign in</button>\n  </form>\n</div>",
    "css": ".soft-login{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-login *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-login .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-login .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-login .btn:hover{filter:brightness(1.12)}\n.soft-login .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.soft-login .card{max-width:17rem}\n.soft-login h4{margin:0 0 .5rem}\n.soft-login .btn{border-radius:99px}",
    "js": "document.querySelectorAll(\".soft-login\").forEach((R) => {\n  R.querySelector(\".show\").onchange = (e) => {\n    R.querySelector(\".pass\").type = e.target.checked ? \"text\" : \"password\";\n  };\n});"
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-login\">\n  <form class=\"box card\">\n    <h4>Sign in (demo)</h4>\n    <input class=\"field\" type=\"email\" placeholder=\"Email\" aria-label=\"Email\">\n    <input class=\"field pass\" type=\"password\" placeholder=\"Password\" aria-label=\"Password\">\n    <label><input type=\"checkbox\" class=\"show\"> Show password</label><br>\n    <button class=\"btn\" type=\"button\">Sign in</button>\n  </form>\n</div>",
    "css": ".sharp-login{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-login *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-login .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-login .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-login .btn:hover{filter:brightness(1.12)}\n.sharp-login .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.sharp-login .card{max-width:17rem}\n.sharp-login h4{margin:0 0 .5rem}\n.sharp-login .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}",
    "js": "document.querySelectorAll(\".sharp-login\").forEach((R) => {\n  R.querySelector(\".show\").onchange = (e) => {\n    R.querySelector(\".pass\").type = e.target.checked ? \"text\" : \"password\";\n  };\n});"
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-login\">\n  <form class=\"box card\">\n    <h4>Sign in (demo)</h4>\n    <input class=\"field\" type=\"email\" placeholder=\"Email\" aria-label=\"Email\">\n    <input class=\"field pass\" type=\"password\" placeholder=\"Password\" aria-label=\"Password\">\n    <label><input type=\"checkbox\" class=\"show\"> Show password</label><br>\n    <button class=\"btn\" type=\"button\">Sign in</button>\n  </form>\n</div>",
    "css": ".midnight-login{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-login *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-login .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-login .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-login .btn:hover{filter:brightness(1.12)}\n.midnight-login .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.midnight-login .card{max-width:17rem}\n.midnight-login h4{margin:0 0 .5rem}",
    "js": "document.querySelectorAll(\".midnight-login\").forEach((R) => {\n  R.querySelector(\".show\").onchange = (e) => {\n    R.querySelector(\".pass\").type = e.target.checked ? \"text\" : \"password\";\n  };\n});"
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-login\">\n  <form class=\"box card\">\n    <h4>Sign in (demo)</h4>\n    <input class=\"field\" type=\"email\" placeholder=\"Email\" aria-label=\"Email\">\n    <input class=\"field pass\" type=\"password\" placeholder=\"Password\" aria-label=\"Password\">\n    <label><input type=\"checkbox\" class=\"show\"> Show password</label><br>\n    <button class=\"btn\" type=\"button\">Sign in</button>\n  </form>\n</div>",
    "css": ".neon-login{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-login *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-login .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-login .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-login .btn:hover{filter:brightness(1.12)}\n.neon-login .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.neon-login .card{max-width:17rem}\n.neon-login h4{margin:0 0 .5rem}\n.neon-login .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}",
    "js": "document.querySelectorAll(\".neon-login\").forEach((R) => {\n  R.querySelector(\".show\").onchange = (e) => {\n    R.querySelector(\".pass\").type = e.target.checked ? \"text\" : \"password\";\n  };\n});"
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-login\">\n  <form class=\"box card\">\n    <h4>Sign in (demo)</h4>\n    <input class=\"field\" type=\"email\" placeholder=\"Email\" aria-label=\"Email\">\n    <input class=\"field pass\" type=\"password\" placeholder=\"Password\" aria-label=\"Password\">\n    <label><input type=\"checkbox\" class=\"show\"> Show password</label><br>\n    <button class=\"btn\" type=\"button\">Sign in</button>\n  </form>\n</div>",
    "css": ".aurora-login{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-login *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-login .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-login .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-login .btn:hover{filter:brightness(1.12)}\n.aurora-login .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.aurora-login .card{max-width:17rem}\n.aurora-login h4{margin:0 0 .5rem}\n.aurora-login .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}",
    "js": "document.querySelectorAll(\".aurora-login\").forEach((R) => {\n  R.querySelector(\".show\").onchange = (e) => {\n    R.querySelector(\".pass\").type = e.target.checked ? \"text\" : \"password\";\n  };\n});"
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-login-v2\">\n  <form class=\"box card\">\n    <h4>Sign in (demo)</h4>\n    <input class=\"field\" type=\"email\" placeholder=\"Email\" aria-label=\"Email\">\n    <input class=\"field pass\" type=\"password\" placeholder=\"Password\" aria-label=\"Password\">\n    <label><input type=\"checkbox\" class=\"show\"> Show password</label><br>\n    <button class=\"btn\" type=\"button\">Sign in</button>\n  </form>\n</div>",
    "css": ".clean-login-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-login-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-login-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-login-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-login-v2 .btn:hover{filter:brightness(1.12)}\n.clean-login-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.clean-login-v2 .card{max-width:17rem}\n.clean-login-v2 h4{margin:0 0 .5rem}\n.clean-login-v2 .card{margin:auto;padding:0 1rem 1rem;text-align:center;overflow:hidden}\n.clean-login-v2 h4{max-width:none;margin:0 -1rem 1rem;padding:1.2rem;background:var(--brand);color:var(--on)}\n.clean-login-v2 .btn{width:100%;margin:.6rem 0 0}",
    "js": "document.querySelectorAll(\".clean-login-v2\").forEach((R) => {\n  R.querySelector(\".show\").onchange = (e) => {\n    R.querySelector(\".pass\").type = e.target.checked ? \"text\" : \"password\";\n  };\n});"
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-login-v2\">\n  <form class=\"box card\">\n    <h4>Sign in (demo)</h4>\n    <input class=\"field\" type=\"email\" placeholder=\"Email\" aria-label=\"Email\">\n    <input class=\"field pass\" type=\"password\" placeholder=\"Password\" aria-label=\"Password\">\n    <label><input type=\"checkbox\" class=\"show\"> Show password</label><br>\n    <button class=\"btn\" type=\"button\">Sign in</button>\n  </form>\n</div>",
    "css": ".soft-login-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-login-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-login-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-login-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-login-v2 .btn:hover{filter:brightness(1.12)}\n.soft-login-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.soft-login-v2 .card{max-width:17rem}\n.soft-login-v2 h4{margin:0 0 .5rem}\n.soft-login-v2 .btn{border-radius:99px}\n.soft-login-v2 .card{margin:auto;padding:0 1rem 1rem;text-align:center;overflow:hidden}\n.soft-login-v2 h4{max-width:none;margin:0 -1rem 1rem;padding:1.2rem;background:var(--brand);color:var(--on)}\n.soft-login-v2 .btn{width:100%;margin:.6rem 0 0}",
    "js": "document.querySelectorAll(\".soft-login-v2\").forEach((R) => {\n  R.querySelector(\".show\").onchange = (e) => {\n    R.querySelector(\".pass\").type = e.target.checked ? \"text\" : \"password\";\n  };\n});"
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-login-v2\">\n  <form class=\"box card\">\n    <h4>Sign in (demo)</h4>\n    <input class=\"field\" type=\"email\" placeholder=\"Email\" aria-label=\"Email\">\n    <input class=\"field pass\" type=\"password\" placeholder=\"Password\" aria-label=\"Password\">\n    <label><input type=\"checkbox\" class=\"show\"> Show password</label><br>\n    <button class=\"btn\" type=\"button\">Sign in</button>\n  </form>\n</div>",
    "css": ".sharp-login-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-login-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-login-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-login-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-login-v2 .btn:hover{filter:brightness(1.12)}\n.sharp-login-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.sharp-login-v2 .card{max-width:17rem}\n.sharp-login-v2 h4{margin:0 0 .5rem}\n.sharp-login-v2 .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}\n.sharp-login-v2 .card{margin:auto;padding:0 1rem 1rem;text-align:center;overflow:hidden}\n.sharp-login-v2 h4{max-width:none;margin:0 -1rem 1rem;padding:1.2rem;background:var(--brand);color:var(--on)}\n.sharp-login-v2 .btn{width:100%;margin:.6rem 0 0}",
    "js": "document.querySelectorAll(\".sharp-login-v2\").forEach((R) => {\n  R.querySelector(\".show\").onchange = (e) => {\n    R.querySelector(\".pass\").type = e.target.checked ? \"text\" : \"password\";\n  };\n});"
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-login-v2\">\n  <form class=\"box card\">\n    <h4>Sign in (demo)</h4>\n    <input class=\"field\" type=\"email\" placeholder=\"Email\" aria-label=\"Email\">\n    <input class=\"field pass\" type=\"password\" placeholder=\"Password\" aria-label=\"Password\">\n    <label><input type=\"checkbox\" class=\"show\"> Show password</label><br>\n    <button class=\"btn\" type=\"button\">Sign in</button>\n  </form>\n</div>",
    "css": ".midnight-login-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-login-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-login-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-login-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-login-v2 .btn:hover{filter:brightness(1.12)}\n.midnight-login-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.midnight-login-v2 .card{max-width:17rem}\n.midnight-login-v2 h4{margin:0 0 .5rem}\n.midnight-login-v2 .card{margin:auto;padding:0 1rem 1rem;text-align:center;overflow:hidden}\n.midnight-login-v2 h4{max-width:none;margin:0 -1rem 1rem;padding:1.2rem;background:var(--brand);color:var(--on)}\n.midnight-login-v2 .btn{width:100%;margin:.6rem 0 0}",
    "js": "document.querySelectorAll(\".midnight-login-v2\").forEach((R) => {\n  R.querySelector(\".show\").onchange = (e) => {\n    R.querySelector(\".pass\").type = e.target.checked ? \"text\" : \"password\";\n  };\n});"
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-login-v2\">\n  <form class=\"box card\">\n    <h4>Sign in (demo)</h4>\n    <input class=\"field\" type=\"email\" placeholder=\"Email\" aria-label=\"Email\">\n    <input class=\"field pass\" type=\"password\" placeholder=\"Password\" aria-label=\"Password\">\n    <label><input type=\"checkbox\" class=\"show\"> Show password</label><br>\n    <button class=\"btn\" type=\"button\">Sign in</button>\n  </form>\n</div>",
    "css": ".neon-login-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-login-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-login-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-login-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-login-v2 .btn:hover{filter:brightness(1.12)}\n.neon-login-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.neon-login-v2 .card{max-width:17rem}\n.neon-login-v2 h4{margin:0 0 .5rem}\n.neon-login-v2 .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}\n.neon-login-v2 .card{margin:auto;padding:0 1rem 1rem;text-align:center;overflow:hidden}\n.neon-login-v2 h4{max-width:none;margin:0 -1rem 1rem;padding:1.2rem;background:var(--brand);color:var(--on)}\n.neon-login-v2 .btn{width:100%;margin:.6rem 0 0}",
    "js": "document.querySelectorAll(\".neon-login-v2\").forEach((R) => {\n  R.querySelector(\".show\").onchange = (e) => {\n    R.querySelector(\".pass\").type = e.target.checked ? \"text\" : \"password\";\n  };\n});"
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-login-v2\">\n  <form class=\"box card\">\n    <h4>Sign in (demo)</h4>\n    <input class=\"field\" type=\"email\" placeholder=\"Email\" aria-label=\"Email\">\n    <input class=\"field pass\" type=\"password\" placeholder=\"Password\" aria-label=\"Password\">\n    <label><input type=\"checkbox\" class=\"show\"> Show password</label><br>\n    <button class=\"btn\" type=\"button\">Sign in</button>\n  </form>\n</div>",
    "css": ".aurora-login-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-login-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-login-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-login-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-login-v2 .btn:hover{filter:brightness(1.12)}\n.aurora-login-v2 .field{display:block;width:100%;margin:.3rem 0 .7rem;padding:.55rem;border:var(--bw) solid var(--line);border-radius:min(var(--radius),12px);background:var(--surface);color:var(--text);font:inherit}\n.aurora-login-v2 .card{max-width:17rem}\n.aurora-login-v2 h4{margin:0 0 .5rem}\n.aurora-login-v2 .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}\n.aurora-login-v2 .card{margin:auto;padding:0 1rem 1rem;text-align:center;overflow:hidden}\n.aurora-login-v2 h4{max-width:none;margin:0 -1rem 1rem;padding:1.2rem;background:var(--brand);color:var(--on)}\n.aurora-login-v2 .btn{width:100%;margin:.6rem 0 0}",
    "js": "document.querySelectorAll(\".aurora-login-v2\").forEach((R) => {\n  R.querySelector(\".show\").onchange = (e) => {\n    R.querySelector(\".pass\").type = e.target.checked ? \"text\" : \"password\";\n  };\n});"
   }
  ]
 },
 {
  "id": "pricing",
  "name": "Pricing cards",
  "category": "Templates",
  "description": "Monthly and yearly switch (sample prices).",
  "variants": [
   {
    "style": "Clean 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"clean-pricing\">\n  <button class=\"btn period\">Show yearly</button>\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Basic</h4><p class=\"price\" data-m=\"$5 / month\" data-y=\"$50 / year\">$5 / month</p></div>\n    <div class=\"box\"><h4>Pro</h4><p class=\"price\" data-m=\"$10 / month\" data-y=\"$100 / year\">$10 / month</p></div>\n  </div>\n</div>",
    "css": ".clean-pricing{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-pricing *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-pricing .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-pricing .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-pricing .btn:hover{filter:brightness(1.12)}\n.clean-pricing .grid{display:grid;gap:1rem;margin-top:.8rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.clean-pricing h4{margin:0;color:var(--brand)}",
    "js": "document.querySelectorAll(\".clean-pricing\").forEach((R) => {\n  let yearly = false;\n  const b = R.querySelector(\".period\");\n  b.onclick = () => {\n    yearly = !yearly;\n    R.querySelectorAll(\".price\").forEach((p) => (p.textContent = yearly ? p.dataset.y : p.dataset.m));\n    b.textContent = yearly ? \"Show monthly\" : \"Show yearly\";\n  };\n});"
   },
   {
    "style": "Soft 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"soft-pricing\">\n  <button class=\"btn period\">Show yearly</button>\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Basic</h4><p class=\"price\" data-m=\"$5 / month\" data-y=\"$50 / year\">$5 / month</p></div>\n    <div class=\"box\"><h4>Pro</h4><p class=\"price\" data-m=\"$10 / month\" data-y=\"$100 / year\">$10 / month</p></div>\n  </div>\n</div>",
    "css": ".soft-pricing{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-pricing *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-pricing .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-pricing .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-pricing .btn:hover{filter:brightness(1.12)}\n.soft-pricing .grid{display:grid;gap:1rem;margin-top:.8rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.soft-pricing h4{margin:0;color:var(--brand)}\n.soft-pricing .btn{border-radius:99px}",
    "js": "document.querySelectorAll(\".soft-pricing\").forEach((R) => {\n  let yearly = false;\n  const b = R.querySelector(\".period\");\n  b.onclick = () => {\n    yearly = !yearly;\n    R.querySelectorAll(\".price\").forEach((p) => (p.textContent = yearly ? p.dataset.y : p.dataset.m));\n    b.textContent = yearly ? \"Show monthly\" : \"Show yearly\";\n  };\n});"
   },
   {
    "style": "Sharp 1",
    "shape": 1,
    "mode": "light",
    "html": "<div class=\"sharp-pricing\">\n  <button class=\"btn period\">Show yearly</button>\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Basic</h4><p class=\"price\" data-m=\"$5 / month\" data-y=\"$50 / year\">$5 / month</p></div>\n    <div class=\"box\"><h4>Pro</h4><p class=\"price\" data-m=\"$10 / month\" data-y=\"$100 / year\">$10 / month</p></div>\n  </div>\n</div>",
    "css": ".sharp-pricing{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-pricing *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-pricing .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-pricing .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-pricing .btn:hover{filter:brightness(1.12)}\n.sharp-pricing .grid{display:grid;gap:1rem;margin-top:.8rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.sharp-pricing h4{margin:0;color:var(--brand)}\n.sharp-pricing .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}",
    "js": "document.querySelectorAll(\".sharp-pricing\").forEach((R) => {\n  let yearly = false;\n  const b = R.querySelector(\".period\");\n  b.onclick = () => {\n    yearly = !yearly;\n    R.querySelectorAll(\".price\").forEach((p) => (p.textContent = yearly ? p.dataset.y : p.dataset.m));\n    b.textContent = yearly ? \"Show monthly\" : \"Show yearly\";\n  };\n});"
   },
   {
    "style": "Midnight 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"midnight-pricing\">\n  <button class=\"btn period\">Show yearly</button>\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Basic</h4><p class=\"price\" data-m=\"$5 / month\" data-y=\"$50 / year\">$5 / month</p></div>\n    <div class=\"box\"><h4>Pro</h4><p class=\"price\" data-m=\"$10 / month\" data-y=\"$100 / year\">$10 / month</p></div>\n  </div>\n</div>",
    "css": ".midnight-pricing{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-pricing *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-pricing .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-pricing .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-pricing .btn:hover{filter:brightness(1.12)}\n.midnight-pricing .grid{display:grid;gap:1rem;margin-top:.8rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.midnight-pricing h4{margin:0;color:var(--brand)}",
    "js": "document.querySelectorAll(\".midnight-pricing\").forEach((R) => {\n  let yearly = false;\n  const b = R.querySelector(\".period\");\n  b.onclick = () => {\n    yearly = !yearly;\n    R.querySelectorAll(\".price\").forEach((p) => (p.textContent = yearly ? p.dataset.y : p.dataset.m));\n    b.textContent = yearly ? \"Show monthly\" : \"Show yearly\";\n  };\n});"
   },
   {
    "style": "Neon 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"neon-pricing\">\n  <button class=\"btn period\">Show yearly</button>\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Basic</h4><p class=\"price\" data-m=\"$5 / month\" data-y=\"$50 / year\">$5 / month</p></div>\n    <div class=\"box\"><h4>Pro</h4><p class=\"price\" data-m=\"$10 / month\" data-y=\"$100 / year\">$10 / month</p></div>\n  </div>\n</div>",
    "css": ".neon-pricing{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-pricing *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-pricing .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-pricing .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-pricing .btn:hover{filter:brightness(1.12)}\n.neon-pricing .grid{display:grid;gap:1rem;margin-top:.8rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.neon-pricing h4{margin:0;color:var(--brand)}\n.neon-pricing .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}",
    "js": "document.querySelectorAll(\".neon-pricing\").forEach((R) => {\n  let yearly = false;\n  const b = R.querySelector(\".period\");\n  b.onclick = () => {\n    yearly = !yearly;\n    R.querySelectorAll(\".price\").forEach((p) => (p.textContent = yearly ? p.dataset.y : p.dataset.m));\n    b.textContent = yearly ? \"Show monthly\" : \"Show yearly\";\n  };\n});"
   },
   {
    "style": "Aurora 1",
    "shape": 1,
    "mode": "dark",
    "html": "<div class=\"aurora-pricing\">\n  <button class=\"btn period\">Show yearly</button>\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Basic</h4><p class=\"price\" data-m=\"$5 / month\" data-y=\"$50 / year\">$5 / month</p></div>\n    <div class=\"box\"><h4>Pro</h4><p class=\"price\" data-m=\"$10 / month\" data-y=\"$100 / year\">$10 / month</p></div>\n  </div>\n</div>",
    "css": ".aurora-pricing{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-pricing *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-pricing .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-pricing .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-pricing .btn:hover{filter:brightness(1.12)}\n.aurora-pricing .grid{display:grid;gap:1rem;margin-top:.8rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.aurora-pricing h4{margin:0;color:var(--brand)}\n.aurora-pricing .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}",
    "js": "document.querySelectorAll(\".aurora-pricing\").forEach((R) => {\n  let yearly = false;\n  const b = R.querySelector(\".period\");\n  b.onclick = () => {\n    yearly = !yearly;\n    R.querySelectorAll(\".price\").forEach((p) => (p.textContent = yearly ? p.dataset.y : p.dataset.m));\n    b.textContent = yearly ? \"Show monthly\" : \"Show yearly\";\n  };\n});"
   },
   {
    "style": "Clean 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"clean-pricing-v2\">\n  <button class=\"btn period\">Show yearly</button>\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Basic</h4><p class=\"price\" data-m=\"$5 / month\" data-y=\"$50 / year\">$5 / month</p></div>\n    <div class=\"box\"><h4>Pro</h4><p class=\"price\" data-m=\"$10 / month\" data-y=\"$100 / year\">$10 / month</p></div>\n  </div>\n</div>",
    "css": ".clean-pricing-v2{--bg:#f8fafc;--surface:#ffffff;--text:#0f172a;--brand:#2563eb;--on:#fff;--line:#e2e8f0;--radius:10px;--bw:1px;--shadow:0 4px 14px #0f172a14;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.clean-pricing-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.clean-pricing-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.clean-pricing-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.clean-pricing-v2 .btn:hover{filter:brightness(1.12)}\n.clean-pricing-v2 .grid{display:grid;gap:1rem;margin-top:.8rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.clean-pricing-v2 h4{margin:0;color:var(--brand)}\n.clean-pricing-v2{text-align:center}\n.clean-pricing-v2 .grid{grid-template-columns:1fr}\n.clean-pricing-v2 .grid .box{display:flex;justify-content:space-between;align-items:center;border-left:8px solid var(--brand)}\n.clean-pricing-v2 p{margin:0;font-size:1.2rem;font-weight:800}",
    "js": "document.querySelectorAll(\".clean-pricing-v2\").forEach((R) => {\n  let yearly = false;\n  const b = R.querySelector(\".period\");\n  b.onclick = () => {\n    yearly = !yearly;\n    R.querySelectorAll(\".price\").forEach((p) => (p.textContent = yearly ? p.dataset.y : p.dataset.m));\n    b.textContent = yearly ? \"Show monthly\" : \"Show yearly\";\n  };\n});"
   },
   {
    "style": "Soft 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"soft-pricing-v2\">\n  <button class=\"btn period\">Show yearly</button>\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Basic</h4><p class=\"price\" data-m=\"$5 / month\" data-y=\"$50 / year\">$5 / month</p></div>\n    <div class=\"box\"><h4>Pro</h4><p class=\"price\" data-m=\"$10 / month\" data-y=\"$100 / year\">$10 / month</p></div>\n  </div>\n</div>",
    "css": ".soft-pricing-v2{--bg:#fdf4ff;--surface:#ffffff;--text:#3b2352;--brand:#9333ea;--on:#fff;--line:#f0d9ff;--radius:22px;--bw:1px;--shadow:0 10px 26px #9333ea26;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.soft-pricing-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.soft-pricing-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.soft-pricing-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.soft-pricing-v2 .btn:hover{filter:brightness(1.12)}\n.soft-pricing-v2 .grid{display:grid;gap:1rem;margin-top:.8rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.soft-pricing-v2 h4{margin:0;color:var(--brand)}\n.soft-pricing-v2 .btn{border-radius:99px}\n.soft-pricing-v2{text-align:center}\n.soft-pricing-v2 .grid{grid-template-columns:1fr}\n.soft-pricing-v2 .grid .box{display:flex;justify-content:space-between;align-items:center;border-left:8px solid var(--brand)}\n.soft-pricing-v2 p{margin:0;font-size:1.2rem;font-weight:800}",
    "js": "document.querySelectorAll(\".soft-pricing-v2\").forEach((R) => {\n  let yearly = false;\n  const b = R.querySelector(\".period\");\n  b.onclick = () => {\n    yearly = !yearly;\n    R.querySelectorAll(\".price\").forEach((p) => (p.textContent = yearly ? p.dataset.y : p.dataset.m));\n    b.textContent = yearly ? \"Show monthly\" : \"Show yearly\";\n  };\n});"
   },
   {
    "style": "Sharp 2",
    "shape": 2,
    "mode": "light",
    "html": "<div class=\"sharp-pricing-v2\">\n  <button class=\"btn period\">Show yearly</button>\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Basic</h4><p class=\"price\" data-m=\"$5 / month\" data-y=\"$50 / year\">$5 / month</p></div>\n    <div class=\"box\"><h4>Pro</h4><p class=\"price\" data-m=\"$10 / month\" data-y=\"$100 / year\">$10 / month</p></div>\n  </div>\n</div>",
    "css": ".sharp-pricing-v2{--bg:#fffbeb;--surface:#ffffff;--text:#111111;--brand:#111111;--on:#fff;--line:#111111;--radius:0px;--bw:2px;--shadow:4px 4px 0 #111111;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.sharp-pricing-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.sharp-pricing-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.sharp-pricing-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.sharp-pricing-v2 .btn:hover{filter:brightness(1.12)}\n.sharp-pricing-v2 .grid{display:grid;gap:1rem;margin-top:.8rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.sharp-pricing-v2 h4{margin:0;color:var(--brand)}\n.sharp-pricing-v2 .btn{text-transform:uppercase;letter-spacing:.06em;box-shadow:3px 3px 0 #f59e0b}\n.sharp-pricing-v2{text-align:center}\n.sharp-pricing-v2 .grid{grid-template-columns:1fr}\n.sharp-pricing-v2 .grid .box{display:flex;justify-content:space-between;align-items:center;border-left:8px solid var(--brand)}\n.sharp-pricing-v2 p{margin:0;font-size:1.2rem;font-weight:800}",
    "js": "document.querySelectorAll(\".sharp-pricing-v2\").forEach((R) => {\n  let yearly = false;\n  const b = R.querySelector(\".period\");\n  b.onclick = () => {\n    yearly = !yearly;\n    R.querySelectorAll(\".price\").forEach((p) => (p.textContent = yearly ? p.dataset.y : p.dataset.m));\n    b.textContent = yearly ? \"Show monthly\" : \"Show yearly\";\n  };\n});"
   },
   {
    "style": "Midnight 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"midnight-pricing-v2\">\n  <button class=\"btn period\">Show yearly</button>\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Basic</h4><p class=\"price\" data-m=\"$5 / month\" data-y=\"$50 / year\">$5 / month</p></div>\n    <div class=\"box\"><h4>Pro</h4><p class=\"price\" data-m=\"$10 / month\" data-y=\"$100 / year\">$10 / month</p></div>\n  </div>\n</div>",
    "css": ".midnight-pricing-v2{--bg:#0b1120;--surface:#111c33;--text:#e2e8f0;--brand:#38bdf8;--on:#04121f;--line:#243453;--radius:8px;--bw:1px;--shadow:0 8px 24px #0008;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.midnight-pricing-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.midnight-pricing-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.midnight-pricing-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.midnight-pricing-v2 .btn:hover{filter:brightness(1.12)}\n.midnight-pricing-v2 .grid{display:grid;gap:1rem;margin-top:.8rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.midnight-pricing-v2 h4{margin:0;color:var(--brand)}\n.midnight-pricing-v2{text-align:center}\n.midnight-pricing-v2 .grid{grid-template-columns:1fr}\n.midnight-pricing-v2 .grid .box{display:flex;justify-content:space-between;align-items:center;border-left:8px solid var(--brand)}\n.midnight-pricing-v2 p{margin:0;font-size:1.2rem;font-weight:800}",
    "js": "document.querySelectorAll(\".midnight-pricing-v2\").forEach((R) => {\n  let yearly = false;\n  const b = R.querySelector(\".period\");\n  b.onclick = () => {\n    yearly = !yearly;\n    R.querySelectorAll(\".price\").forEach((p) => (p.textContent = yearly ? p.dataset.y : p.dataset.m));\n    b.textContent = yearly ? \"Show monthly\" : \"Show yearly\";\n  };\n});"
   },
   {
    "style": "Neon 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"neon-pricing-v2\">\n  <button class=\"btn period\">Show yearly</button>\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Basic</h4><p class=\"price\" data-m=\"$5 / month\" data-y=\"$50 / year\">$5 / month</p></div>\n    <div class=\"box\"><h4>Pro</h4><p class=\"price\" data-m=\"$10 / month\" data-y=\"$100 / year\">$10 / month</p></div>\n  </div>\n</div>",
    "css": ".neon-pricing-v2{--bg:#09090b;--surface:#111114;--text:#f4f4f5;--brand:#22d3a6;--on:#03130e;--line:#22d3a6;--radius:4px;--bw:1px;--shadow:0 0 14px #22d3a655;background:var(--bg);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.neon-pricing-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.neon-pricing-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.neon-pricing-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.neon-pricing-v2 .btn:hover{filter:brightness(1.12)}\n.neon-pricing-v2 .grid{display:grid;gap:1rem;margin-top:.8rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.neon-pricing-v2 h4{margin:0;color:var(--brand)}\n.neon-pricing-v2 .btn{background:transparent;color:var(--brand);box-shadow:0 0 12px #22d3a688}\n.neon-pricing-v2{text-align:center}\n.neon-pricing-v2 .grid{grid-template-columns:1fr}\n.neon-pricing-v2 .grid .box{display:flex;justify-content:space-between;align-items:center;border-left:8px solid var(--brand)}\n.neon-pricing-v2 p{margin:0;font-size:1.2rem;font-weight:800}",
    "js": "document.querySelectorAll(\".neon-pricing-v2\").forEach((R) => {\n  let yearly = false;\n  const b = R.querySelector(\".period\");\n  b.onclick = () => {\n    yearly = !yearly;\n    R.querySelectorAll(\".price\").forEach((p) => (p.textContent = yearly ? p.dataset.y : p.dataset.m));\n    b.textContent = yearly ? \"Show monthly\" : \"Show yearly\";\n  };\n});"
   },
   {
    "style": "Aurora 2",
    "shape": 2,
    "mode": "dark",
    "html": "<div class=\"aurora-pricing-v2\">\n  <button class=\"btn period\">Show yearly</button>\n  <div class=\"grid\">\n    <div class=\"box\"><h4>Basic</h4><p class=\"price\" data-m=\"$5 / month\" data-y=\"$50 / year\">$5 / month</p></div>\n    <div class=\"box\"><h4>Pro</h4><p class=\"price\" data-m=\"$10 / month\" data-y=\"$100 / year\">$10 / month</p></div>\n  </div>\n</div>",
    "css": ".aurora-pricing-v2{--bg:#1a1033;--surface:#2a1c4d;--text:#f5f3ff;--brand:#f472b6;--on:#2b0a1c;--line:#4c3a7a;--radius:18px;--bw:1px;--shadow:0 12px 30px #0006;background:linear-gradient(135deg,#1a1033,#3b1450);color:var(--text);font-family:system-ui,sans-serif;padding:1.2rem}\n.aurora-pricing-v2 *{box-sizing:border-box;max-width:100%;overflow-wrap:anywhere}\n.aurora-pricing-v2 .box{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:1rem}\n.aurora-pricing-v2 .btn{padding:.55rem 1.1rem;border:var(--bw) solid var(--brand);border-radius:var(--radius);background:var(--brand);color:var(--on);font:inherit;font-weight:600;cursor:pointer;margin:.2rem}\n.aurora-pricing-v2 .btn:hover{filter:brightness(1.12)}\n.aurora-pricing-v2 .grid{display:grid;gap:1rem;margin-top:.8rem;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}\n.aurora-pricing-v2 h4{margin:0;color:var(--brand)}\n.aurora-pricing-v2 .btn{background:linear-gradient(120deg,#f472b6,#a78bfa)}\n.aurora-pricing-v2{text-align:center}\n.aurora-pricing-v2 .grid{grid-template-columns:1fr}\n.aurora-pricing-v2 .grid .box{display:flex;justify-content:space-between;align-items:center;border-left:8px solid var(--brand)}\n.aurora-pricing-v2 p{margin:0;font-size:1.2rem;font-weight:800}",
    "js": "document.querySelectorAll(\".aurora-pricing-v2\").forEach((R) => {\n  let yearly = false;\n  const b = R.querySelector(\".period\");\n  b.onclick = () => {\n    yearly = !yearly;\n    R.querySelectorAll(\".price\").forEach((p) => (p.textContent = yearly ? p.dataset.y : p.dataset.m));\n    b.textContent = yearly ? \"Show monthly\" : \"Show yearly\";\n  };\n});"
   }
  ]
 }
];
