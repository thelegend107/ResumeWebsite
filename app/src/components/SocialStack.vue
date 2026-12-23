<script setup>
import SvgIcon from '@jamescoyle/vue-icon'
import { getIconPath } from '../utils'

defineProps({
  links: Array
})

const printUrl = (url) => url.replace(/^(https?:\/\/(www\.)?|mailto:)/, '').replace(/\/$/, '')
</script>

<template>
  <ul class="social-stack">
    <li v-for="link in links" :key="link.id" :class="{ 'no-print': link.name === 'PDF' }">
      <a
        :href="link.url"
        :aria-label="link.name"
        :title="link.name"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg-icon type="mdi" :path="getIconPath(link.name)" :size="24" />
        <span class="print-url">{{ printUrl(link.url) }}</span>
      </a>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.social-stack {
  display: flex;
  flex-wrap: wrap;
  margin: 0 0 0 -10px;
  padding: 0;
  list-style: none;
}

a {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  color: var(--text);

  &:hover {
    color: var(--primary);
  }
}

.print-url {
  display: none;
}

@media print {
  .social-stack {
    gap: 2pt 14pt;
    margin: 0;
  }

  a {
    display: inline;
    text-decoration: none;
  }

  svg,
  .no-print {
    display: none;
  }

  .print-url {
    display: inline;
    font-size: 9pt;
  }
}
</style>
