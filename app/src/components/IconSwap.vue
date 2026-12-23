<script setup>
import SvgIcon from '@jamescoyle/vue-icon'

defineProps({
  from: { type: String, required: true },
  to: { type: String, required: true },
  isSwapped: Boolean,
  size: { type: Number, required: true }
})
</script>

<template>
  <span class="icon-swap" :class="{ swapped: isSwapped }" aria-hidden="true">
    <span><svg-icon type="mdi" :path="from" :size="size" /></span>
    <span><svg-icon type="mdi" :path="to" :size="size" /></span>
  </span>
</template>

<style lang="scss" scoped>
.icon-swap {
  display: inline-grid;

  > span {
    display: grid;
    grid-area: 1 / 1;
    transition:
      opacity 160ms ease,
      transform var(--swap-duration, 200ms) var(--ease-out);
  }

  &:not(.swapped) > :last-child {
    opacity: 0;
    transform: scale(var(--swap-scale, 0.8)) rotate(calc(-1 * var(--swap-turn, 0deg)));
  }

  &.swapped > :first-child {
    opacity: 0;
    transform: scale(var(--swap-scale, 0.8)) rotate(var(--swap-turn, 0deg));
  }
}

@media (prefers-reduced-motion: reduce) {
  .icon-swap > span {
    transform: none !important;
  }
}
</style>
