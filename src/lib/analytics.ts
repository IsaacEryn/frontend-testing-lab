export type TrackFn = (event: string, payload?: Record<string, unknown>) => void

/** 검색어를 다듬어 분석 이벤트로 기록 (빈 검색어는 무시) */
export function createSearchLogger(track: TrackFn) {
  return (query: string) => {
    const q = query.trim()
    if (q) track('search', { query: q })
  }
}
