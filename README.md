# frontend-testing-lab — `step-15`

「프론트엔드 테스트 제대로 하기」 시리즈 **15편(접근성 E2E — @axe-core/playwright로 스캔)**의 상태 스냅샷입니다.

페이지 전역 접근성 위반을 자동으로 스캔하는 편입니다. `@axe-core/playwright`를 추가하고
`e2e/dashboard.spec.ts`의 axe 테스트로 위반을 걸러냅니다.

```bash
npm install
npm run e2e     # E2E + 접근성 (Playwright) · 최초 1회: npx playwright install
```

- 완성된 참조 구현과 라이브 데모, 전체 편 안내는 `main` 브랜치 README를 보세요.
- 이전/이후 편의 상태는 다른 `step-*` 태그로 이어집니다.
