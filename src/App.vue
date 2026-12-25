<template>
  <RouteProgressBar />
  <SiteHeader />
  <router-view v-slot="{ Component, route }">
    <Transition name="page-fade" mode="out-in">
      <div
        v-if="isRouteLoading"
        :key="`skeleton-${activeSkeleton}`"
        class="page-transition-wrapper"
      >
        <PageSkeleton :variant="activeSkeleton" />
      </div>
      <div
        v-else-if="Component"
        :key="route.path"
        class="page-transition-wrapper"
      >
        <component :is="Component" />
      </div>
    </Transition>
  </router-view>
  <SiteFooter />
</template>

<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';
import RouteProgressBar from './components/RouteProgressBar.vue';
import PageSkeleton from './components/PageSkeleton.vue';
import { useRouteLoading } from './composables/useRouteLoading';

const { isRouteLoading, activeSkeleton } = useRouteLoading();
</script>
