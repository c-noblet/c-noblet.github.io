<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { lang } = useData()
const fr = computed(() => lang.value === 'fr')
const l = computed(() => (fr.value ? 'fr' : 'en'))
const subtitle = computed(() =>
  fr.value
    ? 'Bonjour, je suis passionné d’informatique et de logiciel libre. Vous trouverez ici les projets et les articles que je réalise sur mon temps libre.'
    : 'Hi, I’m a Computer and Open source enthusiast. Here you will find projects and posts I make in my free time.'
)
const links = computed(() => [
  { text: 'GitHub', href: 'https://github.com/c-noblet' },
  { text: 'LinkedIn', href: 'https://www.linkedin.com/in/corentin-noblet/' },
  { text: 'GitLab', href: 'https://gitlab.com/c-noblet' },
  { text: 'Codepen', href: 'https://codepen.io/c-noblet' },
  { text: 'Email', href: 'mailto:corentin.noblet@protonmail.com' },
  { text: 'RSS', href: withBase(`/${l.value}/feed.xml`) }
])
</script>

<template>
  <section class="site-hero" :style="{ backgroundImage: `url(${withBase('/img/triangle.svg')})` }">
    <div class="site-hero__veil" />
    <div class="site-hero__inner">
      <img class="site-hero__avatar" :src="withBase('/img/avatar.jpg')" alt="Corentin Noblet" width="144" height="144" />
      <h1 class="site-hero__name">Corentin Noblet</h1>
      <p class="site-hero__title">
        Lead Full Stack Software Engineer
        <a href="https://www.reply.com/wizards-reply/en" target="_blank" rel="noopener">@Wizards Reply 🧙‍♂️</a>
      </p>
      <p class="site-hero__subtitle">{{ subtitle }}</p>
      <ul class="site-hero__links">
        <li v-for="x in links" :key="x.text">
          <a :href="x.href" :target="x.href.startsWith('http') ? '_blank' : undefined" rel="noopener">{{ x.text }}</a>
        </li>
      </ul>
      <div class="site-hero__cta">
        <a class="site-hero__btn" :href="withBase(`/${l}/blog/`)">{{ fr ? 'Lire le blog' : 'Read the blog' }}</a>
        <a class="site-hero__btn site-hero__btn--ghost" :href="withBase(`/${l}/projects`)">{{ fr ? 'Projets' : 'Projects' }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.site-hero {
  position: relative;
  background-size: cover;
  background-position: center;
  background-color: #6a7dc9;
  color: #fff;
  text-align: center;
  text-shadow: 0 1px 6px rgb(30 40 100 / 0.55);
  isolation: isolate;
}
.site-hero__veil {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: rgb(30 40 100 / 0.2);
}
.site-hero__inner {
  max-width: 720px;
  margin: 0 auto;
  padding: 72px 24px 56px;
}
.site-hero__avatar {
  width: 144px;
  height: 144px;
  border-radius: 50%;
  border: 4px solid rgb(255 255 255 / 0.85);
  box-shadow: 0 8px 32px rgb(30 40 100 / 0.45);
  object-fit: cover;
  display: block;
  margin: 0 auto;
}
.site-hero__name {
  margin: 20px 0 8px;
  line-height: 1.2;
  font-size: clamp(2rem, 5vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.site-hero__title {
  margin: 0;
  font-size: 1.125rem;
}
.site-hero__title a,
.site-hero__links a {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.site-hero__subtitle {
  margin: 16px auto 0;
  max-width: 560px;
  line-height: 1.6;
  color: #fff;
}
.site-hero__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 20px;
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
}
.site-hero__cta {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 28px;
}
.site-hero__btn {
  padding: 10px 22px;
  border-radius: 999px;
  background: #fff;
  color: #2f3b73;
  text-shadow: none;
  font-weight: 600;
  text-decoration: none;
  border: 2px solid #fff;
  transition: transform 0.15s;
}
.site-hero__btn:hover { transform: translateY(-2px); }
.site-hero__btn--ghost { background: transparent; color: #fff; }
</style>
