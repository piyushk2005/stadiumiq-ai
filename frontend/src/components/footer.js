export function Footer() {
  const year = new Date().getFullYear();
  return `
    <footer class="border-top py-4 mt-5" style="border-color: var(--siq-border);">
      <div class="container d-flex flex-wrap justify-content-between gap-2 siq-mono" style="color: var(--siq-text-muted); font-size: 0.8rem;">
        <span>StadiumIQ AI &copy; ${year}</span>
        <span>Built for FIFA World Cup 2026 — hackathon build</span>
      </div>
    </footer>`;
}
