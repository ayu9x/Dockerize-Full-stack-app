import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Needed for Docker container to expose port
    port: 5173,
    watch: {
      usePolling: true, // Needed for Windows/WSL/Docker volumes hot reloading
    }
  }
})
