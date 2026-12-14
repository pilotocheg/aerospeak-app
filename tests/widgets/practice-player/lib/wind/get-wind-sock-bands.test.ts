import { describe, expect, it } from 'vitest'

import { getWindSockBands } from '@/widgets/practice-player/lib/wind/get-wind-sock-bands'

describe('getWindSockBands', () => {
  it('has five bands', () => {
    expect(getWindSockBands(100, 20)).toHaveLength(5)
  })

  it('starts at the mast with the full mouth width', () => {
    const [firstBand] = getWindSockBands(100, 20)

    expect(firstBand.startsWith('-10,0 10,0')).toBe(true)
  })

  it('ends at the sock length with half the mouth width', () => {
    const lastBand = getWindSockBands(100, 20).at(-1)

    expect(lastBand?.endsWith('5,-100 -5,-100')).toBe(true)
  })
})
