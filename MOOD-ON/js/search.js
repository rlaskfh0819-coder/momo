/* =====================================================
   search.js  -  전체 음악 탐색 페이지
   검색어 + 장르 필터 + 정렬을 함께 적용해서 목록을 보여 줘요.
   ===================================================== */

let searchText = "";        // 검색어
let genreFilter = "전체";    // 선택된 장르 ("전체"면 모든 장르)
let sortMode = "title";     // title | artist | random
let randomRank = {};        // 무작위 정렬용 (곡 id → 랜덤 숫자)

/* 비교하기 쉽게: 소문자로 바꾸고 공백 제거 */
function normalize(text) {
  return String(text).toLowerCase().replace(/\s+/g, "");
}

/* 무작위 순서를 새로 정하기 */
function makeRandomRank() {
  randomRank = {};
  SONGS.forEach(function (s) { randomRank[s.id] = Math.random(); });
}

/* 조건에 맞는 곡 목록 만들기 */
function getFilteredSongs() {
  const q = normalize(searchText);

  let list = SONGS.filter(function (s) {
    const genreOk = genreFilter === "전체" || s.genre === genreFilter;
    const textOk = q === "" || normalize(s.title).indexOf(q) !== -1 || normalize(s.artist).indexOf(q) !== -1;
    return genreOk && textOk;
  });

  if (sortMode === "title") {
    list.sort(function (a, b) { return a.title.localeCompare(b.title, "ko"); });
  } else if (sortMode === "artist") {
    list.sort(function (a, b) {
      return a.artist.localeCompare(b.artist, "ko") || a.title.localeCompare(b.title, "ko");
    });
  } else {
    list.sort(function (a, b) { return randomRank[a.id] - randomRank[b.id]; });
  }
  return list;
}

function renderGenreChips() {
  const all = ["전체"].concat(GENRES);
  document.getElementById("genre-chips").innerHTML = all.map(function (g) {
    const on = g === genreFilter;
    return '<button type="button" class="chip' + (on ? " on" : "") + '" data-genre="' + g +
      '" aria-pressed="' + on + '">' + g + "</button>";
  }).join("");
}

function renderResults() {
  const songs = getFilteredSongs();
  const list = document.getElementById("song-list");
  document.getElementById("result-text").textContent = "총 " + songs.length + "곡";

  if (songs.length === 0) {
    list.innerHTML = emptyStateHtml("🔎", "검색 결과가 없어요",
      "다른 검색어를 입력하거나 장르 필터를 바꿔 보세요.",
      '<button type="button" class="btn ghost" id="reset-filter-btn">조건 초기화</button>');
    return;
  }
  renderSongList(list, songs);
}

document.addEventListener("DOMContentLoaded", function () {
  makeRandomRank();
  renderGenreChips();
  renderResults();

  // 검색어 입력할 때마다 바로 반영
  document.getElementById("search-input").addEventListener("input", function (e) {
    searchText = e.target.value;
    renderResults();
  });

  // 장르 버튼
  document.getElementById("genre-chips").addEventListener("click", function (e) {
    const chip = e.target.closest("[data-genre]");
    if (!chip) return;
    genreFilter = chip.dataset.genre;
    renderGenreChips();
    renderResults();
  });

  // 정렬 선택
  const sortSelect = document.getElementById("sort-select");
  const reshuffleBtn = document.getElementById("reshuffle-btn");
  sortSelect.addEventListener("change", function () {
    sortMode = sortSelect.value;
    if (sortMode === "random") makeRandomRank();
    reshuffleBtn.hidden = sortMode !== "random";
    renderResults();
  });

  // 무작위일 때 '다시 섞기'
  reshuffleBtn.addEventListener("click", function () {
    makeRandomRank();
    renderResults();
  });

  // 결과가 없을 때 나오는 '조건 초기화' 버튼
  document.getElementById("song-list").addEventListener("click", function (e) {
    if (e.target.id !== "reset-filter-btn") return;
    searchText = "";
    genreFilter = "전체";
    document.getElementById("search-input").value = "";
    renderGenreChips();
    renderResults();
  });
});
