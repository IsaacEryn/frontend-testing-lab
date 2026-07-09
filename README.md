# frontend-testing-lab — `step-07`

「프론트엔드 테스트 제대로 하기」 시리즈 **7편(Testing Library 철학 — 사용자처럼 쿼리하기)**의 상태 스냅샷입니다.

6편 위에 첫 컴포넌트가 더해진 상태입니다 — `UserSearch` 첫 버전(고정 목록 검색)과
getByRole 중심의 컴포넌트 테스트(`src/components/UserSearch.test.tsx`).

```bash
npm install
npm test        # 11개 통과 (App 1 + UserSearch 1 + filterByQuery 4 + fetchUsers 2 + debounce 1 + createSearchLogger 2)
npm run test:watch
```

- 완성된 참조 구현과 라이브 데모는 `main` 브랜치를 보세요.
- 이전 상태는 `step-03`~`step-06`, 이후는 `step-08` … 태그로 이어집니다.
