import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path must match the GitHub Pages repository name so that JS, CSS,
// fonts and static assets resolve correctly at /daiva-naadam/.
export default defineConfig({
  base: '/daiva-naadam/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
