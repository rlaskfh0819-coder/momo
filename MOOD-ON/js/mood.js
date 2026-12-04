/* =====================================================
   mood.js  -  기분 선택 페이지
   기분 카드를 누르면 → localStorage에 저장 → 추천 페이지로 이동
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const grid = document.getElementById("mood-grid");
  const savedMood = getMood();   // 지난번에 고른 기분 (표시용)

  // MOODS(data.js)에 있는 기분마다 카드 하나씩 만들기
  grid.innerHTML = Object.keys(MOODS).map(function (key) {
    const m = MOODS[key];
    const genreText = m.genres.length > 0 ? m.genres.join(" · ") : "장르 제한 없이 랜덤 플레이리스트";
    return '<button type="button" class="mood-card' + (key === savedMood ? " selected" : "") +
      '" data-mood="' + key + '">' +
      '<div class="m-emoji" aria-hidden="true">' + m.emoji + "</div>" +
      "<h3>" + m.name + "</h3>" +
      "<p>" + m.desc + "</p>" +
      '<p class="m-genres">♪ ' + genreText + "</p></button>";
  }).join("");

  // 카드 클릭 처리
  grid.addEventListener("click", function (e) {
    const card = e.target.closest("[data-mood]");
    if (!card) return;
    setMood(card.dataset.mood);          // 1) 기분 저장
    card.classList.add("picked");
    showToast(MOODS[card.dataset.mood].emoji + " " + MOODS[card.dataset.mood].name + " 선택!");
    setTimeout(function () {
      location.href = "recommendation.html";   // 2) 추천 페이지로 이동
    }, 350);
  });
});
