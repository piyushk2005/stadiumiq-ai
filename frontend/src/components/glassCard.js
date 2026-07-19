// Signature reusable surface — see css/custom.css .glass-panel
export function GlassCard({ title, body, badge = "", extraClass = "" }) {
  return `
    <div class="glass-panel p-4 h-100 siq-card-fade ${extraClass}">
      ${badge ? `<span class="badge siq-mono mb-2" style="background: var(--siq-accent-live);">${badge}</span>` : ""}
      <h3 class="h5 siq-display mb-2">${title}</h3>
      <p class="mb-0" style="color: var(--siq-text-muted);">${body}</p>
    </div>`;
}
