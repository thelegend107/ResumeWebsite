<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
import { displayDate } from '../utils'

defineProps({
  certificates: { type: Array, required: true }
})
</script>

<template>
  <section>
    <h2>Certificates</h2>
    <ul class="rows">
      <li v-for="cert in certificates" :key="cert.id" class="entry">
        <p class="dates">{{ cert.issueDate ? displayDate(cert.issueDate) : '' }}</p>
        <div>
          <h3>
            <a v-if="cert.url" :href="cert.url" target="_blank" rel="noopener noreferrer">{{
              cert.name
            }}</a>
            <template v-else>{{ cert.name }}</template>
          </h3>
          <p v-if="cert.issuedBy" class="meta">{{ cert.issuedBy }}</p>
          <p v-if="cert.certificateId" class="meta id">ID {{ cert.certificateId }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>

<style lang="scss" scoped>
.id {
  overflow-wrap: anywhere;
}

@media (pointer: coarse) {
  a {
    display: inline-block;
    padding-block: 0.5rem;
  }
}
</style>
