/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Traefik proxies requests to this container with Host: music-discovery-admin.localhost;
    // Vite's dev-server Host-header allowlist would otherwise reject them.
    host: true,
    allowedHosts: ['music-discovery-admin.localhost'],
  },
  test: {
    environment: 'jsdom',
    // jsdom disables localStorage on the default about:blank origin; give it a
    // real origin so AuthContext/api-client localStorage calls work under test.
    environmentOptions: {
      jsdom: { url: 'http://localhost:3000' },
    },
    setupFiles: ['./src/test/setup.ts'],
    env: {
      VITE_API_BASE_URL: 'https://music-discovery-api.localhost',
    },
  },
})
