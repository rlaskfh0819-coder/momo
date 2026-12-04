/* =====================================================
   data.js  -  MOOD:ON 음악 데이터
   -----------------------------------------------------
   ★ 곡을 추가/수정하고 싶다면 이 파일만 고치면 됩니다. ★

   [곡 추가 방법]
   아래 SONGS 배열 맨 끝에 한 줄을 복사해서 붙여넣고 값을 바꾸세요.
     id     : 곡마다 다른 고유 번호 (겹치면 안 돼요. 예: "s58")
     title  : 곡 제목
     artist : 가수 이름
     genre  : 장르 (아래 GENRES 중 하나)
     moods  : 어울리는 기분 목록
              happy(행복해요) sad(우울해요) angry(화나요)
              excited(신나요) calm(편안해요) meh(그냥 그래요)
     image  : 앨범 이미지 파일 이름 (예: "happy.jpg")
              이미지 파일은 images/albums/ 폴더에 넣으세요.
              비워 두면("") 기본 디자인이 보여요.
   YouTube 링크는 제목+가수로 자동 생성돼요. (직접 넣고 싶으면 youtube: "주소" 추가)
   ===================================================== */

/* 장르 목록 (검색 페이지와 추천 페이지의 장르 버튼에 쓰여요) */
const GENRES = ["팝", "발라드", "댄스", "힙합", "R&B", "록", "인디", "EDM", "재즈", "로파이", "어쿠스틱"];

/* 기분 6가지: 이름, 이모지, 설명, 기본 장르, 추천 이유 */
const MOODS = {
  happy: {
    name: "행복해요", emoji: "😊", desc: "기분 좋은 하루, 그 기분을 더 크게",
    genres: ["팝", "댄스", "인디"],
    reasons: ["기분 좋은 하루를 더 반짝이게 해 주는 음악", "듣기만 해도 미소가 번지는 밝은 분위기의 곡", "행복한 기분을 이어 가기 좋은 음악"]
  },
  sad: {
    name: "우울해요", emoji: "😢", desc: "마음이 가라앉는 날, 조용히 곁에 있는 노래",
    genres: ["발라드", "R&B", "어쿠스틱"],
    reasons: ["감정을 천천히 어루만져 주는 음악", "울적한 마음에 공감해 주는 가사와 멜로디", "조용히 감정을 정리하기 좋은 음악"]
  },
  angry: {
    name: "화나요", emoji: "😠", desc: "답답한 마음을 시원하게 풀어내고 싶을 때",
    genres: ["록", "힙합", "EDM"],
    reasons: ["쌓인 스트레스를 시원하게 풀어 주는 음악", "강한 비트로 답답함을 날려 주는 곡", "감정을 밖으로 쏟아내기 좋은 에너지"]
  },
  excited: {
    name: "신나요", emoji: "🎉", desc: "가만히 있을 수 없는 날, 텐션 최고조",
    genres: ["댄스", "EDM", "팝"],
    reasons: ["에너지를 높여 주는 음악", "몸이 저절로 움직이는 신나는 비트", "텐션을 끌어올리고 싶을 때 딱 맞는 곡"]
  },
  calm: {
    name: "편안해요", emoji: "🌿", desc: "여유롭고 잔잔한 시간을 보내고 싶을 때",
    genres: ["재즈", "로파이", "어쿠스틱"],
    reasons: ["차분한 분위기에 어울리는 음악", "휴식할 때 틀어 두기 좋은 잔잔한 곡", "마음을 느긋하게 풀어 주는 음악"]
  },
  meh: {
    name: "그냥 그래요", emoji: "😐", desc: "딱히 이유는 없는데, 뭔가 들어 볼까?",
    genres: [],   // 비워 두면 장르 제한 없이 랜덤 플레이리스트를 보여 줘요
    reasons: ["아무 생각 없이 듣기 좋은 음악", "가볍게 기분 전환하기 좋은 음악", "무심하게 흘려듣기 좋은 음악"]
  }
};

/* 곡 목록 */
const SONGS = [
  // ---- 팝 ----
  { id: "s01", title: "Happy", artist: "Pharrell Williams", genre: "팝", moods: ["happy", "excited"], image: "" },
  { id: "s02", title: "Levitating", artist: "Dua Lipa", genre: "팝", moods: ["happy", "excited"], image: "" },
  { id: "s03", title: "Blinding Lights", artist: "The Weeknd", genre: "팝", moods: ["excited", "meh"], image: "" },
  { id: "s04", title: "As It Was", artist: "Harry Styles", genre: "팝", moods: ["meh", "sad"], image: "" },
  { id: "s05", title: "good 4 u", artist: "Olivia Rodrigo", genre: "팝", moods: ["angry", "excited"], image: "" },

  // ---- 발라드 ----
  { id: "s06", title: "눈의 꽃", artist: "박효신", genre: "발라드", moods: ["sad"], image: "" },
  { id: "s07", title: "거리에서", artist: "성시경", genre: "발라드", moods: ["sad", "calm"], image: "" },
  { id: "s08", title: "모든 날, 모든 순간", artist: "폴킴", genre: "발라드", moods: ["calm", "happy"], image: "" },
  { id: "s09", title: "Love poem", artist: "아이유", genre: "발라드", moods: ["sad", "calm"], image: "" },
  { id: "s10", title: "사랑은 늘 도망가", artist: "임영웅", genre: "발라드", moods: ["sad"], image: "" },

  // ---- 댄스 ----
  { id: "s11", title: "Dynamite", artist: "BTS", genre: "댄스", moods: ["happy", "excited"], image: "" },
  { id: "s12", title: "Super Shy", artist: "NewJeans", genre: "댄스", moods: ["happy", "excited"], image: "" },
  { id: "s13", title: "Hype Boy", artist: "NewJeans", genre: "댄스", moods: ["happy", "meh"], image: "" },
  { id: "s14", title: "Love Dive", artist: "IVE", genre: "댄스", moods: ["excited", "meh"], image: "" },
  { id: "s15", title: "Next Level", artist: "aespa", genre: "댄스", moods: ["excited", "angry"], image: "" },
  { id: "s16", title: "강남스타일", artist: "싸이", genre: "댄스", moods: ["excited", "happy"], image: "" },

  // ---- 힙합 ----
  { id: "s17", title: "Lose Yourself", artist: "Eminem", genre: "힙합", moods: ["angry"], image: "" },
  { id: "s18", title: "HUMBLE.", artist: "Kendrick Lamar", genre: "힙합", moods: ["angry", "excited"], image: "" },
  { id: "s19", title: "God's Plan", artist: "Drake", genre: "힙합", moods: ["meh", "calm"], image: "" },
  { id: "s20", title: "아무노래", artist: "지코", genre: "힙합", moods: ["happy", "excited", "meh"], image: "" },
  { id: "s21", title: "Sunflower", artist: "Post Malone, Swae Lee", genre: "힙합", moods: ["happy", "calm", "meh"], image: "" },

  // ---- R&B ----
  { id: "s22", title: "Redbone", artist: "Childish Gambino", genre: "R&B", moods: ["sad", "calm"], image: "" },
  { id: "s23", title: "Best Part", artist: "Daniel Caesar, H.E.R.", genre: "R&B", moods: ["calm", "sad"], image: "" },
  { id: "s24", title: "Snooze", artist: "SZA", genre: "R&B", moods: ["sad", "calm"], image: "" },
  { id: "s25", title: "비도 오고 그래서", artist: "헤이즈", genre: "R&B", moods: ["sad", "meh"], image: "" },
  { id: "s26", title: "D (half moon)", artist: "DEAN", genre: "R&B", moods: ["sad", "calm"], image: "" },

  // ---- 록 ----
  { id: "s27", title: "Bohemian Rhapsody", artist: "Queen", genre: "록", moods: ["angry", "excited", "sad"], image: "" },
  { id: "s28", title: "Smells Like Teen Spirit", artist: "Nirvana", genre: "록", moods: ["angry"], image: "" },
  { id: "s29", title: "Numb", artist: "Linkin Park", genre: "록", moods: ["angry", "sad"], image: "" },
  { id: "s30", title: "In the End", artist: "Linkin Park", genre: "록", moods: ["sad", "angry"], image: "" },
  { id: "s31", title: "Don't Stop Believin'", artist: "Journey", genre: "록", moods: ["happy", "excited"], image: "" },

  // ---- 인디 ----
  { id: "s32", title: "Sofia", artist: "Clairo", genre: "인디", moods: ["happy", "calm", "meh"], image: "" },
  { id: "s33", title: "Electric Love", artist: "BØRNS", genre: "인디", moods: ["happy", "excited"], image: "" },
  { id: "s34", title: "Riptide", artist: "Vance Joy", genre: "인디", moods: ["happy", "calm"], image: "" },
  { id: "s35", title: "벚꽃 엔딩", artist: "버스커 버스커", genre: "인디", moods: ["happy", "calm"], image: "" },
  { id: "s36", title: "위잉위잉", artist: "혁오", genre: "인디", moods: ["meh", "happy"], image: "" },
  { id: "s37", title: "주저하는 연인들을 위해", artist: "잔나비", genre: "인디", moods: ["sad", "calm"], image: "" },

  // ---- EDM ----
  { id: "s38", title: "Titanium", artist: "David Guetta, Sia", genre: "EDM", moods: ["excited", "angry"], image: "" },
  { id: "s39", title: "Wake Me Up", artist: "Avicii", genre: "EDM", moods: ["happy", "excited"], image: "" },
  { id: "s40", title: "Levels", artist: "Avicii", genre: "EDM", moods: ["excited", "happy"], image: "" },
  { id: "s41", title: "Faded", artist: "Alan Walker", genre: "EDM", moods: ["sad", "meh"], image: "" },
  { id: "s42", title: "Animals", artist: "Martin Garrix", genre: "EDM", moods: ["angry", "excited"], image: "" },

  // ---- 재즈 ----
  { id: "s43", title: "Fly Me to the Moon", artist: "Frank Sinatra", genre: "재즈", moods: ["calm", "happy"], image: "" },
  { id: "s44", title: "Take Five", artist: "The Dave Brubeck Quartet", genre: "재즈", moods: ["calm", "meh"], image: "" },
  { id: "s45", title: "What a Wonderful World", artist: "Louis Armstrong", genre: "재즈", moods: ["calm", "happy"], image: "" },
  { id: "s46", title: "My Funny Valentine", artist: "Chet Baker", genre: "재즈", moods: ["calm", "sad"], image: "" },
  { id: "s47", title: "Summertime", artist: "Ella Fitzgerald, Louis Armstrong", genre: "재즈", moods: ["calm", "meh"], image: "" },

  // ---- 로파이 ----
  { id: "s48", title: "Aruarian Dance", artist: "Nujabes", genre: "로파이", moods: ["calm", "sad", "meh"], image: "" },
  { id: "s49", title: "Feather", artist: "Nujabes", genre: "로파이", moods: ["calm", "meh"], image: "" },
  { id: "s50", title: "Affection", artist: "Jinsang", genre: "로파이", moods: ["calm", "meh"], image: "" },
  { id: "s51", title: "Monday Loop", artist: "Tomppabeats", genre: "로파이", moods: ["calm", "sad", "meh"], image: "" },
  { id: "s52", title: "Snowman", artist: "WYS", genre: "로파이", moods: ["calm", "meh"], image: "" },

  // ---- 어쿠스틱 ----
  { id: "s53", title: "밤편지", artist: "아이유", genre: "어쿠스틱", moods: ["calm", "sad"], image: "" },
  { id: "s54", title: "Photograph", artist: "Ed Sheeran", genre: "어쿠스틱", moods: ["sad", "calm"], image: "" },
  { id: "s55", title: "Let Her Go", artist: "Passenger", genre: "어쿠스틱", moods: ["sad"], image: "" },
  { id: "s56", title: "I'm Yours", artist: "Jason Mraz", genre: "어쿠스틱", moods: ["happy", "calm"], image: "" },
  { id: "s57", title: "Banana Pancakes", artist: "Jack Johnson", genre: "어쿠스틱", moods: ["calm", "happy", "meh"], image: "" }
];

/* '그냥 그래요'를 골랐을 때 보여 줄 미리 준비된 플레이리스트 (songIds는 위 SONGS의 id) */
const MEH_PLAYLISTS = [
  { title: "아무 생각 없이 듣기 좋은 노래", desc: "머리는 비우고 귀만 켜 두세요.",
    songIds: ["s03", "s13", "s20", "s32", "s36", "s49"] },
  { title: "오늘은 이런 노래 어때?", desc: "평소 안 듣던 장르도 슬쩍 섞어 봤어요.",
    songIds: ["s04", "s19", "s25", "s44", "s48", "s57"] },
  { title: "가볍게 기분 전환하기", desc: "부담 없이 기분을 살짝 올려 볼까요?",
    songIds: ["s02", "s14", "s21", "s34", "s39", "s56"] },
  { title: "무심하게 흘려듣기 좋은 노래", desc: "배경음악처럼 스르륵 흘려보내요.",
    songIds: ["s41", "s47", "s50", "s51", "s52", "s24"] }
];

/* ---- 아래는 자동 처리 부분이에요. 수정하지 않아도 됩니다. ---- */

/* YouTube 검색 링크 만들기 (제목 + 가수 이름으로 검색 결과 페이지를 열어요) */
function makeYoutubeSearchUrl(song) {
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(song.title + " " + song.artist);
}

/* youtube 값이 없는 곡에는 검색 링크를 자동으로 넣어 줘요 */
SONGS.forEach(function (song) {
  if (!song.youtube) song.youtube = makeYoutubeSearchUrl(song);
});

/* id로 곡 찾기 */
function findSong(id) {
  return SONGS.find(function (s) { return s.id === id; }) || null;
}
