document.querySelectorAll(".sharp-alerts").forEach((R) => {
  R.querySelector(".close").onclick = () => R.querySelector(".alert").remove();
});
