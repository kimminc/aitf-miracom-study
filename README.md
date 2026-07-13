# aitf-miracom-study

"Hermes 다음의 단계 — 또깡이·또롱이·토미, Personal Wiki, Codex·Claude Code를 연결해 개인 AI 운영체계 만들기" 발표용 단일 페이지 정적 웹앱.

## 구성
- `public/index.html` — 12개 슬라이드 발표 페이지 (Dark Operations Console + Knowledge Map 스타일)
- `public/assets/styles.css` — 다크 네이비 테마, 역할별 컬러 (또깡이 골드 / 또롱이 시안 / 토미 퍼플 / Wiki 그린 / 승인 코랄)
- `public/assets/app.js` — 키보드(Space/ArrowUp/ArrowDown/Home/End) 및 터치 스와이프 슬라이드 네비게이션
- `public/assets/*.svg` — 3개 SVG 인포그래픽 (이미지 생성 도구 미가용으로 SVG/CSS 대체)
- `scripts/check.js` — 정적 빌드 검증 스크립트 (파일 존재 + 슬라이드 개수 확인)

## 로컬 실행
```bash
npm install
npm run build      # 정적 검증 (파일 존재 + 슬라이드 12개 확인)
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

## 참고
- 이미지 생성(GPT Image 2 등) 도구가 이 세션에서 사용 불가하여 3개 시각자료(hero, wiki-memory, agent-routing)는 SVG 인포그래픽으로 대체 구현했습니다. 재시도는 진행하지 않았습니다.
- 개인정보, API 키, 토큰 등 민감 정보는 콘텐츠에 포함하지 않았습니다.
