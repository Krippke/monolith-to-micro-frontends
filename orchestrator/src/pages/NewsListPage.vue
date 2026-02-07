<template>
  <q-page padding>
    <div class="q-mb-lg">
      <div class="portal-page-title">News & Announcements</div>
      <div class="portal-page-subtitle">Stay up to date with what's happening at Acme.</div>
    </div>

    <div class="q-mb-md">
      <q-btn-toggle
        v-model="selectedCategory"
        no-caps
        rounded
        unelevated
        toggle-color="amber-8"
        color="white"
        text-color="grey-8"
        :options="categoryOptions"
        class="text-weight-medium"
      />
    </div>

    <div v-if="featuredPost" class="q-mb-lg">
      <div
        class="portal-card portal-card--news q-pa-lg cursor-pointer"
        @click="$router.push(`/news/${featuredPost.id}`)"
      >
        <q-badge color="amber-8" label="Featured" class="q-mb-sm" />
        <div class="text-h5 text-weight-bold q-mb-sm">
          {{ featuredPost.title }}
        </div>
        <div class="text-body1 q-mb-md" style="color: var(--portal-text-muted)">
          {{ featuredPost.excerpt }}
        </div>
        <div class="row items-center q-gutter-sm">
          <q-avatar size="28px">
            <img :src="getAuthor(featuredPost.authorId)?.avatar" />
          </q-avatar>
          <span class="text-body2 text-weight-medium">
            {{ getAuthorName(featuredPost.authorId) }}
          </span>
          <span class="text-body2" style="color: var(--portal-text-muted)">
            &middot; {{ formatDate(featuredPost.publishedAt) }}
          </span>
        </div>
      </div>
    </div>

    <div class="row q-col-gutter-md">
      <div v-for="post in regularPosts" :key="post.id" class="col-12 col-sm-6">
        <div
          class="portal-card portal-card--news q-pa-lg cursor-pointer full-height"
          @click="$router.push(`/news/${post.id}`)"
        >
          <q-badge
            :color="categoryColor(post.category)"
            :label="post.category"
            class="portal-badge q-mb-sm"
          />
          <div class="text-subtitle1 text-weight-bold q-mb-xs">
            {{ post.title }}
          </div>
          <div class="text-body2 q-mb-md" style="color: var(--portal-text-muted)">
            {{ post.excerpt }}
          </div>
          <q-space />
          <div class="row items-center q-gutter-sm">
            <q-avatar size="24px">
              <img :src="getAuthor(post.authorId)?.avatar" />
            </q-avatar>
            <span class="text-caption text-weight-medium">
              {{ getAuthorName(post.authorId) }}
            </span>
            <span class="text-caption" style="color: var(--portal-text-muted)">
              &middot; {{ formatDate(post.publishedAt) }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div v-if="filteredPosts.length === 0" class="text-center q-pa-xl">
      <q-icon name="article" size="48px" color="grey-4" />
      <div class="text-body1 text-grey-5 q-mt-md">No posts in this category.</div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { newsPosts, categories } from 'src/data/news'
import { getEmployeeById } from 'src/data/employees'

const selectedCategory = ref('all')

const categoryOptions = computed(() => [
  { label: 'All', value: 'all' },
  ...categories.map((c) => ({
    label: c.charAt(0).toUpperCase() + c.slice(1),
    value: c,
  })),
])

const filteredPosts = computed(() => {
  if (selectedCategory.value === 'all') return newsPosts
  return newsPosts.filter((p) => p.category === selectedCategory.value)
})

const featuredPost = computed(() => filteredPosts.value.find((p) => p.featured))

const regularPosts = computed(() => filteredPosts.value.filter((p) => !p.featured))

function getAuthor(id) {
  return getEmployeeById(id)
}

function getAuthorName(id) {
  const author = getEmployeeById(id)
  return author ? `${author.firstName} ${author.lastName}` : 'Unknown'
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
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
