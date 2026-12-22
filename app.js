const listView = document.getElementById("listView");
const readerView = document.getElementById("readerView");
const musicView = document.getElementById("musicView");
const requestView = document.getElementById("requestView");
const storyList = document.getElementById("storyList");
const songList = document.getElementById("songList");
const requestList = document.getElementById("requestList");
const backBtn = document.getElementById("backBtn");
const readerTools = document.getElementById("readerTools");
const tabStories = document.getElementById("tabStories");
const tabMusic = document.getElementById("tabMusic");
const tabRequest = document.getElementById("tabRequest");
const storyTitle = document.getElementById("storyTitle");
const storyMeta = document.getElementById("storyMeta");
const storyBody = document.getElementById("storyBody");
const fontUp = document.getElementById("fontUp");
const fontDown = document.getElementById("fontDown");
const playerFrame = document.getElementById("playerFrame");
const nowPlaying = document.getElementById("nowPlaying");
const youtubeLink = document.getElementById("youtubeLink");
const filterButtons = document.querySelectorAll(".filter");
const requestForm = document.getElementById("requestForm");
const reqTitle = document.getElementById("reqTitle");
const reqLink = document.getElementById("reqLink");
const reqLang = document.getElementById("reqLang");
const reqMsg = document.getElementById("reqMsg");

const REQUEST_KEY = "dongeng-requested-songs";

let fontSize = 18;
let currentLang = "all";
let currentView = "list";
let requestedSongs = loadRequests();
let playingId = null;

// ---------- Cerita ----------

function renderList() {
  storyList.innerHTML = "";
  STORIES.forEach((story) => {
    const card = document.createElement("button");
    card.className = "story-card";
    card.type = "button";
    card.innerHTML =
      "<h3>" + escapeHtml(story.title) + "</h3>" +
      "<p class='card-meta'>Dongeng " + escapeHtml(story.origin) + " · " + story.minutes + " menit baca</p>" +
      "<p class='card-preview'>" + escapeHtml(story.paragraphs[0].slice(0, 110)) + "…</p>";
    card.addEventListener("click", () => openStory(story.id));
    storyList.appendChild(card);
  });
}

function openStory(id) {
  const story = STORIES.find((s) => s.id === id);
  if (!story) return;

  storyTitle.textContent = story.title;
  storyMeta.textContent = "Dongeng " + story.origin + " · " + story.minutes + " menit baca";
  storyBody.innerHTML = "";
  story.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    storyBody.appendChild(p);
  });
  applyFontSize();

  currentView = "reader";
  updateView();
  window.scrollTo(0, 0);
}

function showStories() {
  currentView = "list";
  updateView();
  window.scrollTo(0, 0);
}

function showMusic() {
  currentView = "music";
  updateView();
  window.scrollTo(0, 0);
}

function showRequest() {
  currentView = "request";
  updateView();
  window.scrollTo(0, 0);
}

function updateView() {
  listView.hidden = currentView !== "list";
  readerView.hidden = currentView !== "reader";
  musicView.hidden = currentView !== "music";
  requestView.hidden = currentView !== "request";
  backBtn.hidden = currentView !== "reader";
  readerTools.hidden = currentView !== "reader";
  tabStories.classList.toggle("active", currentView === "list" || currentView === "reader");
  tabMusic.classList.toggle("active", currentView === "music");
  tabRequest.classList.toggle("active", currentView === "request");
}

function applyFontSize() {
  storyBody.style.fontSize = fontSize + "px";
}

fontUp.addEventListener("click", () => {
  fontSize = Math.min(30, fontSize + 2);
  applyFontSize();
});

fontDown.addEventListener("click", () => {
  fontSize = Math.max(14, fontSize - 2);
  applyFontSize();
});

backBtn.addEventListener("click", showStories);
tabStories.addEventListener("click", showStories);
tabMusic.addEventListener("click", showMusic);
tabRequest.addEventListener("click", showRequest);

// ---------- Request lagu ----------

function loadRequests() {
  try {
    const saved = JSON.parse(localStorage.getItem(REQUEST_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (e) {
    return [];
  }
}

function saveRequests() {
  try {
    localStorage.setItem(REQUEST_KEY, JSON.stringify(requestedSongs));
  } catch (e) {
    // localStorage bisa ditolak browser; daftar tetap jalan di sesi ini.
  }
}

function allSongs() {
  return requestedSongs.filter((s) => s.videoId).concat(SONGS);
}

function langLabel(lang) {
  return lang === "en" ? "Inggris" : "Indonesia";
}

function extractVideoId(input) {
  const text = input.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(text)) return text;
  const match = text.match(/(?:youtu\.be\/|watch\?v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

requestForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = reqTitle.value.trim();
  const link = reqLink.value.trim();
  const lang = reqLang.value === "en" ? "en" : "id";

  if (!title) {
    reqMsg.textContent = "Tulis judul lagu dulu.";
    return;
  }

  let videoId = null;
  if (link) {
    videoId = extractVideoId(link);
    if (!videoId) {
      reqMsg.textContent = "Link YouTube tidak valid. Contoh: https://youtu.be/xxxxxxxxxxx";
      return;
    }
  }

  // Request dengan judul sama digabung, supaya link baru melengkapi request lama.
  const existing = requestedSongs.find(
    (s) => s.title.toLowerCase() === title.toLowerCase()
  );

  if (existing) {
    existing.lang = lang;
    if (videoId) existing.videoId = videoId;
    requestedSongs = [existing].concat(requestedSongs.filter((s) => s !== existing));
  } else {
    requestedSongs.unshift({
      id: "request-" + Date.now(),
      title: title,
      artist: "Request",
      lang: lang,
      videoId: videoId,
      requested: true,
    });
  }

  saveRequests();
  requestForm.reset();
  renderRequests();
  renderSongs();

  if (videoId) {
    reqMsg.textContent = "Request diterima: " + title + ". Lagu langsung diputar.";
    showMusic();
    playSong(requestedSongs[0].id);
  } else {
    reqMsg.textContent = "Request diterima: " + title + ". Klik \"Cari di YouTube\", lalu tempel linknya di sini agar bisa diputar.";
  }
});

function renderRequests() {
  requestList.innerHTML = "";
  if (requestedSongs.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = "Belum ada request. Tulis judul lagu di atas.";
    requestList.appendChild(empty);
    return;
  }

  requestedSongs.forEach((song) => {
    const row = document.createElement("div");
    row.className = "song-row request-row";

    const thumb = song.videoId
      ? "<img class='song-thumb' loading='lazy' alt='' src='https://i.ytimg.com/vi/" + song.videoId + "/mqdefault.jpg' />"
      : "<span class='song-thumb thumb-empty' aria-hidden='true'>♪</span>";

    row.innerHTML =
      thumb +
      "<span class='song-info'>" +
        "<span class='song-title'>" + escapeHtml(song.title) + "</span>" +
        "<span class='song-artist'>" + (song.videoId ? "Siap diputar" : "Belum ada link YouTube") + "</span>" +
      "</span>" +
      "<span class='song-badge " + song.lang + "'>" + langLabel(song.lang) + "</span>";

    if (song.videoId) {
      const play = document.createElement("button");
      play.type = "button";
      play.className = "mini-btn";
      play.textContent = "Putar";
      play.addEventListener("click", () => {
        showMusic();
        playSong(song.id);
      });
      row.appendChild(play);
    } else {
      const search = document.createElement("a");
      search.className = "mini-btn";
      search.textContent = "Cari di YouTube";
      search.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(song.title);
      search.target = "_blank";
      search.rel = "noopener";
      row.appendChild(search);
    }

    const del = document.createElement("button");
    del.type = "button";
    del.className = "song-delete";
    del.setAttribute("aria-label", "Hapus request");
    del.textContent = "×";
    del.addEventListener("click", () => {
      requestedSongs = requestedSongs.filter((s) => s.id !== song.id);
      saveRequests();
      renderRequests();
      renderSongs();
    });
    row.appendChild(del);
    requestList.appendChild(row);
  });
}

// ---------- Musik ----------

function renderSongs() {
  songList.innerHTML = "";
  allSongs()
    .filter((song) => currentLang === "all" || song.lang === currentLang)
    .forEach((song) => {
      const row = document.createElement("div");
      row.className = "song-row" + (song.id === playingId ? " playing" : "");
      row.setAttribute("role", "button");
      row.setAttribute("tabindex", "0");
      row.innerHTML =
        "<img class='song-thumb' loading='lazy' alt='' src='https://i.ytimg.com/vi/" + song.videoId + "/mqdefault.jpg' />" +
        "<span class='song-info'>" +
          "<span class='song-title'>" + escapeHtml(song.title) + "</span>" +
          "<span class='song-artist'>" + escapeHtml(song.artist) + "</span>" +
        "</span>" +
        (song.requested ? "<span class='song-badge req'>Request</span>" : "") +
        "<span class='song-badge " + song.lang + "'>" + langLabel(song.lang) + "</span>";
      row.addEventListener("click", () => playSong(song.id));
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          playSong(song.id);
        }
      });
      songList.appendChild(row);
    });
}

function playSong(id) {
  const song = allSongs().find((s) => s.id === id);
  if (!song) return;

  const iframe = document.createElement("iframe");
  iframe.src = "https://www.youtube-nocookie.com/embed/" + song.videoId + "?autoplay=1&rel=0";
  iframe.title = song.title + " - " + song.artist;
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  playerFrame.innerHTML = "";
  playerFrame.appendChild(iframe);

  playingId = id;
  nowPlaying.textContent = song.title + " — " + song.artist;
  youtubeLink.href = "https://www.youtube.com/watch?v=" + song.videoId;
  youtubeLink.hidden = false;
  renderSongs();
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentLang = btn.dataset.lang;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    renderSongs();
  });
});

// ---------- Util ----------

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

renderList();
renderRequests();
renderSongs();
updateView();
