<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import TagChip from './TagChip.vue'

const { frontmatter: fm, lang } = useData()
const fr = computed(() => lang.value === 'fr')
const date = computed(() =>
  new Date(fm.value.date).toLocaleDateString(lang.value, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
)
const tags = computed<string[]>(() => fm.value.tags ?? [])
</script>

<template>
  <div class="post-meta">
    <a :href="withBase(`/${lang}/blog/`)" class="post-meta__back">← {{ fr ? 'Tous les articles' : 'All posts' }}</a>
    <div class="post-meta__line">
      <time :datetime="new Date(fm.date).toISOString()">{{ date }}</time>
      <TagChip v-for="t in tags" :key="t" :tag="t" :href="withBase(`/${lang}/blog/?tag=${encodeURIComponent(t)}`)" />
      <a v-if="fm.translation" class="post-meta__tr" :href="withBase(fm.translation)" :hreflang="fr ? 'en' : 'fr'">
        {{ fr ? 'Read in English' : 'Lire en français' }}
      </a>
    </div>
    <img v-if="fm.image" class="post-meta__img" :src="withBase(fm.image)" alt="" />
  </div>
</template>

<style scoped>
.post-meta { margin-bottom: 24px; }
.post-meta__back { font-size: 0.9rem; text-decoration: none; }
.post-meta__line { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; margin: 12px 0 20px; color: var(--vp-c-text-2); font-size: 0.9rem; }
.post-meta__tr { margin-left: auto; font-size: 0.85rem; }
.post-meta__img { width: 100%; border-radius: 12px; border: 1px solid var(--vp-c-divider); }
</style>
