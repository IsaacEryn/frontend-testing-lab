import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

it('앱 제목이 보인다', async () => {
  render(<App />)

  expect(screen.getByRole('heading', { level: 1, name: '대시보드' })).toBeInTheDocument()

  await screen.findByText('Alice Kim') // 비동기 로딩 마무리 대기
})
