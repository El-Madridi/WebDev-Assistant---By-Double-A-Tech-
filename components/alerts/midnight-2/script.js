document.querySelectorAll(".midnight-alerts-v2").forEach((R) => {
  R.querySelector(".close").onclick = () => R.querySelector(".alert").remove();
});
