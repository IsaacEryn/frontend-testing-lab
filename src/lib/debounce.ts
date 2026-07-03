/**
 * 마지막 호출 후 ms가 지나면 한 번만 실행.
 * `never[]` 제약은 어떤 파라미터 시그니처든 받아들이는 타입-안전한 트릭입니다
 * (파라미터는 반공변이라 never가 모든 타입에 대입 가능 — any[] 없이 lint friendly).
 */
export function debounce<T extends (...args: never[]) => void>(fn: T, ms: number) {
  let timer: ReturnType<typeof setTimeout> | undefined
  return (...args: Parameters<T>) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), ms)
  }
}
