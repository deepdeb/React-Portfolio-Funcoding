import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
    server: {
    host: true,     // ⬅️ Forces Vite to bind to 0.0.0.0 for network access
    port: 5173      // optional, but recommended
  }
})
