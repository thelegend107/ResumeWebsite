<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import SvgIcon from '@jamescoyle/vue-icon'
import SocialStack from './SocialStack.vue'
import IconSwap from './IconSwap.vue'
import SaveIcon from './SaveIcon.vue'
import { controlIconSize, icons } from '../icons'
import { repaintFrom } from '../reveal'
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

function toggleLove(event) {
  repaintFrom(event, () => {
    loved.value = !loved.value
    document.documentElement.toggleAttribute('data-loved', loved.value)
  })
}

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
const activeIndex = computed(() =>
  Math.max(
    0,
    props.sections.findIndex((x) => x.id === active.value)
  )
)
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
const bar = ref(null)

function placeBar() {
  const link = nav.value?.querySelector('.active')
  if (!link) return

  const inset = parseFloat(getComputedStyle(link).paddingLeft)
  const width = link.offsetWidth - inset * 2
  bar.value = { transform: `translateX(${link.offsetLeft + inset}px) scaleX(${width})` }
}

function onResize() {
  updateActive()
  placeBar()
}

watch(active, async () => {
  await nextTick()
  const link = nav.value?.querySelector('.active')
  if (!link) return

  placeBar()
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
  placeBar()
  document.fonts.ready.then(placeBar)
  scrollGestures.forEach((x) => window.addEventListener(x, startGesture, { passive: true }))
  window.addEventListener('scroll', updateActive, { passive: true })
  window.addEventListener('resize', onResize)
})
onUnmounted(() => {
  scrollGestures.forEach((x) => window.removeEventListener(x, startGesture))
  window.removeEventListener('scroll', updateActive)
  window.removeEventListener('resize', onResize)
})

const print = () => window.print()
</script>

<template>
  <header class="sidebar frame contours">
    <div class="identity arrives">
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
          @click="toggleLove"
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

    <nav
      ref="nav"
      aria-label="Sections"
      :style="{ '--stop': activeIndex, '--last-stop': Math.max(1, sections.length - 1) }"
    >
      <span class="rail" aria-hidden="true"></span>
      <router-link
        v-for="(section, index) in sections"
        :key="section.id"
        :to="{ hash: '#' + section.id }"
        :class="{ active: active === section.id, reached: index <= activeIndex }"
        :aria-current="active === section.id ? 'location' : null"
        @click="choose(section.id)"
        >{{ section.label }}</router-link
      >
      <span v-if="bar" class="bar" :style="bar" aria-hidden="true"></span>
    </nav>

    <div class="actions arrives">
      <button class="btn solid" @click="print">
        <SaveIcon :size="controlIconSize" />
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
    width: var(--photo);
    height: var(--photo);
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
  background: var(--text);
  color: var(--panel);
  cursor: pointer;
  --swap-duration: 240ms;
  --swap-scale: 0.6;

  > span {
    translate: 0 1px;
    transition: transform 140ms var(--ease-out);
  }

  &.loved {
    color: var(--love);
  }

  @media (prefers-reduced-motion: no-preference) {
    @media (hover: hover) and (pointer: fine) {
      &:hover > span {
        transform: scale(1.1);
      }
    }

    &:active > span {
      transform: scale(0.9);
    }

    &.loved > span {
      animation: heartbeat 700ms ease-in-out 200ms;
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
    margin-top: 0.5rem;
    font-size: var(--type-lead);
    font-weight: var(--weight-medium);
    line-height: 1.35;
  }
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.rail,
.bar {
  display: none;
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

.sidebar {
  --peak: calc(1.25rem + var(--photo) / 2) calc(2rem + var(--photo) / 2);
}

.actions .icon {
  --swap-turn: 60deg;
  --swap-duration: 280ms;
}

/* Phone and tablet: identity on top, section links stick while scrolling */
@media screen and (max-width: 62.4375em) {
  .sidebar {
    display: contents;

    &::before,
    &::after {
      grid-row: 1 / 3;
    }

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -2;
      background: var(--panel);
    }
  }

  .identity {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 1.25rem;
    padding: 2rem 1.25rem 1.25rem;

    > :last-child {
      grid-column: 1 / -1;
    }
  }

  .actions {
    padding: 0 1.25rem 1.25rem;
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
      margin-inline: -0.5rem;
      padding: 0.75rem 0.5rem;
      text-align: center;

      &:focus-visible {
        outline-offset: -2px;
      }

      &.active {
        @media (forced-colors: active) {
          text-decoration: underline;
        }
      }
    }
  }

  .bar {
    position: absolute;
    bottom: 0;
    left: 0;
    display: block;
    width: 1px;
    height: 2px;
    background: var(--primary);
    transform-origin: left;
    transition: transform 260ms var(--ease-out);
  }
}

@media screen and (min-width: 43.75em) and (max-width: 62.4375em) {
  .sidebar::before,
  .sidebar::after {
    grid-row: 1 / 2;
    grid-column: 1 / -1;
  }

  .actions {
    align-self: end;
  }

  nav {
    grid-column: 1 / -1;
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
    padding: 3rem 2.25rem 2.25rem calc(2.25rem + var(--gutter));
    --peak: calc(2.25rem + var(--gutter) + var(--photo) / 2) calc(3rem + var(--photo) / 2);
    background: var(--panel);
    scrollbar-color: var(--line-strong) var(--panel);
  }

  .identity {
    display: grid;
    gap: 1.5rem;
  }

  .name h1 {
    font-size: var(--type-name);
  }

  nav {
    --row: 2.5rem;
    --dot: 9px;
    position: relative;
    display: grid;

    a {
      position: relative;
      display: flex;
      align-items: center;
      width: fit-content;
      height: var(--row);
      padding-left: 1.75rem;

      &::before {
        content: '';
        position: absolute;
        left: 0;
        width: var(--dot);
        height: var(--dot);
        border: 2px solid var(--line-strong);
        border-radius: 50%;
        background: var(--panel);
        transition: border-color 200ms ease;
      }

      &.reached::before {
        border-color: var(--primary);
      }

      @media (hover: hover) and (pointer: fine) {
        &:hover::before {
          border-color: var(--text);
        }
      }

      &.active {
        font-weight: var(--weight-bold);
      }
    }
  }

  .rail {
    display: block;
    position: absolute;
    top: calc(var(--row) / 2);
    bottom: calc(var(--row) / 2);
    left: calc(var(--dot) / 2 - 1px);
    width: 2px;
    background: var(--line);

    &::before,
    &::after {
      content: '';
      position: absolute;
      background: var(--primary);
      transition: transform 260ms var(--ease-out);
    }

    &::before {
      inset: 0;
      transform: scaleY(calc(var(--stop) / var(--last-stop)));
      transform-origin: top;
    }

    &::after {
      z-index: 1;
      top: -6.5px;
      left: -5.5px;
      width: 13px;
      height: 13px;
      border-radius: 50%;
      transform: translateY(calc(var(--stop) * var(--row)));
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
}

@media (prefers-reduced-motion: reduce) {
  .rail::before,
  .rail::after,
  .bar {
    transition: none;
  }
}

@keyframes heartbeat {
  15%,
  45% {
    transform: scale(1.3);
  }

  30%,
  60% {
    transform: scale(1);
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
