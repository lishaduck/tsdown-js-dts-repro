import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: 'src/index.js',
  attw: {
    level: 'error',
    profile: 'esmOnly',
  },
})
