import { defineConfig } from 'vite'

// The Vite root contains server source as well as the public prototype.
export default defineConfig({
  optimizeDeps: { entries: ['index.html'] },
  server: {
    watch: { ignored: ['**/.venv/**', '**/backend/**'] },
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem,key}', '**/.git/**', '**/.venv/**', '**/backend/**']
    }
  }
})
