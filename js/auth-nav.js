// Home header: after login, show the user's name and a Logout button
// in place of the Login and Sign up buttons
(() => {
  let session = null;
  try {
    session = JSON.parse(localStorage.getItem("aat_session"));
  } catch (e) {}
  const links = document.querySelectorAll("header .nav-auth");
  if (!session || !links.length) return;

  const first = (session.name || session.email).trim().split(" ")[0];
  const initials = (session.name || session.email)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  const me = document.createElement("span");
  me.className = "nav-auth nav-user";
  me.title = session.email;
  const avatar = document.createElement("b");
  avatar.textContent = initials;
  const name = document.createElement("span");
  name.textContent = first;
  me.append(avatar, name);

  const out = document.createElement("button");
  out.type = "button";
  out.className = "r-btn r-btn-outline nav-auth";
  out.textContent = "Logout";
  out.onclick = () => {
    try {
      localStorage.removeItem("aat_session");
    } catch (e) {}
    location.reload();
  };

  links[0].replaceWith(me);
  links[1].replaceWith(out);
})();
