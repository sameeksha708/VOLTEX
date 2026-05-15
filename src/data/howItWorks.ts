export type ComponentCard = {
  id: string
  title: string
  plain: string
  tech: string
  role: string
  image?: string
}

export const PROTOTYPE = {
  heroImage: '/how-it-works/prototype-design.png',
  figureTitle: 'Figure 5.1: Compact passive energy harvesting module in a smartphone case',
  tagline:
    'A 35×35 mm board in the case harvests movement and heat, stores energy, and can feed low-power loads through USB‑C.',
  disclaimer:
    'Research prototype design — not a commercial product. The live lab simulates physics; values are illustrative.',
}

export const KEY_FEATURES = [
  'Compact square module (35 mm × 35 mm)',
  'Dual-source harvesting: kinetic (piezo) + thermal (TEG)',
  'Rectifier, boost, and energy management on-board',
  '5.5 V · 1 F supercapacitor for storage',
  'USB‑C interface toward the phone (low-power / supplemental, not fast charging)',
]

export const HARVEST_FLOW = [
  {
    step: 1,
    plain: 'Movement and heat reach the module inside the case',
    tech: 'Kinetic + thermal input',
  },
  {
    step: 2,
    plain: 'Piezo pads and TEG convert input into electricity',
    tech: 'Dual transduction',
  },
  {
    step: 3,
    plain: 'Rectifier and boost make a usable DC voltage',
    tech: 'AC → DC · step-up',
  },
  {
    step: 4,
    plain: 'EMS charges the supercapacitor',
    tech: 'Energy management · 5.5 V · 1 F',
  },
  {
    step: 5,
    plain: 'Stored energy can support low-power functions via USB‑C',
    tech: 'Supplemental · not mains-level charging',
  },
]

export const COMPONENTS: ComponentCard[] = [
  {
    id: 'case',
    title: 'Smartphone case integration',
    plain: 'The module sits inside the case; USB‑C aligns with the phone port when the case is fitted.',
    tech: 'Mechanical integration · 35 mm module pocket',
    role: 'Product form',
    image: '/how-it-works/case.jpg',
  },
  {
    id: 'piezo',
    title: 'Piezoelectric sensors',
    plain: 'Four pads flex when you walk, tap, or shake — harvesting kinetic energy.',
    tech: 'Kinetic energy harvesting · PZT pads',
    role: 'Kinetic input',
    image: '/how-it-works/piezo-pads.jpg',
  },
  {
    id: 'teg',
    title: 'Thermoelectric generator (TEG)',
    plain: 'Uses temperature difference between your hand, air, and phone to harvest heat energy.',
    tech: 'Thermal energy harvesting',
    role: 'Thermal input',
    image: '/how-it-works/teg.jpg',
  },
  {
    id: 'conversion',
    title: 'Energy conversion circuit',
    plain: 'Cleans and boosts the small AC bursts from the harvesters into stable DC.',
    tech: 'Rectifier + boost converter',
    role: 'Conditioning',
    image: '/how-it-works/conversion.jpg',
  },
  {
    id: 'ems',
    title: 'Energy management system (EMS)',
    plain: 'Decides when to charge the capacitor and how to deliver power safely.',
    tech: 'PMIC · MPPT-style management',
    role: 'Control',
    image: '/how-it-works/ems.jpg',
  },
  {
    id: 'storage',
    title: 'Supercapacitor',
    plain: 'Stores bursts until there is enough for a short low-power task.',
    tech: '5.5 V · 1.0 F',
    role: 'Storage',
    image: '/how-it-works/supercap.jpg',
  },
  {
    id: 'usbc',
    title: 'USB‑C output',
    plain: 'Connects toward the phone for supplemental or sensor-level power — not a wall-charger replacement.',
    tech: 'USB‑C · low-power delivery',
    role: 'Output',
    image: '/how-it-works/usbc.jpg',
  },
]
