document.querySelectorAll(".midnight-list-v2").forEach((R) => {
  const items = R.querySelectorAll(".item");
  items.forEach((item) => {
    item.onclick = () => items.forEach((x) => x.classList.toggle("active", x === item));
  });
});
