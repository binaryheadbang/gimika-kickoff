<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { project } from '../deck'
import { schedule } from '../timeline'

// The contract starts in late October. Combine that partial month with November.
const months = Array.from({ length: schedule.months.length - 1 }, (_, index) => 'Bulan ' + (index + 1))
const barColors = ['#278578', '#5368b6', '#a6642f', '#c28848', '#8570a6', '#397f9a', '#ac6276', '#609057', '#755592']
const rows = schedule.rows.map((row, index) => ({
  ...row,
  color: barColors[index],
  start: Math.max(0, row.start - 1),
  end: row.start + row.months - 2,
}))
const totals = [
  { label: 'Rencana per periode', values: [schedule.cumulative[1], ...schedule.monthly.slice(2)], peak: 9 },
  { label: 'Rencana kumulatif', values: schedule.cumulative.slice(1) },
]

const table = ref(null)
let animation

onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const rows = Array.from(table.value.tBodies[0].rows)
  const totalsRows = Array.from(table.value.tFoot.rows)

  animation = gsap.timeline({ defaults: { ease: 'power2.out' } })
  animation.from(rows, { opacity: 0, y: 5, duration: 0.24, stagger: 0.07, clearProps: 'opacity,transform' }, 0.12)

  rows.forEach((row, index) => {
    animation.from(row.querySelectorAll('.schedule-month span'), {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 0.14,
      stagger: 0.045,
      ease: 'none',
      clearProps: 'transform,transformOrigin',
    }, 0.23 + index * 0.085)
  })

  animation.from(totalsRows, { opacity: 0, y: 5, duration: 0.3, stagger: 0.14, clearProps: 'opacity,transform' }, '>-0.06')
  animation.from(table.value.querySelector('.schedule-peak'), {
    backgroundColor: '#eaf3fc', duration: 0.5, clearProps: 'backgroundColor',
  }, '>-0.08')
})

onBeforeUnmount(() => animation?.revert())
</script>

<template>
  <section class="schedule-slide slide" :style="{ '--schedule-colors': barColors.join(', ') }" aria-labelledby="schedule-title">
    <header class="section-heading schedule-heading" data-enter>
      <div>
        <p class="eyebrow"><span class="eyebrow-line"></span> RENCANA PELAKSANAAN</p>
        <h1 id="schedule-title">Time <em>Schedule</em></h1>
      </div>
      <p>{{ project.contractPeriod }}</p>
    </header>
    <div class="schedule-scroll" role="region" aria-label="Jadwal pekerjaan bulanan" tabindex="0" data-enter>
      <table ref="table" class="schedule-table" aria-label="Jadwal pelaksanaan per paket">
        <thead>
          <tr>
            <th rowspan="2" scope="col">Paket pekerjaan</th>
            <th colspan="2">2026</th>
            <th colspan="10">2027</th>
          </tr>
          <tr>
            <th v-for="(month, index) in months" :key="index" scope="col">{{ month }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.label" :style="{ '--schedule-bar': row.color }" :class="{ 'schedule-subwork': row.nested }">
            <th scope="row">{{ row.label }}</th>
            <td v-for="(_, month) in months" :key="month" class="schedule-month"
              :aria-label="month >= row.start && month <= row.end ? 'Pekerjaan direncanakan' : 'Tidak terjadwal'">
              <span v-if="month >= row.start && month <= row.end" aria-hidden="true"
                :class="{ 'bar-start': month === row.start, 'bar-end': month === row.end }"></span>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr v-for="total in totals" :key="total.label">
            <th scope="row">{{ total.label }}</th>
            <td v-for="(value, month) in total.values" :key="month"
              :class="{ 'schedule-peak': month === total.peak }">{{ value }}</td>
          </tr>
        </tfoot>
      </table>
    </div>
    <p class="schedule-legend" data-enter><span aria-hidden="true"></span> Periode pekerjaan terjadwal</p>
  </section>
</template>
