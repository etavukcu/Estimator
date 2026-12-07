/** Rate applied to the computed project total. Not shown to visitors. */
export const PERMITS_AND_PLANS_ALLOWANCE_RATE = 0.02

function roundToPresentation(value: number) {
  return Math.round(value / 500) * 500
}

/**
 * Include a permits-and-plans allowance equal to 2% of the project total
 * that was calculated before this step, then snap to the $500 presentation step.
 *
 * Example: a $100,000–$150,000 construction range becomes $102,000–$153,000.
 * The allowance is folded into the range. It is not itemized, and this function
 * does not apply margin or contingency.
 */
export function applyPermitsAndPlansAllowance(low: number, high: number) {
  const safeLow = Number.isFinite(low) ? low : 0
  const safeHigh = Number.isFinite(high) ? Math.max(high, safeLow) : safeLow
  const nextLow = roundToPresentation(safeLow * (1 + PERMITS_AND_PLANS_ALLOWANCE_RATE))
  const nextHigh = roundToPresentation(safeHigh * (1 + PERMITS_AND_PLANS_ALLOWANCE_RATE))
  return {
    low: nextLow,
    high: Math.max(nextHigh, nextLow + 500),
  }
}
