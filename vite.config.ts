import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The production CSP in index.html allows connections to 'self' only.
// The dev server needs a websocket and localhost for hot reload, so those are added only while serving.
const devCsp = (): Plugin => ({
  name: 'athari-dev-csp',
  apply: 'serve',
  transformIndexHtml: (html) => html.replace("connect-src 'self'", "connect-src 'self' ws: http://localhost:* http://127.0.0.1:*"),
})

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), devCsp()],
})
