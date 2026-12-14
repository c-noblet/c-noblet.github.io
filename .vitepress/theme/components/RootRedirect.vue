<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language]
  const first = (langs[0] || 'en').toLowerCase()
  location.replace(first.startsWith('fr') ? '/fr/' : '/en/')
})
</script>

<template>
  <main class="root">
    <img src="/img/avatar.jpg" alt="" width="96" height="96" />
    <h1>Corentin Noblet</h1>
    <p>
      <a href="/fr/">Français</a>
      <span aria-hidden="true"> · </span>
      <a href="/en/">English</a>
    </p>
  </main>
</template>

<style scoped>
.root { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; text-align: center; }
.root img { border-radius: 50%; }
.root h1 { margin: 8px 0 0; font-size: 1.75rem; }
.root a { font-weight: 600; font-size: 1.1rem; }
</style>
