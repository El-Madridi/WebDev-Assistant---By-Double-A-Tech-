// Loading screen, shown over the page until it has loaded.
// Signed in and online: "Orbit" (logo with three orbiting dots).
// Otherwise (signed out, or no internet): "Logo draw", which draws the two A's
// and writes the makers' names. Everything is local, so it works offline too.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let theme = "dark";
  let session = null;
  try {
    theme = localStorage.getItem("theme") || "dark";
    session = JSON.parse(localStorage.getItem("aat_session"));
  } catch (e) {}
  const orbit = !!session && navigator.onLine;
  // The full name animation plays once per visit; later pages get a quick one
  let quick = false;
  if (!orbit) {
    try {
      quick = sessionStorage.getItem("aat_intro") === "1";
      sessionStorage.setItem("aat_intro", "1");
    } catch (e) {}
  }

  const box = document.createElement("div");
  box.id = "loader";
  box.className = (orbit ? "ld-orbit" : "ld-draw") + (quick ? " ld-quick" : "") + (theme === "light" ? " ld-light" : "");
  box.setAttribute("role", "status");
  box.setAttribute("aria-label", "Loading");

  box.innerHTML = orbit
    ? '<div class="ld-stage">' +
      '<span class="ld-ring r1"><i></i></span><span class="ld-ring r2"><i></i></span><span class="ld-ring r3"><i></i></span>' +
      '<img class="ld-core" src="images/logo-mark.jpg" alt="">' +
      '</div><div class="ld-dots"><i></i><i></i><i></i></div>'
    : '<svg class="ld-logo" viewBox="0 0 300 200" aria-hidden="true">' +
      '<path class="ld-a ld-o" d="M62 130 L110 22 L158 130 M80 92 H140"/>' +
      '<path class="ld-a ld-b" d="M120 130 L168 22 L216 130 M138 92 H198"/>' +
      '<text class="ld-br" x="196" y="68">{ }</text>' +
      '<text class="ld-name ld-o" x="146" y="172" text-anchor="end">Abdelrahman</text>' +
      '<text class="ld-name ld-b" x="158" y="172" text-anchor="start">Abdallah</text>' +
      '</svg><div class="ld-cap">Double A <b>Tech</b></div>';

  document.body.prepend(box);
  document.documentElement.classList.add("ld-lock");

  // Long enough to see the letters, then both names written; the orbit can go faster
  const minTime = calm ? 200 : orbit ? 900 : quick ? 1500 : 3700;
  const start = performance.now();
  let gone = false;

  function hide() {
    if (gone) return;
    gone = true;
    box.classList.add("ld-out");
    document.documentElement.classList.remove("ld-lock");
    setTimeout(() => box.remove(), calm ? 0 : 650);
  }
  function ready() {
    setTimeout(hide, Math.max(0, minTime - (performance.now() - start)));
  }
  // Hide once the page itself is ready; don't wait for every image or iframe
  // (the Components page loads hundreds of previews)
  if (document.readyState !== "loading") ready();
  else document.addEventListener("DOMContentLoaded", ready);
  // Never keep the page hidden if something is slow
  setTimeout(hide, 5000);
  box.addEventListener("click", hide);
})();
