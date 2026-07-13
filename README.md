# aitf-miracom-study

"Hermes 다음의 단계 — 또깡이·또롱이·토미, Personal Wiki, Codex·Claude Code를 연결해 개인 AI 운영체계 만들기" 발표용 단일 페이지 정적 웹앱.

## 구성
- `public/index.html` — 17개 슬라이드 발표 페이지 (Dark Operations Console + Editorial Knowledge Map 스타일). 카드 나열 위주였던 이전 버전을 폐기하고, 세리프 헤드라인, 비대칭 그리드, 섹션별 다른 레이아웃(split/asym/offset/divide-block/ledger/step-list)으로 재설계했습니다.
- `public/assets/styles.css` — 다크 차콜 테마(순검정 아님). 역할별 컬러 포인트(또깡이 골드 / 또롱이 시안 / 토미 퍼플 / Wiki 그린 / 승인 코랄)는 유지하되 카드는 elevation이 필요한 곳에만 절제해서 사용.
- `public/assets/app.js` — 키보드(Space/ArrowUp/ArrowDown/Home/End) 및 터치 스와이프 슬라이드 네비게이션 (변경 없음)
- `public/assets/*.svg` — 5개 SVG 인포그래픽. 발표 중간중간(§1, §5, §8, §9, §14 슬라이드)에 배치해 캡션과 함께 논거로 사용.
- `scripts/check.js` — 정적 빌드 검증 스크립트 (파일 존재 + 슬라이드 개수 == 17 확인)

## 로컬 실행
```bash
npm install
npm run build      # 정적 검증 (파일 존재 + 슬라이드 17개 확인)
npm start           # public/ 을 5173 포트로 서빙 (npx serve)
```
브라우저에서 http://localhost:5173 접속.

## 조작법
- Space / ArrowDown: 다음 슬라이드
- ArrowUp: 이전 슬라이드
- Home / End: 처음 / 마지막 슬라이드
- 모바일: 위/아래 스와이프

## 배포
### GitHub
```bash
git remote add origin https://github.com/kimminc/aitf-miracom-study.git
git push -u origin main
```

### Vercel
```bash
npx vercel --prod --yes
```
프로젝트명: `aitf-miracom-study` / Production URL: https://aitf-miracom-study.vercel.app

## 인포그래픽 / 이미지 생성 도구 사용 여부 (사실 기록)
- 이 세션(또롱이 프로필)에서는 GPT Image 2 / image_gen 계열의 실제 이미지 생성 도구를 사용할 수 없었습니다. 프로필 도구 목록을 확인한 결과 터미널/브라우저/검색/파일류 도구만 제공되며, PNG를 생성하는 도구는 없었습니다.
- 따라서 요청된 hermes-ops-hero.png / wiki-as-memory.png / agent-routing.png / personal-ai-os-roadmap.png는 **PNG로 생성하지 않았고, 생성했다고 주장하지도 않습니다.**
- 대신 기존 3개 SVG(hermes-ops-hero.svg, personal-wiki-memory.svg, agent-routing.svg)에 더해 project-flow.svg, personal-ai-os-roadmap.svg 2개를 새로 직접 작성해 총 5개 SVG 인포그래픽으로 발표 전반에 배치했습니다.
- 개인정보, API 키, 토큰 등 민감 정보는 콘텐츠에 포함하지 않았습니다.
