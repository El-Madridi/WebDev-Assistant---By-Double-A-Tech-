document.querySelectorAll(".midnight-select-v2").forEach((R) => {
  R.querySelector("textarea").oninput = (e) => {
    R.querySelector(".count").textContent = e.target.value.length + " / 100";
  };
});
