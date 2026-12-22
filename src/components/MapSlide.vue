<script setup>
import { computed, nextTick, onBeforeUnmount, reactive, ref, shallowRef, watch } from 'vue'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ImageIcon, MapPin, X } from 'lucide-vue-next'
import { gsap } from 'gsap'
import MapCompass from './MapCompass.vue'
import { culvertMethods } from '../culvertMethods'
import { additionalMapWork, locations, surveyMethod } from '../deck'
import { detailImages, locationPhotos } from '../mapImages'
import { satelliteImage, workSatelliteStyle } from '../satelliteMap'

const photoPinPosition = (point) => point?.id === 'talud-route' ? 0.75 : 0.67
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
  { id: surveyMethod.id, method: true },
  { id: 'normalisasi-utara' },
  { id: 'normalisasi-utara', method: true },
  { id: 'runway-3' },
  { id: 'runway-3', method: true },
  { id: 'culvert-a' },
  { id: 'culvert-b' },
  { id: 'culvert-c' },
  { id: 'culvert-d' },
  { id: 'culvert-d', method: true },
  { id: 'u-ditch' },
  { id: 'u-ditch', method: true },
  { id: 'talud-route' },
  { id: 'talud-route', method: true },
]
const detailScale = 3.15
const selected = shallowRef(null)
const activeWorkGroup = ref(null)
const showMethod = ref(false)
const methodTitle = ref(null)
const methodSequence = ref(null)
const mapFrame = ref(null)
const mapCanvas = ref(null)
const mapInfo = ref(null)
const mapInfoContent = ref(null)
const showLocationPhoto = ref(false)
const selectedPhoto = computed(() => locationPhotos[selected.value?.id])
const workMenu = ref(null)
const methodIndex = ref(0)
const structureMethod = computed(() => selected.value?.structureMethod ?? culvertMethods[selected.value?.id])
const methodSteps = computed(() => selected.value?.workItem?.method ?? structureMethod.value?.steps ?? [])

const phasePlans = {
  'normalisasi-utara': [['Normalisasi Saluran', 3]],
  'runway-3': [['Pengerukan Stelling Basin', 3]],
  'u-ditch': [['Pemasangan U-Ditch', 3]],
  'talud-route': [['Perkuatan Talud', 4]],
  culvert: [['Box Culvert A–D', 4]],
}
const methodPhases = computed(() => {
  const id = selected.value?.id
  const plan = phasePlans[id?.startsWith('culvert-') ? 'culvert' : id]
  const steps = methodSteps.value
  if (!plan) return steps.map((step, index) => ({ title: step.title, firstStep: index + 1, steps: [step] }))

  let offset = 0
  return plan.map(([title, count]) => {
    const phase = { title, firstStep: offset + 1, steps: steps.slice(offset, offset + count) }
    offset += count
    return phase
  })
})
const currentPhase = computed(() => methodPhases.value[methodIndex.value])
const usesPictureSequence = computed(() => selected.value?.id !== surveyMethod.id)
const methodLocationLabel = computed(() =>
  selected.value?.id.startsWith('culvert-') ? 'Box Culvert A–D' : selected.value?.name,
)

function stepMethod(direction) {
  if (!showMethod.value) return false
  const next = methodIndex.value + direction
  if (next < 0 || next >= methodPhases.value.length) return false
  methodIndex.value = next
  return true
}
async function openMethod(point = selected.value, { fromEnd = false, focusHeading = true } = {}) {
  timeline?.kill()
  showLocationPhoto.value = false
  if (point !== selected.value) {
    selected.value = point
    activeWorkGroup.value = point.workGroup ?? null
    returnFocusTo = null
  }
  methodIndex.value = fromEnd ? methodPhases.value.length - 1 : 0
  showMethod.value = true
  await nextTick()
  if (focusHeading) methodTitle.value?.focus()
}

function showScene(index, direction) {
  const scene = walkthrough[index]
  const point = scene.id === surveyMethod.id ? surveyMethod : locations.find(({ id }) => id === scene.id)
  if (scene.method) openMethod(point, { fromEnd: direction < 0, focusHeading: false })
  else select(point)
}

function navigate(direction) {
  if (stepMethod(direction)) return true

  const viewingMethod = showMethod.value
  const id = viewingMethod && selected.value?.id.startsWith('culvert-') ? 'culvert-d' : selected.value?.id
  const current = walkthrough.findIndex(
    (scene) => Boolean(id) && scene.id === id && Boolean(scene.method) === viewingMethod,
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
let labelFrame

function layoutMapLabels() {
  const frame = mapFrame.value
  if (!frame?.clientWidth || !frame.clientHeight) return

  const bounds = frame.getBoundingClientRect()
  const shell = frame.closest('.deck-shell')
  const obstacles = [
    ...frame.querySelectorAll('.map-compass, .location-photo'),
    ...(shell?.querySelectorAll('.masthead, .deck-controls, .slide-count, .map-area-footer') ?? []),
  ].map((element) => element.getBoundingClientRect()).filter(({ width, height }) => width && height)
  const priorityLabel = '.work-area-label, .is-selected .pin-label'
  const labels = [...frame.querySelectorAll('.pin-label, .work-area-label')]
    .map((element) => ({
      element,
      box: (element.querySelector('rect') ?? element).getBoundingClientRect(),
      priority: Number(element.matches(priorityLabel)),
    }))
  labels.sort((a, b) => b.priority - a.priority)

  for (const { element, box } of labels) {
    const padding = 5
    const fits = box.width && box.height
      && box.left >= bounds.left + padding && box.right <= bounds.right - padding
      && box.top >= bounds.top + padding && box.bottom <= bounds.bottom - padding
    const overlaps = obstacles.some((obstacle) => box.left < obstacle.right + padding
      && box.right > obstacle.left - padding && box.top < obstacle.bottom + padding
      && box.bottom > obstacle.top - padding)
    const visible = fits && !overlaps
    element.classList.toggle('map-label-obscured', !visible)
    if (visible) obstacles.push(box)
  }
}

function scheduleMapLabels() {
  if (labelFrame) return
  labelFrame = requestAnimationFrame(() => {
    labelFrame = undefined
    layoutMapLabels()
  })
}

watch([camera, selected, showLocationPhoto, showMethod], scheduleMapLabels, { flush: 'post' })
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

  const items = group.querySelectorAll('.sub-work-list > *, .map-work-tasks li')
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


watch([showMethod, methodIndex, selected], ([open, index], [wasOpen, previousIndex]) => {
  methodAnimation?.revert()
  if (!open || reduceMotion.matches) return

  const sequence = methodSequence.value
  if (!sequence) return
  const direction = index < previousIndex ? -1 : 1
  methodAnimation = gsap.timeline({ defaults: { ease: 'power3.out' } })

  if (!wasOpen) {
    methodAnimation.from(sequence, {
      opacity: 0, y: 12, duration: 0.3, clearProps: 'opacity,transform',
    })
  }

  methodAnimation
    .from(sequence.querySelectorAll('.sequence-counter, #method-sequence-title'), {
      opacity: 0, x: wasOpen ? direction * 14 : 0, duration: 0.28,
      stagger: 0.035, clearProps: 'opacity,transform',
    }, 0)
    .from(sequence.querySelector('.sequence-visual'), {
      opacity: 0.2, x: wasOpen ? direction * 28 : 0, scale: 0.98, duration: 0.38,
      clearProps: 'opacity,transform',
    }, 0.025)
    .from(sequence.querySelectorAll('.method-phase-copy'), {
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
    target.x += (photoPinPosition(point) - 0.5) * visibleFraction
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

watch(mapFrame, (frame, _, onCleanup) => {
  if (!frame) return
  const observer = new ResizeObserver(scheduleMapLabels)
  observer.observe(frame)
  onCleanup(() => observer.disconnect())
})

watch([mapInfo, mapInfoContent], ([sidebar, content], _, onCleanup) => {
  if (!sidebar || !content) return
  const fit = () => {
    if (!sidebar.clientHeight || !content.offsetHeight) return
    const style = getComputedStyle(sidebar)
    const available = sidebar.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
    content.style.setProperty('--map-info-fit', Math.min(1, Math.max(1, available) / content.offsetHeight))
  }
  const observer = new ResizeObserver(fit)
  observer.observe(sidebar)
  observer.observe(content)
  fit()
  onCleanup(() => observer.disconnect())
}, { flush: 'post' })

async function select(point, event) {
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
  if (!selected.value) return false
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
  cancelAnimationFrame(labelFrame)
  timeline?.kill()
  methodAnimation?.revert()
  workMenuAnimation?.revert()
  for (const animation of groupAnimations.values()) animation.revert()
  groupAnimations.clear()
})

defineExpose({ reset, navigate, resumeAtEnd })
</script>

<template>
  <section class="map-slide slide" :class="{ 'map-slide-expanded': !showMethod }"
    :aria-labelledby="showMethod ? 'method-sequence-title' : 'map-title'">
    <div class="map-panel">
      <div v-show="!showMethod" class="map-area">
        <div ref="mapFrame" class="map-frame" :style="{ '--photo-pin-right': `${(1 - photoPinPosition(selected)) * 100}%` }">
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
                  <g v-if="point.mapArea.label && (!selected || selected === point)"
                    class="work-area-label"
                    :transform="`translate(${point.mapArea.label.x ?? point.x * 1100} ${point.mapArea.label.y ?? point.y * 639}) scale(${1 / Math.max(1, camera.scale)})`">
                    <path :d="`M 0 0 V ${point.mapArea.label.offsetY} H -12`" />
                    <rect :x="-12 - point.mapArea.label.width" :y="point.mapArea.label.offsetY - 21"
                      :width="point.mapArea.label.width" height="42" rx="8" />
                    <text :x="-12 - point.mapArea.label.width / 2" :y="point.mapArea.label.offsetY"
                      text-anchor="middle" dominant-baseline="central">{{ point.mapArea.label.text }}</text>
                  </g>
                </template>
              </svg>
            </div>
            <button v-for="point in mapPins" v-show="!selected || selected === point" :key="point.id"
              type="button" class="map-pin" :data-pin="point.id" :class="{ 'pin-culvert': point.workGroup, 'pin-overview-focus': !selected && point === uDitch, 'is-selected': selected === point, 'pin-with-photo': selected === point && selectedPhoto, 'pin-near-top': !selected && point.y < 0.12 }" :style="pinStyle(point)"
              :aria-label="'Perbesar ' + point.name" :aria-pressed="selected === point" @click="select(point, $event)">
              <span class="pin-dot" aria-hidden="true"></span>
              <span v-if="!point.mapArea?.label" class="pin-label" aria-hidden="true">{{ point.name }}</span>
            </button>
          </div>
          <Transition name="location-photo">
            <figure v-if="showLocationPhoto && selectedPhoto" class="location-photo"
              :class="{ 'location-photo-talud': selected.id === 'talud-route' }" @keydown.esc.stop="dismissLocationPhoto">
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
          <a class="map-credit" href="https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9"
            target="_blank" rel="noopener noreferrer">© 2026 Esri and its licensors · Vantor imagery</a>
        </div>
      </div>

      <section v-if="showMethod && currentPhase" id="work-sequence" ref="methodSequence"
        class="work-sequence method-phase" :class="{ 'method-phase-flow': usesPictureSequence }" aria-labelledby="method-sequence-title">
        <template v-if="usesPictureSequence">
          <h2 id="method-sequence-title" ref="methodTitle" class="method-flow-title" tabindex="-1">{{ currentPhase.title }}</h2>
          <ol class="sequence-visual method-flow-images" aria-label="Ilustrasi tahapan"
            :class="{ 'method-flow-single': currentPhase.steps.length === 1 }" :start="currentPhase.firstStep">
            <li v-for="(step, index) in currentPhase.steps" :key="step.title"
              :style="{ gridRow: Math.floor(index / 2) + 1, gridColumn: index % 4 === 0 || index % 4 === 3 ? 1 : 2 }">
              <figure v-for="figure in step.figures" :key="figure.src">
                <img :src="figure.src" :alt="figure.caption" />
              </figure>
              <p class="method-phase-copy method-flow-caption">
                <span class="method-flow-number">{{ currentPhase.firstStep + index }}</span>
                {{ step.title }}
              </p>
              <span v-if="index < currentPhase.steps.length - 1" class="method-flow-arrow"
                :class="{ 'method-flow-arrow-down': index % 2 === 1, 'method-flow-arrow-left': index % 4 === 2 }" aria-hidden="true">
                <component :is="[ArrowRight, ArrowDown, ArrowLeft, ArrowDown][index % 4]" :size="24" :stroke-width="3" />
              </span>
            </li>
          </ol>
        </template>
        <template v-else>
        <div class="sequence-details">
          <header class="sequence-header">
            <p class="map-kicker">
              <template v-if="selected.workItem || selected.workGroup">
                {{ selected.workItem?.code ?? ('Kelompok ' + selected.workGroup) }} ·
              </template>
              {{ methodLocationLabel }}
            </p>
            <button type="button" class="text-button" @click="reset({ restoreFocus: true })"><ArrowLeft :size="16" aria-hidden="true" /> Kembali ke peta</button>
          </header>
          <div class="sequence-slide" aria-live="polite">
            <h2 id="method-sequence-title" ref="methodTitle" tabindex="-1">{{ currentPhase.title }}</h2>
            <p class="sequence-counter">{{ methodIndex + 1 }} / {{ methodPhases.length }}</p>
          </div>
        </div>

        <ol :key="currentPhase.title" class="sequence-visual method-phase-steps"
          :class="{ 'method-phase-single': currentPhase.steps.length === 1 }"
          :start="currentPhase.firstStep" :style="{ '--phase-columns': currentPhase.steps.length }">
          <li v-for="(step, index) in currentPhase.steps" :key="step.title" class="method-phase-step">
            <figure v-for="figure in step.figures" :key="figure.src" class="method-phase-figure">
              <img :src="figure.src" :alt="figure.caption" />
            </figure>
            <div v-if="!step.figures?.length" class="sequence-placeholder" aria-hidden="true"><ImageIcon :size="40" /></div>
            <div class="method-phase-copy">
              <h3 v-if="step.title !== currentPhase.title">
                <span aria-hidden="true">{{ currentPhase.firstStep + index }}.</span> {{ step.title }}
              </h3>
              <p v-if="currentPhase.steps.length === 1" class="sequence-description">{{ step.description }}</p>
            </div>
          </li>
        </ol>
        </template>
      </section>

      <div v-show="!showMethod" ref="mapInfo" class="map-info">
        <div ref="mapInfoContent" class="map-info-content">
        <header v-if="!showMethod" class="section-heading map-heading map-sidebar-heading">
          <div>
            <p class="eyebrow">CGK · BANDARA SOEKARNO-HATTA</p>
            <h1 id="map-title">Layout Pekerjaan</h1>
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
          <div v-if="methodSteps.length" class="work-method">
            <button type="button" @click="openMethod()">
              Metode Pelaksanaan <ArrowUpRight :size="16" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div v-else ref="workMenu" class="map-overview">
          <h2 class="work-menu-title">Pekerjaan Utama</h2>
          <button type="button" ref="locationButtons" :data-location="surveyMethod.id"
            class="map-work-group map-group-button" @click="openMethod(surveyMethod)">
            {{ surveyMethod.name }} <ArrowUpRight :size="14" aria-hidden="true" />
          </button>
          <details class="map-work-group" open @toggle="animateWorkGroup">
            <summary><span class="map-work-code">1.</span> <span>Normalisasi dan Stelling Basin</span></summary>
            <nav aria-label="Normalisasi dan Stelling Basin" class="overview-list sub-work-list">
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
    </div>
  </section>
</template>
