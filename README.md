# frontend-testing-lab — `step-06`

「프론트엔드 테스트 제대로 하기」 시리즈 **6편(테스트 더블: mock·stub·spy·fake)**의 상태 스냅샷입니다.

5편 위에 테스트 더블 예제가 더해진 상태입니다 — `createSearchLogger`(의존성 주입)와
`vi.fn()`으로 검증하는 테스트(`src/lib/analytics.test.ts`).

```bash
npm install
npm test        # 10개 통과 (App 1 + filterByQuery 4 + fetchUsers 2 + debounce 1 + createSearchLogger 2)
npm run test:watch
```

- 완성된 참조 구현과 라이브 데모는 `main` 브랜치를 보세요.
- 이전 상태는 `step-03`~`step-05`, 이후는 `step-07` … 태그로 이어집니다.
