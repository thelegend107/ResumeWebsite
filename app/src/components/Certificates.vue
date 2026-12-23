<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
import { displayDate, uniqueArray } from '../utils'

const props = defineProps({
  certificates: { type: Array, required: true }
})

const groups = uniqueArray(props.certificates.map((x) => x.issuedBy)).map((issuer) => ({
  issuer,
  certificates: props.certificates.filter((x) => x.issuedBy === issuer)
}))
</script>

<template>
  <section>
    <h2>Certificates</h2>
    <div v-for="group in groups" :key="group.issuer" class="group">
      <h3>{{ group.issuer }}</h3>
      <ul>
        <li v-for="cert in group.certificates" :key="cert.id">
          <a v-if="cert.url" :href="cert.url" target="_blank" rel="noopener noreferrer">{{
            cert.name
          }}</a>
          <span v-else class="name">{{ cert.name }}</span>
          <p class="meta">
            <span v-if="cert.issueDate">{{ displayDate(cert.issueDate) }}</span>
            <span v-if="cert.certificateId" class="id">ID {{ cert.certificateId }}</span>
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.group + .group {
  margin-top: 2.25rem;
}

ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(17rem, 100%), 1fr));
  gap: 1.25rem 2.5rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}

a,
.name {
  font-weight: var(--weight-medium);
}

@media (pointer: coarse) {
  ul {
    row-gap: 0.25rem;
  }

  a {
    display: inline-block;
    padding-block: 0.75rem 0.5rem;
  }
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0 1rem;
  font-size: var(--type-meta);
  font-variant-numeric: tabular-nums;
}

.id {
  overflow-wrap: anywhere;
}

@media print {
  .group + .group {
    margin-top: 6pt;
  }

  ul {
    grid-template-columns: 1fr 1fr;
    gap: 3pt 16pt;
    margin-top: 2pt;
  }

  li {
    break-inside: avoid;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  .meta {
    font-size: 9pt;
  }
}
</style>
