<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
import { displayAddress, displayDateRange } from '../utils'

defineProps({
  educations: { type: Array, required: true }
})
</script>

<template>
  <section>
    <h2>Education</h2>
    <ul class="rows">
      <li v-for="education in educations" :key="education.id" class="entry">
        <p class="dates">{{ displayDateRange(education.startDate, education.endDate) }}</p>
        <div>
          <h3>{{ education.school }}</h3>
          <p v-if="education.address" class="meta">{{ displayAddress(education.address) }}</p>
          <p v-if="education.grade" class="meta">{{ education.grade }}</p>
          <ul v-if="education.educationItems?.length" class="points">
            <li v-for="item in education.educationItems" :key="item.id">{{ item.name }}</li>
          </ul>
        </div>
      </li>
    </ul>
  </section>
</template>
