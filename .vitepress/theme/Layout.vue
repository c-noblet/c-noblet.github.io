<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import SiteHero from './components/SiteHero.vue'
import PostList from './components/PostList.vue'
import PostMeta from './components/PostMeta.vue'

const { frontmatter, lang } = useData()
</script>

<template>
  <DefaultTheme.Layout>
    <template #home-hero-before>
      <SiteHero />
    </template>
    <template #home-features-after>
      <section class="home-latest">
        <h2>{{ lang === 'fr' ? 'Derniers articles' : 'Latest posts' }}</h2>
        <PostList :limit="3" :filter="false" />
      </section>
    </template>
    <template #doc-before>
      <PostMeta v-if="frontmatter.date" />
    </template>
  </DefaultTheme.Layout>
</template>

<style scoped>
.home-latest { max-width: 760px; margin: 0 auto; padding: 40px 24px 64px; }
.home-latest h2 { margin: 0 0 20px; font-size: 1.4rem; font-weight: 600; letter-spacing: -0.01em; }
</style>
