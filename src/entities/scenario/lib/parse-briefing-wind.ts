export type BriefingWind = {
  /** Where the wind blows from, degrees. */
  direction: number
  /** Knots. */
  speed: number
}

/**
 * The "Wind" briefing value, e.g. "270° 10 kt" or with a gust "270° 10G20 kt" (mean speed), as numbers;
 * undefined when it does not read like that (e.g. a variable wind).
 */
export const parseBriefingWind = (value?: string): BriefingWind | undefined => {
  const match = value?.match(/(\d{1,3})°\s*(\d+)(?:G\d+)?\s*kt/i)
  if (!match) return undefined
  const [, direction, speed] = match
  return { direction: Number(direction), speed: Number(speed) }
}
