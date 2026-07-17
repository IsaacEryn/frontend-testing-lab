import { test, expect } from '@playwright/test'

test('대시보드에서 사용자를 검색한다', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: '대시보드' })).toBeVisible()
  await expect(page.getByText('Alice Kim')).toBeVisible()  // 목록 로딩까지 확인

  // 사용자처럼: 검색창을 찾아 타이핑
  await page.getByRole('searchbox', { name: '검색' }).fill('carol')

  await expect(page.getByText('Carol Park')).toBeVisible()
  await expect(page.getByText('Alice Kim')).toHaveCount(0)  // 0개 = 화면에서 사라짐
})
