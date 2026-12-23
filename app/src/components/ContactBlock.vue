<script setup>
import SvgIcon from '@jamescoyle/vue-icon'
import CopyButton from './CopyButton.vue'
import { controlIconSize, getProfileIcon } from '../icons'

defineProps({
  email: { type: String, required: true },
  profiles: { type: Array, required: true }
})
</script>

<template>
  <section class="contact frame contours">
    <div>
      <h2>Get in touch</h2>
      <p>
        <a :href="'mailto:' + email">{{ email }}</a>
        <CopyButton :text="email" label="Copy email address" />
      </p>
    </div>
    <ul v-if="profiles.length">
      <li v-for="profile in profiles" :key="profile.id">
        <a :href="profile.url" target="_blank" rel="noopener noreferrer">
          <svg-icon type="mdi" :path="getProfileIcon(profile.name)" :size="controlIconSize" />
          {{ profile.name }}
        </a>
      </li>
    </ul>
  </section>
</template>

<style lang="scss" scoped>
.contact {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  align-items: last baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: clamp(1.25rem, 5vw, 2.5rem);
  border-radius: var(--radius-surface);
  background: var(--panel);
  --map: right -495px / 60rem;
  --peak: 0% 100%;
}

.contact h2 {
  margin-bottom: 0.5rem;
}

p {
  display: flex;
  flex-wrap: wrap;
  align-items: center;

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-size: clamp(0.9375rem, 4.9vw, 1.5rem);
    font-weight: var(--weight-medium);
    letter-spacing: -0.01em;
    text-decoration-color: var(--primary);
    overflow-wrap: anywhere;
  }
}

a {
  color: var(--text);
  transition: color 140ms ease;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--primary);
    }
  }
}

ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0 clamp(0.75rem, 4vw, 1.5rem);
  margin: 0;
  padding: 0;
  list-style: none;

  a {
    display: inline-flex;
    align-items: center;
    gap: clamp(0.25rem, 1.8vw, 0.5rem);
    min-height: 44px;
    font-weight: var(--weight-medium);
    text-decoration: none;
  }
}

@media screen and (prefers-reduced-motion: no-preference) {
  .contact::before {
    animation: none;
  }

  @supports (animation-timeline: view()) {
    .contact::before {
      animation: spread linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 100%;
    }
  }
}

@media print {
  .contact {
    display: none;
  }
}
</style>
