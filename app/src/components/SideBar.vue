<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import SvgIcon from '@jamescoyle/vue-icon'
import SocialStack from './SocialStack.vue'
import { theme, toggleTheme } from '../theme'
import { getGravatarProfilePic, getIconPath, getUserInfo, iconSize } from '../utils'

const props = defineProps({
  user: Object,
  links: Array,
  sections: Array
})

const fullName = props.user.firstName + ' ' + props.user.lastName

// Special Request :*
const loved = ref(false)

const userLogin = ref(null)
getUserInfo()
  .then((response) => (userLogin.value = response))
  .catch(() => {})

const active = ref(props.sections[0]?.id)

function updateActive() {
  const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2
  const passed = props.sections.filter(
    (x) => document.getElementById(x.id)?.getBoundingClientRect().top <= window.innerHeight * 0.3
  )
  const current = atBottom && window.scrollY > 0 ? props.sections : passed
  active.value = (current.at(-1) ?? props.sections[0])?.id
}

// On phones the section bar scrolls sideways: keep the active link in view
const nav = ref(null)
watch(active, async () => {
  await nextTick()
  const link = nav.value?.querySelector('.active')
  if (link) nav.value.scrollTo({ left: link.offsetLeft - 20, behavior: 'smooth' })
})

onMounted(() => {
  updateActive()
  window.addEventListener('scroll', updateActive, { passive: true })
  window.addEventListener('resize', updateActive)
})
onUnmounted(() => {
  window.removeEventListener('scroll', updateActive)
  window.removeEventListener('resize', updateActive)
})

const print = () => window.print()
</script>

<template>
  <header class="sidebar">
    <div class="identity">
      <div class="photo">
        <img
          :src="getGravatarProfilePic(user.email, 400)"
          :alt="`Portrait of ${fullName}`"
          width="144"
          height="144"
        />
        <button
          class="heart"
          :class="{ loved }"
          aria-label="Love"
          :aria-pressed="loved"
          @click="loved = !loved"
        >
          <svg-icon type="mdi" :path="getIconPath(loved ? 'heart' : 'heartoutline')" :size="22" />
        </button>
      </div>
      <div class="name">
        <h1>{{ fullName }}</h1>
        <p>{{ user.title }}</p>
      </div>
      <SocialStack :links="links" />
    </div>

    <nav ref="nav" aria-label="Sections">
      <router-link
        v-for="section in sections"
        :key="section.id"
        :to="{ hash: '#' + section.id }"
        :class="{ active: active === section.id }"
        :aria-current="active === section.id ? 'location' : null"
        >{{ section.label }}</router-link
      >
    </nav>

    <div class="actions">
      <button class="btn" @click="print">
        <svg-icon type="mdi" :path="getIconPath('print')" :size="iconSize" />
        Save as PDF
      </button>
      <button
        class="btn icon"
        :aria-label="theme === 'dark' ? 'Use light theme' : 'Use dark theme'"
        :title="theme === 'dark' ? 'Light theme' : 'Dark theme'"
        @click="toggleTheme"
      >
        <svg-icon
          type="mdi"
          :path="getIconPath(theme === 'dark' ? 'light' : 'dark')"
          :size="iconSize"
        />
      </button>
      <a
        v-if="userLogin"
        class="btn icon"
        href="/.auth/logout"
        aria-label="Log out"
        title="Log out"
      >
        <svg-icon type="mdi" :path="getIconPath('logoutvariant')" :size="iconSize" />
      </a>
      <router-link v-else class="btn icon" to="/login" aria-label="Log in" title="Log in">
        <svg-icon type="mdi" :path="getIconPath('loginvariant')" :size="iconSize" />
      </router-link>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.photo {
  position: relative;
  width: fit-content;

  img {
    display: block;
    border-radius: 50%;
    background: var(--line);
    object-fit: cover;
  }
}

.heart {
  position: absolute;
  right: -6px;
  bottom: -2px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 4px solid var(--panel);
  border-radius: 50%;
  background: var(--ground);
  color: var(--muted);
  cursor: pointer;

  svg {
    transition: transform 140ms var(--ease-out);
  }

  &:active svg {
    transform: scale(0.85);
  }

  &.loved {
    color: var(--love);
  }
}

.name {
  h1 {
    font-size: 2.5rem;
    font-weight: 750;
    line-height: 1.02;
    letter-spacing: -0.03em;
    text-wrap: balance;
  }

  p {
    margin-top: 0.6rem;
    color: var(--muted);
  }
}

.actions {
  display: flex;
  gap: 0.5rem;
}

nav a {
  color: var(--muted);
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  transition: color 140ms ease;

  &:hover,
  &.active {
    color: var(--text);
  }
}

/* Phone and tablet: identity on top, section links stick while scrolling */
@media screen and (max-width: 999px) {
  .sidebar {
    display: contents;
  }

  .identity {
    display: grid;
    gap: 1.25rem;
    padding: 2rem 1.25rem 1.25rem;
    background: var(--panel);
  }

  .photo img {
    width: 104px;
    height: 104px;
  }

  .actions {
    padding: 0 1.25rem 1.5rem;
    background: var(--panel);
  }

  nav {
    position: sticky;
    top: 0;
    z-index: 1;
    order: 1;
    display: flex;
    gap: 1.5rem;
    overflow-x: auto;
    padding: 0 1.25rem;
    border-block: 1px solid var(--line);
    background: var(--panel);
    scrollbar-width: none;

    a {
      padding: 0.8rem 0;
      box-shadow: inset 0 0 0 transparent;

      &.active {
        box-shadow: inset 0 -2px 0 var(--primary);
      }
    }
  }
}

@media screen and (min-width: 1000px) {
  .sidebar {
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    gap: 2.25rem;
    height: 100vh;
    overflow-y: auto;
    padding: 3rem 2.25rem 2rem;
    background: var(--panel);
  }

  .identity {
    display: grid;
    gap: 1.5rem;
  }

  nav {
    display: grid;

    a {
      padding: 0.45rem 0;

      &.active {
        font-weight: 700;
      }
    }
  }

  .actions {
    margin-top: auto;
  }
}

@media screen and (min-width: 1000px) and (max-height: 760px) {
  .sidebar {
    gap: 1.5rem;
    padding-top: 2rem;
  }

  .photo img {
    width: 104px;
    height: 104px;
  }
}

@media print {
  nav,
  .actions,
  .photo {
    display: none;
  }

  .identity {
    padding-bottom: 10pt;
    border-bottom: 1.5pt solid var(--primary);
  }

  .name h1 {
    font-size: 24pt;
  }

  .name p {
    margin: 2pt 0 6pt;
    font-size: 11.5pt;
  }
}
</style>
