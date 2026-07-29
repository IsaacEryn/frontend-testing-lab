import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  // 시각 회귀 스냅샷은 OS별 폰트 렌더링이 달라 baseline이 환경에 묶인다.
  // 이 저장소의 baseline은 macOS(-darwin)에서 만든 것이라 리눅스 CI에서는 항상 실패한다.
  // 그래서 CI에서는 제외하고, 로컬 실습용으로만 돌린다.
  testIgnore: process.env.CI ? ['**/visual.spec.ts'] : [],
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
