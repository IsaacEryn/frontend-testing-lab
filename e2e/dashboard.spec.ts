import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('대시보드에서 사용자를 검색한다', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: '대시보드' })).toBeVisible()

  // 이름이 포함된 목록 행을 찾는 로케이터 (쓰는 순간 조회 — 지연 평가)
  const row = (name: string) => page.getByRole('listitem').filter({ hasText: name })
  await expect(row('Alice Kim')).toBeVisible()

  // getByLabel('검색')은 strict mode 위반(영역+입력창 2매칭) → 더 구체적인 role로
  await page.getByRole('searchbox', { name: '검색' }).fill('carol')

  await expect(row('Carol Park')).toBeVisible()
  await expect(row('Alice Kim')).toHaveCount(0)
})

test('접근성 위반이 없다', async ({ page }) => {
  await page.goto('/')
  await page.getByText('Alice Kim').waitFor()

  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
})
