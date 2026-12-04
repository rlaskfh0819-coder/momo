/* =====================================================
   playlist.js  -  플레이리스트 페이지
   -----------------------------------------------------
   * 탭 1: 내 플레이리스트 (만들기 / 이름 바꾸기 / 삭제 / 곡 삭제)
   * 탭 2: 좋아요 목록 (플레이리스트와 따로 관리돼요)
   곡을 플레이리스트에 '추가'하는 팝업은 common.js 에 있어요.
   ===================================================== */

let activeTab = "playlists";      // 현재 탭
let selectedPlaylistId = null;    // 오른쪽에 자세히 보여 줄 플레이리스트

/* ---------- 탭 ---------- */
function showTab(name) {
  activeTab = name;
  document.getElementById("panel-playlists").hidden = name !== "playlists";
  document.getElementById("panel-likes").hidden = name !== "likes";
  document.querySelectorAll(".tab").forEach(function (t) {
    const on = t.dataset.tab === name;
    t.classList.toggle("active", on);
    t.setAttribute("aria-selected", String(on));
  });
  if (name === "likes") renderLikes(); else renderPlaylists();
}

/* ---------- 내 플레이리스트 ---------- */
function renderPlaylists() {
  const lists = getPlaylists();

  // 선택된 플레이리스트가 없거나 사라졌으면 첫 번째를 선택
  if (!lists.some(function (p) { return p.id === selectedPlaylistId; })) {
    selectedPlaylistId = lists.length > 0 ? lists[0].id : null;
  }

  // 왼쪽: 플레이리스트 목록
  const side = document.getElementById("pl-side");
  side.innerHTML = lists.length === 0 ? "" : lists.map(function (p) {
    return '<button type="button" class="pl-item' + (p.id === selectedPlaylistId ? " active" : "") +
      '" data-select="' + p.id + '"><span class="pl-icon" aria-hidden="true">🎵</span>' +
      '<span class="pl-name">' + escapeHtml(p.name) + "</span>" +
      '<span class="pl-count">' + p.songIds.length + "곡</span></button>";
  }).join("");

  // 오른쪽: 선택된 플레이리스트 상세
  const detail = document.getElementById("pl-detail");
  if (lists.length === 0) {
    detail.innerHTML = emptyStateHtml("🎧", "아직 플레이리스트가 없어요",
      "왼쪽에서 이름을 입력하고 첫 플레이리스트를 만들어 보세요.<br>처음에는 빈 목록으로 시작해요.",
      '<a class="btn ghost" href="search.html">음악 둘러보러 가기</a>');
    return;
  }

  const p = getPlaylist(selectedPlaylistId);
  const head =
    '<div class="pl-detail-head"><div><h2>' + escapeHtml(p.name) + "</h2><p>" + p.songIds.length + "곡</p></div>" +
    '<div class="btn-row">' +
    '<button type="button" class="btn ghost small" id="rename-btn">✏️ 이름 변경</button>' +
    '<button type="button" class="btn ghost small" id="delete-btn">🗑 삭제</button></div></div>';

  if (p.songIds.length === 0) {
    detail.innerHTML = head + emptyStateHtml("🎶", "비어 있는 플레이리스트예요",
      "음악 카드의 '플레이리스트에 추가' 버튼으로 곡을 담아 보세요.",
      '<a class="btn primary" href="search.html">음악 탐색하기</a><a class="btn ghost" href="recommendation.html">추천 받기</a>');
    return;
  }

  detail.innerHTML = head + '<div class="song-list" id="pl-songs"></div>';
  const songs = p.songIds.map(findSong).filter(Boolean);
  renderSongList(document.getElementById("pl-songs"), songs, function () {
    return { removeFromPlaylistId: p.id };
  });
}

/* ---------- 좋아요 목록 ---------- */
function renderLikes() {
  const songs = getLikes().map(findSong).filter(Boolean);
  const list = document.getElementById("likes-list");
  document.getElementById("likes-count").textContent = "좋아요한 곡 " + songs.length + "곡";
  if (songs.length === 0) {
    list.innerHTML = emptyStateHtml("♡", "좋아요한 곡이 없어요",
      "음악 카드의 하트 버튼을 눌러 마음에 드는 곡을 모아 보세요.",
      '<a class="btn primary" href="search.html">음악 탐색하기</a><a class="btn ghost" href="mood.html">기분 정하기</a>');
    return;
  }
  renderSongList(list, songs);
}

/* ---------- 시작 ---------- */
document.addEventListener("DOMContentLoaded", function () {
  // 탭 버튼
  document.querySelectorAll(".tab").forEach(function (t) {
    t.addEventListener("click", function () {
      showTab(t.dataset.tab);
      history.replaceState(null, "", t.dataset.tab === "likes" ? "#likes" : "#");
    });
  });

  // 새 플레이리스트 만들기
  document.getElementById("create-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const input = document.getElementById("create-name");
    const err = document.getElementById("create-error");
    const name = input.value.trim();
    if (!name) {
      err.textContent = "플레이리스트 이름을 입력해 주세요.";
      err.hidden = false;
      input.focus();
      return;
    }
    err.hidden = true;
    const p = createPlaylist(name);
    selectedPlaylistId = p.id;
    input.value = "";
    showToast("'" + p.name + "' 플레이리스트를 만들었어요");
    renderPlaylists();
  });

  // 왼쪽 목록 클릭 → 선택
  document.getElementById("pl-side").addEventListener("click", function (e) {
    const item = e.target.closest("[data-select]");
    if (!item) return;
    selectedPlaylistId = item.dataset.select;
    renderPlaylists();
  });

  // 오른쪽 상세의 이름 변경 / 삭제 버튼
  document.getElementById("pl-detail").addEventListener("click", function (e) {
    const p = getPlaylist(selectedPlaylistId);
    if (!p) return;

    if (e.target.closest("#rename-btn")) {
      askText({
        title: "플레이리스트 이름 변경", label: "새 이름", value: p.name, okText: "변경",
        onOk: function (newName) {
          renamePlaylist(p.id, newName);
          showToast("이름을 '" + newName + "'(으)로 바꿨어요");
          renderPlaylists();
        }
      });
    }

    if (e.target.closest("#delete-btn")) {
      askConfirm({
        title: "플레이리스트 삭제",
        message: "'" + escapeHtml(p.name) + "' 플레이리스트를 삭제할까요?<br>담긴 곡 목록도 함께 사라져요. (좋아요 목록은 그대로예요)",
        okText: "삭제",
        onOk: function () {
          deletePlaylist(p.id);
          showToast("플레이리스트를 삭제했어요");
          renderPlaylists();
        }
      });
    }
  });

  // 다른 곳(팝업, 곡 삭제 버튼, 하트)에서 데이터가 바뀌면 화면 갱신
  document.addEventListener("moodon:playlists-changed", function () {
    if (activeTab === "playlists") renderPlaylists();
  });
  document.addEventListener("moodon:likes-changed", function () {
    if (activeTab === "likes") renderLikes();
  });

  // 주소 끝이 #likes 이면 좋아요 탭으로 시작
  showTab(location.hash === "#likes" ? "likes" : "playlists");
});
