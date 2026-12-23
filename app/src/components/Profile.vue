<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
const props = defineProps({
  user: { type: Object, required: true }
})

// The database stores line breaks as <br>: a double one starts a new paragraph
const paragraphs = props.user.description
  .split(/(?:<br\s*\/?>\s*){2,}/i)
  .map((x) => x.replace(/<br\s*\/?>/gi, ' ').trim())
  .filter(Boolean)
  .map((x) => x.split(/(\S+-\S+)/))
</script>

<template>
  <section>
    <h2>About</h2>
    <p v-for="(parts, index) in paragraphs" :key="index">
      <template v-for="(part, position) in parts" :key="position"
        ><span v-if="position % 2" class="hyphenated">{{ part }}</span
        ><template v-else>{{ part }}</template></template
      >
    </p>
  </section>
</template>

<style lang="scss" scoped>
p {
  text-wrap: pretty;

  & + p {
    margin-top: 1rem;
  }
}

@media screen {
  .hyphenated {
    white-space: nowrap;
  }

  h2 {
    position: absolute;
    clip-path: inset(50%);
  }

  p {
    max-width: 54ch;
    font-size: var(--type-lead);
    line-height: 1.6;
  }

  h2 + p {
    max-width: 44ch;
    font-size: var(--type-statement);
    font-weight: var(--weight-medium);
    line-height: 1.25;
    letter-spacing: -0.02em;
  }
}

@media print {
  p {
    max-width: none;
    font-size: 10pt;
    line-height: 1.45;
  }
}
</style>
