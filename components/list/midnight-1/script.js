document.querySelectorAll(".midnight-list").forEach((R) => {
  const items = R.querySelectorAll(".item");
  items.forEach((item) => {
    item.onclick = () => items.forEach((x) => x.classList.toggle("active", x === item));
  });
});
