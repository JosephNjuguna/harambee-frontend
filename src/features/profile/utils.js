export function formatKES(amount) {
  return `KES ${Number(amount || 0).toLocaleString("en-KE")}`;
}

// export function progressPercent(raised, goal) {
//   if (!goal) return 0;
//   return Math.min(100, Math.round((raised / goal) * 100));
// }

export function daysLeft(deadline) {
  if (!deadline) return null;
  const ms = new Date(deadline).getTime() - Date.now();
  return Math.max(0, Math.ceil(ms / 86400000));
}

export function daysLeftLabel(deadline) {
  const d = daysLeft(deadline);
  if (d === null) return "";
  if (d === 0) return "Ended";
  return `${d} day${d === 1 ? "" : "s"} left`;
}

const PASTELS = ["#cfe8de", "#f6e3b8", "#d8def0", "#e7d8ef"];
export function pastelFor(id) {
  const n = Number(id);
  const i = Number.isFinite(n) ? n : String(id || "").length;
  return PASTELS[Math.abs(i) % PASTELS.length];
}
