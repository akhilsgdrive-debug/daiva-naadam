import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/daiva-naadam/',
  build: { target: 'es2020', sourcemap: true },
  test: { environment: 'node' },
});
