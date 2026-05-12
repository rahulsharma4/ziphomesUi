/** Illustrative residential stamp duty tiers (planning only — rates vary by state in India). Not legal advice. */

export function formatInr(n) {
  const v = Math.round(Number(n) || 0);
  return v.toLocaleString("en-IN");
}

/** Buyer’s stamp duty — tiered illustration on price (same numeric bands as legacy template). */
export function computeBaseStampDuty(price) {
  let remaining = Math.max(0, Number(price) || 0);
  let duty = 0;
  const bands = [
    [180_000, 0.01],
    [180_000, 0.02],
    [640_000, 0.03],
    [500_000, 0.04],
  ];
  for (const [cap, rate] of bands) {
    if (remaining <= 0) break;
    const slice = Math.min(remaining, cap);
    duty += slice * rate;
    remaining -= slice;
  }
  if (remaining > 0) duty += remaining * 0.05;
  return Math.round(duty);
}

/** Illustrative additional stamp duty % on price — maps dropdown keys to rate. */
export function getAdditionalStampRate(key) {
  const map = {
    sc1: 0,
    sc2: 0.2,
    sc3: 0.3,
    spr1: 0.05,
    spr2: 0.3,
    fr1: 0.6,
  };
  return map[key] ?? 0;
}

export function computeAdditionalStampDuty(price, key) {
  return Math.round(Math.max(0, Number(price) || 0) * getAdditionalStampRate(key));
}

/** Monthly mortgage payment (principal + interest). */
export function pmt(principal, annualPct, years) {
  const p = Math.max(0, Number(principal) || 0);
  const r = Number(annualPct) / 100 / 12;
  const n = Math.max(1, Math.round(Number(years) * 12));
  if (p === 0) return 0;
  if (r === 0) return Math.round(p / n);
  const factor = (1 + r) ** n;
  return Math.round((p * r * factor) / (factor - 1));
}

/** Max loan from affordable monthly instalment (end of loan). */
export function loanFromPayment(monthly, annualPct, years) {
  const m = Math.max(0, Number(monthly) || 0);
  const r = Number(annualPct) / 100 / 12;
  const n = Math.max(1, Math.round(Number(years) * 12));
  if (m === 0) return 0;
  if (r === 0) return Math.round(m * n);
  const factor = (1 + r) ** n;
  return Math.round((m * (factor - 1)) / (r * factor));
}
