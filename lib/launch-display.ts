/**
 * Reversible Launch Display Mode configuration.
 *
 * When enabled (default), public mentor & 1:1 booking pages hide cold-start
 * zero metrics (0 reviews, 0+ calls delivered, 0 enrolled / seats left, and
 * Inactive 0-action badges) and show verified availability/capacity instead.
 * Real counts appear automatically per mentor as soon as real data exists.
 *
 * To revert to the original raw display anytime (with zero DB/backend changes):
 *   Set NEXT_PUBLIC_LAUNCH_DISPLAY_MODE=false in your environment, or change
 *   the default check below to `=== "true"`.
 */
export const IS_LAUNCH_DISPLAY_MODE =
  process.env.NEXT_PUBLIC_LAUNCH_DISPLAY_MODE !== "false";

export function shouldHideZeroReviews(reviewCount?: number | null): boolean {
  return IS_LAUNCH_DISPLAY_MODE && (!reviewCount || reviewCount <= 0);
}

export function shouldHideZeroSessions(sessionsCount?: number | null): boolean {
  return IS_LAUNCH_DISPLAY_MODE && (!sessionsCount || sessionsCount <= 0);
}

export function shouldHideEnrollmentCounts(): boolean {
  return IS_LAUNCH_DISPLAY_MODE;
}
