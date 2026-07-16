import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,      // CI에서 test.only 커밋 방지
  retries: process.env.CI ? 2 : 0,   // 리트라이는 CI에서만 (flaky 신호는 리포트로 확인)
  reporter: process.env.CI
    ? [['list'], ['html', { open: 'never' }]]  // CI: 아티팩트용 HTML 리포트 생성
    : 'list',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
})
