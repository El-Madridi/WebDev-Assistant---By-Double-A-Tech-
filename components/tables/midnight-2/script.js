document.querySelectorAll(".midnight-tables-v2").forEach((R) => {
  let up = false;
  R.querySelector(".sort").onclick = () => {
    up = !up;
    const body = R.querySelector("tbody");
    const value = (row) => Number(row.cells[1].textContent);
    body.append(...[...body.rows].sort((a, b) => (up ? value(a) - value(b) : value(b) - value(a))));
  };
});
