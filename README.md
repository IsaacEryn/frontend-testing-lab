# frontend-testing-lab — `step-05`

「프론트엔드 테스트 제대로 하기」 시리즈 **5편(비동기·타이머·에러 테스트)**의 상태 스냅샷입니다.

4편 위에 비동기 계층이 더해진 상태입니다 — `fetchUsers`(resolves/rejects 테스트),
`debounce`(가짜 타이머 테스트), 그리고 서버를 흉내 내는 MSW 목 설정(`src/mocks/`).

```bash
npm install
npm test        # 8개 통과 (App 1 + filterByQuery 4 + fetchUsers 2 + debounce 1)
npm run test:watch
```

- 완성된 참조 구현과 라이브 데모는 `main` 브랜치를 보세요.
- 이전 상태는 `step-03`·`step-04`, 이후는 `step-06` … 태그로 이어집니다.
