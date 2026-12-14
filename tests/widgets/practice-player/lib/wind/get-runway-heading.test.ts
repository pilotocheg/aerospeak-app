import { describe, expect, it } from 'vitest'

import { getRunwayHeading } from '@/widgets/practice-player/lib/wind/get-runway-heading'

describe('getRunwayHeading', () => {
  it('is ten times the designator', () => {
    expect(getRunwayHeading('21')).toBe(210)
  })

  it('drops a leading zero', () => {
    expect(getRunwayHeading('03')).toBe(30)
  })

  it('ignores the parallel runway letter', () => {
    expect(getRunwayHeading('28L')).toBe(280)
  })
})
