<template>
  <q-page padding>
    <div v-if="post">
      <q-btn
        flat
        no-caps
        icon="arrow_back"
        label="Back to News"
        color="grey-7"
        class="q-mb-md"
        to="/news"
      />

      <div class="portal-card portal-card--news q-pa-xl" style="max-width: 720px">
        <q-badge
          :color="categoryColor(post.category)"
          :label="post.category"
          class="portal-badge q-mb-md"
        />

        <div class="text-h4 text-weight-bold q-mb-sm">
          {{ post.title }}
        </div>

        <div class="text-body2 q-mb-lg" style="color: var(--portal-text-muted)">
          {{ formatDate(post.publishedAt) }}
        </div>

        <div
          v-if="author"
          class="row items-center q-pa-md q-mb-lg"
          style="background: var(--portal-surface); border-radius: var(--portal-radius)"
        >
          <q-avatar size="40px" class="q-mr-md">
            <img :src="author.avatar" />
          </q-avatar>
          <div>
            <div class="text-body2 text-weight-bold">
              {{ author.firstName }} {{ author.lastName }}
            </div>
            <div class="text-caption" style="color: var(--portal-text-muted)">
              {{ author.position }}
            </div>
          </div>
        </div>

        <div class="text-body1" style="line-height: 1.8; white-space: pre-line">
          {{ post.content }}
        </div>
      </div>
    </div>

    <div v-else class="text-center q-pa-xl">
      <q-icon name="article" size="48px" color="grey-4" />
      <div class="text-body1 text-grey-5 q-mt-md">Post not found.</div>
      <q-btn flat label="Back to News" color="amber-9" to="/news" class="q-mt-sm" />
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getNewsById } from 'src/data/news'
import { getEmployeeById } from 'src/data/employees'

const route = useRoute()

const post = computed(() => getNewsById(Number(route.params.id)))

const author = computed(() => (post.value ? getEmployeeById(post.value.authorId) : null))

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function categoryColor(category) {
  const colors = {
    company: 'amber-8',
    engineering: 'indigo-6',
    hr: 'teal-7',
    general: 'grey-7',
  }
  return colors[category] || 'grey-7'
}
</script>
