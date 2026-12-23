<script setup>
import SvgIcon from '@jamescoyle/vue-icon'
import { controlIconSize, icons } from '../../icons'

function socialLogin(social) {
  window.location.href = '/.auth/login/' + social
}
</script>

<template>
  <main class="centered frame contours" tabindex="-1">
    <h1>Log in</h1>
    <button class="btn" @click="socialLogin('aad')">
      <svg-icon type="mdi" :path="icons.microsoft" :size="controlIconSize" />
      Continue with Microsoft
    </button>
    <button class="btn" @click="socialLogin('github')">
      <svg-icon type="mdi" :path="icons.github" :size="controlIconSize" />
      Continue with GitHub
    </button>
    <router-link to="/">Back to resume</router-link>
  </main>
</template>

<style lang="scss" scoped>
.btn {
  width: min(20rem, 100%);
}
</style>
