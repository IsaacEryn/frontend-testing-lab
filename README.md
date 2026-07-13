# frontend-testing-lab — `step-09`

「프론트엔드 테스트 제대로 하기」 시리즈 **9편(MSW로 네트워크 모킹 — API를 격리하기)**의 상태 스냅샷입니다.

코드는 8편(step-08)과 동일합니다 — 9편은 그동안 써온 `src/mocks/`(MSW 핸들러·서버·셋업
라이프사이클)의 구조와 원리를 해설하는 편이라, 새로 추가되는 파일이 없어요.
`src/mocks/handlers.ts` → `server.ts` → `src/test/setup.ts` 순서로 따라 읽으면 됩니다.

```bash
npm install
npm test        # 14개 통과 (그중 '서버 오류 시 role=alert' 테스트가 9편의 주인공)
npm run test:watch
```

- 완성된 참조 구현과 라이브 데모는 `main` 브랜치를 보세요.
- 이전 상태는 `step-03`~`step-08`, 이후는 `step-10` … 태그로 이어집니다.
