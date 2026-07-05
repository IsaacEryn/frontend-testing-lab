import { describe, it, expect } from 'vitest'
import { filterByQuery, type User } from './users'

// Arrange — 모든 테스트가 함께 쓸 재료
const users: User[] = [
  { id: '1', name: 'Alice', email: 'alice@example.com' },
  { id: '2', name: 'bob', email: 'bob@test.io' },
]

describe('filterByQuery', () => {
  it('대소문자 구분 없이 이름으로 검색한다', () => {
    // Act — 딱 한 번, 검사할 동작
    const result = filterByQuery(users, 'ALICE')

    // Assert — 기대와 비교
    expect(result).toEqual([users[0]])
  })

  it('이메일로도 검색된다', () => {
    expect(filterByQuery(users, 'test.io')).toEqual([users[1]])
  })

  it('빈 검색어(공백 포함)는 전체를 반환한다', () => {
    expect(filterByQuery(users, '   ')).toHaveLength(2)
  })

  it('일치하는 항목이 없으면 빈 배열', () => {
    expect(filterByQuery(users, 'zzz')).toEqual([])
  })
})
