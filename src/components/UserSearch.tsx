import { useState } from 'react'
import { filterByQuery, type User } from '../lib/users'

const initialUsers: User[] = [
  { id: '1', name: 'Alice Kim', email: 'alice@example.com' },
  { id: '2', name: 'Bob Lee', email: 'bob@example.com' },
  { id: '3', name: 'Carol Park', email: 'carol@example.com' },
]

export function UserSearch() {
  const [query, setQuery] = useState('')
  const visible = filterByQuery(initialUsers, query)

  return (
    <section aria-labelledby="search-heading">
      <h2 id="search-heading">사용자 검색</h2>
      <label htmlFor="q">검색</label>{' '}
      <input
        id="q"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="이름 또는 이메일"
      />
      {visible.length === 0 ? (
        <p>검색 결과가 없습니다.</p>
      ) : (
        <ul>
          {visible.map((u) => (
            <li key={u.id}>
              {u.name} <small>{u.email}</small>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
