# frontend-testing-lab — `step-04`

「프론트엔드 테스트 제대로 하기」 시리즈 **4편(단위 테스트 기초)**의 상태 스냅샷입니다.

3편의 세팅 위에, 검색 필터 순수 함수(`src/lib/users.ts`)와
AAA 패턴·경계값 테스트 4개(`src/lib/users.test.ts`)가 더해진 상태입니다.

```bash
npm install
npm test        # 5개 통과 (App 1 + filterByQuery 4)
npm run test:watch
```

- 완성된 참조 구현과 라이브 데모는 `main` 브랜치를 보세요.
- 이전 상태는 `step-03`, 이후는 `step-05` … 태그로 이어집니다.
