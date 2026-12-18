document.querySelectorAll(".midnight-progress-v2").forEach((R) => {
  let value = 40;
  R.querySelector(".btn").onclick = () => {
    value = value >= 100 ? 0 : value + 20;
    R.querySelector(".bar span").style.width = value + "%";
    R.querySelector(".bar").setAttribute("aria-valuenow", value);
  };
});
