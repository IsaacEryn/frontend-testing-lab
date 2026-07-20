import { test as base, type Page } from '@playwright/test'

class DashboardPage {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  async goto() {
    await this.page.goto('/')
    await this.page.getByText('Alice Kim').waitFor()
  }

  search(q: string) {
    return this.page.getByRole('searchbox', { name: '검색' }).fill(q)
  }

  row(name: string) {
    return this.page.getByRole('listitem').filter({ hasText: name })
  }
}

export const test = base.extend<{ dashboard: DashboardPage }>({
  dashboard: async ({ page }, use) => {
    const dashboard = new DashboardPage(page)
    await dashboard.goto()
    await use(dashboard)
  },
})

export { expect } from '@playwright/test'
