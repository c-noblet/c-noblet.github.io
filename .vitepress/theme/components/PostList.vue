<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as allPosts } from '../posts.data'
import TagChip from './TagChip.vue'

const props = withDefaults(defineProps<{ limit?: number; filter?: boolean }>(), { filter: true })
const { lang } = useData()
const fr = computed(() => lang.value === 'fr')
const posts = computed(() => allPosts.filter((p) => p.lang === lang.value))
const tags = computed(() => [...new Set(posts.value.flatMap((p) => p.tags))].sort())
const selected = ref<string | null>(null)
const shown = computed(() => {
  const list = selected.value ? posts.value.filter((p) => p.tags.includes(selected.value!)) : posts.value
  return props.limit ? list.slice(0, props.limit) : list
})

onMounted(() => {
  if (!props.filter) return
  selected.value = new URLSearchParams(location.search).get('tag')
})

function toggle(tag: string) {
  selected.value = selected.value === tag ? null : tag
  const url = new URL(location.href)
  if (selected.value) url.searchParams.set('tag', selected.value)
  else url.searchParams.delete('tag')
  history.replaceState(null, '', url)
}

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString(lang.value, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
</script>

<template>
  <div class="post-list">
    <div v-if="filter && tags.length" class="post-list__tags" role="group" :aria-label="fr ? 'Filtrer par tag' : 'Filter by tag'">
      <button v-for="t in tags" :key="t" type="button" class="post-list__tagbtn" :aria-pressed="selected === t" @click="toggle(t)">
        <TagChip :tag="t" :active="selected === t" />
      </button>
    </div>
    <p v-if="!shown.length" class="post-list__empty">{{ fr ? 'Aucun article pour ce tag.' : 'No posts for this tag.' }}</p>
    <ul class="post-list__items">
      <li v-for="p in shown" :key="p.url" class="post-card">
        <a v-if="p.image" :href="withBase(p.url)" class="post-card__img" tabindex="-1" aria-hidden="true">
          <img :src="withBase(p.image)" alt="" loading="lazy" />
        </a>
        <div class="post-card__body">
          <time :datetime="p.date">{{ fmt(p.date) }}</time>
          <h2 class="post-card__title"><a :href="withBase(p.url)">{{ p.title }}</a></h2>
          <p>{{ p.description }}</p>
          <div class="post-card__tags"><TagChip v-for="t in p.tags" :key="t" :tag="t" /></div>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.post-list__tags { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0 24px; }
.post-list__tagbtn { background: none; border: 0; padding: 0; cursor: pointer; }
.post-list__items { list-style: none; margin: 0; padding: 0; display: grid; gap: 20px; }
.post-card {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 20px;
  margin: 0 !important;
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
  transition: border-color 0.2s, transform 0.2s;
}
.post-card:hover { border-color: var(--vp-c-brand-1); transform: translateY(-2px); }
.post-card__img img { width: 100%; height: auto; display: block; border-radius: 10px; border: 1px solid var(--vp-c-divider); }
.post-card time { font-size: 0.85rem; color: var(--vp-c-text-2); }
.post-card__title { margin: 4px 0 8px !important; padding: 0 !important; border: 0 !important; font-size: 1.25rem; line-height: 1.35; letter-spacing: 0; }
.post-card__title a { color: var(--vp-c-text-1); text-decoration: none; }
.post-card__title a:hover { color: var(--vp-c-brand-1); }
.post-card p { margin: 0 0 12px; color: var(--vp-c-text-2); font-size: 0.95rem; line-height: 1.6; }
.post-card__tags { display: flex; flex-wrap: wrap; gap: 6px; }
@media (max-width: 640px) { .post-card { grid-template-columns: 1fr; } }
</style>
