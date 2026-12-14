export type BriefingWind = {
  /** Where the wind blows from, degrees. */
  direction: number
  /** Knots. */
  speed: number
}

/** The "Wind" briefing value, e.g. "270° 10 kt", as numbers; undefined when it does not read like that. */
export const parseBriefingWind = (value?: string): BriefingWind | undefined => {
  const match = value?.match(/(\d{1,3})°\s*(\d+)\s*kt/i)
  if (!match) return undefined
  const [, direction, speed] = match
  return { direction: Number(direction), speed: Number(speed) }
}
