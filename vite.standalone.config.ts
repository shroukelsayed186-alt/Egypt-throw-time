/*
 * Copyright © 2026 Shorouk Elsayed. Project Owner & Original Developer. All Rights Reserved.
 * Egypt Through Time · بوابة الزمن
 */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Stand-alone build: scripts and styles inlined into index.html, so the site opens by double-clicking index.html
// (no server needed) and can be uploaded as-is to any static host. Images and the film stay in media/.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile()],
  build: { outDir: 'standalone', emptyOutDir: true },
})
