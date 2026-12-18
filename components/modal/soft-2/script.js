document.querySelectorAll(".soft-modal-v2").forEach((R) => {
  R.querySelector(".open").onclick = () => R.querySelector("dialog").showModal();
});
