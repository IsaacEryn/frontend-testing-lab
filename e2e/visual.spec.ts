import { test, expect } from '@playwright/test'

test('대시보드 레이아웃이 유지된다', async ({ page }) => {
  await page.goto('/')
  await page.getByText('Alice Kim').waitFor()   // 로딩이 끝난 뒤에 찍는다

  // 첫 실행: 이 이름으로 기준(baseline) 저장 / 이후: 기준과 픽셀 비교
  await expect(page).toHaveScreenshot('dashboard.png', {
    animations: 'disabled',     // CSS 애니메이션 정지 — 흔들림의 주범
    maxDiffPixelRatio: 0.01,    // 1% 이내 차이는 허용 (폰트 안티앨리어싱 등)
  })
})

test('사용자 카드 하나만 따로 찍는다', async ({ page }) => {
  await page.goto('/')
  const card = page.getByRole('listitem').filter({ hasText: 'Alice Kim' })
  await card.waitFor()

  // page가 아니라 로케이터에 붙이면 그 요소만 잘라서 비교한다
  await expect(card).toHaveScreenshot('user-card.png', {
    animations: 'disabled',
  })
})
