import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { imagetools } from 'vite-imagetools'
import type { ViteSSGOptions } from 'vite-ssg'

const ssgOptions: ViteSSGOptions = {
  // /projecten -> projecten.html, which GitHub Pages serves without the extension
  dirStyle: 'flat',
  script: 'async',
  // Skip the catch-all route; /404 is rendered to 404.html for GitHub Pages
  includedRoutes: (paths) => paths.filter((path) => !path.includes(':')),
}

// Empty on a custom domain, "/<repo>" while served from <user>.github.io/<repo>.
// The deploy workflow sets this from the GitHub Pages configuration.
const base = `${process.env.BASE_PATH ?? ''}/`

export default defineConfig({
  base,
  plugins: [vue(), imagetools()],
  ssgOptions,
} as Parameters<typeof defineConfig>[0] & { ssgOptions: ViteSSGOptions })
