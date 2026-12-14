import { writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { createContentLoader, defineConfig, type HeadConfig } from 'vitepress'
import { Feed } from 'feed'

const hostname = 'https://c-noblet.github.io'
const email = 'corentin.noblet@protonmail.com'

const gitlabIcon =
  '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="m23.6 9.6-.03-.09L20.3 1a.85.85 0 0 0-1.67.1l-2.2 6.8H7.57L5.37 1.1A.85.85 0 0 0 3.7 1L.43 9.5l-.03.1a6.06 6.06 0 0 0 2 7l.01.01.03.02 4.97 3.72 2.46 1.86 1.5 1.13a1 1 0 0 0 1.2 0l1.5-1.13 2.46-1.86 5-3.74.01-.01a6.06 6.06 0 0 0 2-7Z"/></svg>'
const mailIcon =
  '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13Zm2.2.5 7.8 6.1L19.8 6H4.2ZM20 7.9l-7.4 5.8a1 1 0 0 1-1.2 0L4 7.9V18h16V7.9Z"/></svg>'

const common = {
  socialLinks: [
    { icon: 'github', link: 'https://github.com/c-noblet', ariaLabel: 'GitHub' },
    { icon: 'linkedin', link: 'https://www.linkedin.com/in/corentin-noblet/', ariaLabel: 'LinkedIn' },
    { icon: { svg: gitlabIcon }, link: 'https://gitlab.com/c-noblet', ariaLabel: 'GitLab' },
    { icon: 'codepen', link: 'https://codepen.io/c-noblet', ariaLabel: 'Codepen' },
    { icon: { svg: mailIcon }, link: `mailto:${email}`, ariaLabel: 'Email' }
  ],
  footer: { copyright: '© 2022–present Corentin Noblet' }
}

export default defineConfig({
  title: 'Corentin Noblet',
  description: 'Lead Full Stack Software Engineer, passionate about IT.',
  appearance: 'dark',
  markdown: { theme: { light: 'one-light', dark: 'one-dark-pro' } },
  cleanUrls: true,
  lastUpdated: false,
  sitemap: { hostname },
  srcExclude: ['README.md'],
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
    ['link', { rel: 'manifest', href: '/site.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#6B7FCC' }],
    ['meta', { property: 'og:site_name', content: 'Corentin Noblet' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],
  locales: {
    fr: {
      label: 'Français',
      lang: 'fr',
      link: '/fr/',
      title: 'Corentin Noblet',
      description: 'Ingénieur logiciel Full Stack, passionné d’informatique.',
      themeConfig: {
        ...common,
        nav: [
          { text: 'Accueil', link: '/fr/', activeMatch: '^/fr/$' },
          { text: 'Blog', link: '/fr/blog/', activeMatch: '/fr/blog/' },
          { text: 'Projets', link: '/fr/projects', activeMatch: '/fr/projects' }
        ],
        outline: { label: 'Sur cette page' },
        darkModeSwitchLabel: 'Apparence',
        sidebarMenuLabel: 'Menu',
        returnToTopLabel: 'Retour en haut',
        langMenuLabel: 'Changer de langue',
        skipToContentLabel: 'Aller au contenu',
        notFound: {
          title: 'Page introuvable',
          quote: 'Cette page n’existe pas ou a été déplacée.',
          linkText: 'Retour à l’accueil'
        }
      }
    },
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      title: 'Corentin Noblet',
      description: 'Lead Full Stack Software Engineer, passionate about IT.',
      themeConfig: {
        ...common,
        nav: [
          { text: 'Home', link: '/en/', activeMatch: '^/en/$' },
          { text: 'Blog', link: '/en/blog/', activeMatch: '/en/blog/' },
          { text: 'Projects', link: '/en/projects', activeMatch: '/en/projects' }
        ],
        notFound: {
          title: 'Page not found',
          quote: 'This page does not exist or has moved.',
          linkText: 'Back to home'
        }
      }
    }
  },
  themeConfig: {
    logo: '/img/avatar.jpg'
  },
  transformHead({ pageData }) {
    const head: HeadConfig[] = []
    const fm = pageData.frontmatter
    const image = fm.image ?? '/img/banner.jpg'
    const url = `${hostname}/${pageData.relativePath.replace(/(index)?\.md$/, '')}`
    head.push(['meta', { property: 'og:image', content: hostname + image }])
    head.push(['meta', { property: 'og:url', content: url }])
    head.push(['meta', { property: 'og:type', content: fm.date ? 'article' : 'website' }])
    head.push(['meta', { property: 'og:title', content: pageData.title || 'Corentin Noblet' }])
    const desc = pageData.description || fm.description
    if (desc) head.push(['meta', { property: 'og:description', content: desc }])
    if (fm.date) head.push(['meta', { property: 'article:published_time', content: new Date(fm.date).toISOString() }])
    const loc = pageData.relativePath.split('/')[0]
    if (loc === 'fr' || loc === 'en') {
      head.push(['link', { rel: 'alternate', type: 'application/rss+xml', title: 'RSS', href: `/${loc}/feed.xml` }])
    }
    if (typeof fm.translation === 'string') {
      const other = loc === 'fr' ? 'en' : 'fr'
      head.push(['link', { rel: 'alternate', hreflang: other, href: hostname + fm.translation }])
    }
    return head
  },
  async buildEnd(config) {
    for (const loc of ['fr', 'en']) {
      const posts = await createContentLoader(`${loc}/blog/posts/*.md`, { includeSrc: false, render: true, excerpt: false }).load()
      posts.sort((a, b) => +new Date(b.frontmatter.date) - +new Date(a.frontmatter.date))
      const feed = new Feed({
        title: 'Corentin Noblet',
        description: loc === 'fr' ? 'Articles de Corentin Noblet' : 'Posts by Corentin Noblet',
        id: `${hostname}/${loc}/`,
        link: `${hostname}/${loc}/`,
        language: loc,
        image: `${hostname}/img/avatar.jpg`,
        copyright: '© 2022–present Corentin Noblet',
        feedLinks: { rss: `${hostname}/${loc}/feed.xml` },
        author: { name: 'Corentin Noblet', email }
      })
      for (const p of posts) {
        feed.addItem({
          title: p.frontmatter.title,
          id: hostname + p.url,
          link: hostname + p.url,
          description: p.frontmatter.description,
          content: p.html,
          date: new Date(p.frontmatter.date),
          image: p.frontmatter.image ? hostname + p.frontmatter.image : undefined
        })
      }
      mkdirSync(path.join(config.outDir, loc), { recursive: true })
      writeFileSync(path.join(config.outDir, loc, 'feed.xml'), feed.rss2())
    }
  }
})
