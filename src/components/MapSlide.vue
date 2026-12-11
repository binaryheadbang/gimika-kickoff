<script setup>
import { computed, nextTick, onBeforeUnmount, reactive, ref, shallowRef, watch } from 'vue'
import { ArrowLeft, ArrowRight, ArrowUpRight, ImageIcon, MapPin } from 'lucide-vue-next'
import { gsap } from 'gsap'
import { culvertMethods } from '../culvertMethods'
import { additionalMapWork, drainagePackage, locations, project } from '../deck'
import airportOverview from '../assets/cgk-overview-hd.webp'
import runwayDetail from '../assets/cgk-runway-hd.webp'
import terminalDetail from '../assets/cgk-terminal-hd.webp'

const detailImages = { 'runway-3': runwayDetail, terminal: terminalDetail }
const workAreas = locations.filter((point) => point.mapArea)
const mapPins = locations.filter((point) => point.showPin !== false)
const subWork = locations.filter((point) => point.workItem)
const orientationPoints = locations.filter((point) => !point.workItem && !point.workGroup)
const detailScale = 3.15
const volumeFormat = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const weightFormat = new Intl.NumberFormat('id-ID', { style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 })
const drainageTotals = Object.values(drainagePackage.items).reduce(
  (total, item) => ({ volume: total.volume + item.volume, weight: total.weight + item.weight }),
  { volume: 0, weight: 0 },
)

const selected = shallowRef(null)
const activeWorkGroup = ref(null)
const showMethod = ref(false)
const methodTitle = ref(null)
const methodSequence = ref(null)
const mapViewport = ref(null)
const workMenu = ref(null)
const methodIndex = ref(0)
const structureMethod = computed(() => selected.value?.structureMethod ?? culvertMethods[selected.value?.id])
const methodSteps = computed(() => selected.value?.workItem?.method ?? structureMethod.value?.steps ?? [])
const quantityFormat = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 })
const currentStep = computed(() => methodSteps.value[methodIndex.value])

function stepMethod(direction) {
  if (!showMethod.value) return false
  methodIndex.value = gsap.utils.clamp(0, methodSteps.value.length - 1, methodIndex.value + direction)
  return true
}
const methodToggle = ref(null)

async function toggleMethod() {
  showMethod.value = !showMethod.value
  if (showMethod.value) methodIndex.value = structureMethod.value?.start ?? 0
  await nextTick()
  if (showMethod.value) methodTitle.value?.focus()
  else methodToggle.value?.focus()
}
const detailPoint = shallowRef(null)
const detailImage = ref(null)
const info = ref(null)
const locationButtons = ref([])
const mapAreaButtons = ref([])
const camera = reactive({ x: 0, y: 0, scale: 1 })
const cameraStyle = computed(() => ({
  transform: `translate3d(${camera.x * 100}%, ${camera.y * 100}%, 0) scale(${camera.scale})`,
}))
const detailStyle = computed(() => {
  if (!detailPoint.value) return null
  // Detail imagery is registered to the original export extent, independent of camera zoom.
  const { x, y, scale } = targetCamera({ ...detailPoint.value, scale: detailScale })
  return {
    left: `${-x / scale * 100}%`,
    top: `${-y / scale * 100}%`,
    width: `${100 / scale}%`,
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

  workMenuAnimation = gsap.from(menu.querySelectorAll('.work-menu-title, .map-work-group > summary, .orientation-list'), {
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


watch([showMethod, methodIndex], ([open, index], [wasOpen, previousIndex]) => {
  methodAnimation?.revert()
  if (reduceMotion.matches) return

  if (!open) {
    if (wasOpen && mapViewport.value) {
      methodAnimation = gsap.from(mapViewport.value, {
        opacity: 0.65, duration: 0.28, ease: 'power2.out', clearProps: 'opacity',
      })
    }
    return
  }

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
  if (!point || point.structureMethod) return { x: 0, y: 0, scale: 1 }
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
  const target = targetCamera(point, limitToOverview)
  if (reduceMotion.matches) {
    Object.assign(camera, target)
    return null
  }

  timeline = gsap.timeline()
  timeline.to(camera, { ...target, duration: 0.85, ease: 'power3.inOut' })
  return timeline
}

async function select(point, event) {
  if (selected.value === point) return
  returnFocusTo = event?.currentTarget
  selected.value = point
  activeWorkGroup.value = point.workGroup ?? null
  detailPoint.value = detailImages[point.id] ? point : null
  await nextTick()
  // The centered basin view extends north of the overview image.
  const hasDetail = !point.centerPin || await detailImage.value?.decode().then(() => true, () => false)
  if (selected.value !== point || !info.value) return
  const sequence = moveCamera(point, !hasDetail)
  if (!returnFocusTo?.isConnected) info.value.querySelector('h2')?.focus()
  sequence?.fromTo(info.value.children,
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out', clearProps: 'opacity,transform' },
    0.36,
  )
}

function reset({ restoreFocus = false } = {}) {
  if (showMethod.value) {
    toggleMethod()
    return true
  }
  if (!selected.value) return false
  const selectedIndex = locations.indexOf(selected.value)
  selected.value = null
  const sequence = moveCamera(null)
  if (sequence) {
    sequence.eventCallback('onComplete', () => {
      if (!selected.value) detailPoint.value = null
    })
  } else {
    detailPoint.value = null
  }
  if (restoreFocus) {
    nextTick(() => {
      if (selected.value) return
      const mapAreaId = returnFocusTo?.dataset.mapArea
      if (mapAreaId) {
        mapAreaButtons.value.find((button) => button.dataset.mapArea === mapAreaId)?.focus()
        return
      }
      const target = returnFocusTo?.isConnected ? returnFocusTo : locationButtons.value.find(
        (button) => button.dataset.location === locations[selectedIndex].id,
      )
      target?.focus()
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
defineExpose({ reset, stepMethod })
</script>

<template>
  <section class="map-slide slide" aria-labelledby="map-title">
    <div class="section-heading map-heading" data-enter>
      <div>
        <p class="eyebrow"><span class="eyebrow-line"></span> BANDARA SOEKARNO-HATTA</p>
        <h1 id="map-title" v-if="!showMethod">Peta <em>Bandara</em></h1>
        <h1 id="map-title" v-else>Metode <em>Pelaksanaan</em></h1>
      </div>
      <p v-if="!showMethod">Pilih area untuk memperbesar peta.</p>
    </div>

    <div class="map-panel" data-enter>
      <div v-show="!showMethod" ref="mapViewport" class="map-area">
        <div class="map-canvas" role="group" aria-label="Citra satelit Bandara Soekarno-Hatta">
          <div class="map-land" :style="cameraStyle">
            <img class="map-base" :src="airportOverview" width="4096" height="2380"
              alt="Tampak atas landasan pacu dan terminal Bandara Soekarno-Hatta" />
            <img v-if="detailPoint" :key="detailPoint.id" ref="detailImage" class="map-detail" :src="detailImages[detailPoint.id]"
              :style="detailStyle" width="4096" height="2380" alt="" />
            <svg v-if="!selected || selected.mapArea" class="work-area-overlay" viewBox="0 0 1100 639"
              preserveAspectRatio="none" :role="selected ? 'img' : 'group'"
              :aria-label="selected ? 'Perkiraan area ' + selected.name : 'Perkiraan area pekerjaan'">
              <template v-for="point in workAreas" :key="point.id">
                <g v-if="!selected" ref="mapAreaButtons" class="work-area-trigger" role="button" tabindex="0"
                  :data-map-area="point.id" :aria-label="'Buka detail ' + point.name + ' dari peta'"
                  @click="select(point, $event)" @keydown.enter.prevent="select(point, $event)"
                  @keydown.space.prevent="select(point, $event)">
                  <path class="work-area-preview" :class="'work-area-' + point.mapArea.kind" :d="point.mapArea.path" />
                </g>
                <g v-else-if="selected === point" class="work-area-reveal" :class="'work-area-' + point.mapArea.kind">
                  <path class="work-area-outline" :d="point.mapArea.detail ?? point.mapArea.path" />
                  <path class="work-area-feature" :d="point.mapArea.detail ?? point.mapArea.path" />
                </g>
              </template>
            </svg>
          </div>
          <svg class="map-compass" viewBox="0 0 68 68" role="img" aria-label="Kompas, utara di bagian atas peta">
            <circle cx="34" cy="34" r="32" fill="#10253e" fill-opacity=".92" stroke="#9bbbd8" />
            <path d="M34 18 42 42 34 37 26 42Z" fill="#8addff" />
            <path d="M34 18 34 37 26 42Z" fill="#fff" />
            <g fill="#fff" text-anchor="middle" font-size="9" font-weight="700">
              <text x="34" y="14">U</text>
              <text x="55" y="37">T</text>
              <text x="34" y="58">S</text>
              <text x="13" y="37">B</text>
            </g>
          </svg>
          <button v-for="point in mapPins" v-show="!selected || selected === point" :key="point.id"
            type="button" class="map-pin" :data-pin="point.id" :class="{ 'pin-culvert': point.workGroup, 'is-selected': selected === point, 'pin-near-top': !selected && point.y < 0.12 }" :style="pinStyle(point)"
            :aria-label="'Perbesar ' + point.name" :aria-pressed="selected === point" @click="select(point, $event)">
            <span class="pin-dot" aria-hidden="true"></span>
            <span class="pin-label" aria-hidden="true">{{ point.name }}</span>
          </button>
        </div>
        <div class="map-area-footer">
          <div class="map-country"><MapPin :size="15" aria-hidden="true" /> CGK · {{ project.city }}</div>
          <span v-if="!selected || selected.mapArea" class="work-area-legend">
            <span aria-hidden="true"></span> Perkiraan area pekerjaan
          </span>
          <a class="map-credit" href="https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9"
            target="_blank" rel="noopener noreferrer">© 2026 Esri and its licensors · Vantor imagery</a>
        </div>
      </div>

      <section v-if="showMethod && currentStep" id="work-sequence" ref="methodSequence" class="work-sequence" aria-labelledby="method-sequence-title">
        <div v-if="currentStep.figures" :key="currentStep.title" class="sequence-visual sequence-figures">
          <figure v-for="figure in currentStep.figures" :key="figure.src">
            <div class="sequence-picture"><img :src="figure.src" :alt="figure.caption" /></div>
            <figcaption>{{ figure.caption }}</figcaption>
          </figure>
        </div>
        <div v-else class="sequence-visual sequence-placeholder" aria-hidden="true"><ImageIcon :size="40" /></div>

        <div class="sequence-details">
          <header class="sequence-header">
            <p class="map-kicker">{{ selected.workItem?.code ?? ('Kelompok ' + selected.workGroup) }} · {{ selected.name }}</p>
            <button type="button" class="text-button" @click="toggleMethod"><ArrowLeft :size="16" aria-hidden="true" /> Kembali ke peta</button>
          </header>
          <div class="sequence-slide" aria-live="polite">
            <p class="sequence-counter">Langkah {{ methodIndex + 1 }} dari {{ methodSteps.length }}</p>
            <h2 id="method-sequence-title" ref="methodTitle" tabindex="-1">{{ currentStep.title }}</h2>
            <p class="sequence-description">{{ currentStep.description }}</p>
          </div>
          <nav class="sequence-navigation" aria-label="Urutan metode pelaksanaan">
            <button type="button" :disabled="methodIndex === 0" @click="stepMethod(-1)">
              <ArrowLeft :size="16" aria-hidden="true" /> Sebelumnya
            </button>
            <button type="button" :disabled="methodIndex === methodSteps.length - 1" @click="stepMethod(1)">
              Berikutnya <ArrowRight :size="16" aria-hidden="true" />
            </button>
          </nav>
          <template v-if="selected.workItem">
            <p class="method-plan">Durasi rencana {{ selected.workItem.plannedDays }} hari. Pelaksanaan B.1 dan B.2 direncanakan tumpang tindih.</p>
            <p class="method-plan">{{ drainagePackage.productivity }}</p>
            <p class="method-source">Sumber metode kerja, Bab IV §4.2</p>
          </template>
          <template v-else-if="structureMethod">
            <p class="method-plan">{{ structureMethod.plan }}</p>
            <p class="method-source">Sumber metode kerja, {{ structureMethod.source }}</p>
          </template>
        </div>
      </section>

      <div v-show="!showMethod" class="map-info">
        <div v-if="selected" :key="selected.id" ref="info" class="location-details" aria-live="polite">
          <div class="location-top">
            <p class="map-kicker">{{ selected.region }}</p>
            <button class="map-back" type="button" aria-label="Kembali ke peta bandara"
              @click="reset({ restoreFocus: true })"><ArrowLeft :size="18" /></button>
          </div>
          <div>
            <h2 tabindex="-1">{{ selected.name }}</h2>
            <p class="location-description">{{ selected.workItem?.description ?? selected.description }}</p>
          </div>
          <div v-if="selected.workItem" class="location-facts">
            <h3 class="facts-heading">Item {{ selected.workItem.code }} · Total lingkup kontrak</h3>
            <dl class="location-metrics">
              <div>
                <dt>Volume kontrak (m³)</dt><dd>{{ volumeFormat.format(selected.workItem.volume) }}</dd>
              </div>
              <div>
                <dt>Bobot kontrak</dt><dd>{{ weightFormat.format(selected.workItem.weight) }}</dd>
              </div>
            </dl>
          </div>
          <div v-if="selected.workItem" class="location-equipment">
            <h3 class="facts-heading">Peralatan utama · Kelompok B</h3>
            <p><strong>{{ drainagePackage.equipment }}</strong> ({{ drainagePackage.equipmentCode }})</p>
            <p>{{ drainagePackage.equipmentReach }}</p>
          </div>
          <details v-if="structureMethod?.quantities.length" class="work-method work-quantities">
            <summary>Rincian Volume Pekerjaan</summary>
            <dl>
              <div v-for="quantity in structureMethod.quantities" :key="quantity.label">
                <dt>{{ quantity.label }}</dt>
                <dd>{{ quantityFormat.format(quantity.value) }} {{ quantity.unit }}</dd>
              </div>
            </dl>
          </details>
          <div v-if="methodSteps.length" class="work-method">
            <button ref="methodToggle" type="button" :aria-expanded="showMethod"
              :aria-controls="showMethod ? 'work-sequence' : undefined" @click="toggleMethod">
              {{ showMethod ? 'Kembali ke peta' : 'Metode Pelaksanaan' }}
              <component :is="showMethod ? ArrowLeft : ArrowUpRight" :size="16" aria-hidden="true" />
            </button>
          </div>
          <p v-if="selected.mapNote && !showMethod" class="location-note">{{ selected.mapNote }}</p>
        </div>
        <div v-else ref="workMenu" class="map-overview">
          <h2 class="work-menu-title">Pekerjaan Utama</h2>
          <details class="map-work-group" open @toggle="animateWorkGroup">
            <summary><span class="map-work-code">B</span> <span>Normalisasi dan Stelling Basin</span></summary>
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
          <details v-for="group in additionalMapWork" :key="group.code" class="map-work-group" :open="activeWorkGroup === group.code" @toggle="animateWorkGroup">
            <summary><span class="map-work-code">{{ group.code }}</span> <span>{{ group.name }}</span></summary>
            <ul class="map-work-tasks">
              <li v-for="task in group.tasks" :key="task.id ?? task.name ?? task">
                <button v-if="task.id" ref="locationButtons" :data-location="task.id" type="button"
                  class="map-task-button" @click="select(task, $event)">{{ task.name }} <ArrowUpRight :size="14" aria-hidden="true" /></button>
                <template v-else>{{ task.name ?? task }}</template>
              </li>
            </ul>
          </details>
          <nav aria-label="Orientasi bandara" class="overview-list orientation-list">
            <button v-for="point in orientationPoints" :key="point.id" ref="locationButtons" :data-location="point.id"
              type="button" @click="select(point, $event)">
              {{ point.name }} <ArrowUpRight :size="16" aria-hidden="true" />
            </button>
          </nav>
        </div>
      </div>
    </div>
  </section>
</template>
