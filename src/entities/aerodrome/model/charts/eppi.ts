// Generated from OpenStreetMap data (© OpenStreetMap contributors, ODbL), fetched 2026-10-18.
// Coordinates are metres from the aerodrome centroid, x east, y south (SVG space).
// Spots are hand-placed and not verified against the AIP: see content/aerodromes.md in the backend repo.
import type { AerodromeChartData } from '../types'

export const eppiChart: AerodromeChartData = {
  icao: 'EPPI',
  name: 'Piła',
  viewBox: '-1100 -1680 2490 2816',
  runway: {
    d: 'M-668 608 L684 -1313 L635 -1348 L-717 573 Z',
    centerline: 'M-658 542 L625 -1281',
    designators: [
      {
        label: '03',
        x: -756,
        y: 681,
      },
      {
        label: '21',
        x: 723,
        y: -1420,
      },
    ],
  },
  taxiways: [
    'M-327 -26 L-570 120 L-840 -170 L-754 -303 L-710 -277 L-280 4',
    'M-647 790 L-692 591',
    'M313 528 L278 808 L-588 829 L-647 790',
    'M-29 175 L-647 790',
    'M-394 540 L-646 525',
    'M-29 175 L-280 4',
    'M-394 540 L-262 534 L313 528',
    'M-570 120 L-646 353 L-692 591',
    'M-459 -152 L-184 -543',
    'M-552 -538 L-305 -371',
    'M-305 -371 L-383 -579',
    'M-320 -575 L-352 -497',
    'M-397 -518 L-352 -497',
    'M-240 -535 L-217 -497',
    'M-503 -580 L-493 -519 L-502 -505',
    'M-290 -461 L-279 -429 L-269 -422',
    'M278 808 L288 876',
    'M811 -1228 L893 -1168 L758 -962 L643 -770 L186 -37 L-29 175',
    'M-29 175 L0 195',
    'M313 528 L419 527 L442 517 L501 518 L0 195',
    'M758 -962 L515 -1125',
    'M811 -1228 L660 -1330',
    'M1130 -1090 L1053 -1060 L893 -1168',
    'M905 -1230 L848 -1200',
    'M966 -1166 L916 -1154',
  ],
  // Taxiway names from the team (2026-12-13), OSM has no taxiway refs here; unverified against the AIP.
  taxiwayLabels: [
    {
      ref: 'A',
      x: -103,
      y: 817,
    },
    {
      ref: 'B',
      x: -64,
      y: 531,
    },
    {
      ref: 'C',
      x: 85,
      y: 250,
    },
    {
      ref: 'D',
      x: 412,
      y: -400,
    },
  ],
  aprons: [
    'M-248 -12 L-282 35 L-445 -68 L-746 -271 L-763 -271 L-770 -264 L-778 -251 L-803 -268 L-739 -337 L-248 -12 Z',
    'M55 153 L210 -4 L181 -31 L-48 197 L-12 219 L400 503 L395 518 L327 518 L328 570 L495 569 L509 529 L507 455 L55 153 Z',
    'M863 -1124 L874 -1093 L897 -1081 L895 -1075 L898 -1073 L892 -1062 L895 -1053 L830 -947 L794 -970 L758 -962 L863 -1124 Z',
  ],
  buildings: [],
  spots: {
    apron: {
      x: 230,
      y: 270,
      heading: 0,
    },
    // At the end of Delta, on the stub that meets the runway 03 threshold head-on: facing the threshold, unverified.
    'holding point runway 03': {
      x: -663,
      y: 720,
      heading: 347,
    },
    // On Charlie east of the runway (Charlie crosses the middle of it), facing the runway, unverified.
    'holding point charlie': {
      x: -181,
      y: 72,
      heading: 304,
    },
    'holding point runway 21': {
      x: 790,
      y: -1242,
      heading: 305,
    },
    // Lined up: on the centerline 30 m inside each runway end of the OSM centerline, unverified.
    'lined up runway 03': {
      x: -641,
      y: 517,
      heading: 35,
    },
    'lined up runway 21': {
      x: 608,
      y: -1256,
      heading: 215,
    },
    // After vacating: runway 21 at its end via Bravo, runway 03 at its end via Delta, unverified.
    'taxiway bravo': {
      x: -430,
      y: 538,
      heading: 93,
    },
    'taxiway delta': {
      x: 852,
      y: -1198,
      heading: 126,
    },
  },
  // 250 m west of the runway, three quarters of the way to the runway 21 end, clear of the runway,
  // Delta and the west apron whatever the wind, unverified.
  windSock: {
    x: 100,
    y: -969,
  },
}
