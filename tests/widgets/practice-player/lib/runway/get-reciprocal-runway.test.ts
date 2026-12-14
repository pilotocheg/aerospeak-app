import { describe, expect, it } from 'vitest'

import { getReciprocalRunway } from '@/widgets/practice-player/lib/runway/get-reciprocal-runway'

describe('getReciprocalRunway', () => {
  it('is the runway 180 degrees round', () => {
    expect(getReciprocalRunway('28')).toBe('10')
  })

  it('pads a single-digit result with a zero', () => {
    expect(getReciprocalRunway('21')).toBe('03')
  })

  it('turns runway 18 into 36, not 00', () => {
    expect(getReciprocalRunway('18')).toBe('36')
  })

  it('turns runway 36 into 18', () => {
    expect(getReciprocalRunway('36')).toBe('18')
  })

  it('swaps left and right of a parallel runway', () => {
    expect(getReciprocalRunway('28L')).toBe('10R')
  })

  it('keeps a centre runway centre', () => {
    expect(getReciprocalRunway('09C')).toBe('27C')
  })

  it('is undefined for a value that is not a designator', () => {
    expect(getReciprocalRunway('Runway')).toBeUndefined()
  })
})
