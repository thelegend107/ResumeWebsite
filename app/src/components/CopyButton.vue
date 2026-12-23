<script setup>
import { onUnmounted, ref } from 'vue'
import IconSwap from './IconSwap.vue'
import { controlIconSize, icons } from '../icons'

const props = defineProps({
  text: { type: String, required: true },
  label: { type: String, required: true }
})

const CONFIRMATION_MS = 2000

const canCopy = Boolean(navigator.clipboard)
const isCopied = ref(false)
const message = ref('')
let resetTimer = null

async function copy() {
  clearTimeout(resetTimer)
  try {
    await navigator.clipboard.writeText(props.text)
    isCopied.value = true
    message.value = 'Copied'
  } catch {
    isCopied.value = false
    message.value = "Couldn't copy"
  }
  resetTimer = setTimeout(() => {
    isCopied.value = false
    message.value = ''
  }, CONFIRMATION_MS)
}

onUnmounted(() => clearTimeout(resetTimer))
</script>

<template>
  <span v-if="canCopy" class="copy">
    <button :aria-label="label" :title="label" @click="copy">
      <IconSwap
        :from="icons.copy"
        :to="icons.done"
        :is-swapped="isCopied"
        :size="controlIconSize"
      />
    </button>
    <span role="status" class="message">{{ message }}</span>
  </span>
</template>

<style lang="scss" scoped>
.copy {
  position: relative;
  display: inline-flex;
  align-items: center;
}

button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-control);
  background: transparent;
  color: inherit;
  cursor: pointer;
  transition: transform 140ms var(--ease-out);

  &:active {
    transform: scale(0.94);
  }
}

.message {
  position: absolute;
  top: 100%;
  left: 50%;
  z-index: 2;
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-note);
  background: var(--text);
  color: var(--panel);
  font-size: var(--type-meta);
  font-weight: var(--weight-medium);
  white-space: nowrap;
  pointer-events: none;
  transform: translateX(-50%);

  &:empty {
    padding: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  button:active {
    transform: none;
  }
}

@media print {
  .copy {
    display: none;
  }
}
</style>
