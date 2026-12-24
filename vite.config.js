import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import seo from './scripts/seo-plugin.js';

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
});
