document.querySelectorAll(".neon-modal").forEach((R) => {
  R.querySelector(".open").onclick = () => R.querySelector("dialog").showModal();
});
