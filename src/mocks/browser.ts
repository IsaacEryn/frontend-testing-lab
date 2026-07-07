import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

// 개발(브라우저)용 목 워커
export const worker = setupWorker(...handlers)
