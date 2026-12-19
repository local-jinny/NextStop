# 환승역: NEXT STOP 포스터 아카이브

홍익대학교 디자인컨버전스학부 소모임 야와야츠(yawayats) 70주년 여름 방학 전시 `<환승 : NEXT STOP>`의 포스터 14점을 온라인으로 아카이빙한 사이트입니다.

- 웹사이트: https://local-jinny.github.io/NextStop/
- 구성: 랜딩, 갤러리(아카이브), 포스터별 상세 페이지, 크루 소개

## 구조

```
index.html                 랜딩 페이지
info.html                  크루 소개 페이지
gallery.html               갤러리 (build.py가 생성)
poster/01.html ~ 14.html   포스터별 상세 페이지 (build.py가 생성)

assets/css/style.css       공통 스타일
assets/js/random-poster.js 랜덤 환승 버튼
assets/js/flap.js          상세 페이지 Platform 번호 전광판 애니메이션
assets/js/poster-slider.js 상세컷이 여러 장인 포스터의 이미지 슬라이더
assets/images/             포스터 이미지, 상세컷, 08번 영상, 링크 미리보기 이미지(og-image.jpg)

data/posters.json          포스터별 제목, 작가, SNS, 설명, 이미지
template/                  gallery.html, poster 상세 페이지 템플릿
scripts/build.py           data와 template으로 gallery.html, poster/*.html 생성
```

## 콘텐츠 수정

1. `data/posters.json`에서 해당 포스터의 `title_ko`, `title_en`, `artist`, `sns`, `desc`를 고칩니다.
2. 이미지를 바꿀 때는 `assets/images/`에 같은 파일명(`01.jpg` 등)으로 덮어씁니다.
3. 페이지를 다시 만듭니다. `index.html`, `info.html`은 직접 고칩니다.
   ```bash
   python3 scripts/build.py
   ```

### posters.json 항목

| 항목 | 필수 | 설명 |
|---|---|---|
| `id` | 예 | 2자리 번호 (`"01"` ~ `"14"`) |
| `title_ko`, `title_en` | 예 | 국문, 영문 제목. 하나만 있으면 `title_en`은 빈 문자열 |
| `artist` | 예 | 작가명 |
| `desc` | 예 | 작품 설명 |
| `image` | 예 | 메인 이미지 파일명 (갤러리 썸네일에도 사용) |
| `sns` | 선택 | SNS 주소 1개. 빈 문자열이면 상세 페이지에서 SNS 줄을 숨김 |
| `sns_list` | 선택 | SNS 계정이 여러 개일 때 `[{"url": ..., "label": "@handle"}]` (`sns`보다 우선) |
| `extra_images` | 선택 | 상세컷 파일명 목록. 있으면 슬라이더로 표시 |
| `video` | 선택 | 슬라이더 첫 칸을 이미지 대신 영상으로 표시 |

## 이미지 규격

- 메인 이미지: 원본 비율 그대로 표시
- 상세컷: 4:5로 잘라서 표시
- 공통: JPG, 긴 변 1200~1600px, 장당 300~600KB

## 로컬 미리보기

```bash
python3 -m http.server 8000
```
그다음 http://localhost:8000 에 접속합니다.

## 업데이트

```bash
python3 scripts/build.py
git add .
git commit -m "변경 내용"
git push
```

push 후 1~2분 안에 웹사이트에 반영됩니다.

## 디자인

- 색: 네이비 `#333474` 배경과 별 패턴, 포인트 민트 `#69d1cb`, 크림 `#f9ddaf`
- 글꼴: 본문 Noto Sans KR, 제목 Righteous(영문)와 Do Hyeon(한글)
- 갤러리: 4열(모바일 2열) 벽돌형 배치, 스크롤하면 카드가 나타나고 되돌리면 다시 숨겨짐
