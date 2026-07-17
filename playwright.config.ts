import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,      // test.only가 CI에 흘러들면 실패시킨다
  retries: process.env.CI ? 2 : 0,   // 리트라이는 CI에서만 — 나중에 자세히
  use: {
    baseURL: 'http://localhost:5173',  // goto('/')의 기준 주소
    trace: 'on-first-retry',           // 재시도부터 실행 과정을 녹화
  },
  webServer: {
    command: 'npm run dev',            // 테스트 시작 시 dev 서버 자동 실행
    url: 'http://localhost:5173',      // 이 주소가 응답하면 준비 완료로 판단
    reuseExistingServer: !process.env.CI,  // 로컬에선 이미 떠 있는 서버 재사용
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
})
