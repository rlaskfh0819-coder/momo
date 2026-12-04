/* =====================================================
   storage.js  -  localStorage 읽기/쓰기 모음
   -----------------------------------------------------
   저장하는 데이터 3가지
     moodon_mood      : 마지막으로 고른 기분 (예: "happy")
     moodon_likes     : 좋아요한 곡 id 목록 (예: ["s01","s02"])
     moodon_playlists : 플레이리스트 목록
                        [{ id, name, songIds: [...] }, ...]
   저장된 값이 없거나 망가져 있어도 오류 없이 기본값으로 동작해요.
   ===================================================== */

const KEY_MOOD = "moodon_mood";
const KEY_LIKES = "moodon_likes";
const KEY_PLAYLISTS = "moodon_playlists";

/* localStorage에서 JSON 읽기 (실패하면 fallback 값 반환) */
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

/* localStorage에 JSON 저장 */
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    return false;
  }
}

/* ---------- 기분 ---------- */
function getMood() {
  const m = readStorage(KEY_MOOD, null);
  return (typeof m === "string" && MOODS[m]) ? m : null;
}
function setMood(moodKey) {
  if (MOODS[moodKey]) writeStorage(KEY_MOOD, moodKey);
}

/* ---------- 좋아요 ---------- */
function getLikes() {
  const list = readStorage(KEY_LIKES, []);
  if (!Array.isArray(list)) return [];
  // 존재하는 곡 id만 남기고 중복 제거
  return list.filter(function (id, i) {
    return typeof id === "string" && findSong(id) && list.indexOf(id) === i;
  });
}
function isLiked(songId) {
  return getLikes().indexOf(songId) !== -1;
}
/* 좋아요 켜기/끄기. 결과(true=좋아요 됨)를 돌려줘요 */
function toggleLike(songId) {
  let likes = getLikes();
  const idx = likes.indexOf(songId);
  if (idx === -1) likes.push(songId);
  else likes.splice(idx, 1);
  writeStorage(KEY_LIKES, likes);
  return idx === -1;
}

/* ---------- 플레이리스트 ---------- */
function getPlaylists() {
  const list = readStorage(KEY_PLAYLISTS, []);
  if (!Array.isArray(list)) return [];
  const result = [];
  list.forEach(function (p) {
    // 형태가 올바른 것만 사용 (손상된 데이터는 무시)
    if (p && typeof p.id === "string" && typeof p.name === "string" && Array.isArray(p.songIds)) {
      result.push({
        id: p.id,
        name: p.name,
        songIds: p.songIds.filter(function (sid, i) {
          return findSong(sid) && p.songIds.indexOf(sid) === i;
        })
      });
    }
  });
  return result;
}
function savePlaylists(list) {
  writeStorage(KEY_PLAYLISTS, list);
}
function getPlaylist(playlistId) {
  return getPlaylists().find(function (p) { return p.id === playlistId; }) || null;
}

/* 새 플레이리스트 만들기 (처음엔 빈 목록). 만들어진 플레이리스트를 돌려줘요 */
function createPlaylist(name) {
  const list = getPlaylists();
  const p = {
    id: "pl_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name: name.trim(),
    songIds: []
  };
  list.push(p);
  savePlaylists(list);
  return p;
}
function renamePlaylist(playlistId, newName) {
  const list = getPlaylists();
  const p = list.find(function (x) { return x.id === playlistId; });
  if (p) { p.name = newName.trim(); savePlaylists(list); }
}
function deletePlaylist(playlistId) {
  savePlaylists(getPlaylists().filter(function (p) { return p.id !== playlistId; }));
}
/* 곡 추가. 이미 있으면 "duplicate", 성공하면 "added" */
function addSongToPlaylist(playlistId, songId) {
  const list = getPlaylists();
  const p = list.find(function (x) { return x.id === playlistId; });
  if (!p) return "none";
  if (p.songIds.indexOf(songId) !== -1) return "duplicate";
  p.songIds.push(songId);
  savePlaylists(list);
  return "added";
}
function removeSongFromPlaylist(playlistId, songId) {
  const list = getPlaylists();
  const p = list.find(function (x) { return x.id === playlistId; });
  if (p) {
    p.songIds = p.songIds.filter(function (id) { return id !== songId; });
    savePlaylists(list);
  }
}
