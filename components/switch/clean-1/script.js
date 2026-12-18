document.querySelectorAll(".clean-switch").forEach((R) => {
  R.querySelector(".switch").onchange = (e) => {
    R.querySelector(".state").textContent = e.target.checked ? "On" : "Off";
  };
});
