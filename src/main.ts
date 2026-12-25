import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './style.css';

const app = createApp(App);

const fadeUpObservers = new WeakMap<HTMLElement, IntersectionObserver>();

app.directive('fade-up', {
  mounted(el: HTMLElement) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { root: null, rootMargin: '0px', threshold: 0.08 });

    fadeUpObservers.set(el, observer);
    observer.observe(el);
  },
  unmounted(el: HTMLElement) {
    const observer = fadeUpObservers.get(el);
    if (observer) {
      observer.disconnect();
      fadeUpObservers.delete(el);
    }
  }
});

app.use(router);
app.mount('#app');
