# frontend-testing-lab — `step-16`

「프론트엔드 테스트 제대로 하기」 시리즈 **16편(시각적 회귀 테스트 — 스크린샷 비교)**의 상태 스냅샷입니다.

기준 스크린샷(baseline)을 저장해두고 픽셀을 비교해, 눈으로 봐야 아는 UI 회귀를 잡는 편입니다.
`e2e/visual.spec.ts`와 그 옆의 `visual.spec.ts-snapshots/`(커밋된 baseline)를 함께 보세요.

```bash
npm install
npm run e2e     # E2E + 접근성 + 시각 회귀 · 최초 1회: npx playwright install
```

- baseline은 **macOS에서 만든 것**(`-chromium-darwin`)이라 다른 OS에서는 폰트 렌더링 차이로 실패할 수 있습니다.
  그 경우 `npx playwright test --update-snapshots`로 자신의 환경 기준을 새로 만드세요.
- 같은 이유로 이 저장소의 **CI에서는 시각 테스트를 제외**합니다(`playwright.config.ts`의 `testIgnore`).
- 완성된 참조 구현과 라이브 데모, 전체 편 안내는 `main` 브랜치 README를 보세요.
- 이전/이후 편의 상태는 다른 `step-*` 태그로 이어집니다.
