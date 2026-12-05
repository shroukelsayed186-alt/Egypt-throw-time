/*
 * Copyright © 2026 Shorouk Elsayed. Project Owner & Original Developer. All Rights Reserved.
 * Egypt Through Time · بوابة الزمن
 */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' so the build works when served from any sub-path (any static host or local file server)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
