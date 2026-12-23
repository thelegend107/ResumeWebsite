<script setup>
import { computed, ref } from 'vue'
import ContactBlock from '../../components/ContactBlock.vue'
import SideBar from '../../components/SideBar.vue'
import Profile from '../../components/Profile.vue'
import WorkExperience from '../../components/WorkExperience.vue'
import Skills from '../../components/Skills.vue'
import Education from '../../components/Education.vue'
import Certificates from '../../components/Certificates.vue'
import { loadResume, OWNER_EMAIL, resume } from '../../resume'

const content = ref(null)
const isRetrying = ref(false)

const newestFirst = (a, b) => new Date(b.startDate) - new Date(a.startDate) || b.id - a.id
const latestIssued = (a, b) => new Date(b.issueDate) - new Date(a.issueDate) || a.id - b.id

const sections = computed(() => {
  if (!resume.value) return []

  const { user, workExperiences, skills, educations, certificates } = resume.value
  return [
    { id: 'about', label: 'About', show: user.description },
    { id: 'experience', label: 'Experience', show: workExperiences.length },
    { id: 'skills', label: 'Skills', show: skills.length },
    { id: 'education', label: 'Education', show: educations.length },
    { id: 'certificates', label: 'Certificates', show: certificates.length }
  ].filter((x) => x.show)
})

const profiles = computed(() => resume.value?.links.filter((x) => x.name !== 'Email') ?? [])

const has = (id) => sections.value.some((x) => x.id === id)

async function retry() {
  if (isRetrying.value) return

  isRetrying.value = true
  await loadResume()
  isRetrying.value = false
}
</script>

<template>
  <div v-if="resume" class="layout">
    <a class="skip" href="#content" @click.prevent="content.focus()">Skip to resume</a>
    <SideBar :user="resume.user" :links="resume.links" :sections="sections" />
    <main id="content" ref="content" tabindex="-1">
      <Profile v-if="has('about')" id="about" :user="resume.user" />
      <WorkExperience
        v-if="has('experience')"
        id="experience"
        :work-experiences="[...resume.workExperiences].sort(newestFirst)"
      />
      <Skills v-if="has('skills')" id="skills" :skills="resume.skills" />
      <Education
        v-if="has('education')"
        id="education"
        :educations="[...resume.educations].sort(newestFirst)"
      />
      <Certificates
        v-if="has('certificates')"
        id="certificates"
        :certificates="[...resume.certificates].sort(latestIssued)"
      />
      <ContactBlock v-if="resume.user.email" :email="resume.user.email" :profiles="profiles" />
    </main>
  </div>
  <main v-else class="centered frame contours" tabindex="-1">
    <h1>The resume didn't load</h1>
    <p role="status">
      {{
        isRetrying
          ? 'Asking the server again.'
          : "The server didn't answer. It may still be waking up."
      }}
    </p>
    <button class="btn solid" :aria-disabled="isRetrying" @click="retry">
      {{ isRetrying ? 'Loading' : 'Try again' }}
    </button>
    <p>
      Or email me at <a :href="'mailto:' + OWNER_EMAIL">{{ OWNER_EMAIL }}</a>
    </p>
  </main>
</template>

<style lang="scss" scoped>
.skip {
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 2;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-control);
  background: var(--text);
  color: var(--ground);

  &:not(:focus) {
    clip-path: inset(50%);
    pointer-events: none;
  }

  @media print {
    display: none;
  }
}

@media screen and (max-width: 62.4375em) {
  .layout {
    position: relative;
    isolation: isolate;
    display: grid;
    grid-template-columns: minmax(0, 1fr);

    main {
      order: 2;
    }
  }
}

.layout {
  animation: arrive 200ms var(--ease-out);

  main {
    display: grid;
    gap: var(--section-gap);
    max-width: var(--content-width);
    padding: 2.5rem 1.25rem 4rem;
  }
}

@media screen and (min-width: 43.75em) and (max-width: 62.4375em) {
  .layout {
    grid-template-columns: minmax(0, 1fr) auto;

    main {
      grid-column: 1 / -1;
    }
  }
}

@media screen and (min-width: 62.5em) {
  .layout {
    display: grid;
    grid-template-columns: calc(var(--sidebar-width) + var(--gutter)) minmax(0, 1fr);

    main {
      padding: 4rem clamp(2.5rem, 6vw, 6rem) 6rem;
    }
  }
}

@keyframes arrive {
  from {
    opacity: 0.4;
  }
}

@media print {
  .layout {
    animation: none;
  }

  .layout main {
    display: block;
    max-width: none;
    padding: 0;
  }
}
</style>
