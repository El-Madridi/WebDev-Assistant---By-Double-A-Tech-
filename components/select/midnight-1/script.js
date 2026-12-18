document.querySelectorAll(".midnight-select").forEach((R) => {
  R.querySelector("textarea").oninput = (e) => {
    R.querySelector(".count").textContent = e.target.value.length + " / 100";
  };
});
