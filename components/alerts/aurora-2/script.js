document.querySelectorAll(".aurora-alerts-v2").forEach((R) => {
  R.querySelector(".close").onclick = () => R.querySelector(".alert").remove();
});
