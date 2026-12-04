/* =====================================================
   bgm.js  -  메인 화면(index.html)의 잔잔한 피아노 배경음악
   -----------------------------------------------------
   - 인트로가 끝나고 메인 화면이 열리면 피아노 음악이 서서히 커져요.
   - 다른 페이지로 이동하면 서서히 작아지며 멈춰요. (다른 페이지엔 이 파일이 없어요)
   - 오른쪽 아래 🎵 버튼으로 끄고 켤 수 있고, 선택은 기억돼요.
   - 브라우저는 '사용자가 아무것도 안 눌렀을 때' 소리 자동 재생을 막아요.
     막히면 화면을 처음 누르는 순간 음악이 시작돼요.
   ===================================================== */
(function () {
  // ===== 설정 =====
  var BGM_SRC = "audio/calm-piano.mp3";   // 음악 파일 (바꾸려면 파일 경로만 수정)
  var BGM_VOLUME = 0.35;                  // 최대 볼륨 (0 ~ 1)
  var FADE_IN_MS = 3000;                  // 서서히 커지는 시간
  var FADE_OUT_MS = 400;                  // 페이지 이동 전 서서히 작아지는 시간
  var KEY = "moodon_bgm";                 // 'off' 이면 사용자가 꺼 둔 상태

  var audio = new Audio(BGM_SRC);
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0;

  var wantOn = true;       // 사용자가 음악을 켜 두었는지
  var fadeTimer = null;

  try { if (localStorage.getItem(KEY) === "off") wantOn = false; } catch (e) {}

  /* ---------- 볼륨 부드럽게 바꾸기 ---------- */
  function fadeTo(target, ms, done) {
    clearInterval(fadeTimer);
    var start = audio.volume, t0 = Date.now();
    fadeTimer = setInterval(function () {
      var p = Math.min(1, (Date.now() - t0) / ms);
      audio.volume = Math.max(0, Math.min(1, start + (target - start) * p));
      if (p >= 1) { clearInterval(fadeTimer); if (done) done(); }
    }, 50);
  }

  /* ---------- 버튼 ---------- */
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "bgm-btn";
  btn.innerHTML = '<span class="bgm-icon" aria-hidden="true">🎵</span><span class="bgm-label"></span>';
  document.addEventListener("DOMContentLoaded", function () { document.body.appendChild(btn); paint(); });
  if (document.body) { document.body.appendChild(btn); }

  var isBlocked = false;   // 자동 재생이 막힌 상태인지
  function paint(blocked) {
    if (blocked !== undefined) isBlocked = !!blocked;
    blocked = isBlocked;
    var playing = wantOn && !audio.paused;
    btn.classList.toggle("on", playing);
    btn.classList.toggle("hint", !!blocked && wantOn);
    btn.setAttribute("aria-pressed", String(playing));
    var label = playing ? "음악 끄기" : (wantOn && blocked ? "눌러서 음악 켜기" : "음악 켜기");
    btn.setAttribute("aria-label", label);
    btn.title = label;
    var l = btn.querySelector(".bgm-label");
    if (l) l.textContent = (wantOn && blocked && audio.paused) ? "눌러서 음악 켜기" : "";
  }

  /* ---------- 재생 ---------- */
  var waiting = false;   // 첫 터치를 기다리는 중인지

  function start() {
    if (!wantOn || !audio.paused) return;
    var p = audio.play();
    if (p && p.then) {
      p.then(function () { fadeTo(BGM_VOLUME, FADE_IN_MS); stopWaiting(); paint(false); })
       .catch(function () { waitForGesture(); paint(true); });   // 자동 재생이 막힌 경우
    } else {
      fadeTo(BGM_VOLUME, FADE_IN_MS); paint();
    }
  }

  function onGesture(e) {
    if (e.target.closest && e.target.closest(".bgm-btn")) return;   // 버튼은 따로 처리
    start();
  }
  function waitForGesture() {
    if (waiting) return;
    waiting = true;
    ["pointerdown", "keydown", "touchend"].forEach(function (ev) {
      document.addEventListener(ev, onGesture, true);
    });
  }
  function stopWaiting() {
    waiting = false;
    ["pointerdown", "keydown", "touchend"].forEach(function (ev) {
      document.removeEventListener(ev, onGesture, true);
    });
  }

  btn.addEventListener("click", function () {
    if (wantOn && !audio.paused) {            // 끄기
      wantOn = false;
      try { localStorage.setItem(KEY, "off"); } catch (e) {}
      fadeTo(0, 400, function () { audio.pause(); paint(); });
      paint();
    } else {                                  // 켜기
      wantOn = true;
      try { localStorage.removeItem(KEY); } catch (e) {}
      start();
    }
  });

  /* ---------- 페이지 이동 / 탭 전환 ---------- */
  // 링크를 누르면 음악을 서서히 줄인 뒤 이동해요
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || e.defaultPrevented) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    if (audio.paused) return;
    e.preventDefault();
    var href = a.href;
    fadeTo(0, FADE_OUT_MS, function () { audio.pause(); location.href = href; });
  });
  window.addEventListener("pagehide", function () { audio.pause(); });

  // 다른 탭으로 가면 잠시 멈추고, 돌아오면 이어서 재생
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { if (!audio.paused) audio.pause(); }
    else if (wantOn) { start(); }
  });

  // 시작: 인트로에서 넘어오면 바로 재생 시도
  waitForGesture();   // 막힐 경우를 대비해 미리 대기
  start();
})();
