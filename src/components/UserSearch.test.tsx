import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server'
import { UserSearch } from './UserSearch'

describe('UserSearch', () => {
  it('사용자 목록을 불러와 보여준다', async () => {
    render(<UserSearch />)
    expect(await screen.findByText('Alice Kim')).toBeInTheDocument()
  })

  it('검색어로 목록을 필터링한다', async () => {
    const user = userEvent.setup()
    render(<UserSearch />)
    await screen.findByText('Alice Kim')

    await user.type(screen.getByLabelText('검색'), 'bob')

    expect(screen.getByText('Bob Lee')).toBeInTheDocument()
    expect(screen.queryByText('Alice Kim')).not.toBeInTheDocument()
  })

  it('서버 오류 시 role="alert"로 알린다', async () => {
    server.use(http.get('/api/users', () => new HttpResponse(null, { status: 500 })))
    render(<UserSearch />)

    expect(await screen.findByRole('alert')).toHaveTextContent('불러오지 못했습니다')
  })

  it('지우기 버튼은 접근 가능한 이름을 가진 버튼이다', async () => {
    const user = userEvent.setup()
    render(<UserSearch />)
    await screen.findByText('Alice Kim')
    await user.type(screen.getByLabelText('검색'), 'bob')

    await user.click(screen.getByRole('button', { name: '검색어 지우기' }))

    expect(screen.getByLabelText('검색')).toHaveValue('')
    expect(screen.getByText('Alice Kim')).toBeInTheDocument()
    // 버튼이 사라졌으니 포커스는 입력창으로 돌아와야 한다
    expect(screen.getByLabelText('검색')).toHaveFocus()
  })
})
