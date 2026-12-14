import type { BriefingWind } from '@/entities/scenario'

import { getWindSockBands } from '../../lib/wind/get-wind-sock-bands'
import { getWindSockExtension } from '../../lib/wind/get-wind-sock-extension'

type WindSockProps = {
  x: number
  y: number
  wind: BriefingWind
  /** Wind direction in the chart's frame: the true direction on a north-up chart. */
  windFrom: number
  /** Sock length when fully extended, in SVG units. */
  size: number
}

/** Top-down wind sock on its mast, blowing downwind; shorter in a light wind, not drawn in a calm. */
export const WindSock = ({ x, y, wind, windFrom, size }: WindSockProps) => {
  const { direction, speed } = wind
  const extension = getWindSockExtension(speed)
  if (extension === 0) return null

  const length = size * extension
  const bands = getWindSockBands(length, size * 0.3)
  const downwind = windFrom + 180

  return (
    <g transform={`translate(${x} ${y})`}>
      <title>{`Wind ${String(direction).padStart(3, '0')}° ${speed} kt`}</title>
      <g transform={`rotate(${downwind})`}>
        {bands.map((points, index) => (
          <polygon
            key={points}
            points={points}
            className={index % 2 === 0 ? 'fill-orange-500' : 'fill-white'}
            stroke="black"
            strokeWidth={size * 0.015}
            strokeLinejoin="round"
          />
        ))}
      </g>
      <circle r={size * 0.07} className="fill-slate-200 stroke-black" strokeWidth={size * 0.02} />
    </g>
  )
}
