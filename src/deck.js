import { taludMethod } from './taludMethods'
import northExcavation from './assets/method/normalisasi-sequence-excavation.webp'
import northHauling from './assets/method/normalisasi-sequence-hauling.webp'
import northGrading from './assets/method/normalisasi-sequence-grading.webp'
import northSurvey from './assets/method/normalisasi-sequence-survey.webp'
import northFinished from './assets/method/normalisasi-sequence-finished.webp'
import basinExcavation from './assets/method/basin-sequence-excavation.webp'
import basinHauling from './assets/method/basin-sequence-hauling.webp'
import basinSurvey from './assets/method/basin-sequence-survey.webp'
import basinFinished from './assets/method/basin-sequence-finished.webp'

export const slides = [
  { id: 'opening', label: 'Pembukaan' },
  { id: 'organization', label: 'Struktur Organisasi' },
  { id: 'project', label: 'Detail Proyek' },
  { id: 'timeline', label: 'Jadwal' },
  { id: 'access', label: 'Akses Masuk Pekerjaan' },
  { id: 'map', label: 'Layout Pekerjaan' },
  { id: 'k3', label: 'K3' },
  { id: 'thanks', label: 'Terima Kasih' },
]

export const project = {
  title: 'Pekerjaan Perkuatan Dinding Talud Saluran Induk',
  area: 'Area Sisi Udara dan Sisi Darat Bandara Soekarno-Hatta',
  get name() {
    return `${this.title} ${this.area}`
  },
  airport: 'Bandara Internasional Soekarno-Hatta',
  city: 'Tangerang, Banten',
  spk: 'PJJ.GCK.TAF.0246/TK.11/2026',
  duration: '12 bulan',
  contractPeriod: '27 Oktober 2026 – 26 Oktober 2027',
  owner: 'PT Angkasa Pura Indonesia (Persero)',
  contractor: 'PT Sugih Mukti Kancana',
}

export const workScope = [
  'Perluasan dan normalisasi saluran induk',
  'Pengerukan Stelling Basin Runway 3',
  'Pekerjaan box culvert dan U-ditch',
  'Perkuatan dinding talud',
]

const drainageMethod = {
  hauling: { title: 'Pengangkutan Material', description: 'Muat material ke dump truck dan angkut ke lokasi pembuangan resmi.' },
  inspection: { title: 'Pemeriksaan Elevasi', description: 'Periksa elevasi dasar saluran (invert) terhadap elevasi rencana menggunakan waterpass.' },
}

const illustratedStep = (step, src, caption) => ({ ...step, figures: [{ src, caption }] })

export const drainagePackage = {
  name: 'Normalisasi Saluran',
  items: {
    north: {
      code: 'B.1',
      description: 'Pekerjaan Perluasan dan Normalisasi Saluran',
      volume: 54421.46,
      weight: 0.3191,
      method: [
        illustratedStep(
          { title: 'Galian Mekanis', description: 'Gali dari darat per lapisan 50 cm menggunakan Excavator Long Arm.' },
          northExcavation,
          'Ilustrasi galian saluran menggunakan excavator dari tepi saluran',
        ),
        illustratedStep(drainageMethod.hauling, northHauling, 'Ilustrasi pemuatan material galian ke dump truck'),
        { title: 'Perapian Alur', description: 'Rapikan alur saluran dengan galian dan timbunan 2.384,20 m³.', figures: [{ src: northGrading, caption: 'Ilustrasi perapian alur saluran' }] },
        {
          ...drainageMethod.inspection,
          figureSequence: true,
          figures: [
            { src: northSurvey, caption: 'Pemeriksaan elevasi dasar saluran.' },
            { src: northFinished, caption: 'Alur dan tepi saluran selesai dirapikan. Air mengalir melalui saluran.' },
          ],
        },
      ],
    },
    basin: {
      code: 'B.2',
      description: 'Pekerjaan Pengerukan Stelling Basin Runway 3',
      volume: 35640,
      weight: 0.2313,
      method: [
        illustratedStep(
          { title: 'Pengerukan Sedimen', description: 'Keruk sedimen Stelling Basin dari darat secara bertahap per lapisan 50 cm menggunakan Excavator Long Arm.' },
          basinExcavation,
          'Ilustrasi pengerukan sedimen dari tepi Stelling Basin',
        ),
        illustratedStep(drainageMethod.hauling, basinHauling, 'Ilustrasi pemuatan sedimen Stelling Basin ke dump truck'),
        {
          ...drainageMethod.inspection,
          figureSequence: true,
          figures: [
            { src: basinSurvey, caption: 'Pemeriksaan elevasi dasar Stelling Basin.' },
            { src: basinFinished, caption: 'Stelling Basin setelah pengerukan, dengan air tetap berada di kolam.' },
          ],
        },
      ],
    },
  },
}

const culvertDetailScale = 7
const culvertView = { scale: culvertDetailScale * 1.69, detailScale: culvertDetailScale, workGroup: 'C' }

const culvertGroupLocations = [
  {
    id: 'culvert-a', name: 'Culvert A', region: 'Penggantian Box Culvert',
    x: 0.7972016087, y: 0.0710437986, ...culvertView,
    description: 'Penggantian box culvert. Panjang rencana 26,4 m.',
  },
  {
    id: 'culvert-b', name: 'Culvert B', region: 'Penggantian Box Culvert',
    x: 0.8030653995, y: 0.1020254581, ...culvertView,
    description: 'Penggantian box culvert. Panjang rencana 9,6 m.',
  },
  {
    id: 'culvert-c', name: 'Culvert C', region: 'Penggantian Box Culvert',
    x: 0.8397912474, y: 0.5341759159, ...culvertView,
    description: 'Penggantian box culvert. Panjang rencana 40,8 m.',
  },
  {
    id: 'culvert-d', name: 'Culvert D', region: 'Penggantian Box Culvert',
    x: 0.7274533599, y: 0.6586428929, ...culvertView,
    description: 'Penggantian box culvert. Panjang rencana 14,4 m.',
  },
  {
    id: 'u-ditch', name: 'Pemasangan Saluran U-Ditch', region: 'Saluran U-Ditch',
    x: 0.598607886423, y: 0.405983777720, scale: culvertDetailScale * 1.2, centerPin: true, workGroup: 'C',
    description: 'Pemasangan saluran U-Ditch. Panjang rencana 205 m.',
  },
]

const normalisasiCoordinates = [
  [-6.113556500107928, 106.64231521847141],
  [-6.108085661050428, 106.65564519707378],
  [-6.1079677479519265, 106.65676220354872],
  [-6.107340145539109, 106.6574813721011],
  [-6.099707026780501, 106.67617964724678],
  [-6.10055846572821, 106.67658995166482],
  [-6.100522989132398, 106.67786546322523],
  [-6.10569493330975, 106.67973351375866],
]

// Web Mercator extent of the overview raster and the SVG overlay dimensions.
const overviewBounds = { west: 11867436.607554901, east: 11877456.05661352, south: -686045.25104467373, north: -680223.40320299554 }
function mapPoint([latitude, longitude]) {
  const radians = Math.PI / 180
  const x = 6378137 * longitude * radians
  const y = 6378137 * Math.asinh(Math.tan(latitude * radians))
  const svgX = 1100 * (x - overviewBounds.west) / (overviewBounds.east - overviewBounds.west)
  const svgY = 639 * (overviewBounds.north - y) / (overviewBounds.north - overviewBounds.south)
  return [svgX, svgY]
}
const formatMapPoint = (point) => point.map((value) => value.toFixed(2)).join(' ')
const routePath = (points) => 'M ' + points.map(formatMapPoint).join(' L ')
const normalisasiPoints = normalisasiCoordinates.map(mapPoint)
const normalisasiPath = routePath(normalisasiPoints)
const segmentNormals = normalisasiPoints.slice(1).map(([x, y], index) => {
  const [prevX, prevY] = normalisasiPoints[index]
  const length = Math.hypot(x - prevX, y - prevY)
  return [(prevY - y) / length, (x - prevX) / length]
})
const normalisasiRails = [-1.35, 1.35].map((offset) => routePath(normalisasiPoints.map(([x, y], index) => {
  const before = segmentNormals[Math.max(0, index - 1)]
  const after = segmentNormals[Math.min(index, segmentNormals.length - 1)]
  const corner = 1 + before[0] * after[0] + before[1] * after[1]
  return [x + offset * (before[0] + after[0]) / corner, y + offset * (before[1] + after[1]) / corner]
})))

const taludNodes = [
  [-6.105233068664442, 106.6822933271457],
  [-6.10634618809806, 106.67768484260648],
  [-6.108628075703966, 106.67747960645289],
  [-6.1096298769466815, 106.67809531491362],
].map((coordinate) => formatMapPoint(mapPoint(coordinate)))
const taludMap = {
  x: .805,
  y: .162,
  scale: 5.4,
  centerPin: true,
  mapArea: {
    kind: 'talud',
    // Control points trace the channel centerline visible in the satellite imagery.
    path: [
      `M ${taludNodes[0]} C 903.24 80.81 877.73 87.26 ${taludNodes[1]}`,
      'C 859.38 93.17 852.21 98.45 850.60 105.5',
      `C 849.20 113.20 854.81 115.18 ${taludNodes[2]}`,
      `C 865.30 120.73 866.18 125.29 ${taludNodes[3]}`,
    ].join(' '),
  },
}
const taludRoute = {
  ...taludMap,
  id: 'talud-route',
  name: 'Perkuatan Talud',
  region: 'Saluran Induk',
  description: 'Perkuatan dinding talud saluran induk meliputi pengalihan aliran half-half, penulangan dan pengecoran balok serta kolom pembagi, dan pasangan batu kali.',
  showPin: false,
  workGroup: 'D',
  structureMethod: taludMethod,
}

export const additionalMapWork = [
  { code: 'C', name: 'Penggantian Box Culvert dan U-Ditch', tasks: culvertGroupLocations },
  { code: 'D', name: taludRoute.name, location: taludRoute },
]

export const locations = [
  ...culvertGroupLocations,
  taludRoute,
  {
    id: 'normalisasi-utara',
    name: 'Normalisasi Saluran Utara',
    region: 'Sisi utara',
    x: 0.60026363636364,
    y: 0.14676056338028,
    scale: 1.225,
    centerPin: true,
    showPin: false,
    mapArea: {
      kind: 'route',
      path: normalisasiPath,
      rails: normalisasiRails,
    },
    workItem: drainagePackage.items.north,
  },
  {
    id: 'runway-3',
    name: 'Stelling Basin Runway 3',
    region: 'Sisi udara',
    // 6°06′10.2″S 106°40′38.4″E projected onto the airport overview.
    x: 0.7814619596613367,
    y: 0.07371462766941715,
    centerPin: true,
    scale: 4.3,
    mapArea: {
      kind: 'basin',
      path: 'M 820.50 45.53 L 867.29 27.03 L 873.23 40.99 L 825.04 59.50 Z',
    },
    workItem: drainagePackage.items.basin,
  },
]
