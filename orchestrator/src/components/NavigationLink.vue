<template>
  <q-item clickable v-bind="linkProps" :class="{ 'nav-active': isActive }">
    <q-item-section v-if="icon" avatar>
      <q-icon :name="icon" />
    </q-item-section>

    <q-item-section>
      <q-item-label>{{ title }}</q-item-label>
      <q-item-label caption>{{ caption }}</q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const MY_APP = 'host'
const newsBase = import.meta.env.VITE_NEWS_BASE || ''

const props = defineProps({
  title: { type: String, required: true },
  caption: { type: String, default: '' },
  icon: { type: String, default: '' },
  path: { type: String, required: true },
  app: { type: String, required: true },
})

const route = useRoute()

const isLocal = computed(() => props.app === MY_APP)

const linkProps = computed(() => {
  if (isLocal.value) {
    return { to: props.path }
  }
  return { href: newsBase + props.path }
})

const isActive = computed(() => {
  if (!isLocal.value) return false
  if (props.path === '/') return route.path === '/'
  return route.path === props.path || route.path.startsWith(props.path + '/')
})
</script>
