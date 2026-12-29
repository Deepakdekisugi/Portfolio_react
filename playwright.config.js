import { defineConfig } from '@playwright/test'

const port = process.env.TEST_PORT || '4184'
const baseURL = 'http://127.0.0.1:' + port

export default defineConfig({
  testDir: './tests',
  use: { baseURL, reducedMotion: 'reduce' },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port ' + port + ' --strictPort',
    url: baseURL,
    timeout: 15000,
  },
  projects: [
    { name: 'desktop', use: { browserName: 'chromium', viewport: { width: 1366, height: 768 } } },
    { name: 'phone', use: { browserName: 'webkit', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: 'tablet', use: { browserName: 'firefox', viewport: { width: 820, height: 1024 } } },
  ],
})
