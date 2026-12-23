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
</script>

<template>
  <section>
    <h2>About</h2>
    <p v-for="(text, index) in paragraphs" :key="index">{{ text }}</p>
  </section>
</template>

<style lang="scss" scoped>
p {
  max-width: 54ch;
  line-height: 1.6;
  text-wrap: pretty;

  & + p {
    margin-top: 1rem;
  }
}

@media screen and (min-width: 43.75em) {
  p {
    font-size: var(--type-lead);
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
