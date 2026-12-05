import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // Dev proxy: the browser stays same-origin, so the API needs no CORS policy.
  const proxy = {
    '/api': {
      target: env.API_TARGET || 'http://localhost:5193',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ''),
    },
  }
  return { plugins: [react()], server: { proxy }, preview: { proxy } }
})
