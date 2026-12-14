<script setup lang="ts">
import { useData } from 'vitepress'
const { lang } = useData()
</script>

<template>
  <div class="soon">
    <div class="soon__mark" aria-hidden="true">◢◣</div>
    <p>{{ lang === 'fr' ? 'Les projets arrivent bientôt.' : 'Projects are coming soon.' }}</p>
  </div>
</template>

<style scoped>
.soon { text-align: center; padding: 64px 16px; border: 1px dashed var(--vp-c-divider); border-radius: 16px; background: var(--vp-c-bg-soft); }
.soon__mark { font-size: 2.5rem; color: var(--vp-c-brand-1); letter-spacing: 0.1em; }
.soon p { margin: 12px 0 0; color: var(--vp-c-text-2); font-size: 1.1rem; }
</style>
