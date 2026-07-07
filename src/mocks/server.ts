import { setupServer } from 'msw/node'
import { handlers } from './handlers'

// 테스트(Node)용 목 서버
export const server = setupServer(...handlers)
