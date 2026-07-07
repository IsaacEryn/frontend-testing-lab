export type User = { id: string; name: string; email: string }

/** 순수 함수: 이름/이메일을 대소문자 구분 없이 부분 검색 */
export function filterByQuery(users: User[], query: string): User[] {
  const k = query.trim().toLowerCase()
  if (!k) return users
  return users.filter(
    (u) => u.name.toLowerCase().includes(k) || u.email.toLowerCase().includes(k),
  )
}

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch('/api/users')
  if (!res.ok) throw new Error('failed to fetch users')
  return (await res.json()) as User[]
}
