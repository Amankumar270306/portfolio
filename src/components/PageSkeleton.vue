<template>
  <main class="skeleton-page" role="status" aria-busy="true" aria-label="Loading page content">
    <span class="sr-only">Loading page content...</span>

    <!-- HOME SKELETON -->
    <section v-if="variant === 'home'" class="container sk-hero">
      <div class="sk-hero-split">
        <div class="sk-hero-text">
          <div class="skeleton sk-eyebrow"></div>
          <div class="skeleton sk-h1 w-90"></div>
          <div class="skeleton sk-h1 w-80"></div>
          <div class="skeleton sk-h1 w-65"></div>

          <div class="sk-bio-group">
            <div class="skeleton skeleton-text w-100"></div>
            <div class="skeleton skeleton-text w-95"></div>
            <div class="skeleton skeleton-text w-80"></div>
          </div>

          <div class="sk-btn-row">
            <div class="skeleton sk-btn w-150"></div>
            <div class="skeleton sk-btn w-200"></div>
            <div class="skeleton sk-btn w-130"></div>
          </div>
        </div>

        <div class="sk-photo-col">
          <div class="sk-photo-frame">
            <div class="skeleton sk-photo-box"></div>
          </div>
        </div>
      </div>

      <div class="sk-metrics-bar">
        <div v-for="i in 5" :key="i" class="sk-metric-cell">
          <div class="skeleton sk-metric-label"></div>
          <div class="skeleton sk-metric-val"></div>
        </div>
      </div>
    </section>

    <!-- PROJECTS SKELETON -->
    <section v-else-if="variant === 'projects'" class="container sk-section sk-centered">
      <div class="skeleton sk-h1 sk-mx-auto w-50"></div>
      <div class="skeleton skeleton-text sk-mx-auto w-45 sk-mt-sm"></div>
      <div class="skeleton skeleton-text sk-mx-auto w-35 sk-mt-xs"></div>

      <div class="sk-projects-grid">
        <div v-for="i in 4" :key="i" class="sk-project-card">
          <div class="sk-browser-top">
            <div class="sk-dots">
              <span class="skeleton skeleton-circle sk-dot"></span>
              <span class="skeleton skeleton-circle sk-dot"></span>
              <span class="skeleton skeleton-circle sk-dot"></span>
            </div>
            <div class="skeleton sk-address"></div>
          </div>
          <div v-if="i <= 2" class="skeleton sk-project-media"></div>
          <div class="sk-project-body">
            <div class="sk-between">
              <div class="skeleton sk-tag-sm"></div>
              <div class="skeleton skeleton-pill w-70"></div>
            </div>
            <div class="skeleton sk-card-title w-75 sk-mt-sm"></div>
            <div class="skeleton sk-subtitle w-35"></div>
            <div class="skeleton skeleton-text w-100 sk-mt-sm"></div>
            <div class="skeleton skeleton-text w-85"></div>
            <div class="sk-chip-row sk-mt-sm">
              <div v-for="c in 4" :key="c" class="skeleton sk-chip"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- EDUCATION SKELETON -->
    <section v-else-if="variant === 'education'" class="container sk-section">
      <div class="skeleton sk-eyebrow"></div>
      <div class="skeleton sk-h1 w-55"></div>
      <div class="skeleton sk-h1 w-45"></div>
      <div class="sk-bio-group w-65">
        <div class="skeleton skeleton-text w-100"></div>
        <div class="skeleton skeleton-text w-80"></div>
      </div>

      <div class="sk-metrics-bar">
        <div v-for="i in 4" :key="i" class="sk-metric-cell">
          <div class="skeleton sk-metric-label"></div>
          <div class="skeleton sk-metric-val"></div>
        </div>
      </div>

      <div class="sk-card-lg">
        <div class="sk-between sk-wrap">
          <div class="sk-stack w-65">
            <div class="skeleton sk-tag-sm"></div>
            <div class="skeleton sk-card-title w-85"></div>
            <div class="skeleton sk-subtitle w-50"></div>
          </div>
          <div class="skeleton sk-cgpa-box"></div>
        </div>
        <div class="sk-levels-grid">
          <div v-for="i in 3" :key="i" class="sk-level-box">
            <div class="skeleton skeleton-pill w-110"></div>
            <div class="skeleton sk-card-title w-65 sk-mt-sm"></div>
            <div class="skeleton skeleton-text w-100"></div>
            <div class="skeleton skeleton-text w-90"></div>
            <div class="skeleton skeleton-text w-75"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- EXPERIENCE SKELETON -->
    <section v-else-if="variant === 'experience'" class="container sk-section">
      <div class="skeleton sk-eyebrow"></div>
      <div class="skeleton sk-h1 w-45"></div>
      <div class="skeleton sk-h1 w-35"></div>
      <div class="sk-bio-group w-65">
        <div class="skeleton skeleton-text w-100"></div>
        <div class="skeleton skeleton-text w-85"></div>
      </div>

      <div class="sk-metrics-bar">
        <div v-for="i in 4" :key="i" class="sk-metric-cell">
          <div class="skeleton sk-metric-label"></div>
          <div class="skeleton sk-metric-val"></div>
        </div>
      </div>

      <div class="sk-pill-row">
        <div v-for="i in 3" :key="i" class="skeleton skeleton-pill w-150"></div>
      </div>

      <div class="sk-timeline-list">
        <div v-for="i in 2" :key="i" class="sk-timeline-row">
          <div class="sk-time-rail">
            <div class="skeleton sk-subtitle w-90"></div>
            <div class="skeleton sk-metric-label w-65"></div>
          </div>
          <div class="sk-axis-rail">
            <span class="skeleton skeleton-circle sk-axis-dot"></span>
          </div>
          <div class="sk-timeline-card">
            <div class="sk-between">
              <div class="skeleton skeleton-pill w-150"></div>
              <div class="skeleton sk-tag-sm"></div>
            </div>
            <div class="skeleton sk-card-title w-75 sk-mt-sm"></div>
            <div class="skeleton sk-subtitle w-55"></div>
            <div class="skeleton skeleton-text w-100 sk-mt-sm"></div>
            <div class="skeleton skeleton-text w-85"></div>
            <div class="sk-chip-row sk-mt-sm">
              <div v-for="c in 4" :key="c" class="skeleton sk-chip"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PROFILES SKELETON -->
    <section v-else-if="variant === 'profiles'" class="container sk-section">
      <div class="skeleton sk-eyebrow"></div>
      <div class="skeleton sk-h1 w-50"></div>
      <div class="skeleton sk-h1 w-40"></div>
      <div class="sk-bio-group w-65">
        <div class="skeleton skeleton-text w-100"></div>
        <div class="skeleton skeleton-text w-80"></div>
      </div>

      <div class="sk-pill-row">
        <div v-for="i in 4" :key="i" class="skeleton skeleton-pill w-150"></div>
      </div>

      <div class="sk-three-grid">
        <div v-for="i in 3" :key="i" class="sk-cp-card">
          <div class="sk-between">
            <div class="skeleton sk-icon-sq"></div>
            <div class="skeleton skeleton-pill w-90"></div>
          </div>
          <div class="skeleton sk-card-title w-55 sk-mt-sm"></div>
          <div class="skeleton sk-tag-sm w-45"></div>
          <div class="sk-score-box">
            <div class="sk-between">
              <div class="skeleton sk-tag-sm w-35"></div>
              <div class="skeleton skeleton-pill w-70"></div>
            </div>
            <div class="skeleton sk-score-num"></div>
            <div class="sk-submetrics-row">
              <div v-for="m in 3" :key="m" class="skeleton sk-submetric-item"></div>
            </div>
          </div>
          <div class="skeleton skeleton-text w-100"></div>
          <div class="skeleton skeleton-text w-80"></div>
          <div class="skeleton sk-btn w-100 sk-mt-sm"></div>
        </div>
      </div>
    </section>

    <!-- CONTACT SKELETON -->
    <section v-else-if="variant === 'contact'" class="container sk-section">
      <div class="sk-contact-split">
        <div class="sk-contact-left">
          <div class="skeleton sk-h1 w-65"></div>
          <div class="skeleton sk-h1 w-80"></div>
          <div class="skeleton sk-h1 w-70"></div>
          <div class="sk-bio-group">
            <div class="skeleton skeleton-text w-100"></div>
            <div class="skeleton skeleton-text w-90"></div>
            <div class="skeleton skeleton-text w-65"></div>
          </div>
          <div class="sk-contact-list">
            <div v-for="i in 2" :key="i" class="sk-contact-item">
              <div class="skeleton skeleton-circle sk-icon-circle"></div>
              <div class="sk-stack w-65">
                <div class="skeleton sk-metric-label w-35"></div>
                <div class="skeleton sk-subtitle w-85"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="sk-contact-right">
          <div class="skeleton sk-tag-sm w-35 sk-mb-md"></div>
          <div class="sk-two-grid">
            <div v-for="i in 4" :key="i" class="sk-grid-card">
              <div class="sk-contact-item">
                <div class="skeleton skeleton-circle sk-icon-circle"></div>
                <div class="skeleton sk-card-title w-55"></div>
              </div>
              <div class="skeleton skeleton-text w-90 sk-mt-sm"></div>
              <div class="skeleton sk-subtitle w-65 sk-mt-sm"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- DEFAULT SKELETON -->
    <section v-else class="container sk-section">
      <div class="skeleton sk-eyebrow"></div>
      <div class="skeleton sk-h1 w-55"></div>
      <div class="sk-bio-group w-65">
        <div class="skeleton skeleton-text w-100"></div>
        <div class="skeleton skeleton-text w-80"></div>
      </div>
      <div class="sk-three-grid sk-mt-lg">
        <div v-for="i in 3" :key="i" class="sk-grid-card">
          <div class="skeleton sk-card-title w-65"></div>
          <div class="skeleton skeleton-text w-100 sk-mt-sm"></div>
          <div class="skeleton skeleton-text w-85"></div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import type { SkeletonVariant } from '../composables/useRouteLoading';

withDefaults(
  defineProps<{
    variant?: SkeletonVariant;
  }>(),
  {
    variant: 'default'
  }
);
</script>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.skeleton-page {
  min-height: calc(100vh - 80px);
}

.sk-hero {
  padding-top: 4rem;
  padding-bottom: 3.5rem;
}

.sk-section {
  padding-top: 4.5rem;
  padding-bottom: 4rem;
}

.sk-centered {
  text-align: center;
}

.sk-mx-auto {
  margin-left: auto;
  margin-right: auto;
}

.sk-mt-xs { margin-top: 0.5rem; }
.sk-mt-sm { margin-top: 1rem; }
.sk-mt-lg { margin-top: 3rem; }
.sk-mb-md { margin-bottom: 1.5rem; }

.w-35 { width: 35%; }
.w-40 { width: 40%; }
.w-45 { width: 45%; }
.w-50 { width: 50%; }
.w-55 { width: 55%; }
.w-65 { width: 65%; }
.w-70 { width: 70px; }
.w-75 { width: 75%; }
.w-80 { width: 80%; }
.w-85 { width: 85%; }
.w-90 { width: 90%; }
.w-95 { width: 95%; }
.w-100 { width: 100%; }
.w-110 { width: 110px; }
.w-130 { width: 130px; }
.w-150 { width: 150px; }
.w-200 { width: 200px; }

.sk-eyebrow {
  width: 260px;
  max-width: 80%;
  height: 0.85rem;
  margin-bottom: 1.5rem;
}

.sk-h1 {
  height: clamp(2.4rem, 4vw, 3.4rem);
  margin-bottom: 0.7rem;
  border-radius: 6px;
}

.sk-bio-group {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  margin-top: 1.75rem;
  margin-bottom: 2.25rem;
}

.sk-btn-row {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.sk-btn {
  height: 44px;
  border-radius: 2px;
}

.sk-hero-split {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4.5rem;
}

.sk-hero-text {
  flex: 1.2;
  max-width: 650px;
}

.sk-photo-col {
  flex: 0.8;
  display: flex;
  justify-content: center;
}

.sk-photo-frame {
  padding: 1rem;
  border: 1px solid var(--border-dark);
  background: rgba(255, 255, 255, 0.015);
  width: 100%;
  max-width: 390px;
}

.sk-photo-box {
  width: 100%;
  aspect-ratio: 4 / 5;
  border-radius: 2px;
}

.sk-metrics-bar {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
  margin-top: 3rem;
  padding: 1.35rem 2rem;
  border: 1px solid var(--border-dark);
  background: rgba(255, 255, 255, 0.02);
  border-radius: 4px;
}

.sk-metric-cell {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.sk-metric-label {
  height: 0.65rem;
  width: 60%;
}

.sk-metric-val {
  height: 1rem;
  width: 85%;
}

.sk-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.sk-wrap {
  flex-wrap: wrap;
}

.sk-stack {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.sk-tag-sm {
  height: 0.7rem;
  width: 110px;
}

.sk-card-title {
  height: 1.35rem;
}

.sk-subtitle {
  height: 0.85rem;
}

.sk-chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.sk-chip {
  height: 1.45rem;
  width: 68px;
  border-radius: 4px;
}

/* Projects */
.sk-projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  max-width: 1100px;
  margin: 3.5rem auto 0;
  text-align: left;
}

.sk-project-card {
  border: 1px solid var(--border-dark);
  border-radius: 10px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.015);
}

.sk-browser-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.6rem 0.9rem;
  border-bottom: 1px solid var(--border-dark);
  background: #141414;
}

.sk-dots {
  display: flex;
  gap: 5px;
}

.sk-dot {
  width: 8px;
  height: 8px;
}

.sk-address {
  width: 150px;
  height: 0.75rem;
}

.sk-project-media {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 0;
}

.sk-project-body {
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

/* Education */
.sk-card-lg {
  margin-top: 3rem;
  padding: 2.5rem;
  border: 1px solid var(--border-dark);
  background: var(--card-bg-dark);
}

.sk-cgpa-box {
  width: 140px;
  height: 92px;
  border-radius: 4px;
}

.sk-levels-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-top: 2.5rem;
}

.sk-level-box {
  padding: 1.5rem;
  border: 1px solid var(--border-dark);
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

/* Experience */
.sk-pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: 2rem;
  margin-bottom: 3rem;
}

.sk-timeline-list {
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
}

.sk-timeline-row {
  display: grid;
  grid-template-columns: 160px 32px 1fr;
  gap: 1.25rem;
  align-items: start;
}

.sk-time-rail {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.45rem;
  padding-top: 0.5rem;
}

.sk-axis-rail {
  display: flex;
  justify-content: center;
  padding-top: 0.65rem;
}

.sk-axis-dot {
  width: 14px;
  height: 14px;
}

.sk-timeline-card {
  padding: 2rem;
  border: 1px solid var(--border-dark);
  background: var(--card-bg-dark);
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

/* Profiles */
.sk-three-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.75rem;
}

.sk-cp-card {
  padding: 2rem;
  border: 1px solid var(--border-dark);
  background: var(--card-bg-dark);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.sk-icon-sq {
  width: 48px;
  height: 48px;
  border-radius: 10px;
}

.sk-score-box {
  padding: 1.25rem;
  border: 1px solid var(--border-dark);
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin: 0.5rem 0;
}

.sk-score-num {
  height: 2.4rem;
  width: 45%;
  margin: 0.25rem auto;
}

.sk-submetrics-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.65rem;
}

.sk-submetric-item {
  height: 2.2rem;
}

/* Contact */
.sk-contact-split {
  display: flex;
  gap: 4rem;
}

.sk-contact-left {
  flex: 0 0 380px;
}

.sk-contact-right {
  flex: 1;
}

.sk-contact-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 2rem;
}

.sk-contact-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.sk-icon-circle {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
}

.sk-two-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.sk-grid-card {
  padding: 2rem;
  border: 1px solid var(--border-dark);
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

/* Responsive */
@media (max-width: 960px) {
  .sk-hero-split {
    flex-direction: column-reverse;
    gap: 2.5rem;
  }

  .sk-hero-text {
    width: 100%;
  }

  .sk-levels-grid,
  .sk-three-grid {
    grid-template-columns: 1fr;
  }

  .sk-contact-split {
    flex-direction: column;
    gap: 2.5rem;
  }

  .sk-contact-left {
    flex: auto;
    width: 100%;
  }
}

@media (max-width: 820px) {
  .sk-projects-grid,
  .sk-two-grid {
    grid-template-columns: 1fr;
  }

  .sk-timeline-row {
    grid-template-columns: 1fr;
  }

  .sk-time-rail {
    align-items: flex-start;
  }

  .sk-axis-rail {
    display: none;
  }
}
</style>

