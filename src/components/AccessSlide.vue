<script setup>
import { computed, reactive, ref, shallowRef, watch } from 'vue'
import { gsap } from 'gsap'
import MapCompass from './MapCompass.vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { accessDestinations } from '../accessRoute'
import { satelliteBounds, satelliteImage } from '../satelliteMap'

const destination = shallowRef(accessDestinations[0])
const accessStops = computed(() => [...destination.value.approach, destination.value])
const mapFrame = ref(null)
const mapAspect = ref(1440 / 1300)
function routeView(aspect) {
  const points = destination.value.route.trim().split(/\s+/).map((point) => point.split(',').map(Number))
  points.push([destination.value.x, destination.value.y])
  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)
  const left = Math.min(...xs)
  const right = Math.max(...xs)
  const top = Math.min(...ys)
  const bottom = Math.max(...ys)
  const width = Math.max(960, right - left + 180, (bottom - top + 170) * aspect)
  const height = width / aspect
  const x = Math.min(Math.max(0, (left + right - width) / 2), Math.max(0, 1440 - width))
  const y = Math.min(Math.max(0, (top + bottom - height) / 2), Math.max(0, 1300 - height))
  return { x, y, width, height }
}
const targetView = computed(() => routeView(mapAspect.value))
const camera = reactive({ ...targetView.value })
const mapView = computed(() => [camera.x, camera.y, camera.width, camera.height].join(' '))

watch([targetView, mapAspect], ([target, aspect], [, previousAspect], onCleanup) => {
  if (aspect !== previousAspect || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    Object.assign(camera, target)
    return
  }

  const flight = gsap.to(camera, { ...target, duration: 0.85, ease: 'power3.inOut' })
  onCleanup(() => flight.kill())
})

watch(mapFrame, (element, _, onCleanup) => {
  if (!element) return
  const observer = new ResizeObserver(([{ contentRect }]) => {
    if (contentRect.width && contentRect.height) mapAspect.value = contentRect.width / contentRect.height
  })
  observer.observe(element)
  onCleanup(() => observer.disconnect())
}, { flush: 'post' })

const directions = computed(() => new URLSearchParams({
  api: '1',
  origin: '-6.105661,106.696485',
  destination: destination.value.coordinates,
  waypoints: destination.value.waypoints,
  travelmode: 'driving',
}))

function navigate(direction) {
  const next = accessDestinations[accessDestinations.indexOf(destination.value) + direction]
  if (!next) return false
  destination.value = next
  return true
}

function resumeAtEnd() {
  destination.value = accessDestinations.at(-1)
}

function flightView(atDestination = false) {
  const frame = mapFrame.value
  if (!frame?.clientWidth || !frame.clientHeight) return null
  return {
    width: frame.clientWidth,
    height: frame.clientHeight,
    view: atDestination ? routeView(frame.clientWidth / frame.clientHeight) : { ...camera },
  }
}

defineExpose({ navigate, resumeAtEnd, flightView })
</script>

<template>
  <section class="access-slide map-slide map-slide-expanded slide" aria-labelledby="access-title">
    <div class="map-panel">
      <figure ref="mapFrame" class="map-area access-map">
        <svg :viewBox="mapView" role="img" :aria-label="`Rute ${accessStops.map(({ name }) => name).join(', ')}.`">
          <image :href="satelliteImage" v-bind="satelliteBounds" />
          <g :key="destination.id">
            <polyline class="access-route-outline" :points="destination.route" pathLength="1" />
            <polyline class="access-route-line" :points="destination.route" pathLength="1" />
          </g>
          <g v-for="stop in accessStops" :key="stop.name" :transform="`translate(${stop.x} ${stop.y})`">
            <circle class="access-marker-halo" r="10" />
            <circle class="access-marker" r="6.5" />
            <text class="access-marker-label" text-anchor="middle" y="-16">{{ stop.name }}</text>
          </g>
        </svg>
        <MapCompass />
        <figcaption class="map-area-footer">
          <a class="map-credit" href="https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9" target="_blank" rel="noopener noreferrer">Esri World Imagery</a>
          <a class="map-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">Rute OSRM · © OpenStreetMap</a>
        </figcaption>
      </figure>

      <aside class="map-info access-sidebar" aria-labelledby="access-title">
        <header class="section-heading map-sidebar-heading" data-enter>
          <h1 id="access-title">Akses Masuk <em>Pekerjaan</em></h1>
        </header>
        <h2 class="work-menu-title" data-enter>{{ destination.work }}</h2>
        <div class="access-destination-picker" role="group" aria-label="Pilih akses masuk" data-enter>
          <button v-for="entry in accessDestinations" :key="entry.id" type="button"
            :aria-pressed="destination === entry" @click="destination = entry">{{ entry.name }}</button>
        </div>
        <ol class="access-stops map-work-group" data-enter>
          <li v-for="(stop, index) in accessStops" :key="stop.name">
            <span aria-hidden="true">{{ index + 1 }}</span>
            <strong>{{ stop.name }}</strong>
          </li>
        </ol>
        <a class="access-directions" data-enter :href="'https://www.google.com/maps/dir/?' + directions"
          target="_blank" rel="noopener noreferrer">Petunjuk arah ke {{ destination.name }} <ArrowUpRight :size="16" aria-hidden="true" /></a>
        <p data-enter>Koordinasikan akses kendaraan proyek dengan petugas bandara di titik masuk.</p>
      </aside>
    </div>
  </section>
</template>
