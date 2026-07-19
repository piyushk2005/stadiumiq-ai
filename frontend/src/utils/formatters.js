export function formatMinutes(mins) {
  return mins < 1 ? "< 1 min" : `${Math.round(mins)} min`;
}
export function formatPercent(value) {
  return `${Math.round(value)}%`;
}
