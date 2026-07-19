// Client-side fallback forecast (mirrors ai-service/crowd_predictor.py).
// Prefer calling the Python /api/predict-density endpoint when it's reachable —
// this is a lightweight local backup, not a trained model. Say so on stage.
export function predictDensityLocally(history, minutesAhead = 15) {
  if (!history || history.length < 2) return history?.[0] ?? 0;
  const alpha = 0.4;
  let smoothed = history[0];
  for (const value of history.slice(1)) smoothed = alpha * value + (1 - alpha) * smoothed;
  const trend = history[history.length - 1] - history[history.length - 2];
  return Math.round((smoothed + trend * (minutesAhead / 5)) * 100) / 100;
}
