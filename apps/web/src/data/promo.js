// Sales promotion switch — the ONLY thing that turns on crossed-out "was" prices, the
// "Save RMx" badge, the "Limited Time Offer" chip and the countdown on pricing cards.
//
// The countdown used to restart at 3 days on every page load, i.e. a deadline that
// never arrived. It now counts down to a REAL end date, and everything promo-related
// disappears by itself once that date passes. Leave this null when no promotion is
// running — the pages then show the real price with no fake urgency.
//
// To run a promotion, set its end in Malaysia time, e.g.:
//   export const PROMO_ENDS_AT = '2026-12-31T23:59:59+08:00';
export const PROMO_ENDS_AT = null;

// End of the promotion as a timestamp (ms), or null when none is configured.
export function promoEndTime() {
  const t = PROMO_ENDS_AT ? Date.parse(PROMO_ENDS_AT) : NaN;
  return Number.isFinite(t) ? t : null;
}

export function isPromoActive(now = Date.now()) {
  const end = promoEndTime();
  return end !== null && end > now;
}
