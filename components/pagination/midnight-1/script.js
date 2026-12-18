document.querySelectorAll(".midnight-pagination").forEach((R) => {
  const pages = R.querySelectorAll(".page");
  pages.forEach((p) => {
    p.onclick = () => pages.forEach((x) => x.classList.toggle("active", x === p));
  });
});
