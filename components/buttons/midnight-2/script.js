document.querySelectorAll(".midnight-buttons-v2").forEach((R) => {
  const b = R.querySelector(".loading");
  b.onclick = () => {
    b.textContent = "Loading...";
    setTimeout(() => (b.textContent = "Click me"), 1200);
  };
});
