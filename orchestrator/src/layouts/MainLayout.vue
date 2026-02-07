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
        <NavigationLink v-for="link in navigationLinks" :key="link.to" v-bind="link" />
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
import { currentUser } from 'src/data/currentUser'

const navigationLinks = [
  {
    title: 'Dashboard',
    caption: 'Overview',
    icon: 'dashboard',
    to: '/',
    exact: true,
  },
  {
    title: 'News',
    caption: 'Company announcements',
    icon: 'campaign',
    to: '/news',
  },
  {
    title: 'Time Tracking',
    caption: 'Log your hours',
    icon: 'schedule',
    to: '/time',
  },
  {
    title: 'Directory',
    caption: 'Find colleagues',
    icon: 'people',
    to: '/directory',
  },
]

const route = useRoute()

const currentPageTitle = computed(() => {
  const match = navigationLinks.find((link) => {
    if (link.exact) return route.path === link.to
    return route.path === link.to || route.path.startsWith(link.to + '/')
  })
  return match?.title ?? 'Acme Portal'
})

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>
