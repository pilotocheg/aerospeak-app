import { getBriefingValue, parseBriefingWind } from '@/entities/scenario'
import type { ScenarioDto, ScenarioStepDto } from '@/shared/api'

import { AerodromeChart } from './aerodrome-chart'
import { AirspaceChart } from './airspace-chart'
import { PatternDiagram } from './pattern-diagram'
import { TextVisual } from './text-visual'

type StepVisualProps = {
  scenario: ScenarioDto
  step: ScenarioStepDto
}

/**
 * The picture above the controls: drill item, or where the aircraft is: in the aerodrome airspace
 * (VFR chart, over a VFR point or over the aerodrome), in the circuit (circuit diagram) or on the
 * ground (aerodrome chart at the step's or the briefing position).
 */
export const StepVisual = ({ scenario, step }: StepVisualProps) => {
  const { visual } = step
  const airport = getBriefingValue(scenario, 'Airport')
  const wind = parseBriefingWind(getBriefingValue(scenario, 'Wind'))

  if (visual?.kind === 'text') {
    return <TextVisual text={visual.text} caption={visual.caption} />
  }
  if (visual?.kind === 'pattern') {
    return <PatternDiagram side={visual.side} position={visual.position} runway={visual.runway} wind={wind} />
  }
  if (visual?.kind === 'airspace' || visual?.kind === 'overhead') {
    return <AirspaceChart airport={airport} visual={visual} />
  }
  if (airport) {
    // On the ground: where the step puts the aircraft (e.g. lined up), else the briefing position.
    const position = visual?.kind === 'ground' ? visual.position : getBriefingValue(scenario, 'Position')
    return <AerodromeChart airport={airport} position={position} wind={wind} />
  }
  return <TextVisual text={getBriefingValue(scenario, 'Callsign') ?? scenario.title} caption="Your callsign" />
}
