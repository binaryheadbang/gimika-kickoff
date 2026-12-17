import satelliteImage from './assets/cgk-access-pos12.webp'
import direksiKeetImage from './assets/cgk-direksi-keet-hd.webp'

export { direksiKeetImage, satelliteImage }

// The shared satellite export is north-up in WGS84. The access routes are drawn
// at 18,000 units per degree, using the original access-map origin.
const worldX = (longitude) => (longitude - 106.627) * 18000
const worldY = (latitude) => (-6.075888889 - latitude) * 18000

export const satelliteBounds = { x: worldX(106.604), y: worldY(-6.074), width: 2016, height: 1458 }
export const direksiKeetBounds = {
  x: worldX(106.63628270552556) - 160,
  y: worldY(-6.134717651453704) - 70,
  width: 320,
  height: 140,
}

export const overviewBounds = {
  west: 11867436.607554901, east: 11877456.05661352,
  south: -686045.25104467373, north: -680223.40320299554,
}
const degrees = 180 / Math.PI
const longitude = (meters) => meters / 6378137 * degrees
const latitude = (meters) => Math.atan(Math.sinh(meters / 6378137)) * degrees
const west = worldX(longitude(overviewBounds.west))
const north = worldY(latitude(overviewBounds.north))

export const workMapBounds = {
  x: west,
  y: north,
  width: worldX(longitude(overviewBounds.east)) - west,
  height: worldY(latitude(overviewBounds.south)) - north,
}

export const workSatelliteStyle = {
  left: `${(satelliteBounds.x - workMapBounds.x) / workMapBounds.width * 100}%`,
  top: `${(satelliteBounds.y - workMapBounds.y) / workMapBounds.height * 100}%`,
  width: `${satelliteBounds.width / workMapBounds.width * 100}%`,
  height: `${satelliteBounds.height / workMapBounds.height * 100}%`,
}
