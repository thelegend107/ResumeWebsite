<script setup>
import { useRoute } from 'vue-router'
import SvgIcon from '@jamescoyle/vue-icon'
import { controlIconSize, icons } from '../icons'
import { statusCode } from '../utils'

const { status } = useRoute().meta
const { name, description } = statusCode[status]
</script>

<template>
  <main class="centered frame" tabindex="-1">
    <h1>{{ name }}</h1>
    <div>
      <p v-for="line in description" :key="line">{{ line }}</p>
    </div>
    <router-link v-if="status === 401" class="btn" :to="{ name: 'Login' }">
      <svg-icon type="mdi" :path="icons.logIn" :size="controlIconSize" />
      Log in
    </router-link>
    <router-link class="btn solid" :to="{ name: 'Home' }">
      <svg-icon type="mdi" :path="icons.home" :size="controlIconSize" />
      Home
    </router-link>
  </main>
</template>
