import { createContentLoader } from 'vitepress'

export interface Post {
  title: string
  url: string
  date: string
  tags: string[]
  description: string
  image?: string
  lang: 'fr' | 'en'
}

declare const data: Post[]
export { data }

export default createContentLoader('{fr,en}/blog/posts/*.md', {
  includeSrc: false,
  excerpt: false,
  transform(raw): Post[] {
    return raw
      .map(({ url, frontmatter }) => ({
        title: frontmatter.title,
        url,
        date: new Date(frontmatter.date).toISOString(),
        tags: frontmatter.tags ?? [],
        description: frontmatter.description ?? '',
        image: frontmatter.image,
        lang: url.startsWith('/fr/') ? 'fr' : 'en'
      } as Post))
      .sort((a, b) => +new Date(b.date) - +new Date(a.date))
  }
})
