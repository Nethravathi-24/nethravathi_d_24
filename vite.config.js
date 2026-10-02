import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { pathToFileURL } from 'url'

// Helper plugin to bypass URL hash truncation in Windows directory paths containing '#'
function fixHashPathPlugin() {
  return {
    name: 'fix-hash-path-plugin',
    enforce: 'pre',
    resolveId(id, importer) {
      if (id === '/src/main.jsx' || id === './src/main.jsx' || id.endsWith('src/main.jsx')) {
        return path.resolve(__dirname, 'src/main.jsx');
      }
    },
    transformIndexHtml(html) {
      return html.replace('./favicon.svg', '/favicon.svg');
    }
  }
}

export default defineConfig({
  plugins: [
    fixHashPathPlugin(),
    react(),
    tailwindcss(),
  ],
  base: './',
})
