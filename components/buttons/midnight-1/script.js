document.querySelectorAll(".midnight-buttons").forEach((R) => {
  const b = R.querySelector(".loading");
  b.onclick = () => {
    b.textContent = "Loading...";
    setTimeout(() => (b.textContent = "Click me"), 1200);
  };
});
