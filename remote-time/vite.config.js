import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { quasar, transformAssetUrls } from '@quasar/vite-plugin'

export default defineConfig({
  plugins: [
    vue({ template: { transformAssetUrls } }),
    quasar(),
  ],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    lib: {
      entry: 'src/main.js',
      formats: ['es'],
      fileName: 'remote-time',
    },
    cssCodeSplit: false,
  },
  server: {
    port: 9002,
    cors: true,
  },
  preview: {
    port: 9002,
    cors: true,
  },
})
