import { describe, expect, it } from 'vitest'

import { parseBriefingWind } from '@/entities/scenario/lib/parse-briefing-wind'

describe('parseBriefingWind', () => {
  it('reads direction and speed from the briefing value', () => {
    expect(parseBriefingWind('270° 10 kt')).toEqual({ direction: 270, speed: 10 })
  })

  it('keeps a direction with a leading zero as a number', () => {
    expect(parseBriefingWind('090° 5 kt')).toEqual({ direction: 90, speed: 5 })
  })

  it('takes the mean speed of a gusting wind', () => {
    expect(parseBriefingWind('270° 10G20 kt')).toEqual({ direction: 270, speed: 10 })
  })

  it('is undefined without a wind value', () => {
    expect(parseBriefingWind(undefined)).toBeUndefined()
  })

  it('is undefined for a value that is not a wind', () => {
    expect(parseBriefingWind('Variable')).toBeUndefined()
  })
})
