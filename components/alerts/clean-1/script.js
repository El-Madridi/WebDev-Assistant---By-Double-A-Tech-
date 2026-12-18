document.querySelectorAll(".clean-alerts").forEach((R) => {
  R.querySelector(".close").onclick = () => R.querySelector(".alert").remove();
});
