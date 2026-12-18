document.querySelectorAll(".midnight-forms-v2").forEach((R) => {
  R.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    R.querySelector(".msg").textContent = "Demo only: nothing was sent.";
  };
});
