import { describe, it, expect, vi } from 'vitest'
import { createSearchLogger } from './analytics'

describe('createSearchLogger', () => {
  it('빈 검색어는 기록하지 않는다', () => {
    const track = vi.fn()
    const log = createSearchLogger(track)

    log('   ')

    expect(track).not.toHaveBeenCalled()
  })

  it('검색어를 다듬어 기록한다', () => {
    const track = vi.fn()
    const log = createSearchLogger(track)

    log('  alice ')

    expect(track).toHaveBeenCalledWith('search', { query: 'alice' })
  })
})
