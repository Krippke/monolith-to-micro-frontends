<template>
  <q-page padding>
    <div class="q-mb-lg">
      <div class="portal-page-title">{{ greeting }}, {{ currentUser.firstName }}</div>
      <div class="portal-page-subtitle">Here's what's happening at Acme today.</div>
    </div>

    <div class="row q-col-gutter-md q-mb-lg">
      <div class="col-12 col-sm-4">
        <div class="portal-card portal-card--directory q-pa-lg">
          <div class="text-caption text-weight-medium" style="color: var(--portal-text-muted)">
            Team Members
          </div>
          <div class="portal-stat portal-stat--directory q-mt-sm">
            {{ employees.length }}
          </div>
        </div>
      </div>

      <div class="col-12 col-sm-4">
        <div class="portal-card portal-card--news q-pa-lg">
          <div class="text-caption text-weight-medium" style="color: var(--portal-text-muted)">
            News This Month
          </div>
          <div class="portal-stat portal-stat--news q-mt-sm">
            {{ newsPosts.length }}
          </div>
        </div>
      </div>

      <div class="col-12 col-sm-4">
        <div class="portal-card portal-card--time q-pa-lg">
          <div class="text-caption text-weight-medium" style="color: var(--portal-text-muted)">
            Hours This Week
          </div>
          <div class="portal-stat portal-stat--time q-mt-sm">{{ weekTotal }}h</div>
        </div>
      </div>
    </div>

    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-7">
        <div class="portal-card portal-card--news q-pa-lg">
          <div class="row items-center q-mb-md">
            <q-icon name="campaign" size="20px" color="amber-8" class="q-mr-sm" />
            <span class="text-subtitle1 text-weight-bold">Latest News</span>
            <q-space />
            <q-btn flat dense label="View All" color="amber-9" to="/news" />
          </div>

          <q-list separator>
            <q-item
              v-for="post in recentNews"
              :key="post.id"
              clickable
              :to="`/news/${post.id}`"
              class="q-px-none"
            >
              <q-item-section>
                <q-item-label class="text-weight-medium">
                  {{ post.title }}
                </q-item-label>
                <q-item-label caption>
                  {{ post.excerpt }}
                </q-item-label>
              </q-item-section>
              <q-item-section side>
                <q-item-label caption>
                  {{ formatDate(post.publishedAt) }}
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </div>
      </div>

      <div class="col-12 col-md-5">
        <div class="portal-card portal-card--time q-pa-lg">
          <div class="row items-center q-mb-md">
            <q-icon name="schedule" size="20px" color="teal-7" class="q-mr-sm" />
            <span class="text-subtitle1 text-weight-bold">Today's Time</span>
            <q-space />
            <q-btn flat dense label="Log Hours" color="teal-8" to="/time" />
          </div>

          <q-list separator>
            <q-item v-for="entry in todayEntries" :key="entry.id" class="q-px-none">
              <q-item-section>
                <q-item-label class="text-weight-medium">
                  {{ entry.project }}
                </q-item-label>
                <q-item-label caption>
                  {{ entry.description }}
                </q-item-label>
              </q-item-section>
              <q-item-section side>
                <q-badge
                  :color="entry.status === 'approved' ? 'teal' : 'amber'"
                  :label="`${entry.hours}h`"
                />
              </q-item-section>
            </q-item>

            <q-item v-if="todayEntries.length === 0" class="q-px-none">
              <q-item-section>
                <q-item-label class="text-grey-5"> No hours logged today yet. </q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { currentUser } from 'src/data/currentUser'
import { employees } from 'src/data/employees'
import { newsPosts } from 'src/data/news'
import { timeEntries, getWeekTotal } from 'src/data/timeEntries'

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
})

const recentNews = computed(() => newsPosts.slice(0, 3))

const todayEntries = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  return timeEntries.filter((e) => e.date === today)
})

const weekTotal = computed(() => getWeekTotal('2026-02-03'))

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}
</script>
