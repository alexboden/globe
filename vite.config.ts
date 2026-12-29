import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  css: {
    devSourcemap: true,
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'vendor-three';
          if (id.includes('node_modules/world-atlas') || id.includes('node_modules/topojson-client')) {
            return 'vendor-geo-atlas';
          }
          if (id.includes('node_modules/d3-geo') || id.includes('node_modules/earcut')) {
            return 'vendor-geo-math';
          }
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) {
            return 'vendor-react';
          }
          return undefined;
        },
      },
    },
  },
});
