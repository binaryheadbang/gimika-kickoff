<script setup>
import { computed, nextTick, onBeforeUnmount, reactive, ref, shallowRef, watch } from 'vue'
import { ArrowLeft, ArrowUpRight, ImageIcon, MapPin, X } from 'lucide-vue-next'
import { gsap } from 'gsap'
import MapCompass from './MapCompass.vue'
import { culvertMethods } from '../culvertMethods'
import { additionalMapWork, drainagePackage, locations, project } from '../deck'
import { detailImages, locationPhotos } from '../mapImages'
import { satelliteImage, workMapBounds, workSatelliteStyle } from '../satelliteMap'

const photoPinPosition = 0.67
const workAreas = locations.filter((point) => point.mapArea)
const mapPins = locations.filter((point) => point.showPin !== false)
const uDitch = locations.find((point) => point.id === 'u-ditch')
const overviewScale = 0.875
function uDitchCamera(scale) {
  return { x: 0.5 - uDitch.x * scale, y: 0.5 - uDitch.y * scale, scale }
}
const overviewCamera = uDitchCamera(overviewScale)
const subWork = locations.filter((point) => point.workItem)
const walkthrough = [
  { id: 'normalisasi-utara' },
  { id: 'runway-3' },
  { id: 'normalisasi-utara', method: true },
  { id: 'runway-3', method: true },
  { overview: true },
  { id: 'culvert-a' },
  { id: 'culvert-b' },
  { id: 'culvert-c' },
  { id: 'culvert-d' },
  { id: 'culvert-d', method: true },
  { overview: true },
  { id: 'u-ditch' },
  { id: 'u-ditch', method: true },
  { overview: true },
  { id: 'talud-route' },
  { id: 'talud-route', method: true },
]
const detailScale = 3.15
const volumeFormat = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const weightFormat = new Intl.NumberFormat('id-ID', { style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 })
const drainageTotals = Object.values(drainagePackage.items).reduce(
  (total, item) => ({ volume: total.volume + item.volume, weight: total.weight + item.weight }),
  { volume: 0, weight: 0 },
)

const selected = shallowRef(null)
const overviewCheckpoint = ref(null)
const activeWorkGroup = ref(null)
const showMethod = ref(false)
const methodTitle = ref(null)
const methodSequence = ref(null)
const mapFrame = ref(null)
const mapCanvas = ref(null)
const showLocationPhoto = ref(false)
const selectedPhoto = computed(() => locationPhotos[selected.value?.id])
const workMenu = ref(null)
const methodIndex = ref(0)
const methodFigureIndex = ref(0)
const structureMethod = computed(() => selected.value?.structureMethod ?? culvertMethods[selected.value?.id])
const quantitiesAlwaysVisible = computed(() => selected.value?.id === 'talud-route')
const showQuantityTable = computed(() => quantitiesAlwaysVisible.value || selected.value?.id.startsWith('culvert-'))
const methodSteps = computed(() => selected.value?.workItem?.method ?? structureMethod.value?.steps ?? [])
const quantityFormat = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 })
const currentStep = computed(() => methodSteps.value[methodIndex.value])
const visibleMethodFigures = computed(() => currentStep.value?.figureSequence
  ? [currentStep.value.figures[methodFigureIndex.value]]
  : currentStep.value?.figures)
const methodLocationLabel = computed(() =>
  selected.value?.id.startsWith('culvert-') ? 'Box Culvert A–D' : selected.value?.name,
)

function stepMethod(direction) {
  if (!showMethod.value) return false
  if (currentStep.value?.figureSequence) {
    const nextFigure = methodFigureIndex.value + direction
    if (nextFigure >= 0 && nextFigure < currentStep.value.figures.length) {
      methodFigureIndex.value = nextFigure
      return true
    }
  }
  const next = methodIndex.value + direction
  if (next < 0 || next >= methodSteps.value.length) return false
  methodIndex.value = next
  methodFigureIndex.value = direction < 0 && currentStep.value.figureSequence ? currentStep.value.figures.length - 1 : 0
  return true
}
async function openMethod(point = selected.value, { fromEnd = false, focusHeading = true } = {}) {
  timeline?.kill()
  overviewCheckpoint.value = null
  showLocationPhoto.value = false
  if (point !== selected.value) {
    selected.value = point
    activeWorkGroup.value = point.workGroup ?? null
    returnFocusTo = null
  }
  methodIndex.value = fromEnd ? methodSteps.value.length - 1 : structureMethod.value?.start ?? 0
  methodFigureIndex.value = fromEnd && currentStep.value?.figureSequence ? currentStep.value.figures.length - 1 : 0
  showMethod.value = true
  await nextTick()
  if (focusHeading) methodTitle.value?.focus()
}

function showScene(index, direction) {
  const scene = walkthrough[index]
  if (scene.overview) {
    reset()
    overviewCheckpoint.value = index
    return
  }
  const point = locations.find(({ id }) => id === scene.id)
  if (scene.method) openMethod(point, { fromEnd: direction < 0, focusHeading: false })
  else select(point)
}

function navigate(direction) {
  if (stepMethod(direction)) return true

  const viewingMethod = showMethod.value
  const id = viewingMethod && selected.value?.id.startsWith('culvert-') ? 'culvert-d' : selected.value?.id
  const current = overviewCheckpoint.value ?? walkthrough.findIndex(
    (scene) => !scene.overview && scene.id === id && Boolean(scene.method) === viewingMethod,
  )
  const next = current + direction
  if (next >= 0 && next < walkthrough.length) {
    showScene(next, direction)
    return true
  }
  return direction < 0 && reset()
}

function resumeAtEnd() {
  showScene(walkthrough.length - 1, -1)
}
const detailPoint = shallowRef(null)
const detailImage = ref(null)
const info = ref(null)
const locationButtons = ref([])
const mapAreaButtons = ref([])
const camera = reactive({ ...overviewCamera })
const cameraStyle = computed(() => ({
  transform: `translate3d(${camera.x * 100}%, ${camera.y * 100}%, 0) scale(${camera.scale})`,
}))
const detailStyle = computed(() => {
  const point = detailPoint.value
  if (!point) return null
  // Detail imagery is registered to the original export extent, independent of camera zoom.
  const { x, y, scale } = targetCamera({ ...point, scale: point.detailScale ?? point.scale })
  const size = `${100 / scale}%`
  return {
    left: `${-x / scale * 100}%`,
    top: `${-y / scale * 100}%`,
    width: size,
    height: size,
  }
})
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
let timeline
let returnFocusTo
let methodAnimation
let workMenuAnimation
const groupAnimations = new Map()

watch(workMenu, (menu) => {
  workMenuAnimation?.revert()
  for (const animation of groupAnimations.values()) animation.revert()
  groupAnimations.clear()
  if (!menu || reduceMotion.matches) return

  workMenuAnimation = gsap.from(menu.querySelectorAll('.work-menu-title, .map-work-group > summary, .map-group-button'), {
    opacity: 0,
    y: 9,
    duration: 0.32,
    stagger: 0.055,
    ease: 'power2.out',
    clearProps: 'opacity,transform',
  })
}, { flush: 'post', immediate: true })

function animateWorkGroup(event) {
  const group = event.currentTarget
  groupAnimations.get(group)?.revert()
  groupAnimations.delete(group)
  if (!group.open || reduceMotion.matches) return

  const items = group.querySelectorAll('.drainage-totals > div, .sub-work-list > *, .map-work-tasks li')
  const animation = gsap.from(items, {
    opacity: 0,
    x: -8,
    duration: 0.28,
    stagger: 0.045,
    ease: 'power2.out',
    clearProps: 'opacity,transform',
    onComplete: () => groupAnimations.delete(group),
  })
  groupAnimations.set(group, animation)
}


watch([showMethod, methodIndex, selected, methodFigureIndex], ([open, index, point, figureIndex], [wasOpen, previousIndex, previousPoint, previousFigure]) => {
  methodAnimation?.revert()
  if (reduceMotion.matches) return

  if (!open) return

  const sequence = methodSequence.value
  if (!sequence) return
  const switchingFigure = wasOpen && point === previousPoint && index === previousIndex && figureIndex !== previousFigure
  const direction = (switchingFigure ? figureIndex < previousFigure : index < previousIndex) ? -1 : 1
  methodAnimation = gsap.timeline({ defaults: { ease: 'power3.out' } })

  if (switchingFigure) {
    methodAnimation.from(sequence.querySelector('.sequence-visual'), {
      opacity: 0, x: direction * 24, duration: 0.35, clearProps: 'opacity,transform',
    })
    return
  }

  if (!wasOpen) {
    methodAnimation.from(sequence, {
      opacity: 0, y: 12, duration: 0.3, clearProps: 'opacity,transform',
    })
  }

  methodAnimation
    .from(sequence.querySelectorAll('.sequence-counter, .sequence-slide h2'), {
      opacity: 0, x: wasOpen ? direction * 14 : 0, duration: 0.28,
      stagger: 0.035, clearProps: 'opacity,transform',
    }, 0)
    .from(sequence.querySelector('.sequence-visual'), {
      opacity: 0.2, x: wasOpen ? direction * 28 : 0, scale: 0.98, duration: 0.38,
      clearProps: 'opacity,transform',
    }, 0.025)
    .from(sequence.querySelector('.sequence-description'), {
      opacity: 0, y: 6, duration: 0.26, clearProps: 'opacity,transform',
    }, 0.10)
}, { flush: 'post' })


function pinStyle(point) {
  return {
    left: `${(point.x * camera.scale + camera.x) * 100}%`,
    top: `${(point.y * camera.scale + camera.y) * 100}%`,
  }
}

function targetCamera(point, limitToOverview = false) {
  if (!point) return overviewCamera
  const scale = point.scale ?? detailScale
  const x = 0.5 - point.x * scale
  if (point.centerPin && !limitToOverview) return { x, y: 0.5 - point.y * scale, scale }

  return {
    scale,
    x: gsap.utils.clamp(1 - scale, 0, x),
    y: gsap.utils.clamp(1 - scale, 0, 0.48 - point.y * scale),
  }
}

function moveCamera(point, limitToOverview) {
  timeline?.kill()
  const target = { ...targetCamera(point, limitToOverview) }
  if (locationPhotos[point?.id] && mapFrame.value && mapCanvas.value?.offsetWidth) {
    const visibleFraction = mapFrame.value.clientWidth / mapCanvas.value.offsetWidth
    target.x += (photoPinPosition - 0.5) * visibleFraction
  }
  if (reduceMotion.matches) {
    Object.assign(camera, target)
    return null
  }

  timeline = gsap.timeline()
  if (!point && camera.scale > overviewScale) {
    const startScale = camera.scale
    const startX = (0.5 - camera.x) / startScale
    const startY = (0.5 - camera.y) / startScale
    const flight = { progress: 0 }

    timeline.to(flight, {
      progress: 1,
      duration: 0.85,
      ease: 'power2.inOut',
      onUpdate: () => {
        const scale = startScale * (overviewScale / startScale) ** flight.progress
        const centerX = gsap.utils.interpolate(startX, uDitch.x, flight.progress)
        const centerY = gsap.utils.interpolate(startY, uDitch.y, flight.progress)
        Object.assign(camera, { x: 0.5 - centerX * scale, y: 0.5 - centerY * scale, scale })
      },
    })
  } else {
    timeline.to(camera, { ...target, duration: 0.85, ease: 'power3.inOut' })
  }
  return timeline
}

async function select(point, event) {
  overviewCheckpoint.value = null
  if (!showMethod.value && selected.value === point) {
    if (selectedPhoto.value) showLocationPhoto.value = true
    return
  }
  returnFocusTo = event?.currentTarget
  showLocationPhoto.value = false
  showMethod.value = false
  selected.value = point
  activeWorkGroup.value = point.workGroup ?? null
  const hasDetailImage = Boolean(detailImages[point.id])
  detailPoint.value = hasDetailImage ? point : null
  await nextTick()
  // Centered detail views can extend beyond the overview image.
  const hasDetail = !point.centerPin || !hasDetailImage || await detailImage.value?.decode().then(() => true, () => false)
  if (selected.value !== point || !info.value) return
  const sequence = moveCamera(point, !hasDetail)
  if (event && !returnFocusTo?.isConnected) info.value.querySelector('h2')?.focus()
  sequence?.fromTo(info.value.children,
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out', clearProps: 'opacity,transform' },
    0.36,
  )
  if (selectedPhoto.value) {
    if (sequence) sequence.call(() => { showLocationPhoto.value = true })
    else showLocationPhoto.value = true
  }
}

function dismissLocationPhoto() {
  showLocationPhoto.value = false
  mapCanvas.value?.querySelector('.map-pin.is-selected')?.focus({ preventScroll: true })
}

function reset({ restoreFocus = false } = {}) {
  const wasAtCheckpoint = overviewCheckpoint.value !== null
  overviewCheckpoint.value = null
  if (!selected.value) return wasAtCheckpoint
  const previous = selected.value
  showLocationPhoto.value = false
  showMethod.value = false
  selected.value = null
  const sequence = moveCamera(null)
  if (sequence) {
    sequence.eventCallback('onComplete', () => {
      if (selected.value) return
      Object.assign(camera, overviewCamera)
      detailPoint.value = null
    })
  } else {
    detailPoint.value = null
  }
  if (restoreFocus) {
    nextTick(() => {
      if (selected.value) return
      const mapAreaId = returnFocusTo?.dataset.mapArea
      if (mapAreaId) {
        mapAreaButtons.value.find((button) => button.dataset.mapArea === mapAreaId)?.focus({ preventScroll: true })
        return
      }
      const target = returnFocusTo?.isConnected ? returnFocusTo : locationButtons.value.find(
        (button) => button.dataset.location === previous.id,
      )
      target?.focus({ preventScroll: true })
    })
  }
  return true
}

onBeforeUnmount(() => {
  timeline?.kill()
  methodAnimation?.revert()
  workMenuAnimation?.revert()
  for (const animation of groupAnimations.values()) animation.revert()
  groupAnimations.clear()
})

function flightView() {
  const frame = mapFrame.value
  const canvas = mapCanvas.value
  if (!frame?.clientWidth || !frame.clientHeight || !canvas?.clientWidth || !canvas.clientHeight) return null
  const width = frame.clientWidth
  const height = frame.clientHeight
  const unitsX = workMapBounds.width / (canvas.clientWidth * camera.scale)
  const unitsY = workMapBounds.height / (canvas.clientHeight * camera.scale)
  const left = (width - canvas.clientWidth) / 2 + camera.x * canvas.clientWidth
  const top = (height - canvas.clientHeight) / 2 + camera.y * canvas.clientHeight
  return {
    width,
    height,
    view: { x: workMapBounds.x - left * unitsX, y: workMapBounds.y - top * unitsY, width: width * unitsX, height: height * unitsY },
  }
}

defineExpose({ reset, navigate, resumeAtEnd, flightView })
</script>

<template>
  <section class="map-slide slide" :class="{ 'map-slide-expanded': !showMethod }" aria-labelledby="map-title">
    <div v-if="showMethod" class="section-heading map-heading" data-enter>
      <div>
        <p class="eyebrow"><span class="eyebrow-line"></span> BANDARA SOEKARNO-HATTA</p>
        <h1 id="map-title">Metode <em>Pelaksanaan</em></h1>
      </div>
    </div>

    <div class="map-panel">
      <div v-show="!showMethod" class="map-area">
        <div ref="mapFrame" class="map-frame" :style="{ '--photo-pin-right': `${(1 - photoPinPosition) * 100}%` }">
          <div ref="mapCanvas" class="map-canvas" role="group" aria-label="Citra satelit Bandara Soekarno-Hatta">
            <div class="map-land" :style="cameraStyle">
              <img class="map-base" :src="satelliteImage" :style="workSatelliteStyle"
                alt="Tampak atas landasan pacu dan terminal Bandara Soekarno-Hatta" />
              <img v-if="detailPoint" :key="detailPoint.id" ref="detailImage" class="map-detail" :src="detailImages[detailPoint.id]"
                :style="detailStyle" alt="" />
              <svg v-if="!selected || selected.mapArea" class="work-area-overlay" viewBox="0 0 1100 639"
                preserveAspectRatio="none" :role="selected ? 'img' : 'group'"
                :aria-label="selected ? 'Lokasi ' + selected.name : 'Lapisan pekerjaan pada peta'">
                <template v-for="point in workAreas" :key="point.id">
                  <g v-if="!selected" ref="mapAreaButtons" class="work-area-trigger" role="button" tabindex="0"
                    :data-map-area="point.id" :aria-label="'Buka detail ' + point.name + ' dari peta'"
                    @click="select(point, $event)" @keydown.enter.prevent="select(point, $event)"
                    @keydown.space.prevent="select(point, $event)">
                    <path v-for="rail in point.mapArea.rails" :key="rail" class="work-area-rail" :d="rail" aria-hidden="true" />
                    <path v-if="point.mapArea.kind === 'talud'" class="work-area-talud-line" :d="point.mapArea.path" aria-hidden="true" />
                    <path class="work-area-preview" :class="'work-area-' + point.mapArea.kind" :d="point.mapArea.path" />
                  </g>
                  <g v-else-if="selected.mapArea === point.mapArea" class="work-area-reveal" :class="'work-area-' + point.mapArea.kind">
                    <template v-if="point.mapArea.rails">
                      <path v-for="rail in point.mapArea.rails" :key="rail" class="work-area-rail" :d="rail" />
                    </template>
                    <template v-else>
                      <path class="work-area-outline" :d="point.mapArea.detail ?? point.mapArea.path" />
                      <path class="work-area-feature" :d="point.mapArea.detail ?? point.mapArea.path" />
                    </template>
                  </g>
                </template>
              </svg>
            </div>
            <button v-for="point in mapPins" v-show="!selected || selected === point" :key="point.id"
              type="button" class="map-pin" :data-pin="point.id" :class="{ 'pin-culvert': point.workGroup, 'pin-overview-focus': !selected && point === uDitch, 'is-selected': selected === point, 'pin-with-photo': selected === point && selectedPhoto, 'pin-near-top': !selected && point.y < 0.12 }" :style="pinStyle(point)"
              :aria-label="'Perbesar ' + point.name" :aria-pressed="selected === point" @click="select(point, $event)">
              <span class="pin-dot" aria-hidden="true"></span>
              <span class="pin-label" aria-hidden="true">{{ point.name }}</span>
            </button>
          </div>
          <Transition name="location-photo">
            <figure v-if="showLocationPhoto && selectedPhoto" class="location-photo" @keydown.esc.stop="dismissLocationPhoto">
              <img :src="selectedPhoto" :alt="'Foto lokasi ' + selected.name" />
              <figcaption>Foto lokasi · {{ selected.name }}</figcaption>
              <button type="button" aria-label="Tutup foto lokasi" @click="dismissLocationPhoto">
                <X :size="18" aria-hidden="true" />
              </button>
            </figure>
          </Transition>
          <MapCompass />
        </div>
        <div class="map-area-footer">
          <div class="map-country"><MapPin :size="15" aria-hidden="true" /> CGK · {{ project.city }}</div>
          <a class="map-credit" href="https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9"
            target="_blank" rel="noopener noreferrer">© 2026 Esri and its licensors · Vantor imagery</a>
        </div>
      </div>

      <section v-if="showMethod && currentStep" id="work-sequence" ref="methodSequence" class="work-sequence" aria-labelledby="method-sequence-title">
        <div v-if="visibleMethodFigures" :key="`${currentStep.title}-${methodFigureIndex}`" class="sequence-visual sequence-figures">
          <figure v-for="figure in visibleMethodFigures" :key="figure.src">
            <div class="sequence-picture"><img :src="figure.src" :alt="figure.caption" /></div>
            <figcaption>{{ figure.caption }}</figcaption>
          </figure>
        </div>
        <div v-else class="sequence-visual sequence-placeholder" aria-hidden="true"><ImageIcon :size="40" /></div>

        <div class="sequence-details">
          <header class="sequence-header">
            <p class="map-kicker">{{ selected.workItem?.code ?? ('Kelompok ' + selected.workGroup) }} · {{ methodLocationLabel }}</p>
            <button type="button" class="text-button" @click="reset({ restoreFocus: true })"><ArrowLeft :size="16" aria-hidden="true" /> Kembali ke peta</button>
          </header>
          <div class="sequence-slide" aria-live="polite">
            <p class="sequence-counter">Langkah {{ methodIndex + 1 }} dari {{ methodSteps.length }}</p>
            <h2 id="method-sequence-title" ref="methodTitle" tabindex="-1">{{ currentStep.title }}</h2>
            <p class="sequence-description">{{ currentStep.description }}</p>
            <p v-if="currentStep.figureSequence" class="sequence-counter sequence-figure-count">
              Gambar {{ methodFigureIndex + 1 }} dari {{ currentStep.figures.length }}
            </p>
          </div>
        </div>
      </section>

      <div v-show="!showMethod" class="map-info">
        <header v-if="!showMethod" class="section-heading map-heading map-sidebar-heading">
          <div>
            <p class="eyebrow">BANDARA SOEKARNO-HATTA</p>
            <h1 id="map-title">Layout <em>Pekerjaan</em></h1>
          </div>
        </header>
        <div v-if="selected" :key="selected.id" ref="info" class="location-details" aria-live="polite">
          <div class="location-top">
            <p class="map-kicker">{{ selected.region }}</p>
            <button class="map-back" type="button" aria-label="Kembali ke peta bandara"
              @click="reset({ restoreFocus: true })"><ArrowLeft :size="18" /></button>
          </div>
          <div>
            <h2 tabindex="-1">{{ selected.name }}</h2>
            <p v-if="selected.workItem || selected.description" class="location-description">{{ selected.workItem?.description ?? selected.description }}</p>
          </div>
          <div v-if="selected.workItem" class="location-facts">
            <dl class="location-metrics">
              <div>
                <dt>Volume kontrak (m³)</dt><dd>{{ volumeFormat.format(selected.workItem.volume) }}</dd>
              </div>
              <div>
                <dt>Bobot kontrak</dt><dd>{{ weightFormat.format(selected.workItem.weight) }}</dd>
              </div>
            </dl>
          </div>
          <component v-if="structureMethod?.quantities.length" :is="quantitiesAlwaysVisible ? 'div' : 'details'"
            class="work-method work-quantities">
            <summary v-if="!quantitiesAlwaysVisible" id="work-quantity-heading">Rincian Volume Pekerjaan</summary>
            <table v-if="showQuantityTable" class="work-quantity-table"
              :aria-labelledby="quantitiesAlwaysVisible ? undefined : 'work-quantity-heading'">
              <caption v-if="quantitiesAlwaysVisible">Rincian Volume Pekerjaan</caption>
              <thead><tr><th scope="col">Uraian</th><th scope="col">Volume</th></tr></thead>
              <tbody>
                <tr v-for="quantity in structureMethod.quantities" :key="quantity.label">
                  <th scope="row">{{ quantity.label }}</th>
                  <td>{{ quantityFormat.format(quantity.value) }} {{ quantity.unit }}</td>
                </tr>
              </tbody>
            </table>
            <dl v-else>
              <div v-for="quantity in structureMethod.quantities" :key="quantity.label">
                <dt>{{ quantity.label }}</dt>
                <dd>{{ quantityFormat.format(quantity.value) }} {{ quantity.unit }}</dd>
              </div>
            </dl>
          </component>
          <div v-if="methodSteps.length" class="work-method">
            <button type="button" @click="openMethod()">
              Metode Pelaksanaan <ArrowUpRight :size="16" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div v-else ref="workMenu" class="map-overview">
          <h2 class="work-menu-title">Pekerjaan Utama</h2>
          <details class="map-work-group" open @toggle="animateWorkGroup">
            <summary><span class="map-work-code">1.</span> <span>Normalisasi dan Stelling Basin</span></summary>
            <dl class="location-metrics drainage-totals">
              <div>
                <dt>Total volume (m³)</dt><dd>{{ volumeFormat.format(drainageTotals.volume) }}</dd>
              </div>
              <div>
                <dt>Total bobot kontrak</dt><dd>{{ weightFormat.format(drainageTotals.weight) }}</dd>
              </div>
            </dl>
            <nav aria-labelledby="map-sub-work" class="overview-list sub-work-list">
              <h3 id="map-sub-work" class="facts-heading">Subpekerjaan</h3>
              <button v-for="point in subWork" :key="point.id" ref="locationButtons" :data-location="point.id"
                type="button" class="work-item-button" @click="select(point, $event)">
                <span class="work-item-code" aria-hidden="true">{{ point.workItem.code }}</span>
                <span class="work-item-name">{{ point.name }}</span>
                <ArrowUpRight :size="16" aria-hidden="true" />
              </button>
            </nav>
          </details>
          <template v-for="(group, index) in additionalMapWork" :key="group.code">
            <button v-if="group.location" ref="locationButtons" :data-location="group.location.id"
              type="button" class="map-work-group map-group-button" @click="select(group.location, $event)">
              <span class="map-work-code">{{ index + 2 }}.</span>
              <span>{{ group.name }}</span>
              <ArrowUpRight :size="14" aria-hidden="true" />
            </button>
            <details v-else class="map-work-group" :open="activeWorkGroup === group.code" @toggle="animateWorkGroup">
              <summary><span class="map-work-code">{{ index + 2 }}.</span> <span>{{ group.name }}</span></summary>
              <ul class="map-work-tasks">
                <li v-for="task in group.tasks" :key="task.id ?? task.name ?? task">
                  <button v-if="task.id" ref="locationButtons" :data-location="task.id" type="button"
                    class="map-task-button" @click="select(task, $event)">{{ task.name }} <ArrowUpRight :size="14" aria-hidden="true" /></button>
                  <template v-else>{{ task.name ?? task }}</template>
                </li>
              </ul>
            </details>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>
