import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import tsconfigPaths from 'vite-tsconfig-paths'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'
import { pinnedPullRequests } from './src/lib/constants/open-source'
import { fetchPullRequests } from './src/lib/github'

/** Vercel keeps a page for ten minutes, then rebuilds it on the next visit. */
const refreshed = {
  isr: { expiration: 600, allowQuery: [], exposeErrBody: true },
}

async function pullRequestsAtBuild() {
  try {
    return await fetchPullRequests(
      1,
      pinnedPullRequests.map(({ url }) => url),
      process.env.GITHUB_TOKEN,
    )
  } catch (error) {
    console.warn('Building without a list of pull requests:', error)
    return null
  }
}

const config = defineConfig(async ({ command }) => ({
  define: {
    __PULL_REQUESTS_AT_BUILD__: JSON.stringify(
      command === 'build' ? await pullRequestsAtBuild() : null,
    ),
  },
  optimizeDeps: {
    force: command === 'serve',
    include: ['@tanstack/react-router > @tanstack/react-store'],
  },
  server: {
    host: '127.0.0.1',
    port: 4000,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4000,
    strictPort: true,
  },
  plugins: [
    devtools(),
    nitro({
      rollupConfig: { external: [/^@sentry\//] },
      routeRules: {
        '/experience': { redirect: { to: '/', status: 308 } },
        '/skills': { redirect: { to: '/', status: 308 } },
        '/contact': { redirect: { to: '/', status: 308 } },
        '/open-source': refreshed,
        '/api/pull-requests/**': refreshed,
      },
    }),
    tsconfigPaths({ projects: ['./tsconfig.json'] }),
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        // Built once, a page would never show newer pull requests.
        filter: ({ path }) => path !== '/open-source',
      },
    }),
    viteReact(),
  ],
}))

export default config
