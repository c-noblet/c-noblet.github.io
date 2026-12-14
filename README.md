# c-noblet.github.io

Personal site of Corentin Noblet, built with [VitePress](https://vitepress.dev) and a custom theme (`.vitepress/theme`). Two locales, `/fr/` and `/en/`.

```sh
npm ci
npm run docs:dev      # dev server
npm run docs:build    # output in .vitepress/dist
npm run docs:preview  # serve the build
```

Posts live in `<locale>/blog/posts/*.md` (front matter: `title`, `date`, `tags`, `description`, `image`, optional `translation`). The blog list, tag filter and RSS feeds (`/<locale>/feed.xml`) are generated from them. The workflow in `.github/workflows/deploy.yml` deploys to GitHub Pages on push.
