<template>
  <q-layout view="lHh Lpr lFf">
    <q-header class="portal-header" bordered>
      <q-toolbar>
        <q-btn flat dense round icon="menu" color="grey-8" @click="toggleLeftDrawer" />

        <q-toolbar-title class="text-weight-bold">
          {{ currentPageTitle }}
        </q-toolbar-title>

        <q-space />

        <div class="row items-center q-gutter-sm">
          <span class="text-body2 text-grey-7 gt-xs">
            {{ currentUser.firstName }} {{ currentUser.lastName }}
          </span>
          <q-avatar size="32px">
            <img :src="currentUser.avatar" />
          </q-avatar>
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered class="portal-sidebar">
      <div class="q-pa-md q-pb-sm">
        <div class="text-h6 text-white text-weight-bold">Acme Portal</div>
        <div class="text-caption" style="color: rgba(255, 255, 255, 0.4)">Internal Company Hub</div>
      </div>

      <q-separator dark class="q-my-sm" style="opacity: 0.1" />

      <div class="sidebar-header">Navigation</div>

      <q-list>
        <NavigationLink v-for="link in navigationLinks" :key="link.path" v-bind="link" />
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import NavigationLink from 'components/NavigationLink.vue'
import { currentUser, navigationLinks } from '@acme/common'

const route = useRoute()

const currentPageTitle = computed(() => {
  const match = navigationLinks.find((link) => {
    if (link.path === '/') return route.path === '/'
    return route.path === link.path || route.path.startsWith(link.path + '/')
  })
  return match?.title ?? 'Acme Portal'
})

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>
