const PARALLEL_SWAP: Record<string, string> = { L: 'R', R: 'L', C: 'C' }

/** Designator of the other end of the runway: "21" -> "03", "28L" -> "10R". */
export const getReciprocalRunway = (designator: string) => {
  const match = designator.match(/^(\d{1,2})([LRC]?)$/i)
  if (!match) return undefined
  const [, number, parallel] = match
  const reciprocalNumber = ((Number(number) + 17) % 36) + 1
  const reciprocalParallel = parallel ? PARALLEL_SWAP[parallel.toUpperCase()] : ''
  return `${String(reciprocalNumber).padStart(2, '0')}${reciprocalParallel}`
}
