<script setup>
import { computed, ref } from 'vue'
import CopyButton from '../../components/CopyButton.vue'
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

const email = computed(() => resume.value?.links.find((x) => x.name === 'Email'))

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
      <section v-if="email" class="closing">
        <h2>Get in touch</h2>
        <p>
          <a :href="email.url">{{ resume.user.email }}</a>
          <CopyButton :text="resume.user.email" label="Copy email address" />
        </p>
      </section>
    </main>
  </div>
  <main v-else class="centered" tabindex="-1">
    <h1>The resume didn't load</h1>
    <p role="status">
      {{
        isRetrying
          ? 'Asking the server again.'
          : "The server didn't answer. It may still be waking up."
      }}
    </p>
    <button class="btn" :aria-disabled="isRetrying" @click="retry">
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
  padding: 0.6rem 1rem;
  border-radius: 10px;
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

.closing {
  padding: clamp(1.25rem, 5vw, 2.5rem);
  border-radius: 16px;
  background: var(--primary);
  color: var(--ground);

  h2 {
    margin-bottom: 0.5rem;
  }

  p {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }

  a {
    padding-block: 0.4rem;
    color: inherit;
    font-size: clamp(0.9375rem, 4.9vw, 1.75rem);
    font-weight: var(--weight-medium);
    letter-spacing: -0.01em;
    text-decoration-thickness: 1px;
    overflow-wrap: anywhere;

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        text-decoration-thickness: 3px;
      }
    }
  }

  :focus-visible {
    outline-color: currentColor;
  }

  ::selection {
    background: var(--ground);
    color: var(--primary);
  }

  @media print {
    display: none;
  }
}

@media screen and (max-width: 62.4375em) {
  .layout {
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
    gap: 4.5rem;
    max-width: 62rem;
    padding: 2.5rem 1.25rem 4rem;
  }
}

@media screen and (min-width: 62.5em) {
  .layout {
    --gutter: max(0px, (100vw - 90rem) / 2);
    display: grid;
    grid-template-columns: calc(21rem + var(--gutter)) minmax(0, 1fr);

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
