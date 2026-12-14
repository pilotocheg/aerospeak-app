/** A sock has five bands, alternating orange and white from the mast. */
const BAND_COUNT = 5

/**
 * Polygon points of each band of a sock drawn from the mast at 0 0 upwards (-y), as long as `length`
 * and tapering from `mouthWidth` at the mast to half of it at the tail.
 */
export const getWindSockBands = (length: number, mouthWidth: number) => {
  const halfWidthAt = (share: number) => (mouthWidth * (1 - share / 2)) / 2

  return Array.from({ length: BAND_COUNT }, (_, index) => {
    const start = index / BAND_COUNT
    const end = (index + 1) / BAND_COUNT
    const [startHalf, endHalf] = [halfWidthAt(start), halfWidthAt(end)]
    const [startY, endY] = [-start * length, -end * length]
    return `${-startHalf},${startY} ${startHalf},${startY} ${endHalf},${endY} ${-endHalf},${endY}`
  })
}
