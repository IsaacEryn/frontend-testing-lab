import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('대시보드에서 사용자를 검색한다', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: '대시보드' })).toBeVisible()
  await expect(page.getByText('Alice Kim')).toBeVisible()

  await page.getByRole('searchbox', { name: '검색' }).fill('carol')

  await expect(page.getByText('Carol Park')).toBeVisible()
  await expect(page.getByText('Alice Kim')).toHaveCount(0)
})

test('접근성 위반이 없다', async ({ page }) => {
  await page.goto('/')
  await page.getByText('Alice Kim').waitFor()

  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
})
