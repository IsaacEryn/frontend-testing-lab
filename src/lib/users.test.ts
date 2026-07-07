import { describe, it, expect } from 'vitest'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server'
import { fetchUsers, filterByQuery, type User } from './users'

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

describe('fetchUsers', () => {
  it('사용자 목록을 가져온다', async () => {
    await expect(fetchUsers()).resolves.toHaveLength(3)
  })

  it('서버 오류면 에러를 던진다', async () => {
    server.use(http.get('/api/users', () => new HttpResponse(null, { status: 500 })))
    await expect(fetchUsers()).rejects.toThrow('failed to fetch users')
  })
})
