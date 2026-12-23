<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
import SvgIcon from '@jamescoyle/vue-icon'
import { mdiApplication, mdiDatabase } from '@mdi/js'
import { getIconPath, uniqueArray, iconSize } from '../utils'
import IconNextJs from './Icons/IconNextJs.vue'
import IconNuxtJs from './Icons/IconNuxtJs.vue'

const props = defineProps({
  skills: Array
})

// Only recognisable logos get an icon; generic placeholders just add noise
const generic = [mdiApplication, mdiDatabase]
const logo = (name) => {
  const path = getIconPath(name)
  return generic.includes(path) ? null : path
}

const groups = uniqueArray(props.skills.map((x) => x.type)).map((type) => ({
  type,
  names: props.skills.filter((x) => x.type === type).map((x) => x.name)
}))
</script>

<template>
  <section>
    <h2>Skills</h2>
    <dl>
      <div v-for="group in groups" :key="group.type" class="group">
        <dt>{{ group.type }}</dt>
        <dd>
          <ul>
            <li v-for="name in group.names" :key="name">
              <IconNextJs v-if="name.toLowerCase() === 'next.js'" />
              <IconNuxtJs v-else-if="name.toLowerCase() === 'nuxt.js'" />
              <svg-icon v-else-if="logo(name)" type="mdi" :path="logo(name)" :size="iconSize" />
              <span>{{ name }}</span>
            </li>
          </ul>
        </dd>
      </div>
    </dl>
  </section>
</template>

<style lang="scss" scoped>
.group {
  padding: 1.1rem 0;
  border-top: 1px solid var(--line);

  &:last-child {
    border-bottom: 1px solid var(--line);
  }
}

dt {
  color: var(--muted);
}

dd {
  margin: 0.6rem 0 0;
}

ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem 1.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 550;
}

svg {
  flex: none;
  color: var(--muted);
}

@media screen and (min-width: 700px) {
  .group {
    display: grid;
    grid-template-columns: 10rem minmax(0, 1fr);
    column-gap: 3.75rem;
  }

  dd {
    margin: 0;
  }
}

@media print {
  section {
    break-inside: avoid;
  }

  .group,
  .group:last-child {
    display: grid;
    grid-template-columns: 95pt minmax(0, 1fr);
    padding: 1.5pt 0;
    border: 0;
  }

  dd {
    margin: 0;
  }

  ul {
    display: block;
  }

  li {
    display: inline;
    font-weight: 400;

    &:not(:last-child)::after {
      content: ', ';
    }
  }

  svg {
    display: none;
  }
}
</style>
