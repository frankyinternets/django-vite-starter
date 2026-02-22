import { defineConfig } from 'vite'
import { resolve } from 'path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: "/static/",
  plugins: [
    tailwindcss(),
    {
      name: 'django-templates',
      handleHotUpdate({ file, server }) {
        if (file.endsWith('.html')) {
          server.ws.send({ type: 'full-reload' })
          return []
        }
      },
    },
  ],
  resolve: {
    alias: {
      '@': './static'
    }
  },
  build: {
    manifest: "manifest.json",
    outDir: resolve("./assets"),
    rollupOptions: {
      input: {
        main: resolve('./static/ts/main.ts')
      }
    }
  }
})