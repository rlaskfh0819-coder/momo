/* =====================================================
   common.js  -  모든 페이지가 함께 쓰는 기능
   -----------------------------------------------------
   1) 상단 네비게이션 + 로고 만들기
   2) 곡 카드 만들기 (좋아요 / 플레이리스트 추가 / YouTube 버튼)
   3) 팝업(모달), 알림 메시지(토스트)
   4) 자주 쓰는 도우미 함수 (섞기, 안전한 글자 변환 등)
   ===================================================== */

/* ---------- 도우미 함수 ---------- */

/* 글자 안에 <, > 같은 기호가 있어도 화면이 깨지지 않게 바꿔 줘요 */
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/* 배열을 무작위로 섞은 새 배열 만들기 */
function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

/* 화면 아래에 잠깐 나타나는 알림 */
let toastTimer = null;
function showToast(message) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
}

/* ---------- 네비게이션 ---------- */

/* 메뉴 목록: 메뉴를 추가/수정하려면 여기를 고치세요 */
const NAV_ITEMS = [
  { page: "home", href: "index.html", icon: "🏠", label: "홈" },
  { page: "mood", href: "mood.html", icon: "🎭", label: "기분 선택" },
  { page: "recommendation", href: "recommendation.html", icon: "✨", label: "음악 추천" },
  { page: "search", href: "search.html", icon: "🔍", label: "음악 탐색" },
  { page: "playlist", href: "playlist.html", icon: "🎧", label: "플레이리스트" }
];

function renderHeader() {
  const holder = document.getElementById("site-header");
  if (!holder) return;
  const current = document.body.dataset.page;

  const links = NAV_ITEMS.map(function (item) {
    const active = item.page === current;
    return '<a class="nav-link' + (active ? " active" : "") + '" href="' + item.href + '"' +
      (active ? ' aria-current="page"' : "") + ">" +
      '<span class="nav-icon" aria-hidden="true">' + item.icon + "</span>" +
      '<span class="nav-label">' + item.label + "</span></a>";
  }).join("");

  holder.innerHTML =
    '<header class="site-header"><div class="header-inner">' +
    '<a class="logo" href="index.html" aria-label="MOOD:ON 홈">' +
    '<img class="logo-img" src="images/logo.png" alt="MOOD:ON" hidden>' +
    '<span class="logo-text">MOOD<b>:</b>ON</span></a>' +
    '<nav class="main-nav" aria-label="주요 메뉴">' + links + "</nav>" +
    "</div></header>";

  // 상단 메뉴의 로고는 작아서 글자 로고를 그대로 사용해요.
  // (큰 그림 로고는 인트로와 메인 화면에서 images/logo.png 로 보여 줘요)
}

/* ---------- 곡 카드 ---------- */

/* 앨범 이미지 경로 만들기 (파일 이름만 적어도 images/albums/ 안에서 찾아요) */
function getAlbumSrc(song) {
  if (!song.image) return "";
  if (/^(https?:|\/|images\/)/.test(song.image)) return song.image;
  return "images/albums/" + song.image;
}

/* 곡 하나를 카드(HTML 글자)로 만들어 줘요
   options.reason       : 추천 이유 문장 (없으면 표시 안 함)
   options.removeFromPlaylistId : 값이 있으면 '목록에서 삭제' 버튼 표시 */
function songCardHtml(song, options) {
  options = options || {};
  const liked = isLiked(song.id);
  const hue = 245 + Math.max(0, GENRES.indexOf(song.genre)) * 9;   // 장르마다 다른 보라/분홍 계열 색
  const src = getAlbumSrc(song);
  const img = src
    ? '<img src="' + escapeHtml(src) + '" alt="" loading="lazy" onerror="this.remove()">'
    : "";

  const reason = options.reason
    ? '<p class="song-reason">💡 ' + escapeHtml(options.reason) + "</p>" : "";

  const removeBtn = options.removeFromPlaylistId
    ? '<button type="button" class="icon-btn danger" data-action="remove-from-playlist" ' +
      'data-playlist-id="' + escapeHtml(options.removeFromPlaylistId) + '" data-song-id="' + song.id + '" ' +
      'title="이 플레이리스트에서 삭제">🗑 삭제</button>'
    : "";

  return (
    '<article class="song-card" data-song-id="' + song.id + '">' +
    '<div class="cover" style="--h:' + hue + '">' + img +
    '<span class="cover-note" aria-hidden="true">♪</span></div>' +
    '<div class="song-info">' +
    '<h3 class="song-title">' + escapeHtml(song.title) + "</h3>" +
    '<p class="song-artist">' + escapeHtml(song.artist) + "</p>" +
    '<span class="tag">' + escapeHtml(song.genre) + "</span>" + reason +
    "</div>" +
    '<div class="song-actions">' +
    '<button type="button" class="icon-btn like-btn' + (liked ? " liked" : "") + '" data-action="like" ' +
    'data-song-id="' + song.id + '" aria-pressed="' + liked + '" title="좋아요">' +
    '<span class="heart">' + (liked ? "♥" : "♡") + "</span> 좋아요</button>" +
    '<button type="button" class="icon-btn" data-action="add-to-playlist" data-song-id="' + song.id + '" ' +
    'title="플레이리스트에 추가">＋ 플레이리스트에 추가</button>' +
    '<a class="icon-btn youtube-btn" href="' + escapeHtml(song.youtube) + '" target="_blank" rel="noopener noreferrer" ' +
    'title="YouTube에서 듣기">▶ YouTube</a>' +
    removeBtn +
    "</div></article>"
  );
}

/* 곡 목록을 container 안에 그려 주는 함수
   getOptions(song) 이 있으면 곡마다 카드 옵션을 받아 와요 */
function renderSongList(container, songs, getOptions) {
  container.innerHTML = songs.map(function (song) {
    return songCardHtml(song, getOptions ? getOptions(song) : null);
  }).join("");
}

/* 비어 있을 때 보여 주는 안내 상자 */
function emptyStateHtml(icon, title, message, buttonsHtml) {
  return '<div class="empty-state"><div class="empty-icon" aria-hidden="true">' + icon + "</div>" +
    "<h3>" + title + "</h3><p>" + message + "</p>" +
    (buttonsHtml ? '<div class="btn-row center">' + buttonsHtml + "</div>" : "") + "</div>";
}

/* 화면에 있는 같은 곡의 하트 모양을 한꺼번에 갱신 */
function syncLikeButtons(songId, liked) {
  document.querySelectorAll('[data-action="like"][data-song-id="' + songId + '"]').forEach(function (btn) {
    btn.classList.toggle("liked", liked);
    btn.setAttribute("aria-pressed", String(liked));
    btn.querySelector(".heart").textContent = liked ? "♥" : "♡";
  });
}

/* ---------- 팝업(모달) ---------- */

function closeModal() {
  const m = document.getElementById("modal-root");
  if (m) m.remove();
  document.body.classList.remove("modal-open");
}

/* 팝업 열기. bodyHtml 은 안쪽 내용, 만들어진 팝업 요소를 돌려줘요 */
function openModal(title, bodyHtml) {
  closeModal();
  const root = document.createElement("div");
  root.id = "modal-root";
  root.className = "modal-backdrop";
  root.innerHTML =
    '<div class="modal" role="dialog" aria-modal="true" aria-label="' + escapeHtml(title) + '">' +
    '<div class="modal-head"><h2>' + escapeHtml(title) + "</h2>" +
    '<button type="button" class="modal-close" data-modal-close aria-label="닫기">✕</button></div>' +
    '<div class="modal-body">' + bodyHtml + "</div></div>";
  document.body.appendChild(root);
  document.body.classList.add("modal-open");

  // 바깥 영역 클릭 또는 ✕ 버튼으로 닫기
  root.addEventListener("click", function (e) {
    if (e.target === root || e.target.closest("[data-modal-close]")) closeModal();
  });
  return root;
}
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeModal();
});

/* 이름을 입력받는 팝업 (플레이리스트 만들기/이름 바꾸기에 사용) */
function askText(options) {
  const root = openModal(options.title,
    '<form class="modal-form">' +
    '<label class="field-label" for="ask-input">' + escapeHtml(options.label) + "</label>" +
    '<input id="ask-input" class="text-input" type="text" maxlength="30" autocomplete="off" ' +
    'value="' + escapeHtml(options.value || "") + '" placeholder="' + escapeHtml(options.placeholder || "") + '">' +
    '<p class="form-error" id="ask-error" hidden></p>' +
    '<div class="btn-row">' +
    '<button type="button" class="btn ghost" data-modal-close>취소</button>' +
    '<button type="submit" class="btn primary">' + escapeHtml(options.okText || "확인") + "</button>" +
    "</div></form>");
  const input = root.querySelector("#ask-input");
  input.focus();
  input.select();
  root.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();
    const value = input.value.trim();
    if (!value) {
      const err = root.querySelector("#ask-error");
      err.textContent = "이름을 입력해 주세요.";
      err.hidden = false;
      input.focus();
      return;
    }
    closeModal();
    options.onOk(value);
  });
}

/* 예/아니오 확인 팝업 (삭제 전에 한 번 더 물어봐요) */
function askConfirm(options) {
  const root = openModal(options.title,
    '<p class="modal-message">' + options.message + "</p>" +
    '<div class="btn-row">' +
    '<button type="button" class="btn ghost" data-modal-close>취소</button>' +
    '<button type="button" class="btn danger" id="confirm-ok">' + escapeHtml(options.okText || "확인") + "</button></div>");
  root.querySelector("#confirm-ok").addEventListener("click", function () {
    closeModal();
    options.onOk();
  });
}

/* ---------- '플레이리스트에 추가' 팝업 ---------- */

function openAddToPlaylistModal(songId) {
  const song = findSong(songId);
  if (!song) return;

  const root = openModal("플레이리스트에 추가", "");
  const body = root.querySelector(".modal-body");

  // 플레이리스트 목록을 다시 그리는 함수
  function draw() {
    const lists = getPlaylists();
    const rows = lists.length === 0
      ? '<p class="modal-hint">아직 플레이리스트가 없어요. 아래에서 새로 만들어 보세요.</p>'
      : '<ul class="pick-list">' + lists.map(function (p) {
        const has = p.songIds.indexOf(songId) !== -1;
        return '<li><button type="button" class="pick-item' + (has ? " added" : "") + '" data-pick="' + p.id + '">' +
          '<span class="pick-name">' + escapeHtml(p.name) + '</span>' +
          '<span class="pick-count">' + p.songIds.length + '곡</span>' +
          '<span class="pick-state">' + (has ? "✓ 담김" : "＋ 추가") + "</span></button></li>";
      }).join("") + "</ul>";

    body.innerHTML =
      '<p class="modal-song"><b>' + escapeHtml(song.title) + "</b> · " + escapeHtml(song.artist) + "</p>" +
      rows +
      '<form class="new-pl-form">' +
      '<label class="field-label" for="new-pl-name">새 플레이리스트 만들고 바로 추가</label>' +
      '<div class="inline-form"><input id="new-pl-name" class="text-input" type="text" maxlength="30" ' +
      'placeholder="플레이리스트 이름" autocomplete="off">' +
      '<button type="submit" class="btn primary">만들기</button></div>' +
      '<p class="form-error" id="new-pl-error" hidden></p></form>' +
      '<div class="btn-row"><button type="button" class="btn ghost" data-modal-close>닫기</button></div>';
  }
  draw();

  // 기존 플레이리스트 선택
  body.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-pick]");
    if (!btn) return;
    const result = addSongToPlaylist(btn.dataset.pick, songId);
    const pl = getPlaylist(btn.dataset.pick);
    if (result === "added") showToast("'" + pl.name + "'에 추가했어요");
    else if (result === "duplicate") showToast("이미 '" + pl.name + "'에 들어 있는 곡이에요");
    draw();
    document.dispatchEvent(new CustomEvent("moodon:playlists-changed"));
  });

  // 새 플레이리스트 만들기
  body.addEventListener("submit", function (e) {
    e.preventDefault();
    const input = body.querySelector("#new-pl-name");
    const name = input.value.trim();
    if (!name) {
      const err = body.querySelector("#new-pl-error");
      err.textContent = "플레이리스트 이름을 입력해 주세요.";
      err.hidden = false;
      input.focus();
      return;
    }
    const p = createPlaylist(name);
    addSongToPlaylist(p.id, songId);
    showToast("'" + p.name + "'을(를) 만들고 곡을 추가했어요");
    draw();
    document.dispatchEvent(new CustomEvent("moodon:playlists-changed"));
  });
}

/* ---------- 카드 버튼 동작 (모든 페이지 공통) ---------- */
/* 카드가 나중에 새로 그려져도 동작하도록 document 에서 클릭을 한 번에 받아요 */
document.addEventListener("click", function (e) {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const action = btn.dataset.action;

  if (action === "like") {
    const liked = toggleLike(btn.dataset.songId);
    syncLikeButtons(btn.dataset.songId, liked);
    showToast(liked ? "좋아요 목록에 추가했어요 ♥" : "좋아요를 해제했어요");
    document.dispatchEvent(new CustomEvent("moodon:likes-changed"));
  }

  if (action === "add-to-playlist") {
    openAddToPlaylistModal(btn.dataset.songId);
  }

  if (action === "remove-from-playlist") {
    removeSongFromPlaylist(btn.dataset.playlistId, btn.dataset.songId);
    showToast("플레이리스트에서 곡을 삭제했어요");
    document.dispatchEvent(new CustomEvent("moodon:playlists-changed"));
  }
});

/* ---------- 시작 ---------- */
document.addEventListener("DOMContentLoaded", function () {
  renderHeader();

  // 메인 화면: 지난번에 고른 기분이 있으면 바로가기 표시
  const last = document.getElementById("last-mood");
  if (last) {
    const key = getMood();
    if (key) {
      const m = MOODS[key];
      last.innerHTML = '<a class="last-mood-chip" href="recommendation.html">' +
        m.emoji + " 지난번 기분 <b>" + m.name + "</b> 음악 바로 듣기 →</a>";
    }
  }
});
