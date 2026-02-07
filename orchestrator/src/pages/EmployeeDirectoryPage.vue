<template>
  <q-page padding>
    <div class="q-mb-lg">
      <div class="portal-page-title">Employee Directory</div>
      <div class="portal-page-subtitle">Find and connect with your colleagues.</div>
    </div>

    <div class="row q-col-gutter-md q-mb-lg items-center">
      <div class="col-12 col-sm-6">
        <q-input
          v-model="search"
          outlined
          dense
          placeholder="Search by name, position, or department..."
          clearable
        >
          <template #prepend>
            <q-icon name="search" />
          </template>
        </q-input>
      </div>
      <div class="col-12 col-sm-6">
        <q-btn-toggle
          v-model="selectedDepartment"
          no-caps
          rounded
          unelevated
          toggle-color="indigo-6"
          color="white"
          text-color="grey-8"
          :options="departmentOptions"
          class="text-weight-medium"
        />
      </div>
    </div>

    <div class="row q-col-gutter-md">
      <div
        v-for="employee in filteredEmployees"
        :key="employee.id"
        class="col-12 col-sm-6 col-md-4"
      >
        <div
          class="portal-card portal-card--directory q-pa-lg cursor-pointer full-height"
          @click="openDetail(employee)"
        >
          <div class="row items-center q-mb-md">
            <q-avatar size="48px" class="q-mr-md">
              <img :src="employee.avatar" />
            </q-avatar>
            <div>
              <div class="text-subtitle1 text-weight-bold">
                {{ employee.firstName }} {{ employee.lastName }}
              </div>
              <div class="text-caption" style="color: var(--portal-text-muted)">
                {{ employee.position }}
              </div>
            </div>
          </div>

          <div class="row items-center q-gutter-xs q-mb-sm">
            <q-icon name="business" size="14px" color="grey-6" />
            <span class="text-caption">{{ employee.department }}</span>
          </div>
          <div class="row items-center q-gutter-xs q-mb-sm">
            <q-icon name="location_on" size="14px" color="grey-6" />
            <span class="text-caption">{{ employee.location }}</span>
          </div>
          <div class="row items-center q-gutter-xs">
            <q-icon name="mail" size="14px" color="grey-6" />
            <span class="text-caption">{{ employee.email }}</span>
          </div>
        </div>
      </div>
    </div>

    <div v-if="filteredEmployees.length === 0" class="text-center q-pa-xl">
      <q-icon name="person_search" size="48px" color="grey-4" />
      <div class="text-body1 text-grey-5 q-mt-md">No employees match your search.</div>
    </div>

    <q-dialog v-model="detailOpen">
      <q-card style="min-width: 400px; border-radius: var(--portal-radius)">
        <q-card-section class="row items-center q-pb-none">
          <div class="text-h6 text-weight-bold">Employee Details</div>
          <q-space />
          <q-btn flat round dense icon="close" v-close-popup />
        </q-card-section>

        <q-card-section v-if="selectedEmployee">
          <div class="column items-center q-mb-lg">
            <q-avatar size="80px" class="q-mb-md">
              <img :src="selectedEmployee.avatar" />
            </q-avatar>
            <div class="text-h6 text-weight-bold">
              {{ selectedEmployee.firstName }} {{ selectedEmployee.lastName }}
            </div>
            <div class="text-body2" style="color: var(--portal-text-muted)">
              {{ selectedEmployee.position }}
            </div>
          </div>

          <q-list dense>
            <q-item>
              <q-item-section avatar>
                <q-icon name="business" color="indigo-5" />
              </q-item-section>
              <q-item-section>
                <q-item-label caption>Department</q-item-label>
                <q-item-label>{{ selectedEmployee.department }}</q-item-label>
              </q-item-section>
            </q-item>

            <q-item>
              <q-item-section avatar>
                <q-icon name="mail" color="indigo-5" />
              </q-item-section>
              <q-item-section>
                <q-item-label caption>Email</q-item-label>
                <q-item-label>{{ selectedEmployee.email }}</q-item-label>
              </q-item-section>
            </q-item>

            <q-item>
              <q-item-section avatar>
                <q-icon name="phone" color="indigo-5" />
              </q-item-section>
              <q-item-section>
                <q-item-label caption>Phone</q-item-label>
                <q-item-label>{{ selectedEmployee.phone }}</q-item-label>
              </q-item-section>
            </q-item>

            <q-item>
              <q-item-section avatar>
                <q-icon name="location_on" color="indigo-5" />
              </q-item-section>
              <q-item-section>
                <q-item-label caption>Location</q-item-label>
                <q-item-label>{{ selectedEmployee.location }}</q-item-label>
              </q-item-section>
            </q-item>

            <q-item>
              <q-item-section avatar>
                <q-icon name="event" color="indigo-5" />
              </q-item-section>
              <q-item-section>
                <q-item-label caption>Start Date</q-item-label>
                <q-item-label>{{ formatDate(selectedEmployee.startDate) }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { employees, departments } from 'src/data/employees'

const search = ref('')
const selectedDepartment = ref('all')
const detailOpen = ref(false)
const selectedEmployee = ref(null)

const departmentOptions = computed(() => [
  { label: 'All', value: 'all' },
  ...departments.map((d) => ({ label: d, value: d })),
])

const filteredEmployees = computed(() => {
  let result = employees

  if (selectedDepartment.value !== 'all') {
    result = result.filter((e) => e.department === selectedDepartment.value)
  }

  if (search.value) {
    const q = search.value.toLowerCase()
    result = result.filter(
      (e) =>
        `${e.firstName} ${e.lastName}`.toLowerCase().includes(q) ||
        e.position.toLowerCase().includes(q) ||
        e.department.toLowerCase().includes(q),
    )
  }

  return result
})

function openDetail(employee) {
  selectedEmployee.value = employee
  detailOpen.value = true
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}
</script>
