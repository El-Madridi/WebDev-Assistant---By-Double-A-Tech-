document.querySelectorAll(".midnight-modal-v2").forEach((R) => {
  R.querySelector(".open").onclick = () => R.querySelector("dialog").showModal();
});
