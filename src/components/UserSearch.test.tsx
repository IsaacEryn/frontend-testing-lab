import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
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
})
