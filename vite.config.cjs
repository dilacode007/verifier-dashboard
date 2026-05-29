const { defineConfig } = require('vite')
const react = require('@vitejs/plugin-react')

module.exports = defineConfig({
  cacheDir: '.vite-cache',
  plugins: [react()],
})
