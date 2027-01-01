import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  server: {
    // Windows: native fs.watch crashed with EBUSY on locked asset files.
    // Polling avoids fs.watch entirely; fine for this project's size.
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
})
