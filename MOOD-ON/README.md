# MOOD:ON 🎧
**오늘의 기분을 음악으로 연결하다.**

기분을 고르면 어울리는 음악을 추천해 주는 웹사이트예요.
HTML · CSS · 순수 JavaScript만 사용했고, 서버/DB/프레임워크/외부 음악 API는 쓰지 않아요.
음악은 YouTube 검색 결과 페이지(새 탭)로 연결되고, 데이터는 브라우저 `localStorage`에 저장돼요.

---

## 실행 방법 (VS Code)

1. `MOOD-ON.zip` 압축을 풉니다. (압축을 풀면 `MOOD-ON` 폴더가 생겨요)
2. VS Code → **파일 > 폴더 열기** → `MOOD-ON` 폴더 선택
3. 아래 중 하나로 실행하세요.
   - **간단한 방법**: 탐색기에서 `index.html`을 더블클릭 (Chrome 또는 Edge 권장)
   - **추천 방법**: VS Code 확장 **Live Server** 설치 → `index.html` 우클릭 → **Open with Live Server**

> ⚠️ Firefox에서 파일을 직접 열면(`file://`) 페이지끼리 localStorage가 공유되지 않아
> 좋아요/플레이리스트가 유지되지 않을 수 있어요. Chrome/Edge로 열거나 Live Server를 사용하세요.

---

## 폴더 구조

```
MOOD-ON/
├── index.html            메인 (기분 정하기 / 건너뛰고 음악 둘러보기)
├── mood.html             기분 선택 (6가지)
├── recommendation.html   기분별 음악 추천
├── playlist.html         플레이리스트 + 좋아요 목록
├── search.html           전체 음악 탐색 (검색 / 장르 필터 / 정렬)
├── css/style.css         디자인 (맨 위 :root 에서 색상 변경)
├── js/
│   ├── data.js           ★ 음악 데이터, 기분/장르 설정 (곡 추가는 여기만!)
│   ├── storage.js        localStorage 저장/불러오기
│   ├── common.js         공통 기능 (메뉴, 곡 카드, 팝업, 좋아요)
│   ├── mood.js           기분 선택 페이지
│   ├── recommendation.js 추천 페이지
│   ├── playlist.js       플레이리스트 페이지
│   └── search.js         탐색 페이지
├── images/
│   ├── logo.png          (선택) 로고 이미지를 넣으면 글자 로고 대신 표시돼요
│   └── albums/           (선택) 앨범 이미지를 넣는 폴더
└── README.md
```

---

## 자주 하는 수정

### 곡 추가하기
`js/data.js`의 `SONGS` 배열 맨 끝에 한 줄을 추가하세요. (쉼표 주의!)
```js
{ id: "s58", title: "곡 제목", artist: "가수", genre: "팝", moods: ["happy", "excited"], image: "" },
```
- `id`는 다른 곡과 겹치지 않게 하세요.
- `genre`는 `GENRES`에 있는 이름 중 하나여야 해요.
- `moods`: `happy`(행복) `sad`(우울) `angry`(화남) `excited`(신남) `calm`(편안) `meh`(그냥 그래요)
- YouTube 링크는 제목 + 가수로 **검색 링크가 자동 생성**돼요.
  특정 영상으로 연결하고 싶으면 `youtube: "https://www.youtube.com/watch?v=..."` 를 추가하세요.

### 앨범 이미지 넣기
1. 이미지 파일을 `images/albums/` 폴더에 넣습니다. (예: `happy.jpg`)
2. 곡 데이터의 `image: "happy.jpg"` 로 적습니다.
이미지가 없거나 불러오지 못하면 장르별 색상의 기본 디자인이 보여요.

### 로고 이미지 넣기
`images/logo.png` 파일이 있으면 인트로와 메인 화면에 MOOD:ON 로고 이미지가 표시돼요.
(없으면 글자 로고가 보여요.)

### 파비콘 / 공유 미리보기
- 브라우저 탭 아이콘: `favicon.ico`, `images/favicon.png`, `images/apple-touch-icon.png`
- 링크 공유 카드 이미지: `images/og-image.png` (1200×630)
- 사이트를 인터넷에 올린 뒤에는 각 HTML 위쪽 `og:image` 주소를 `https://내주소/images/og-image.png` 처럼
  전체 주소로 바꿔야 카카오톡·SNS에서 이미지가 보여요.

### 색상 바꾸기
`css/style.css` 맨 위 `:root { ... }` 의 색상 값을 바꾸세요.

### 기분별 기본 장르 / 추천 이유 바꾸기
`js/data.js`의 `MOODS` 에서 `genres`, `reasons` 를 수정하세요.

### '그냥 그래요' 플레이리스트 바꾸기
`js/data.js`의 `MEH_PLAYLISTS` 에서 `songIds` 를 수정하세요.

---

## localStorage에 저장되는 데이터

| 키 | 내용 |
|---|---|
| `moodon_mood` | 마지막으로 선택한 기분 |
| `moodon_likes` | 좋아요한 곡 id 목록 |
| `moodon_playlists` | 플레이리스트 목록 (이름 + 곡 id) |

데이터를 초기화하려면 브라우저 개발자 도구(F12) → Application → Local Storage 에서 삭제하세요.
저장된 값이 없거나 손상돼 있어도 오류 없이 기본 상태로 시작해요.

---

## 알아 두면 좋은 점
- 곡 링크는 **YouTube 검색 결과 페이지**로 연결돼요. (개별 영상 ID를 임의로 넣지 않아 링크가 깨지지 않아요.)
- 앨범 이미지는 포함돼 있지 않아요. 직접 넣기 전까지는 기본 디자인이 표시돼요.
- 곡·가수는 실제 존재하는 곡으로 구성했지만, 장르/기분 분류는 서비스용으로 임의로 지정한 것이에요.
