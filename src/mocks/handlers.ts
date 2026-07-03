import { http, HttpResponse } from 'msw'
import type { User } from '../lib/users'

export const users: User[] = [
  { id: '1', name: 'Alice Kim', email: 'alice@example.com' },
  { id: '2', name: 'Bob Lee', email: 'bob@example.com' },
  { id: '3', name: 'Carol Park', email: 'carol@example.com' },
]

export const handlers = [
  http.get('/api/users', () => HttpResponse.json(users)),
]
