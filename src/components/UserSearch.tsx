import { useEffect, useRef, useState } from 'react'
import { fetchUsers, filterByQuery, type User } from '../lib/users'

type Status = 'loading' | 'error' | 'ready'

export function UserSearch() {
  const [users, setUsers] = useState<User[]>([])
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<Status>('loading')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    let active = true
    fetchUsers()
      .then((data) => {
        if (active) {
          setUsers(data)
          setStatus('ready')
        }
      })
      .catch(() => {
        if (active) setStatus('error')
      })
    return () => {
      active = false
    }
  }, [])

  const clearQuery = () => {
    setQuery('')
    // 버튼이 사라지므로 포커스를 입력창으로 되돌린다 (키보드 사용자 배려)
    inputRef.current?.focus()
  }

  const visible = filterByQuery(users, query)

  return (
    <section aria-labelledby="search-heading">
      <h2 id="search-heading">사용자 검색</h2>
      <label htmlFor="q">검색</label>{' '}
      <input
        ref={inputRef}
        id="q"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="이름 또는 이메일"
      />
      {query && (
        <button type="button" aria-label="검색어 지우기" onClick={clearQuery}>
          ✕
        </button>
      )}

      {status === 'loading' && <p>불러오는 중…</p>}
      {status === 'error' && <p role="alert">사용자를 불러오지 못했습니다.</p>}
      {status === 'ready' &&
        (visible.length === 0 ? (
          <p>검색 결과가 없습니다.</p>
        ) : (
          <ul>
            {visible.map((u) => (
              <li key={u.id}>
                {u.name} <small>{u.email}</small>
              </li>
            ))}
          </ul>
        ))}
    </section>
  )
}
