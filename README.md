# 이경준 게임 개발 포트폴리오

GitHub Pages로 무료 게시하는 정적 사이트입니다. 빌드 과정 없이 이 폴더 그대로 게시됩니다.

- 첫 화면: `index.html`
- 프로젝트 설명과 자료 목록: `content.js`
- 화면 동작: `app.js`
- 디자인: `style.css`, `home.css`, `projects.css`
- 게임 화면·영상: `assets/`

## 게시 설정 (처음 한 번)

저장소 Settings → Pages → Build and deployment에서
Source를 **Deploy from a branch**, Branch를 **main / (root)** 로 두고 저장합니다.
1~2분 뒤 `https://<GitHub 아이디>.github.io/<저장소 이름>/` 에서 열립니다.

## 내 컴퓨터에서 보기

    python -m http.server 8000 --bind 127.0.0.1

브라우저에서 http://127.0.0.1:8000/ 을 엽니다. (Windows에서 python이 없다고 나오면 py로 바꾸세요.)
