document.querySelectorAll(".midnight-pagination-v2").forEach((R) => {
  const pages = R.querySelectorAll(".page");
  pages.forEach((p) => {
    p.onclick = () => pages.forEach((x) => x.classList.toggle("active", x === p));
  });
});
