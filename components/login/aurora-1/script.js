document.querySelectorAll(".aurora-login").forEach((R) => {
  R.querySelector(".show").onchange = (e) => {
    R.querySelector(".pass").type = e.target.checked ? "text" : "password";
  };
});
