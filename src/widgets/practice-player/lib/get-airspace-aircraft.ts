import { getAirspaceSpot } from '@/entities/aerodrome'
import type { AirspaceChartData, ChartSpot } from '@/entities/aerodrome'
import type { AirspaceVisualDto, OverheadVisualDto } from '@/shared/api'

export type AirspaceAircraft = {
  caption: string
  /** Missing when the VFR point is not on the chart. */
  spot?: ChartSpot
  /** The VFR point the aircraft is over, highlighted on the chart. */
  activePointKey?: string
}

/** Where the aircraft is on the airspace chart: over a VFR point, or over the aerodrome (the ARP at 0 0). */
export const getAirspaceAircraft = (
  chart: AirspaceChartData | undefined,
  visual: AirspaceVisualDto | OverheadVisualDto,
): AirspaceAircraft => {
  if (visual.kind === 'overhead') {
    const { heading } = visual
    const overheadSpot = { x: 0, y: 0, heading: heading % 360 }
    return { caption: `Overhead · heading ${String(heading).padStart(3, '0')}`, spot: overheadSpot }
  }

  const { point, direction } = visual
  const directionLabel = direction === 'inbound' ? 'Inbound' : 'Outbound'
  const pointSpot = chart ? getAirspaceSpot(chart, point, direction) : undefined
  return { caption: `${directionLabel} · ${point}`, spot: pointSpot, activePointKey: point.trim().toLowerCase() }
}
