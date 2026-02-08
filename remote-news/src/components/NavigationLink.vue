<template>
  <q-item
    clickable
    v-bind="linkProps"
    :class="{ 'nav-active': isActive }"
  >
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

const MY_APP = 'news'
const ROUTER_BASE = '/news'
const hostBase = import.meta.env.VITE_HOST_BASE || ''

const props = defineProps({
  title: { type: String, required: true },
  caption: { type: String, default: '' },
  icon: { type: String, default: '' },
  path: { type: String, required: true },
  app: { type: String, required: true },
})

const route = useRoute()

const isLocal = computed(() => props.app === MY_APP)

const routerPath = computed(() => {
  if (!isLocal.value) return null
  const stripped = props.path.slice(ROUTER_BASE.length)
  return stripped || '/'
})

const linkProps = computed(() => {
  if (isLocal.value) {
    return { to: routerPath.value }
  }
  return { href: hostBase + props.path }
})

const isActive = computed(() => {
  if (!isLocal.value) return false
  if (routerPath.value === '/') return true
  return route.path.startsWith(routerPath.value)
})
</script>
