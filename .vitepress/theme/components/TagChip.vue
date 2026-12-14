<script setup lang="ts">
defineProps<{ tag: string; href?: string; active?: boolean }>()
</script>

<template>
  <component :is="href ? 'a' : 'span'" class="tag-chip" :class="{ active }" :href="href">{{ tag }}</component>
</template>

<style scoped>
.tag-chip {
  display: inline-block;
  padding: 2px 12px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 500;
  line-height: 1.7;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border: 1px solid transparent;
  text-decoration: none;
  cursor: default;
}
a.tag-chip { cursor: pointer; }
a.tag-chip:hover, .tag-chip.active { border-color: var(--vp-c-brand-1); }
.tag-chip.active { background: var(--vp-c-brand-3); color: var(--vp-c-white); }
</style>
