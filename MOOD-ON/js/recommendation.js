/* =====================================================
   recommendation.js  -  음악 추천 페이지
   -----------------------------------------------------
   * 기분(localStorage) → 기본 장르를 자동 선택
   * 장르 버튼으로 여러 개 선택/해제 가능
   * '다른 음악 추천' → 직전에 보여 준 곡을 피해서 새로 추천
   * '그냥 그래요' → 미리 준비된 랜덤 플레이리스트
   ===================================================== */

const RECOMMEND_COUNT = 6;   // 한 번에 추천할 곡 수 (바꾸고 싶으면 숫자만 수정)

let currentMood = null;       // 현재 기분 key
let selectedGenres = [];      // 선택된 장르들
let lastShownIds = [];        // 직전에 보여 준 곡 id들 (중복 방지용)
let shownSongs = [];          // 지금 화면에 보이는 곡들
let currentPresetIndex = -1;  // '그냥 그래요'에서 지금 보여 주는 플레이리스트 번호

/* 곡마다 보여 줄 추천 이유 정하기 */
function getReason(song) {
  const mood = MOODS[currentMood];
  if (song.moods.indexOf(currentMood) !== -1) {
    // 같은 곡은 항상 같은 이유가 나오도록 id 숫자로 고름
    const n = parseInt(song.id.replace(/\D/g, ""), 10) || 0;
    return mood.reasons[n % mood.reasons.length];
  }
  return "선택한 '" + song.genre + "' 장르에서 골라 봤어요";
}

/* 추천할 곡 고르기 */
function pickSongs() {
  // 1) 선택한 장르의 곡만 모으기
  const pool = SONGS.filter(function (s) { return selectedGenres.indexOf(s.genre) !== -1; });

  // 2) 현재 기분 태그가 있는 곡을 앞쪽에 (각각 무작위로 섞음)
  const matched = shuffleArray(pool.filter(function (s) { return s.moods.indexOf(currentMood) !== -1; }));
  const others = shuffleArray(pool.filter(function (s) { return s.moods.indexOf(currentMood) === -1; }));
  const ordered = matched.concat(others);

  // 3) 직전에 보여 준 곡은 최대한 피하기
  const fresh = ordered.filter(function (s) { return lastShownIds.indexOf(s.id) === -1; });
  let result = fresh.slice(0, RECOMMEND_COUNT);
  let repeated = false;

  // 4) 새로운 곡이 부족하면 이전 곡으로 채우기 (중복 발생)
  if (result.length < RECOMMEND_COUNT && ordered.length > result.length) {
    const rest = ordered.filter(function (s) { return result.indexOf(s) === -1; });
    result = result.concat(rest.slice(0, RECOMMEND_COUNT - result.length));
    repeated = true;
  }
  return { songs: result, repeated: repeated, poolSize: pool.length };
}

/* ---------- 화면 그리기 ---------- */

function renderBanner() {
  const m = MOODS[currentMood];
  document.getElementById("mood-banner").innerHTML =
    '<div class="mood-banner"><div class="m-emoji" aria-hidden="true">' + m.emoji + "</div>" +
    '<div class="m-text"><h2>' + m.name + "</h2><p>" + m.desc + "</p></div>" +
    '<a class="btn ghost small" href="mood.html">기분 바꾸기</a></div>';
}

function renderGenreChips() {
  const box = document.getElementById("genre-chips");
  box.innerHTML = GENRES.map(function (g) {
    const on = selectedGenres.indexOf(g) !== -1;
    return '<button type="button" class="chip' + (on ? " on" : "") + '" data-genre="' + g +
      '" aria-pressed="' + on + '">' + g + "</button>";
  }).join("");
}

/* 일반 기분: 장르 기반 추천 목록 */
function renderRecommendation() {
  const list = document.getElementById("song-list");
  const text = document.getElementById("result-text");
  const notice = document.getElementById("notice");
  const shuffleBtn = document.getElementById("shuffle-btn");
  notice.hidden = true;

  if (selectedGenres.length === 0) {
    shownSongs = [];
    text.textContent = "";
    shuffleBtn.disabled = true;
    list.innerHTML = emptyStateHtml("🎼", "장르를 하나 이상 선택해 주세요",
      "위의 장르 버튼을 눌러 듣고 싶은 장르를 골라 보세요.");
    return;
  }
  shuffleBtn.disabled = false;

  const r = pickSongs();
  shownSongs = r.songs;
  lastShownIds = r.songs.map(function (s) { return s.id; });

  text.textContent = "선택한 장르 " + selectedGenres.length + "개 · 추천 " + r.songs.length + "곡 (전체 후보 " + r.poolSize + "곡)";
  if (r.repeated || r.poolSize <= RECOMMEND_COUNT) {
    notice.textContent = "선택한 장르의 곡이 많지 않아 이전에 본 곡이 다시 나올 수 있어요. 장르를 더 선택하면 더 다양해져요.";
    notice.hidden = false;
  }
  renderSongList(list, r.songs, function (song) { return { reason: getReason(song) }; });
}

/* '그냥 그래요': 미리 준비된 플레이리스트 보여 주기 */
function renderPreset() {
  const preset = MEH_PLAYLISTS[currentPresetIndex];
  document.getElementById("preset-title").textContent = preset.title;
  document.getElementById("preset-desc").textContent = preset.desc;
  const songs = preset.songIds.map(findSong).filter(Boolean);
  shownSongs = songs;
  document.getElementById("result-text").textContent = "플레이리스트 " + (currentPresetIndex + 1) + "/" + MEH_PLAYLISTS.length + " · " + songs.length + "곡";
  renderSongList(document.getElementById("song-list"), songs, function () {
    return { reason: MOODS.meh.reasons[Math.floor(Math.random() * MOODS.meh.reasons.length)] };
  });
}

/* 다른 플레이리스트로 바꾸기 (같은 것이 연속으로 나오지 않게) */
function nextPreset() {
  let next = currentPresetIndex;
  if (MEH_PLAYLISTS.length > 1) {
    while (next === currentPresetIndex) next = Math.floor(Math.random() * MEH_PLAYLISTS.length);
  } else {
    next = 0;
  }
  currentPresetIndex = next;
  renderPreset();
}

/* 기본 장르로 되돌리기 */
function resetGenres() {
  selectedGenres = MOODS[currentMood].genres.slice();
  lastShownIds = [];
  renderGenreChips();
  renderRecommendation();
}

/* 현재 보이는 플레이리스트를 내 플레이리스트로 저장 */
function saveCurrentPreset() {
  const preset = MEH_PLAYLISTS[currentPresetIndex];
  // 같은 이름이 있으면 (2), (3)... 을 붙여요
  const names = getPlaylists().map(function (p) { return p.name; });
  let name = preset.title;
  let n = 2;
  while (names.indexOf(name) !== -1) { name = preset.title + " (" + n + ")"; n++; }
  const p = createPlaylist(name);
  preset.songIds.forEach(function (id) { addSongToPlaylist(p.id, id); });
  showToast("'" + name + "' 플레이리스트로 저장했어요");
}

/* ---------- 시작 ---------- */
document.addEventListener("DOMContentLoaded", function () {
  currentMood = getMood();

  // 기분을 아직 안 골랐다면 안내 화면
  if (!currentMood) {
    document.getElementById("mood-banner").innerHTML = emptyStateHtml("🎭", "아직 기분을 고르지 않았어요",
      "기분을 고르면 어울리는 음악을 추천해 드려요.",
      '<a class="btn primary" href="mood.html">기분 정하기</a><a class="btn ghost" href="search.html">음악 둘러보기</a>');
    document.querySelector(".result-bar").hidden = true;
    return;
  }

  renderBanner();
  const shuffleBtn = document.getElementById("shuffle-btn");

  if (currentMood === "meh") {
    // ----- 그냥 그래요: 랜덤 플레이리스트 -----
    document.getElementById("preset-section").hidden = false;
    document.getElementById("save-preset-btn").hidden = false;
    shuffleBtn.textContent = "🔀 다른 플레이리스트 추천";
    currentPresetIndex = Math.floor(Math.random() * MEH_PLAYLISTS.length);
    renderPreset();
    shuffleBtn.addEventListener("click", nextPreset);
    document.getElementById("save-preset-btn").addEventListener("click", saveCurrentPreset);
  } else {
    // ----- 일반 기분: 장르 선택 + 추천 -----
    document.getElementById("genre-section").hidden = false;
    selectedGenres = MOODS[currentMood].genres.slice();   // 기본 장르 자동 선택
    renderGenreChips();
    renderRecommendation();

    // 장르 버튼: 누르면 선택/해제 → 추천 목록 갱신
    document.getElementById("genre-chips").addEventListener("click", function (e) {
      const chip = e.target.closest("[data-genre]");
      if (!chip) return;
      const g = chip.dataset.genre;
      const idx = selectedGenres.indexOf(g);
      if (idx === -1) selectedGenres.push(g); else selectedGenres.splice(idx, 1);
      lastShownIds = [];    // 조건이 바뀌었으니 중복 기록 초기화
      renderGenreChips();
      renderRecommendation();
    });

    shuffleBtn.addEventListener("click", renderRecommendation);
    document.getElementById("reset-genre-btn").addEventListener("click", function () {
      resetGenres();
      showToast("기본 장르로 되돌렸어요");
    });
  }
});
