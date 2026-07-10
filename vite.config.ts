import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    fs: {
      allow: [
        '.',
        'C:/Users/antri/.gemini/antigravity-ide/brain/dfba1969-264c-4951-8a62-9fcef922df44'
      ]
    }
  }
});
