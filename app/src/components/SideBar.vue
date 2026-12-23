<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import SvgIcon from '@jamescoyle/vue-icon'
import SocialStack from './SocialStack.vue'
import IconSwap from './IconSwap.vue'
import { controlIconSize, icons } from '../icons'
import { theme, toggleTheme } from '../theme'
import { getGravatarUrl, getUserInfo } from '../utils'

const props = defineProps({
  user: { type: Object, required: true },
  links: { type: Array, required: true },
  sections: { type: Array, required: true }
})

const fullName = props.user.firstName + ' ' + props.user.lastName

// Special Request :*
const loved = ref(false)
watch(loved, (isLoved) => document.documentElement.toggleAttribute('data-loved', isLoved))

const userLogin = ref(null)
getUserInfo()
  .then((response) => (userLogin.value = response))
  .catch(() => {})

const photoUrl = ref(null)
const isPhotoMissing = ref(false)
getGravatarUrl(props.user.email, 400)
  .then((url) => (photoUrl.value = url))
  .catch(() => (isPhotoMissing.value = true))

const initials = [props.user.firstName, props.user.lastName].map((x) => x?.[0]).join('')

const active = ref(props.sections[0]?.id)
const chosen = ref(null)
const CHOICE_HOLD_PX = 48
let restingY = 0
let isGesturing = false

function choose(id) {
  chosen.value = id
  active.value = id
  isGesturing = false
}

function startGesture() {
  isGesturing = true
}

function updateActive() {
  const { innerHeight: height, scrollY } = window
  if (!isGesturing) restingY = scrollY
  if (chosen.value && Math.abs(scrollY - restingY) <= CHOICE_HOLD_PX) return

  chosen.value = null

  const remaining = document.documentElement.scrollHeight - height - scrollY
  const readingLine = Math.min(scrollY + 72, height * 0.3)
  const line = scrollY > 0 ? Math.max(readingLine, height - remaining) : readingLine
  const passed = props.sections.filter(
    (x) => document.getElementById(x.id)?.getBoundingClientRect().top <= line
  )
  active.value = (passed.at(-1) ?? props.sections[0])?.id
}

// On phones the section bar scrolls sideways: keep the active link in view
const nav = ref(null)
watch(active, async () => {
  await nextTick()
  const link = nav.value?.querySelector('.active')
  if (!link) return

  const isMotionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  nav.value.scrollTo({
    left: link.offsetLeft - 20,
    behavior: isMotionReduced ? 'instant' : 'smooth'
  })
})

const scrollGestures = ['wheel', 'touchmove', 'pointerdown', 'keydown']

onMounted(() => {
  const linked = props.sections.find((x) => '#' + x.id === window.location.hash)
  const isNewVisit = performance.getEntriesByType('navigation')[0]?.type === 'navigate'
  if (linked && isNewVisit) choose(linked.id)
  updateActive()
  scrollGestures.forEach((x) => window.addEventListener(x, startGesture, { passive: true }))
  window.addEventListener('scroll', updateActive, { passive: true })
  window.addEventListener('resize', updateActive)
})
onUnmounted(() => {
  scrollGestures.forEach((x) => window.removeEventListener(x, startGesture))
  window.removeEventListener('scroll', updateActive)
  window.removeEventListener('resize', updateActive)
})

const print = () => window.print()
</script>

<template>
  <header class="sidebar">
    <div class="identity">
      <div class="photo">
        <span v-if="isPhotoMissing" class="initials" aria-hidden="true">{{ initials }}</span>
        <img
          v-else-if="photoUrl"
          :src="photoUrl"
          :alt="`Portrait of ${fullName}`"
          width="144"
          height="144"
          @error="isPhotoMissing = true"
        />
        <button
          class="heart"
          :class="{ loved }"
          aria-label="Love"
          :aria-pressed="loved"
          @click="loved = !loved"
        >
          <IconSwap
            :from="icons.heartOutline"
            :to="icons.heart"
            :is-swapped="loved"
            :size="controlIconSize"
          />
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
        @click="choose(section.id)"
        >{{ section.label }}</router-link
      >
    </nav>

    <div class="actions">
      <button class="btn" @click="print">
        <svg-icon type="mdi" :path="icons.pdf" :size="controlIconSize" />
        Save as PDF
      </button>
      <button
        class="btn icon"
        :aria-label="theme === 'dark' ? 'Use light theme' : 'Use dark theme'"
        :title="theme === 'dark' ? 'Light theme' : 'Dark theme'"
        @click="toggleTheme"
      >
        <IconSwap
          :from="icons.light"
          :to="icons.dark"
          :is-swapped="theme === 'light'"
          :size="controlIconSize"
        />
      </button>
      <a
        v-if="userLogin"
        class="btn icon"
        href="/.auth/logout"
        aria-label="Log out"
        title="Log out"
      >
        <svg-icon type="mdi" :path="icons.logOut" :size="controlIconSize" />
      </a>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.photo {
  position: relative;
  width: fit-content;

  img,
  .initials {
    display: grid;
    place-items: center;
    width: 144px;
    height: 144px;
    border-radius: 50%;
    background: var(--line);
    object-fit: cover;
  }
}

.initials {
  font-size: var(--type-display);
  font-weight: var(--weight-bold);
  letter-spacing: -0.02em;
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
  --swap-duration: 240ms;
  --swap-scale: 0.6;
  transition: color 140ms ease;

  > span {
    transition: transform 140ms var(--ease-out);
  }

  &.loved {
    color: var(--love);
  }

  @media (prefers-reduced-motion: no-preference) {
    &:active > span {
      transform: scale(0.9);
    }
  }
}

.name {
  h1 {
    font-size: var(--type-display);
    font-weight: var(--weight-display);
    line-height: 1.02;
    letter-spacing: -0.03em;
    text-wrap: balance;
  }

  p {
    margin-top: 0.6rem;
    font-size: var(--type-lead);
    font-weight: var(--weight-medium);
    line-height: 1.35;
  }
}

.actions {
  display: flex;
  gap: 0.5rem;
}

nav a {
  color: var(--muted);
  font-weight: var(--weight-medium);
  text-decoration: none;
  white-space: nowrap;
  transition: color 140ms ease;

  &.active {
    color: var(--text);
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--text);
    }
  }
}

/* Phone and tablet: identity on top, section links stick while scrolling */
@media screen and (max-width: 62.4375em) {
  .sidebar {
    display: contents;
  }

  .identity {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 1.25rem;
    padding: 2rem 1.25rem 1.25rem;
    background: var(--panel);

    > :last-child {
      grid-column: 1 / -1;
    }
  }

  .photo img,
  .photo .initials {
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
      flex: none;
      min-width: 44px;
      margin-inline: -0.4rem;
      padding: 0.8rem 0.4rem;
      text-align: center;

      &:focus-visible {
        outline-offset: -2px;
      }

      &.active {
        background: linear-gradient(var(--primary) 0 0) center bottom / calc(100% - 0.8rem) 2px
          no-repeat;

        @media (forced-colors: active) {
          text-decoration: underline;
        }
      }
    }
  }
}

@media screen and (min-width: 62.5em) {
  .sidebar {
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    gap: 2.25rem;
    height: 100vh;
    height: 100dvh;
    overflow-y: auto;
    padding: 3rem 2.25rem 2rem calc(2.25rem + var(--gutter));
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
        font-weight: var(--weight-bold);
      }
    }
  }

  .actions {
    margin-top: auto;
  }
}

@media screen and (min-width: 62.5em) and (max-height: 760px) {
  .sidebar {
    gap: 1.5rem;
    padding-top: 2rem;
  }

  .photo img,
  .photo .initials {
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
    display: block;
    padding-bottom: 10pt;
    border-bottom: 1.5pt solid var(--primary);
  }

  .name h1 {
    font-size: 24pt;
  }

  .name p {
    margin: 2pt 0 6pt;
    color: var(--muted);
    font-size: 11.5pt;
    font-weight: 400;
  }
}
</style>
