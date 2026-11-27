import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/my_invite/' : './',
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
});
