import { defineConfig } from 'vitest/config'
import tsconfigPaths from 'vite-tsconfig-paths'

// Without the site's own plugins, whose servers keep the tests from exiting.
export default defineConfig({
  define: { __PULL_REQUESTS_AT_BUILD__: 'null' },
  plugins: [tsconfigPaths({ projects: ['./tsconfig.json'] })],
})
