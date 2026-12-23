<script setup>
import { icons } from '../icons'

defineProps({
  size: { type: Number, required: true }
})

const arrowStart = icons.save.lastIndexOf('M')
const tray = icons.save.slice(0, arrowStart)
const arrow = icons.save.slice(arrowStart)
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path :d="tray" />
    <path class="arrow" :d="arrow" />
  </svg>
</template>

<style lang="scss" scoped>
svg {
  translate: 0 1px;
}

.arrow {
  transition: transform 160ms var(--ease-out);
}

@media (prefers-reduced-motion: no-preference) {
  :active > svg > .arrow {
    transform: translateY(2px);
  }

  @media (hover: hover) and (pointer: fine) {
    :hover > svg > .arrow {
      transform: translateY(2px);
    }
  }
}
</style>
