import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import PostList from './components/PostList.vue'
import ComingSoon from './components/ComingSoon.vue'
import RootRedirect from './components/RootRedirect.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('PostList', PostList)
    app.component('ComingSoon', ComingSoon)
    app.component('RootRedirect', RootRedirect)
  }
} satisfies Theme
