<template>
  <q-item clickable :to="to" :class="{ 'nav-active': isActive }">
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

const props = defineProps({
  title: { type: String, required: true },
  caption: { type: String, default: '' },
  icon: { type: String, default: '' },
  to: { type: String, required: true },
  exact: { type: Boolean, default: false },
})

const route = useRoute()

const isActive = computed(() => {
  if (props.exact) return route.path === props.to
  return route.path === props.to || route.path.startsWith(props.to + '/')
})
</script>
