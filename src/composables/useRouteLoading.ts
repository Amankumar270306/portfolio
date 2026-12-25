import { ref } from 'vue';

export type SkeletonVariant =
  | 'home'
  | 'projects'
  | 'education'
  | 'experience'
  | 'profiles'
  | 'contact'
  | 'default';

const isRouteLoading = ref(false);
const activeSkeleton = ref<SkeletonVariant>('default');
const progress = ref(0);
const showProgressBar = ref(false);

let progressTimer: number | null = null;
let hideBarTimer: number | null = null;
let finishLoadingTimer: number | null = null;
let navStartTime = 0;

// Keep skeleton visible long enough to complete its entrance and shimmer smoothly
// instead of flashing for a single frame on cached local navigations.
const MIN_SKELETON_MS = 420;

const KNOWN_VARIANTS = new Set<SkeletonVariant>([
  'home',
  'projects',
  'education',
  'experience',
  'profiles',
  'contact'
]);

const resolveVariant = (routeName: string | symbol | null | undefined): SkeletonVariant => {
  if (typeof routeName === 'string' && KNOWN_VARIANTS.has(routeName as SkeletonVariant)) {
    return routeName as SkeletonVariant;
  }
  return 'default';
};

const clearTimers = () => {
  if (progressTimer !== null) {
    window.clearInterval(progressTimer);
    progressTimer = null;
  }
  if (hideBarTimer !== null) {
    window.clearTimeout(hideBarTimer);
    hideBarTimer = null;
  }
  if (finishLoadingTimer !== null) {
    window.clearTimeout(finishLoadingTimer);
    finishLoadingTimer = null;
  }
};

export const startRouteLoading = (routeName?: string | symbol | null) => {
  clearTimers();
  navStartTime = performance.now();
  activeSkeleton.value = resolveVariant(routeName);
  isRouteLoading.value = true;
  showProgressBar.value = true;
  progress.value = 18;

  progressTimer = window.setInterval(() => {
    if (progress.value < 88) {
      const remaining = 90 - progress.value;
      progress.value += Math.max(1.5, remaining * 0.18);
    }
  }, 90);
};

export const finishRouteLoading = () => {
  const elapsed = performance.now() - navStartTime;
  const remainingMs = Math.max(0, MIN_SKELETON_MS - elapsed);

  const complete = () => {
    if (progressTimer !== null) {
      window.clearInterval(progressTimer);
      progressTimer = null;
    }

    progress.value = 100;
    isRouteLoading.value = false;

    hideBarTimer = window.setTimeout(() => {
      showProgressBar.value = false;
      progress.value = 0;
      hideBarTimer = null;
    }, 260);
  };

  if (finishLoadingTimer !== null) {
    window.clearTimeout(finishLoadingTimer);
  }

  if (remainingMs > 0) {
    finishLoadingTimer = window.setTimeout(() => {
      finishLoadingTimer = null;
      complete();
    }, remainingMs);
  } else {
    complete();
  }
};

export function useRouteLoading() {
  return {
    isRouteLoading,
    activeSkeleton,
    progress,
    showProgressBar
  };
}
