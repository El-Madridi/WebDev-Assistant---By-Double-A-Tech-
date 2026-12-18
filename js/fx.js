const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Scroll progress bar and back-to-top button
const progress = el("div");
progress.id = "progress";
const up = el("button", "↑");
up.id = "up";
up.setAttribute("aria-label", "Back to top");
up.onclick = () => window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
document.body.append(progress, up);

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
  up.classList.toggle("show", scrollY > 400);
  // The two strips also move with the scroll, in opposite directions
  if (!calm) {
    document.querySelectorAll(".marquee").forEach((m, i) => {
      m.style.transform = "translateX(" + (i % 2 ? 1 : -1) * Math.min(scrollY * 0.12, 80) + "px)";
    });
  }
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Count from 0 to the final number
function count(node) {
  const end = Number(node.textContent);
  if (calm || !end) return;
  const start = performance.now();
  (function step(now) {
    const t = Math.min(Math.max((now - start) / 1400, 0), 1);
    node.textContent = Math.round(end * t);
    if (t < 1) requestAnimationFrame(step);
  })(start);
}

// Reveal elements from left and right when they enter the screen
const seen = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in");
    entry.target.querySelectorAll("[data-count], .stat b").forEach(count);
    seen.unobserve(entry.target);
    // Remove the helper classes so hover effects work normally
    setTimeout(() => entry.target.classList.remove("reveal", "right", "in"), 900);
  });
});

function watch() {
  document.querySelectorAll(".page .r-card, .stat, .panel, .variant, .makers a").forEach((node, i) => {
    if (node.dataset.fx) return;
    node.dataset.fx = "1";
    node.classList.add("reveal");
    if (i % 2) node.classList.add("right");
    seen.observe(node);
  });
}
watch();
new MutationObserver(watch).observe(document.body, { childList: true, subtree: true });
