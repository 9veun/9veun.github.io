# 9VEUN Portfolio

GitHub Pages에서 바로 제공할 수 있는 정적 HTML/CSS 포트폴리오 초안입니다. 이름, 소개, 프로젝트, 연락처는 교체용 문구로 되어 있습니다.

## 내용 바꾸기

- `index.html`: 첫 화면, 프로젝트, 소개, 연락처 섹션
- `assets/css/style.css`: 색상, 타이포그래피, 레이아웃

프로젝트 카드의 CSS 그래픽은 실제 작업 이미지로 바꾸어도 됩니다. 이미지 파일은 `assets/images/`에 넣고 카드 안의 그래픽 영역을 `<img>`로 교체하세요.

## 로컬에서 미리보기

저장소 폴더에서 아래 명령을 실행한 뒤 `http://localhost:8000`을 엽니다.

```sh
python3 -m http.server 8000
```

## GitHub Pages

`username.github.io` 저장소에 변경 사항을 push하면 GitHub Pages가 정적 웹사이트를 제공합니다. 배포가 끝나면 `https://username.github.io`에서 확인할 수 있습니다.
