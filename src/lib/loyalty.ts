/** Pure loyalty rules used to draw cards. The server (Phase 3) will be the only thing that changes balances. */
export const MIN_THRESHOLD = 1;
export const MAX_THRESHOLD = 30;

export type CardProgress = {
  filled: number;
  total: number;
  remaining: number;
  rewardReady: boolean;
};

export function isValidThreshold(value: number): boolean {
  return Number.isInteger(value) && value >= MIN_THRESHOLD && value <= MAX_THRESHOLD;
}

export function cardProgress(approvedStamps: number, threshold: number): CardProgress {
  if (!isValidThreshold(threshold)) {
    throw new RangeError(`Threshold must be a whole number from ${MIN_THRESHOLD} to ${MAX_THRESHOLD}`);
  }
  if (!Number.isInteger(approvedStamps) || approvedStamps < 0) {
    throw new RangeError('Stamp count must be a whole number, 0 or more');
  }
  const filled = Math.min(approvedStamps, threshold);
  return { filled, total: threshold, remaining: threshold - filled, rewardReady: filled === threshold };
}
