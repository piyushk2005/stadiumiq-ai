// Stub — swap the mock generator for a Realtime DB `onValue` listener
// once Firestore/Realtime DB is wired up.
export function useCrowdData(callback, intervalMs = 4000) {
  const zones = ["A", "B", "C", "D"];
  const tick = () => {
    const data = Object.fromEntries(zones.map((z) => [z, Math.round(Math.random() * 100)]));
    callback(data);
  };
  tick();
  const id = setInterval(tick, intervalMs);
  return () => clearInterval(id);
}
