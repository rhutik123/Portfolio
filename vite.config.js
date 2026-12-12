import { defineConfig } from 'vite'

// The Vite root contains server source as well as the public prototype.
export default defineConfig({
  build: { manifest: true },
  optimizeDeps: { entries: ['index.html'] },
  server: {
    proxy: { '/api/': 'http://127.0.0.1:8000', '/media/': 'http://127.0.0.1:8000' },
    watch: { ignored: ['**/.venv/**', '**/backend/**'] },
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem,key}', '**/.git/**', '**/.venv/**', '**/backend/**']
    }
  }
})
