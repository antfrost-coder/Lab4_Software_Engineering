/**
 * Maps uptime (seconds) to a status label:
 *  - [0, 60)     → 'warming-up'
 *  - [60, 3600)  → 'healthy'
 *  - [3600, ∞)   → 'steady'
 * Anything that is not a finite, non-negative number is rejected.
 */
export const WARMING_UP_LIMIT = 60
export const STEADY_FROM = 3600

export function formatStatus (uptimeSec) {
  if (typeof uptimeSec !== 'number' || !Number.isFinite(uptimeSec) || uptimeSec < 0) {
    throw new Error('invalid uptime')
  }
  if (uptimeSec < WARMING_UP_LIMIT) return 'warming-up'
  if (uptimeSec < STEADY_FROM) return 'healthy'
  return 'steady'
}
