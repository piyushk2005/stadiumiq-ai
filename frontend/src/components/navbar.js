// Reusable "component" — a plain function returning an HTML string.
export function Navbar(activePage = "", user = null) {
  const links = [
    ["dashboard.html", "Dashboard"],
    ["map.html", "Stadium Map"],
    ["food.html", "Food"],
    ["parking.html", "Parking"],
    ["chat.html", "Ask AI"],
    ["crowd-analytics.html", "Crowd Analytics"],
  ];

  const items = links
    .map(([href, label]) => `
      <li class="nav-item">
        <a class="nav-link ${href === activePage ? "active" : ""}" href="${href}">${label}</a>
      </li>`)
    .join("");

  const userChip = user
    ? `<span class="siq-mono small me-2" style="color:var(--siq-text-muted);">${user.displayName || user.email}</span>
       <button id="signout-btn" class="btn btn-sm btn-outline-light">Sign Out</button>`
    : `<a href="login.html" class="btn btn-sm btn-outline-light">Sign In</a>`;

  return `
    <nav class="navbar navbar-expand-lg siq-nav sticky-top">
      <div class="container">
        <a class="navbar-brand siq-display fw-bold" href="index.html">StadiumIQ <span class="siq-mono">AI</span></a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#siqNavCollapse">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="siqNavCollapse">
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0 gap-2 align-items-lg-center">${items}</ul>
          <div class="d-flex align-items-center ms-lg-3 gap-2">
            <button id="theme-toggle" class="btn btn-sm siq-btn-primary" type="button">🌓</button>
            ${userChip}
          </div>
        </div>
      </div>
    </nav>`;
}

// Call after injecting the navbar HTML into the page, so the Sign Out button works.
export function bindNavbarAuth() {
  const btn = document.getElementById("signout-btn");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const { signOutUser } = await import("../hooks/useAuth.js");
    await signOutUser();
    window.location.href = "login.html";
  });
}
