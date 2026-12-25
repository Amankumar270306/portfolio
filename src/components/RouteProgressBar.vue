<template>
  <div
    class="route-progress-track"
    :class="{ 'is-visible': showProgressBar }"
    role="progressbar"
    aria-label="Page loading progress"
    :aria-valuenow="Math.round(progress)"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <div
      class="route-progress-fill"
      :style="{ transform: `scaleX(${Math.min(1, progress / 100)})` }"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { useRouteLoading } from '../composables/useRouteLoading';

const { progress, showProgressBar } = useRouteLoading();
</script>

<style scoped>
.route-progress-track {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  z-index: 250;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.route-progress-track.is-visible {
  opacity: 1;
}

.route-progress-fill {
  width: 100%;
  height: 100%;
  transform-origin: left center;
  background: linear-gradient(90deg, rgba(212, 175, 55, 0.55), var(--accent-gold), #f3d77c);
  box-shadow: 0 0 10px rgba(212, 175, 55, 0.55);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

@media (prefers-reduced-motion: reduce) {
  .route-progress-fill {
    transition: none;
  }
}
</style>

