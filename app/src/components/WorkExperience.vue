<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
import { displayDateRange } from '../utils'

defineProps({
  workExperiences: { type: Array, required: true }
})
</script>

<template>
  <section>
    <h2>Experience</h2>
    <ol class="timeline">
      <li v-for="job in workExperiences" :key="job.id" :class="{ current: !job.endDate }">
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
  --rail: 0px;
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

/* The rail fills to mid-screen as you scroll back through the jobs */
@media screen and (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .timeline {
      position: relative;

      &::after {
        content: '';
        position: absolute;
        top: 0.6rem;
        bottom: 0;
        left: calc(var(--rail) + 13px / 2 - 1px);
        width: 2px;
        background: var(--primary);
        transform-origin: top;
        animation: fill-rail linear both;
        animation-timeline: view(block 50% 50%);
      }

      > li::after {
        z-index: 1;
        animation: reach-dot linear both;
        animation-timeline: view(block 50% 50%);
      }
    }
  }
}

@keyframes fill-rail {
  from {
    transform: scaleY(0);
  }
}

@keyframes reach-dot {
  to {
    border-color: var(--primary);
  }
}

.current > .dates {
  color: var(--text);
  font-weight: var(--weight-medium);
}

.employer {
  margin-top: 0.15rem;
  font-size: var(--type-lead);
  font-weight: var(--weight-medium);
}

@media screen and (min-width: 43.75em) {
  .timeline {
    --rail: 11.5rem;
  }

  .timeline > li {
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
    padding: 0 0 7pt;
    break-inside: avoid;

    &::before,
    &::after {
      display: none;
    }
  }

  .timeline .dates {
    float: right;
    color: var(--muted);
    font-weight: 400;
  }

  h3,
  .employer {
    display: inline;
  }

  .employer {
    color: var(--muted);
    font-size: inherit;
  }

  .employer::before {
    content: ' · ';
  }
}
</style>
