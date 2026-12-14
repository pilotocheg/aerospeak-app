import { describe, expect, it } from 'vitest'

import type { AirspaceChartData } from '@/entities/aerodrome/model/types'
import { getAirspaceAircraft } from '@/widgets/practice-player/lib/get-airspace-aircraft'

const chart: AirspaceChartData = {
  icao: 'EPPO',
  name: 'Poznań-Ławica',
  viewBox: '-10000 -10000 20000 20000',
  runway: 'M0 0',
  areas: [],
  routes: [],
  towns: [],
  points: { delta: { name: 'Delta', x: 0, y: -5000 } },
}

describe('getAirspaceAircraft', () => {
  it('puts the aircraft over the aerodrome on the given heading when overhead', () => {
    const aircraft = getAirspaceAircraft(chart, { kind: 'overhead', heading: 90 })

    expect(aircraft.spot).toEqual({ x: 0, y: 0, heading: 90 })
  })

  it('draws heading 360 as north', () => {
    const aircraft = getAirspaceAircraft(chart, { kind: 'overhead', heading: 360 })

    expect(aircraft.spot?.heading).toBe(0)
  })

  it('captions an overhead aircraft with its three-digit heading', () => {
    const aircraft = getAirspaceAircraft(chart, { kind: 'overhead', heading: 90 })

    expect(aircraft.caption).toBe('Overhead · heading 090')
  })

  it('puts the aircraft over the VFR point and highlights it', () => {
    const aircraft = getAirspaceAircraft(chart, { kind: 'airspace', point: 'Delta', direction: 'inbound' })

    expect(aircraft).toEqual({
      caption: 'Inbound · Delta',
      spot: { x: 0, y: -5000, heading: 180 },
      activePointKey: 'delta',
    })
  })

  it('has no spot when the VFR point is not on the chart', () => {
    const aircraft = getAirspaceAircraft(chart, { kind: 'airspace', point: 'Zulu', direction: 'inbound' })

    expect(aircraft.spot).toBeUndefined()
  })
})
