<script setup>
import SvgIcon from '@jamescoyle/vue-icon'
import CopyButton from './CopyButton.vue'
import { getProfileIcon, profileIconSize } from '../icons'

defineProps({
  links: { type: Array, required: true }
})

const readableUrl = (url) => url.replace(/^(https?:\/\/(www\.)?|mailto:)/, '').replace(/\/$/, '')
</script>

<template>
  <ul class="social-stack">
    <li v-for="link in links" :key="link.id" :class="{ email: link.name === 'Email' }">
      <template v-if="link.name === 'Email'">
        <a :href="link.url">{{ readableUrl(link.url) }}</a>
        <CopyButton :text="readableUrl(link.url)" label="Copy email address" />
      </template>
      <a
        v-else
        class="icon"
        :href="link.url"
        :aria-label="link.name"
        :title="link.name"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg-icon type="mdi" :path="getProfileIcon(link.name)" :size="profileIconSize" />
        <span class="print-url">{{ readableUrl(link.url) }}</span>
      </a>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.social-stack {
  display: flex;
  flex-wrap: wrap;
  margin: 0;
  padding: 0;
  list-style: none;
}

.email {
  display: flex;
  flex-basis: 100%;
  align-items: center;
  gap: 0.25rem;
  color: var(--muted);

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-weight: var(--weight-medium);
    overflow-wrap: anywhere;
  }
}

@media screen and (min-width: 43.75em) and (max-width: 62.4375em) {
  .email {
    flex-basis: auto;
    margin-right: 1.5rem;
  }
}

.icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-left: -13px;
  margin-right: 13px;
  border-radius: var(--radius-control);
  color: var(--text);
  transition:
    transform 140ms var(--ease-out),
    color 140ms ease;

  &:active {
    transform: scale(0.94);
  }

  @media (prefers-reduced-motion: reduce) {
    &:active {
      transform: none;
    }
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--primary);
    }
  }
}

.print-url {
  display: none;
}

@media print {
  .social-stack {
    gap: 2pt 14pt;
  }

  .email {
    display: block;
    flex-basis: auto;
  }

  .email a,
  .icon {
    display: inline;
    min-height: 0;
    margin: 0;
    color: var(--text);
    font-size: 9pt;
    font-weight: 400;
    text-decoration: none;
  }

  svg {
    display: none;
  }

  .print-url {
    display: inline;
  }
}
</style>
