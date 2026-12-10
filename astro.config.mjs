// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://aiction.app',
  trailingSlash: 'never',
  i18n: {
    locales: ['en', 'zh'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
      fallbackType: 'rewrite',
    },
    fallback: {
      zh: 'en',
    },
  },
  integrations: [sitemap()],
  // 本地 dev 专用：Caddy 以 www-dev.aiction.app 的 Host 转发到 Astro dev
  // server；Vite 默认只允许 localhost/127.0.0.1，这里显式放行开发域名。
  // 账号路由（/login、/account 等）由 Caddy 直接转发给 Go API，不在 Astro
  // 里再做一层代理。此配置不会进入静态构建产物。
  vite: {
    server: {
      allowedHosts: ['www-dev.aiction.app'],
    },
  },
});
