document.querySelectorAll(".midnight-pricing-v2").forEach((R) => {
  let yearly = false;
  const b = R.querySelector(".period");
  b.onclick = () => {
    yearly = !yearly;
    R.querySelectorAll(".price").forEach((p) => (p.textContent = yearly ? p.dataset.y : p.dataset.m));
    b.textContent = yearly ? "Show monthly" : "Show yearly";
  };
});
