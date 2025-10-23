export function calculateDailyPoints(seasonStartDate: Date): string {
  const now = new Date();

  // Determine how many days have passed since the season started
  const diffTime = Math.abs(now.getTime() - seasonStartDate.getTime());
  const dayOfSeason = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

  // Base cases
  if (dayOfSeason === 1) return "2";
  if (dayOfSeason === 2) return "3";

  // Store daily results
  const points: number[] = [2, 3];

  // Calculate subsequent days using:
  // today = 100% of (day-2) + 60% of (day-1)
  for (let i = 3; i <= dayOfSeason; i++) {
    const prev = points[i - 2];
    const prevPrev = points[i - 3];
    const todayPoints = prevPrev * 1.0 + prev * 0.6;
    points.push(todayPoints);
  }

  const total = Math.round(points[points.length - 1]);

  // Format to "K" if more than 1000
  if (total >= 1000) {
    return `${Math.round(total / 1000)}K`;
  }

  return total.toString();
}
