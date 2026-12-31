import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this repository from the docs/ directory on main
// (https://ma38su.github.io/langton-ant/), so the build output goes there.
// A relative base keeps asset URLs working under that sub-path.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
});
