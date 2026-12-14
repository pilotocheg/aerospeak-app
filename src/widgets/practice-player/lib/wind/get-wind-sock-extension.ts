/** The sock is drawn full length from this speed on, so a strong wind does not stretch it further. */
const FULL_EXTENSION_KT = 10
/** At or below this speed the wind is calm and no sock is drawn. */
const CALM_KT = 1
/** Share of the length a sock still shows in a light breeze. */
const MIN_EXTENSION = 0.35

/** How far the sock extends, 0 (calm: not drawn) to 1 (full length from 10 kt). */
export const getWindSockExtension = (speed: number) => {
  if (speed <= CALM_KT) return 0
  const extension = MIN_EXTENSION + ((1 - MIN_EXTENSION) * speed) / FULL_EXTENSION_KT
  return Math.min(1, extension)
}
