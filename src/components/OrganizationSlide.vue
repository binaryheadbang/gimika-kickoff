<script setup>
const roles = [
  { title: 'Project Manager', name: 'Irvan Kemal Banuya', column: 3, row: 1 },
  { title: 'Site Manager', name: 'Djoko Santoso', column: 3, row: 2 },
  { title: 'Admin', name: 'Iwan Adhi Wibowo', column: 4, row: 2 },
  { title: 'Site Engineer', name: 'Mario Paul B.P', column: 2, row: 3 },
  { title: 'K3 Umum', name: 'Devi Sri Nur Anggraeni', column: 4, row: 3 },
  { title: 'Quantity Surveyor', name: 'Dini Nur Erdiyani', column: 1, row: 4 },
  { title: 'Quality Assurance', name: 'Audi Amhar Azhari', column: 3, row: 4 },
  { title: 'Mandor Saluran', column: 1, row: 5 },
  { title: 'Mandor Culvert & Talud', column: 3, row: 5 },
  { title: 'Pekerja', column: 1, row: 6 },
  { title: 'Pekerja', column: 3, row: 6 },
]
</script>

<template>
  <section class="organization-slide slide" aria-labelledby="organization-title">
    <header class="section-heading" data-enter>
      <h1 id="organization-title">Struktur <em>Organisasi</em></h1>
    </header>
    <div class="organization-chart" data-enter>
      <svg class="organization-lines" viewBox="0 0 400 600" preserveAspectRatio="none" aria-hidden="true">
        <path d="M250 50V150 M250 100H350V150 M250 150V200H150V250 M250 200H350V250
          M150 250V425 M50 350H250 M50 450V425H250V450 M50 450V550 M250 450V550" />
      </svg>
      <ul class="organization-roles" aria-label="Susunan tim proyek">
        <li v-for="role in roles" :key="`${role.row}-${role.column}`"
          class="organization-role"
          :class="{ 'organization-role-lead': role.row === 1, 'organization-role-safety': role.title === 'K3 Umum' }"
          :style="{ gridColumn: role.column, gridRow: role.row }">
          <span>{{ role.title }}</span>
          <strong v-if="role.name">{{ role.name }}</strong>
        </li>
      </ul>
    </div>
  </section>
</template>
