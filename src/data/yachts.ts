export interface YachtSpec {
  label: string
  value: string
}

export interface YachtSpecCategory {
  title: string
  specs: YachtSpec[]
}

export interface Yacht {
  id: string
  name: string
  tagline: string
  quickSpecs: YachtSpec[]
  fullSpecs: YachtSpecCategory[]
}

export const yachts: Yacht[] = [
  {
    id: 'ocean-eclipse',
    name: 'OCEAN ECLIPSE',
    tagline: 'REFINED CRUISING FOR THE DISCERNING FEW',
    quickSpecs: [
      { label: 'LENGTH', value: '28M' },
      { label: 'BEAM', value: '6.8M' },
      { label: 'CRUISING SPEED', value: '22 KNOTS' },
      { label: 'GUESTS UP TO', value: '12' },
      { label: 'CABINS', value: '4 EN-SUITE' },
      { label: 'CREW', value: '5' },
    ],
    fullSpecs: [
      {
        title: 'DIMENSIONS',
        specs: [
          { label: 'LOA', value: '28.0M' },
          { label: 'BEAM', value: '6.8M' },
          { label: 'DRAFT', value: '1.9M' },
          { label: 'AIR DRAUGHT', value: '4.1M' },
          { label: 'DISPLACEMENT', value: '78T' },
        ],
      },
      {
        title: 'PERFORMANCE',
        specs: [
          { label: 'CRUISING SPEED', value: '22 KNOTS' },
          { label: 'TOP SPEED', value: '28 KNOTS' },
          { label: 'RANGE', value: '2,400NM' },
          { label: 'ECONOMICAL SPEED', value: '10 KNOTS' },
          { label: 'FUEL CAPACITY', value: '28,000L' },
        ],
      },
      {
        title: 'CONSTRUCTION',
        specs: [
          { label: 'HULL', value: 'GRADE-A ALUMINIUM' },
          { label: 'SUPERSTRUCTURE', value: 'COMPOSITE' },
          { label: 'STABILISATION', value: 'ACTIVE FINS' },
          { label: 'PROPULSION', value: 'TWIN DIESEL' },
          { label: 'BUILT', value: '2019' },
        ],
      },
      {
        title: 'ONBOARD COMFORT',
        specs: [
          { label: 'MAIN SALON', value: 'LOUNGE & DINING' },
          { label: 'GUEST CABINS', value: '4 EN-SUITE' },
          { label: 'CREW QUARTERS', value: '5' },
          { label: 'WELLNESS', value: 'SPA & GYM' },
          { label: 'TENDER', value: '7.2M RIB' },
        ],
      },
      {
        title: 'NAVIGATION & SAFETY',
        specs: [
          { label: 'RANGE', value: '2,400NM' },
          { label: 'NAVIGATION', value: 'AIS / RADAR / ECDIS' },
          { label: 'COMMUNICATIONS', value: 'SATELLITE & VSAT' },
          { label: 'SAFETY', value: 'EPIRB / LIFE RAFTS' },
          { label: 'CERTIFICATION', value: 'LYSABH NO. 189204' },
        ],
      },
    ],
  },
  {
    id: 'black-sovereign',
    name: 'BLACK SOVEREIGN',
    tagline: 'POWER AND PRECISION REDEFINED',
    quickSpecs: [
      { label: 'LENGTH', value: '32M' },
      { label: 'BEAM', value: '7.4M' },
      { label: 'TOP SPEED', value: '28 KNOTS' },
      { label: 'GUESTS UP TO', value: '10' },
      { label: 'CABINS', value: '5 EN-SUITE' },
      { label: 'CREW', value: '6' },
    ],
    fullSpecs: [
      {
        title: 'DIMENSIONS',
        specs: [
          { label: 'LOA', value: '32.0M' },
          { label: 'BEAM', value: '7.4M' },
          { label: 'DRAFT', value: '2.1M' },
          { label: 'AIR DRAUGHT', value: '4.4M' },
          { label: 'DISPLACEMENT', value: '96T' },
        ],
      },
      {
        title: 'PERFORMANCE',
        specs: [
          { label: 'CRUISING SPEED', value: '24 KNOTS' },
          { label: 'TOP SPEED', value: '28 KNOTS' },
          { label: 'RANGE', value: '2,800NM' },
          { label: 'ECONOMICAL SPEED', value: '12 KNOTS' },
          { label: 'FUEL CAPACITY', value: '36,000L' },
        ],
      },
      {
        title: 'CONSTRUCTION',
        specs: [
          { label: 'HULL', value: 'STEEL & ALUMINIUM' },
          { label: 'SUPERSTRUCTURE', value: 'ALUMINIUM' },
          { label: 'STABILISATION', value: 'GYRO & FINS' },
          { label: 'PROPULSION', value: 'TWIN DIESEL' },
          { label: 'BUILT', value: '2022' },
        ],
      },
      {
        title: 'ONBOARD COMFORT',
        specs: [
          { label: 'MAIN SALON', value: 'LOUNGE & DINING' },
          { label: 'GUEST CABINS', value: '5 EN-SUITE' },
          { label: 'CREW QUARTERS', value: '6' },
          { label: 'WELLNESS', value: 'SPA & GYM' },
          { label: 'TENDER', value: '8.5M RIB' },
        ],
      },
      {
        title: 'NAVIGATION & SAFETY',
        specs: [
          { label: 'RANGE', value: '2,800NM' },
          { label: 'NAVIGATION', value: 'AIS / RADAR / ECDIS' },
          { label: 'COMMUNICATIONS', value: 'SATELLITE & VSAT' },
          { label: 'SAFETY', value: 'EPIRB / LIFE RAFTS' },
          { label: 'CERTIFICATION', value: 'CLASS NK *Y*' },
        ],
      },
    ],
  },
  {
    id: 'azure-horizon',
    name: 'AZURE HORIZON',
    tagline: 'WHERE THE SEA MEETS THE SKY',
    quickSpecs: [
      { label: 'LENGTH', value: '25M' },
      { label: 'BEAM', value: '6.2M' },
      { label: 'RANGE', value: '4,100NM' },
      { label: 'GUESTS & CREW', value: '8 + 12' },
      { label: 'DECK', value: 'SUN DECK WITH JACUZZI' },
      { label: 'BUILD', value: '2021' },
    ],
    fullSpecs: [
      {
        title: 'DIMENSIONS',
        specs: [
          { label: 'LOA', value: '25.0M' },
          { label: 'BEAM', value: '6.2M' },
          { label: 'DRAFT', value: '1.8M' },
          { label: 'AIR DRAUGHT', value: '3.8M' },
          { label: 'DISPLACEMENT', value: '64T' },
        ],
      },
      {
        title: 'PERFORMANCE',
        specs: [
          { label: 'CRUISING SPEED', value: '20 KNOTS' },
          { label: 'TOP SPEED', value: '24 KNOTS' },
          { label: 'RANGE', value: '4,100NM' },
          { label: 'ECONOMICAL SPEED', value: '9 KNOTS' },
          { label: 'FUEL CAPACITY', value: '24,000L' },
        ],
      },
      {
        title: 'CONSTRUCTION',
        specs: [
          { label: 'HULL', value: 'GRADE-A ALUMINIUM' },
          { label: 'SUPERSTRUCTURE', value: 'COMPOSITE' },
          { label: 'STABILISATION', value: 'ACTIVE FINS' },
          { label: 'PROPULSION', value: 'TWIN DIESEL' },
          { label: 'BUILT', value: '2021' },
        ],
      },
      {
        title: 'ONBOARD COMFORT',
        specs: [
          { label: 'MAIN SALON', value: 'LOUNGE & DINING' },
          { label: 'GUEST CABINS', value: '3 EN-SUITE' },
          { label: 'CREW QUARTERS', value: '4' },
          { label: 'DECK', value: 'SUN DECK WITH JACUZZI' },
          { label: 'TENDER', value: '6.5M RIB' },
        ],
      },
      {
        title: 'NAVIGATION & SAFETY',
        specs: [
          { label: 'RANGE', value: '4,100NM' },
          { label: 'NAVIGATION', value: 'AIS / RADAR / ECDIS' },
          { label: 'COMMUNICATIONS', value: 'SATELLITE & VSAT' },
          { label: 'SAFETY', value: 'EPIRB / LIFE RAFTS' },
          { label: 'CERTIFICATION', value: 'LYSABH NO. 204418' },
        ],
      },
    ],
  },
]
