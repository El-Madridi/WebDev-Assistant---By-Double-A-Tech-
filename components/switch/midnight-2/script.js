document.querySelectorAll(".midnight-switch-v2").forEach((R) => {
  R.querySelector(".switch").onchange = (e) => {
    R.querySelector(".state").textContent = e.target.checked ? "On" : "Off";
  };
});
