# frontend-testing-lab — `step-08`

「프론트엔드 테스트 제대로 하기」 시리즈 **8편(폼·상호작용·상태 테스트 — user-event로)**의 상태 스냅샷입니다.

7편 위에 상호작용 계층이 더해진 상태입니다 — `UserSearch`가 서버에서 목록을 불러오도록
업그레이드되고(로딩·에러·지우기 버튼), user-event로 타이핑·클릭을 재현하는 테스트가 붙습니다.

```bash
npm install
npm test        # 14개 통과 (App 1 + UserSearch 4 + filterByQuery 4 + fetchUsers 2 + debounce 1 + createSearchLogger 2)
npm run test:watch
```

- 완성된 참조 구현과 라이브 데모는 `main` 브랜치를 보세요.
- 이전 상태는 `step-03`~`step-07`, 이후는 `step-09` … 태그로 이어집니다.
