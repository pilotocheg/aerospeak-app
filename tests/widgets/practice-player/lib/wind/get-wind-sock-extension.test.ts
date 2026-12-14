import { describe, expect, it } from 'vitest'

import { getWindSockExtension } from '@/widgets/practice-player/lib/wind/get-wind-sock-extension'

describe('getWindSockExtension', () => {
  it('draws no sock in a calm', () => {
    expect(getWindSockExtension(0)).toBe(0)
  })

  it('draws no sock at 1 kt', () => {
    expect(getWindSockExtension(1)).toBe(0)
  })

  it('shows a short sock in a light breeze', () => {
    expect(getWindSockExtension(2)).toBeCloseTo(0.48)
  })

  it('is full length at 10 kt', () => {
    expect(getWindSockExtension(10)).toBe(1)
  })

  it('does not grow past full length in a strong wind', () => {
    expect(getWindSockExtension(25)).toBe(1)
  })
})
