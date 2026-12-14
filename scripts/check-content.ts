/**
 * Checks the frontend side of the content against the backend (see fetch-content.ts):
 * every pack is in exactly one section of sections.json, every step of every scenario
 * variant has its ATC audio file, every ground position of a step is a spot on the aerodrome chart,
 * and (warning) every step that shows the ground chart has the aircraft on it.
 * The scenarios themselves are validated by the backend tests.
 * Usage: npm run content:check
 */
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

import { getAerodromeChart, getChartSpot } from '../src/entities/aerodrome/index'
import { sections } from '../src/shared/content/index'
import { API_URL, PUBLIC_DIR } from './config'
import { fetchContent } from './fetch-content'
import { stepTransmissions } from './step-transmissions'

const errors: string[] = []
const warnings: string[] = []

const { packs, scenarios, variants } = await fetchContent()

const packIds = new Set(packs.map((pack) => pack.id))
const sectionPackIds = sections.flatMap((section) => section.packIds)
for (const packId of packIds) {
  const count = sectionPackIds.filter((id) => id === packId).length
  if (count !== 1) errors.push(`sections.json: pack "${packId}" must be in exactly one section (found ${count})`)
}
for (const packId of sectionPackIds) {
  if (!packIds.has(packId)) errors.push(`sections.json: unknown pack "${packId}"`)
}

let stepCount = 0
const usedAudio = new Set<string>()
for (const scenario of variants) {
  const name = scenario.variant ? `${scenario.id} [${scenario.variant}]` : scenario.id
  const briefingValue = (label: string) => scenario.briefing?.find((item) => item.label.toLowerCase() === label)?.value
  const chart = getAerodromeChart(briefingValue('airport'))
  const briefingPosition = briefingValue('position')
  for (const step of scenario.steps) {
    stepCount += 1
    const { visual } = step
    if (visual?.kind === 'ground' && !(chart && getChartSpot(chart, visual.position))) {
      errors.push(
        `${name} step "${step.id}": ground position "${visual.position}" is not a spot on the aerodrome chart`,
      )
    }
    // Without a visual the step shows the ground chart at the briefing position: warn when no aircraft is drawn.
    if (!visual && chart && !(briefingPosition && getChartSpot(chart, briefingPosition))) {
      warnings.push(
        `${name} step "${step.id}": no aircraft on the ground chart (briefing Position "${briefingPosition ?? ''}"), add a visual`,
      )
    }
    for (const { audio } of stepTransmissions(step)) {
      usedAudio.add(audio)
      if (!existsSync(join(PUBLIC_DIR, audio))) {
        warnings.push(`${name} step "${step.id}": ${audio} missing, run npm run audio:atc`)
      }
    }
  }
}

for (const entry of readdirSync(join(PUBLIC_DIR, 'audio/atc'), { withFileTypes: true })) {
  const path = `/audio/atc/${entry.name}`
  if (entry.isDirectory() || (entry.name.endsWith('.mp3') && !usedAudio.has(path)))
    warnings.push(`public${path}: no scenario step uses it`)
}

for (const warning of warnings) console.warn(`warn  ${warning}`)
for (const error of errors) console.error(`error ${error}`)
console.log(
  `\n${API_URL}: ${scenarios.length} scenarios, ${variants.length} variants, ${stepCount} steps, ${errors.length} errors, ${warnings.length} warnings`,
)
process.exit(errors.length ? 1 : 0)
