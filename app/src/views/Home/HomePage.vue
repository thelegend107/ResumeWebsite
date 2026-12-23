<script setup>
import { inject, ref } from 'vue'
import SideBar from '../../components/SideBar.vue'
import Profile from '../../components/Profile.vue'
import WorkExperience from '../../components/WorkExperience.vue'
import Skills from '../../components/Skills.vue'
import Education from '../../components/Education.vue'
import Certificates from '../../components/Certificates.vue'

const resume = inject('resume')
const content = ref(null)

const newestFirst = (a, b) => new Date(b.startDate) - new Date(a.startDate) || b.id - a.id
const latestIssued = (a, b) => new Date(b.issueDate) - new Date(a.issueDate) || a.id - b.id

const sections = resume
  ? [
      { id: 'about', label: 'About', show: resume.user.description },
      { id: 'experience', label: 'Experience', show: resume.workExperiences.length },
      { id: 'skills', label: 'Skills', show: resume.skills.length },
      { id: 'education', label: 'Education', show: resume.educations.length },
      { id: 'certificates', label: 'Certificates', show: resume.certificates.length }
    ].filter((x) => x.show)
  : []

const has = (id) => sections.some((x) => x.id === id)
const reload = () => window.location.reload()
</script>

<template>
  <div v-if="resume" class="layout">
    <a class="skip" href="#content" @click.prevent="content.focus()">Skip to resume</a>
    <SideBar :user="resume.user" :links="resume.links" :sections="sections" />
    <main ref="content" tabindex="-1">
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
    </main>
  </div>
  <main v-else class="centered">
    <h1>The resume didn't load</h1>
    <p>The server didn't respond. Try again in a minute.</p>
    <button class="btn" @click="reload">Try again</button>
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

main:focus {
  outline: none;
}

@media screen and (max-width: 999px) {
  .layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);

    main {
      order: 2;
    }
  }
}

.layout {
  main {
    display: grid;
    gap: 4.5rem;
    max-width: 62rem;
    padding: 2.5rem 1.25rem 4rem;
  }
}

@media screen and (min-width: 1000px) {
  .layout {
    display: grid;
    grid-template-columns: 21rem minmax(0, 1fr);

    main {
      padding: 4rem clamp(2.5rem, 6vw, 6rem) 6rem;
    }
  }
}

@media print {
  .layout main {
    display: block;
    max-width: none;
    padding: 0;
  }
}
</style>
