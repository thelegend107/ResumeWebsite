<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
import { displayDateRange } from '../utils'

defineProps({
  workExperiences: Array
})
</script>

<template>
  <section>
    <h2>Experience</h2>
    <ol class="timeline">
      <li v-for="job in workExperiences" :key="job.id">
        <p class="dates">{{ displayDateRange(job.startDate, job.endDate) }}</p>
        <div>
          <h3>{{ job.title }}</h3>
          <p class="employer">{{ job.employer }}</p>
          <ul v-if="job.workExperienceItems?.length" class="points">
            <li v-for="item in job.workExperienceItems" :key="item.id">{{ item.description }}</li>
          </ul>
        </div>
      </li>
    </ol>
  </section>
</template>

<style lang="scss" scoped>
.timeline {
  margin: 0;
  padding: 0;
  list-style: none;

  > li {
    --dot: 13px;
    position: relative;
    padding: 0 0 2.75rem 2rem;

    /* Rail */
    &::before {
      content: '';
      position: absolute;
      top: 0.6rem;
      bottom: -0.6rem;
      left: calc(var(--dot) / 2 - 1px);
      width: 2px;
      background: var(--line);
    }

    /* Dot */
    &::after {
      content: '';
      position: absolute;
      top: 0.4rem;
      left: 0;
      width: var(--dot);
      height: var(--dot);
      border: 2px solid var(--line-strong);
      border-radius: 50%;
      background: var(--ground);
    }

    &:first-child::after {
      border-color: var(--primary);
      background: var(--primary);
    }

    &:last-child {
      padding-bottom: 0;

      &::before {
        bottom: 0;
      }
    }
  }
}

.employer {
  margin-top: 0.15rem;
  color: var(--primary);
  font-weight: 550;
}

@media screen and (min-width: 700px) {
  .timeline > li {
    --rail: 11.5rem;
    display: grid;
    grid-template-columns: 10rem minmax(0, 1fr);
    column-gap: 3.75rem;
    padding-left: 0;

    &::before {
      left: calc(var(--rail) + var(--dot) / 2 - 1px);
    }

    &::after {
      left: var(--rail);
    }
  }

  .dates {
    padding-top: 0.1rem;
  }
}

@media print {
  .timeline > li {
    position: relative;
    padding: 0 0 9pt;

    &::before,
    &::after {
      display: none;
    }
  }

  .dates {
    float: right;
  }
}
</style>
