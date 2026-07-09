import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { UserSearch } from './UserSearch'

describe('UserSearch', () => {
  it('제목·검색창·전체 목록을 보여준다', () => {
    render(<UserSearch />)

    expect(screen.getByRole('heading', { name: '사용자 검색' })).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: '검색' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })
})
