document.querySelectorAll(".aurora-list").forEach((R) => {
  const items = R.querySelectorAll(".item");
  items.forEach((item) => {
    item.onclick = () => items.forEach((x) => x.classList.toggle("active", x === item));
  });
});
