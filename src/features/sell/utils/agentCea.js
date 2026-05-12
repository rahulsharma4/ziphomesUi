/** Deterministic demo registration IDs (replace with real registry data). */
export function getAgentCea(id) {
  const n = Number.parseInt(String(id), 10) || 0;
  const num = 100000 + (n * 137) % 899999;
  return `R${String(num).padStart(6, "0")}A`;
}
