import { test, expect } from './fixtures'

test('픽스처로 준비를 공유해 검색한다', async ({ dashboard }) => {
  await dashboard.search('bob')

  await expect(dashboard.row('Bob Lee')).toBeVisible()
  await expect(dashboard.row('Alice Kim')).toHaveCount(0)
})
