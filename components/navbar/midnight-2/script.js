document.querySelectorAll(".midnight-navbar-v2").forEach((R) => {
  const t = R.querySelector(".toggle");
  t.onclick = () => t.setAttribute("aria-expanded", R.querySelector(".links").classList.toggle("open"));
  R.querySelectorAll("a").forEach((a) => (a.onclick = (e) => e.preventDefault()));
});
