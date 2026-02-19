import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      // الملفات التي يتم تحميلها وتخزينها (تأكد أنها موجودة في مجلد public)
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'favicon.svg'],
      manifest: {
        name: 'GameVerse',
        short_name: 'GameVerse',
        description: 'The Ultimate Video Game Discovery App',
        // تحديث اللون ليناسب ثيم Steam الجديد
        theme_color: '#171a21',
        background_color: '#171a21',
        display: 'standalone',
        // تحديث أسماء الصور حسب الملفات الجديدة
        icons: [
          {
            src: 'web-app-manifest-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'web-app-manifest-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'web-app-manifest-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ]
})