# aitf-miracom-study

"Hermes 다음의 단계 — 또깡이·또롱이·토미, Personal Wiki, Codex·Claude Code를 연결해 개인 AI 운영체계 만들기" 발표용 단일 페이지 정적 웹앱.

## 구성
- `public/index.html` — 23개 슬라이드 발표 페이지 (Dark Operations Console + Editorial Knowledge Map 스타일). 기존 17개 구조/스타일을 유지한 채, LG ThinQ(가전 조회·제어 경계) 2개, ipTIME AX3000R 공유기(로컬 네트워크·승인) 2개, 카카오톡 로컬 접근 방식 구분 1개, 또깡이/또롱이/토미 Telegram control plane 1개 슬라이드를 확장 추가했습니다.
- `public/assets/styles.css` — 다크 차콜 테마(순검정 아님). 역할별 컬러 포인트(또깡이 골드 / 또롱이 시안 / 토미 퍼플 / Wiki 그린 / 승인 코랄)는 유지하되 카드는 elevation이 필요한 곳에만 절제해서 사용. (변경 없음)
- `public/assets/app.js` — 키보드(Space/ArrowUp/ArrowDown/Home/End) 및 터치 스와이프 슬라이드 네비게이션 (변경 없음)
- `public/assets/*.png` — GPT Image 2로 생성한 3개 PNG 인포그래픽: `thinq-boundary.png`(ThinQ 읽기/제어 경계 + 건조기 제약), `iptime-local-network.png`(공유기 로컬 구조), `telegram-control-plane.png`(Telegram 승인 흐름). 기존 시스템 개요 인포그래픽은 SVG로 유지합니다.
- `scripts/check.js` — 정적 빌드 검증 스크립트 (파일 존재 + 슬라이드 개수 == 23 확인)

## 로컬 실행
```bash
npm install
npm run build      # 정적 검증 (파일 존재 + 슬라이드 23개 확인)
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
- 2026-07-13 기본 Codex/Hermes 이미지 생성 경로에서 실제 `gpt-image-2`로 PNG 3개를 생성해 `public/assets/`에 배치했습니다.
- 생성 자산은 `thinq-boundary.png`, `iptime-local-network.png`, `telegram-control-plane.png`이며, 발표 페이지의 해당 세 인포그래픽은 PNG를 직접 참조합니다.
- 개인정보, API 키, 토큰, 아이 이름 등 민감/식별 정보는 콘텐츠에 포함하지 않았으며, ipTIME/공유기 예시는 특정 아이 이름 대신 일반화된 표현("아이 기기", "MAC")으로 서술했습니다.
