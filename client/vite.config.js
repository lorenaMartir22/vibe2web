import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // En desarrollo, /api va al servidor Express.
    proxy: { '/api': 'http://localhost:3001' },
    // Permite importar ../shared (catálogo de fuentes compartido con el servidor).
    fs: { allow: ['..'] }
  }
});
