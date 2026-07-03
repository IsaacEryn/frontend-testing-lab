import { describe, it, expect } from 'vitest'
import { filterByQuery, type User } from './users'

const users: User[] = [
  { id: '1', name: 'Alice', email: 'alice@example.com' },
  { id: '2', name: 'bob', email: 'bob@test.io' },
]

describe('filterByQuery', () => {
  it('빈 검색어는 전체를 반환한다', () => {
    // Arrange / Act
    const result = filterByQuery(users, '   ')
    // Assert
    expect(result).toHaveLength(2)
  })

  it('대소문자 구분 없이 이름으로 검색한다', () => {
    expect(filterByQuery(users, 'ALICE')).toEqual([users[0]])
  })

  it('이메일로도 검색된다', () => {
    expect(filterByQuery(users, 'test.io')).toEqual([users[1]])
  })
})
