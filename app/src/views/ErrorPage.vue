<script setup>
import { useRoute } from 'vue-router'
import SvgIcon from '@jamescoyle/vue-icon'
import { controlIconSize, icons } from '../icons'
import { statusCode } from '../utils'

const { status } = useRoute().meta
const { name, description } = statusCode[status]
</script>

<template>
  <main class="centered frame contours" tabindex="-1">
    <div v-if="status === 404" class="line" aria-hidden="true">
      <i></i><i></i><i></i><i class="stray"></i>
    </div>
    <h1>{{ name }}</h1>
    <div>
      <p v-for="line in description" :key="line">{{ line }}</p>
    </div>
    <router-link v-if="status === 401" class="btn" :to="{ name: 'Login' }">
      <svg-icon type="mdi" :path="icons.logIn" :size="controlIconSize" />
      Log in
    </router-link>
    <router-link class="btn solid home" :to="{ name: 'Home' }">
      <svg-icon type="mdi" :path="icons.home" :size="controlIconSize" />
      Home
    </router-link>
  </main>
</template>

<style lang="scss" scoped>
.line {
  display: flex;
  justify-content: space-between;
  position: relative;
  width: 13rem;
  margin-bottom: 2.5rem;
  background: linear-gradient(var(--line) 0 0) center / 100% 2px no-repeat;
}

i {
  width: 13px;
  height: 13px;
  border: 2px solid var(--line-strong);
  border-radius: 50%;
  background: var(--panel);
}

.stray {
  position: absolute;
  right: 0;
  border-color: var(--primary);
  background: var(--primary);
  transform: translate(2.25rem, 2rem);
  transition: transform 260ms var(--ease-out);
}

.centered:has(.home:focus-visible) .stray {
  transform: none;
}

@media (hover: hover) and (pointer: fine) {
  .centered:has(.home:hover) .stray {
    transform: none;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .stray {
    animation: stumble 900ms ease-in-out 300ms backwards;
  }
}

@keyframes stumble {
  from {
    transform: none;
  }

  35% {
    transform: translate(0.9rem, -0.7rem);
  }

  70% {
    transform: translate(1.4rem, 2.2rem);
  }
}
</style>
