// Copyright © 2026 Shorouk Elsayed. All Rights Reserved. Builds the film renderer as a frozen static page (for rendering only; not part of the site).
import { defineConfig } from 'vite'
export default defineConfig({
  base: './',
  build: { outDir: process.env.FILM_OUT || '../film-build', emptyOutDir: true, rollupOptions: { input: 'film.html' }, chunkSizeWarningLimit: 4000 },
})
