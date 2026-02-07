<template>
  <q-page padding>
    <div class="q-mb-lg">
      <div class="portal-page-title">Time Tracking</div>
      <div class="portal-page-subtitle">Log and review your working hours.</div>
    </div>

    <div class="portal-card portal-card--time q-pa-lg q-mb-lg">
      <div class="row items-center cursor-pointer" @click="showForm = !showForm">
        <q-icon name="add_circle" size="20px" color="teal-7" class="q-mr-sm" />
        <span class="text-subtitle2 text-weight-bold">Log Time</span>
        <q-space />
        <q-icon :name="showForm ? 'expand_less' : 'expand_more'" color="grey-6" />
      </div>

      <q-slide-transition>
        <div v-show="showForm" class="q-mt-md">
          <div class="row q-col-gutter-md">
            <div class="col-12 col-sm-3">
              <q-input v-model="newEntry.date" type="date" label="Date" outlined dense />
            </div>
            <div class="col-12 col-sm-2">
              <q-input
                v-model.number="newEntry.hours"
                type="number"
                label="Hours"
                outlined
                dense
                min="0.5"
                max="24"
                step="0.5"
              />
            </div>
            <div class="col-12 col-sm-3">
              <q-select
                v-model="newEntry.project"
                :options="projects"
                label="Project"
                outlined
                dense
              />
            </div>
            <div class="col-12 col-sm-4">
              <q-input v-model="newEntry.description" label="Description" outlined dense />
            </div>
          </div>
          <div class="row justify-end q-mt-sm">
            <q-btn
              unelevated
              no-caps
              label="Add Entry"
              color="teal-7"
              :disable="!isFormValid"
              @click="submitEntry"
            />
          </div>
        </div>
      </q-slide-transition>
    </div>

    <div class="portal-card portal-card--time q-pa-lg">
      <div class="row items-center q-mb-md">
        <q-btn flat dense round icon="chevron_left" color="grey-7" @click="previousWeek" />
        <span class="text-subtitle1 text-weight-bold q-mx-md">
          {{ weekLabel }}
        </span>
        <q-btn flat dense round icon="chevron_right" color="grey-7" @click="nextWeek" />
      </div>

      <q-table
        flat
        bordered
        :rows="weekEntries"
        :columns="columns"
        row-key="id"
        hide-pagination
        :pagination="{ rowsPerPage: 0 }"
      >
        <template #body-cell-day="props">
          <q-td :props="props">
            <span class="text-weight-medium">{{ props.value }}</span>
          </q-td>
        </template>

        <template #body-cell-status="props">
          <q-td :props="props">
            <q-badge
              :color="props.value === 'approved' ? 'teal' : 'amber'"
              :label="props.value"
              class="portal-badge"
            />
          </q-td>
        </template>

        <template #bottom>
          <div class="row full-width items-center q-pa-sm">
            <q-space />
            <span class="text-body2 text-weight-medium q-mr-sm"> Week Total: </span>
            <q-badge color="teal-7" :label="`${totalHours}h`" class="text-body2" />
          </div>
        </template>
      </q-table>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { timeEntries, addTimeEntry, projects } from 'src/data/timeEntries'

const showForm = ref(false)

const weekStart = ref(new Date('2026-02-03'))

const newEntry = reactive({
  date: new Date().toISOString().split('T')[0],
  hours: 8,
  project: null,
  description: '',
})

const isFormValid = computed(() => newEntry.date && newEntry.hours > 0 && newEntry.project)

function submitEntry() {
  addTimeEntry({ ...newEntry })
  newEntry.date = new Date().toISOString().split('T')[0]
  newEntry.hours = 8
  newEntry.project = null
  newEntry.description = ''
  showForm.value = false
}

function previousWeek() {
  const d = new Date(weekStart.value)
  d.setDate(d.getDate() - 7)
  weekStart.value = d
}

function nextWeek() {
  const d = new Date(weekStart.value)
  d.setDate(d.getDate() + 7)
  weekStart.value = d
}

const weekLabel = computed(() => {
  const start = weekStart.value
  const end = new Date(start)
  end.setDate(end.getDate() + 4)
  const fmt = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return `${fmt(start)} – ${fmt(end)}, ${start.getFullYear()}`
})

const weekEntries = computed(() => {
  const start = weekStart.value
  const end = new Date(start)
  end.setDate(end.getDate() + 4)

  return timeEntries
    .filter((e) => {
      const d = new Date(e.date)
      return d >= start && d <= end
    })
    .sort((a, b) => a.date.localeCompare(b.date))
})

const totalHours = computed(() => weekEntries.value.reduce((sum, e) => sum + e.hours, 0))

const columns = [
  {
    name: 'day',
    label: 'Day',
    field: (row) =>
      new Date(row.date).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
    align: 'left',
    sortable: true,
  },
  {
    name: 'hours',
    label: 'Hours',
    field: 'hours',
    align: 'center',
    format: (v) => `${v}h`,
  },
  {
    name: 'project',
    label: 'Project',
    field: 'project',
    align: 'left',
  },
  {
    name: 'description',
    label: 'Description',
    field: 'description',
    align: 'left',
  },
  {
    name: 'status',
    label: 'Status',
    field: 'status',
    align: 'center',
  },
]
</script>
