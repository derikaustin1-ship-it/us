/* ============================================================================
   OUR 2026 RECAP — GAYATHRI & DERIK
   Personal Interactive Story — Vanilla JavaScript (Zero Dependencies)
   ============================================================================ */

const CONFIG = {
  fromName: "Derik",
  toName: "Gayathri",
  monogram: "D",
  recapYear: "2026",
  nextYear: "2027",
  anniversaryDate: "31 December 2025",
  firstAnniversaryDate: "31 December 2026",

  intro: {
    topArc: "our 2026 recap",
    bottomArc: "these memories make me smile",
  },

  /* Screen 3 — Polaroid Collage ("Our most precious moments")
     Place your images in assets/photos/ (photo-1.jpg, photo-2.jpg, photo-3.jpg) */
  photos: [
    {
      num: "01",
      src: "assets/photos/photo-1.jpg",
      caption: "First photo of us together",
      placeholderLabel: "Add photo-1.jpg",
    },
    {
      num: "02",
      src: "assets/photos/photo-2.jpg",
      caption: "Us!!",
      placeholderLabel: "Add photo-2.jpg",
    },
    {
      num: "03",
      src: "assets/photos/photo-3.jpg",
      caption: "Maroon dress uhh🤭🫰",
      placeholderLabel: "Add photo-3.jpg",
    },
  ],

  /* Screen 6 — Retro Red Camera Roll ("Moments I never want to forget")
     If camera-1..3.jpg are not present, falls back to photos[i].src */
  cameraPhotos: [
    {
      src: "assets/photos/camera-1.jpg",
      fallbackSrc: "assets/photos/photo-1.jpg",
      caption: "First photo of us together",
    },
    {
      src: "assets/photos/camera-2.jpg",
      fallbackSrc: "assets/photos/photo-2.jpg",
      caption: "Us!!",
    },
    {
      src: "assets/photos/camera-3.jpg",
      fallbackSrc: "assets/photos/photo-3.jpg",
      caption: "Maroon dress uhh🤭🫰",
    },
  ],

  /* Screen 4 — Our Song of 2026
     Place audio in assets/music/our-song.mp3 OR optionally set a YouTube video ID */
  song: {
    title: "Lover",
    artist: "Taylor Swift ft. Shawn Mendes",
    coverArtTitle: "Lover",
    coverBadge: "OUR 2026 SOUNDTRACK",
    coverImage: "assets/photos/song-cover.jpg",
    audioSrc: "assets/music/our-song.mp3",
    youtubeId: "", // Optional: paste an 11-char YouTube ID (e.g. "bj2b3q...")
  },

  /* Persistent Bottom Circular Audio Button (background loop) */
  bgMusic: {
    src: "assets/music/bg-music.mp3",
  },

  /* Screen 5 — Envelope Love Letter ("Words I meant to say")
     Automatically loads assets/letters/letter.txt when hosted on HTTP(S).
     Falls back to this body text when opened via file:// */
  letter: {
    file: "assets/letters/letter.txt",
    body:
      "Heyyy babyyy!💗 We fought, argued and almost gave up, but we still chose each other. 🥺 I'm so happy to enter 2027 with you. Thank you for staying and tolerating my nonsense. Let's make more memories, love harder, and stay side by side forever.\n\nHappy New Year 2027, my love.\nAlways yours, Derik ❤️",
  },

  /* Screen 9 — Here's to 2027 wish cards */
  wishes: [
    "A lifetime of togetherness!🫂",
    "More love, less fights!🥺",
    "Forever us!💖",
  ],

  finaleNote:
    "Here's to 2027, Gayathri ❤️\nOne year of us, countless memories ahead. With love, Derik.",
};

/* ============================================================================
   PIXEL-ART HEART GRID (13 × 11)
   1 = white outer outline pixel, 2 = rose/crimson fillable interior pixel
   ============================================================================ */
const HEART_GRID = [
  "0011100011100",
  "0122210122210",
  "1222221222221",
  "1222222222221",
  "1222222222221",
  "0122222222210",
  "0012222222100",
  "0001222221000",
  "0000122210000",
  "0000012100000",
  "0000001000000",
];

/* ============================================================================
   STATE
   ============================================================================ */
const state = {
  currentScreen: "intro",
  history: [],
  opened: {
    memories: false,
    song: false,
    letter: false,
  },
  autoAdvanceTimer: null,
  giftFillTimers: [],
  giftAdvanceTimer: null,
  letterOpened: false,
  letterTypingTimer: null,
  letterFullText: CONFIG.letter.body,
  camIndex: 0, // 0 = title "Our 2026", 1..N = photos, N+1 = "END OF ROLL"
  camZoomed: false,
  bgPlaying: false,
  songPlaying: false,
  bgWasPlayingBeforeSong: false,
  bgAudioMissing: false,
  songAudioMissing: false,
  wishHoldTimer: null,
  wishCharging: false,
  toastTimer: null,
  uploadedUrls: {},
};

const SCREEN_ORDER = ["intro", "hub", "memories", "song", "letter", "camera", "gifts", "wish", "finale"];

/* ============================================================================
   DOM HELPERS
   ============================================================================ */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const els = {};

function cacheElements() {
  els.bgAudio = $("#bg-audio");
  els.songAudio = $("#song-audio");
  els.topBackBtn = $("#top-back-btn");
  els.progressDots = $("#progress-dots");
  els.phoneToast = $("#phone-toast");

  els.introVinyl = $("#intro-vinyl");
  els.btnStart = $("#btn-start");

  els.pickMemories = $("#pick-memories");
  els.pickSong = $("#pick-song");
  els.pickLetter = $("#pick-letter");
  els.openedCounter = $("#opened-counter");
  els.btnSeeGifts = $("#btn-see-gifts");

  els.polaroidCollage = $("#polaroid-collage");
  els.lightbox = $("#polaroid-lightbox");
  els.lightboxPhotoFrame = $("#lightbox-photo-frame");
  els.lightboxNo = $("#lightbox-no");
  els.lightboxCaption = $("#lightbox-caption");

  els.songVinyl = $("#song-vinyl");
  els.songCover = $("#song-cover");
  els.songCoverArt = $("#song-cover-art");
  els.songCoverBadge = $("#song-cover-badge");
  els.songEmbedWrap = $("#song-embed-wrap");
  els.songEmbedClose = $("#song-embed-close");
  els.songPlayBtn = $("#song-play-btn");
  els.songProgressFill = $("#song-progress-fill");
  els.songTitle = $("#song-title");
  els.songArtist = $("#song-artist");
  els.songLikeBtn = $("#song-like-btn");
  els.songStatusNote = $("#song-status-note");

  els.envelopeShell = $("#envelope-shell");
  els.waxSealBtn = $("#wax-seal-btn");
  els.envTapHint = $("#env-tap-hint");
  els.letterBodyScroll = $("#letter-body-scroll");
  els.letterBodyText = $("#letter-body-text");
  els.typeCursor = $("#type-cursor");
  els.btnLetterNext = $("#btn-letter-next");

  els.camLcd = $("#cam-lcd");
  els.lcdContent = $("#lcd-content");
  els.camWtBtn = $("#cam-wt-btn");
  els.camMenuBtn = $("#cam-menu-btn");
  els.camHint = $("#cam-hint");

  els.fillingHeart = $("#filling-pixel-heart");
  els.giftsHeartBtn = $("#gifts-heart-btn");
  els.fullLoveLabel = $("#full-love-label");

  els.wishHeartWrap = $(".wish-heart-wrap");
  els.wishHeartBtn = $("#wish-heart-btn");
  els.wishPixelHeart = $("#wish-pixel-heart");
  els.wishPrompt = $("#wish-prompt");

  els.finalePixelHeart = $("#finale-pixel-heart");
  els.btnReplay = $("#btn-replay");
  els.finaleNote = $("#finale-note");

  els.customizeFab = $("#customize-fab");
  els.customModal = $("#custom-modal");
  els.customModalClose = $("#custom-modal-close");
  els.customDoneBtn = $("#custom-done-btn");
}

/* ============================================================================
   TOAST NOTIFICATION
   ============================================================================ */
function showToast(msg, duration = 2600) {
  if (!els.phoneToast) return;
  els.phoneToast.textContent = msg;
  els.phoneToast.hidden = false;
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    els.phoneToast.hidden = true;
  }, duration);
}

/* ============================================================================
   PERSONALIZATION & INITIAL RENDERING
   ============================================================================ */
function applyPersonalization() {
  $("#intro-arc-top").textContent = CONFIG.intro.topArc;
  $("#intro-arc-bottom").textContent = CONFIG.intro.bottomArc;
  $("#label-from").textContent = CONFIG.fromName;
  $("#label-to").textContent = CONFIG.toName;
  $("#letter-to").textContent = `TO: ${CONFIG.toName.toUpperCase()}`;
  $("#letter-from").textContent = `FROM: ${CONFIG.fromName.toUpperCase()}`;
  $("#env-monogram").textContent = CONFIG.monogram;

  els.songTitle.textContent = CONFIG.song.title;
  els.songArtist.textContent = CONFIG.song.artist;
  els.songCoverArt.textContent = CONFIG.song.coverArtTitle;
  els.songCoverBadge.textContent = CONFIG.song.coverBadge;

  $("#wish-text-1").textContent = CONFIG.wishes[0] || "";
  $("#wish-text-2").textContent = CONFIG.wishes[1] || "";
  $("#wish-text-3").textContent = CONFIG.wishes[2] || "";
  $("#sig-from").textContent = CONFIG.fromName;
  $("#sig-to").textContent = CONFIG.toName;

  if (CONFIG.finaleNote) {
    els.finaleNote.textContent = "";
    CONFIG.finaleNote.split("\n").forEach((line, idx) => {
      if (idx > 0) els.finaleNote.appendChild(document.createElement("br"));
      els.finaleNote.appendChild(document.createTextNode(line));
    });
  }

  // Optional custom album cover check
  probeImage(CONFIG.song.coverImage, (ok, url) => {
    if (ok) {
      els.songCover.style.backgroundImage = `url("${url}")`;
      els.songCover.classList.add("has-custom-art");
    }
  });

  // Load optional assets/letters/letter.txt when running over HTTP(S)
  if (location.protocol === "http:" || location.protocol === "https:") {
    fetch(CONFIG.letter.file, { cache: "no-store" })
      .then((res) => (res.ok ? res.text() : null))
      .then((text) => {
        if (text && text.trim().length > 0) {
          state.letterFullText = text.trim();
        }
      })
      .catch(() => {
        // Gracefully keep CONFIG.letter.body fallback
      });
  }

  // Wire audio sources without autoplaying
  els.bgAudio.src = CONFIG.bgMusic.src;
  els.songAudio.src = CONFIG.song.audioSrc;
}

function probeImage(src, callback) {
  if (!src) {
    callback(false, "");
    return;
  }
  const img = new Image();
  img.onload = () => callback(true, src);
  img.onerror = () => callback(false, "");
  img.src = src;
}

function buildPlaceholderElement(label) {
  const wrap = document.createElement("div");
  wrap.className = "polaroid-placeholder";
  wrap.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' +
    '<rect x="3" y="5" width="18" height="14" rx="2.5"></rect>' +
    '<circle cx="9" cy="10" r="1.5"></circle>' +
    '<path d="M21 15l-4.5-4.5L7 19"></path></svg>';
  const span = document.createElement("span");
  span.textContent = label;
  wrap.appendChild(span);
  return wrap;
}

/* ============================================================================
   SCREEN 3 — POLAROID COLLAGE
   ============================================================================ */
function renderPolaroids() {
  els.polaroidCollage.innerHTML = "";

  CONFIG.photos.forEach((photo, idx) => {
    const entry = document.createElement("div");
    entry.className = `polaroid-entry slot-${idx + 1}`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "polaroid-btn";
    btn.setAttribute("aria-label", `View memory ${photo.num}: ${photo.caption}`);

    const imgWrap = document.createElement("div");
    imgWrap.className = "polaroid-img-wrap";

    const placeholder = buildPlaceholderElement(photo.placeholderLabel || `Add photo-${idx + 1}.jpg`);
    imgWrap.appendChild(placeholder);

    const img = document.createElement("img");
    img.alt = photo.caption;
    img.loading = "eager";
    img.decoding = "async";
    img.src = photo.src;
    img.addEventListener("load", () => {
      placeholder.remove();
    });
    img.addEventListener("error", () => {
      img.remove();
    });
    imgWrap.appendChild(img);

    const heartMark = document.createElement("span");
    heartMark.className = "polaroid-heart-mark";
    heartMark.setAttribute("aria-hidden", "true");
    heartMark.innerHTML =
      '<svg viewBox="0 0 20 20" fill="none"><path d="M10 17s-6.5-4.1-6.5-8.7C3.5 6.1 5.2 4.5 7.2 4.5c1.2 0 2.3.6 2.8 1.6.5-1 1.6-1.6 2.8-1.6 2 0 3.7 1.6 3.7 3.8C16.5 12.9 10 17 10 17Z" stroke="#9e2030" stroke-width="1.6"/></svg>';

    btn.appendChild(imgWrap);
    btn.appendChild(heartMark);
    btn.addEventListener("click", () => openLightbox(photo, idx));

    const capBlock = document.createElement("div");
    capBlock.className = "polaroid-caption-block";
    const numEl = document.createElement("span");
    numEl.className = "pol-num";
    numEl.textContent = photo.num;
    const capEl = document.createElement("p");
    capEl.className = "pol-cap";
    capEl.textContent = photo.caption;
    capBlock.appendChild(numEl);
    capBlock.appendChild(capEl);

    entry.appendChild(btn);
    entry.appendChild(capBlock);
    els.polaroidCollage.appendChild(entry);
  });
}

function openLightbox(photo, idx) {
  els.lightboxPhotoFrame.innerHTML = "";
  const placeholder = buildPlaceholderElement(photo.placeholderLabel || `Add photo-${idx + 1}.jpg`);
  els.lightboxPhotoFrame.appendChild(placeholder);

  const img = document.createElement("img");
  img.alt = photo.caption;
  img.src = photo.src;
  img.addEventListener("load", () => placeholder.remove());
  img.addEventListener("error", () => img.remove());
  els.lightboxPhotoFrame.appendChild(img);

  els.lightboxNo.textContent = `No. ${idx + 1}`;
  els.lightboxCaption.textContent = photo.caption;
  els.lightbox.hidden = false;
}

function closeLightbox() {
  els.lightbox.hidden = true;
}

/* ============================================================================
   PIXEL-ART HEART BUILDER (Screens 7, 8, 9)
   ============================================================================ */
function buildPixelHeart(svgEl, prefilled = false) {
  if (!svgEl) return;
  const ns = "http://www.w3.org/2000/svg";
  svgEl.innerHTML = "";

  HEART_GRID.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const cell = row[x];
      if (cell === "0") continue;
      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", String(x));
      rect.setAttribute("y", String(y));
      rect.setAttribute("width", "1.02");
      rect.setAttribute("height", "1.02");
      rect.dataset.row = String(y);
      if (cell === "1") {
        rect.setAttribute("fill", "#fff6ee");
        rect.classList.add("px-outline");
      } else {
        rect.classList.add("px-fill");
        if (prefilled) {
          rect.classList.add("is-lit");
          rect.setAttribute("fill", "#f05d72");
        }
      }
      svgEl.appendChild(rect);
    }
  });
}

function clearGiftTimers() {
  state.giftFillTimers.forEach((t) => clearTimeout(t));
  state.giftFillTimers = [];
  clearTimeout(state.giftAdvanceTimer);
}

function startGiftHeartAnimation() {
  clearGiftTimers();
  els.fullLoveLabel.classList.remove("is-visible");
  els.fillingHeart.classList.remove("is-full");

  const fillPixels = $$(".px-fill", els.fillingHeart);
  fillPixels.forEach((px) => px.classList.remove("is-lit"));

  // Fill from bottom row (9) up to top row (1)
  const rows = [9, 8, 7, 6, 5, 4, 3, 2, 1];
  rows.forEach((r, step) => {
    const timer = setTimeout(() => {
      fillPixels
        .filter((px) => Number(px.dataset.row) === r)
        .forEach((px) => px.classList.add("is-lit"));

      if (step === rows.length - 1) {
        els.fillingHeart.classList.add("is-full");
        els.fullLoveLabel.classList.add("is-visible");
        state.giftAdvanceTimer = setTimeout(() => {
          if (state.currentScreen === "gifts") {
            goToScreen("wish");
          }
        }, 1650);
      }
    }, 320 + step * 200);
    state.giftFillTimers.push(timer);
  });
}

/* ============================================================================
   NAVIGATION & SCREEN TRANSITIONS
   ============================================================================ */
function updateChromeForScreen(name) {
  // Show top-left circular back button on sub-screens (not intro or finale)
  const showBack = name !== "intro";
  els.topBackBtn.hidden = !showBack;

  // Show minimal progress dots on interior flow
  const showDots = name !== "intro";
  els.progressDots.hidden = !showDots;
  $$(".p-dot", els.progressDots).forEach((dot) => {
    const dName = dot.dataset.dot;
    dot.classList.toggle("is-current", dName === name);
    dot.classList.toggle("is-done", Boolean(state.opened[dName]));
  });

  // Update hub opened badges & counter
  const items = [
    { key: "memories", el: els.pickMemories },
    { key: "song", el: els.pickSong },
    { key: "letter", el: els.pickLetter },
  ];
  let count = 0;
  items.forEach(({ key, el }) => {
    const isOpened = Boolean(state.opened[key]);
    if (isOpened) count++;
    el.classList.toggle("is-opened", isOpened);
    const badge = $(".opened-badge", el);
    if (badge) badge.hidden = !isOpened;
  });

  els.openedCounter.textContent = `${count} of 3 opened`;
  els.btnSeeGifts.hidden = count < 3;
}

function goToScreen(targetName, options = {}) {
  const { pushHistory = true, instant = false } = options;
  if (!SCREEN_ORDER.includes(targetName)) return;
  if (targetName === state.currentScreen && !options.force) return;

  clearTimeout(state.autoAdvanceTimer);
  closeLightbox();

  const prevEl = $(`#screen-${state.currentScreen}`);
  const nextEl = $(`#screen-${targetName}`);
  if (!nextEl) return;

  if (pushHistory && state.currentScreen && state.currentScreen !== targetName) {
    state.history.push(state.currentScreen);
  }

  // Pause song embed/audio when leaving song screen
  if (state.currentScreen === "song" && targetName !== "song") {
    stopSongPlayback(true);
  }

  if (state.currentScreen === "gifts" && targetName !== "gifts") {
    clearGiftTimers();
  }

  if (instant) {
    $$(".screen").forEach((s) => {
      if (s !== nextEl) {
        s.style.transition = "none";
        s.classList.remove("is-active", "is-leaving");
      }
    });
    nextEl.style.transition = "none";
    nextEl.classList.remove("is-leaving");
    nextEl.classList.add("is-active");
    // Flush layout so transition-less snap commits before restoring transitions
    void nextEl.offsetWidth;
    $$(".screen").forEach((s) => {
      s.style.transition = "";
    });
  } else {
    if (prevEl && prevEl !== nextEl) {
      prevEl.classList.remove("is-active");
      prevEl.classList.add("is-leaving");
      setTimeout(() => prevEl.classList.remove("is-leaving"), 520);
    }

    nextEl.classList.remove("is-leaving");
    nextEl.classList.add("is-active");
  }
  state.currentScreen = targetName;

  // Mark surprise as opened when entering it
  if (targetName === "memories" || targetName === "song" || targetName === "letter") {
    state.opened[targetName] = true;
  }

  updateChromeForScreen(targetName);

  // Screen-specific entrance actions
  if (targetName === "camera") {
    state.camZoomed = false;
    renderCameraLcd();
  }

  if (targetName === "gifts") {
    startGiftHeartAnimation();
  }

  if (targetName === "wish") {
    els.wishPrompt.textContent = "Let go to open them";
    els.wishHeartWrap.classList.remove("is-charging");
  }

  if (targetName === "hub") {
    const allOpened = state.opened.memories && state.opened.song && state.opened.letter;
    if (allOpened && options.fromSurprise) {
      state.autoAdvanceTimer = setTimeout(() => {
        if (state.currentScreen === "hub") {
          goToScreen("gifts");
        }
      }, 950);
    }
  }
}

function goBack() {
  if (!els.lightbox.hidden) {
    closeLightbox();
    return;
  }
  if (state.currentScreen === "camera") {
    goToScreen("letter", { pushHistory: false });
    return;
  }
  if (state.currentScreen === "memories" || state.currentScreen === "song" || state.currentScreen === "letter") {
    goToScreen("hub", { pushHistory: false, fromSurprise: true });
    return;
  }
  if (state.history.length > 0) {
    const prev = state.history.pop();
    goToScreen(prev, { pushHistory: false });
    return;
  }
  goToScreen("hub", { pushHistory: false });
}

/* ============================================================================
   SCREEN 5 — ENVELOPE OPENING & TYPEWRITER LETTER
   ============================================================================ */
function openEnvelope() {
  if (state.letterOpened) return;
  state.letterOpened = true;
  els.envelopeShell.classList.add("is-open");
  els.envelopeShell.setAttribute("aria-label", "Love letter opened");
  els.envTapHint.classList.add("is-hidden");

  els.letterBodyText.textContent = "";
  els.typeCursor.classList.remove("is-done");
  clearInterval(state.letterTypingTimer);

  const text = state.letterFullText;
  let i = 0;

  // Start typing right as the card expands into view
  setTimeout(() => {
    state.letterTypingTimer = setInterval(() => {
      // Handle surrogate pairs (emojis) cleanly so they never split mid-character
      const cp = text.codePointAt(i);
      if (cp === undefined) {
        clearInterval(state.letterTypingTimer);
        els.typeCursor.classList.add("is-done");
        return;
      }
      const ch = String.fromCodePoint(cp);
      i += ch.length;
      els.letterBodyText.textContent += ch;
      els.letterBodyScroll.scrollTop = els.letterBodyScroll.scrollHeight;
    }, 34);
  }, 560);
}

function resetEnvelope() {
  state.letterOpened = false;
  clearInterval(state.letterTypingTimer);
  els.envelopeShell.classList.remove("is-open");
  els.envelopeShell.setAttribute("aria-label", "Tap to open envelope and read the letter");
  els.envTapHint.classList.remove("is-hidden");
  els.letterBodyText.textContent = "";
  els.typeCursor.classList.remove("is-done");
}

/* ============================================================================
   SCREEN 6 — RETRO RED DIGITAL CAMERA VIEWER
   ============================================================================ */
function renderCameraLcd() {
  const total = CONFIG.cameraPhotos.length;
  els.lcdContent.innerHTML = "";
  els.lcdContent.classList.toggle("is-zoomed", state.camZoomed);

  if (state.camIndex === 0) {
    const slide = document.createElement("div");
    slide.className = "lcd-title-slide";
    slide.innerHTML = `<span>Our ${CONFIG.recapYear}</span>`;
    els.lcdContent.appendChild(slide);
    els.camHint.textContent = "Tap the screen or OK to flip through our roll";
    return;
  }

  if (state.camIndex > total) {
    const end = document.createElement("div");
    end.className = "lcd-end-slide";
    end.innerHTML = `<strong>END OF ROLL</strong><span>${total} memories · ${CONFIG.recapYear}</span>`;
    els.lcdContent.appendChild(end);
    els.camHint.textContent = "Tap MENU or OK to view again";
    return;
  }

  const item = CONFIG.cameraPhotos[state.camIndex - 1];
  const slide = document.createElement("div");
  slide.className = "lcd-photo-slide";

  const frameNum = String(state.camIndex).padStart(4, "0");
  const hud = document.createElement("span");
  hud.className = "lcd-hud-badge";
  hud.textContent = `► 100-${frameNum}`;

  const placeholder = buildPlaceholderElement(`Add camera-${state.camIndex}.jpg`);
  slide.appendChild(placeholder);

  const img = document.createElement("img");
  img.alt = item.caption || `Memory ${state.camIndex}`;
  let triedFallback = false;
  img.src = item.src;
  img.addEventListener("load", () => placeholder.remove());
  img.addEventListener("error", () => {
    if (!triedFallback && item.fallbackSrc && item.fallbackSrc !== item.src) {
      triedFallback = true;
      img.src = item.fallbackSrc;
    } else {
      img.remove();
    }
  });
  slide.appendChild(img);
  slide.appendChild(hud);

  if (item.caption) {
    const cap = document.createElement("div");
    cap.className = "lcd-caption-bar";
    cap.textContent = item.caption;
    slide.appendChild(cap);
  }

  els.lcdContent.appendChild(slide);
  els.camHint.textContent = `Frame ${state.camIndex} of ${total} · tap screen or ◀ ▶`;
}

function stepCamera(delta) {
  const maxIdx = CONFIG.cameraPhotos.length + 1;
  state.camIndex += delta;
  if (state.camIndex > maxIdx) state.camIndex = 0;
  if (state.camIndex < 0) state.camIndex = maxIdx;
  state.camZoomed = false;
  renderCameraLcd();
}

/* ============================================================================
   AUDIO PLAYER (BACKGROUND LOOP AUTOPLAY + OUR SPECIAL SONG)
   ============================================================================ */
let bgUnlockBound = false;

function cleanupBgUnlockListeners() {
  if (!bgUnlockBound) return;
  bgUnlockBound = false;
  ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
    document.removeEventListener(evt, handleFirstInteractionForBg, true);
  });
}

function handleFirstInteractionForBg(e) {
  if (state.bgPlaying || state.songPlaying) {
    cleanupBgUnlockListeners();
    return;
  }
  if (e && e.target && els.songPlayBtn && els.songPlayBtn.contains(e.target)) {
    return;
  }
  startBgMusic(true);
}

function bindBgUnlockListeners() {
  if (bgUnlockBound) return;
  bgUnlockBound = true;
  ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
    document.addEventListener(evt, handleFirstInteractionForBg, { capture: true, passive: true });
  });
}

function startBgMusic(fromUserGesture = false) {
  if (!els.bgAudio || state.songPlaying || state.bgPlaying) return;
  if (state.bgAudioMissing && !fromUserGesture) return;

  els.bgAudio.loop = true;
  const playPromise = els.bgAudio.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        state.bgPlaying = true;
        state.bgAudioMissing = false;
        cleanupBgUnlockListeners();
      })
      .catch((err) => {
        state.bgPlaying = false;
        if (err && err.name === "NotSupportedError") {
          state.bgAudioMissing = true;
          cleanupBgUnlockListeners();
        } else {
          // Autoplay blocked by browser — start automatically on first interaction
          bindBgUnlockListeners();
        }
      });
  }
}

function syncSongPlayUi() {
  els.songVinyl.classList.toggle("is-playing", state.songPlaying);
  $(".icon-play", els.songPlayBtn).hidden = state.songPlaying;
  $(".icon-pause", els.songPlayBtn).hidden = !state.songPlaying;
  els.songPlayBtn.setAttribute("aria-label", state.songPlaying ? "Pause our song" : "Play our song");
}

function stopSongPlayback(restoreBg = true) {
  els.songAudio.pause();
  state.songPlaying = false;
  els.songPlayBtn.hidden = false;
  if (els.songEmbedWrap && !els.songEmbedWrap.hidden) {
    els.songEmbedWrap.innerHTML = "";
    els.songEmbedWrap.hidden = true;
    els.songEmbedClose.hidden = true;
  }
  syncSongPlayUi();

  if (restoreBg && state.bgWasPlayingBeforeSong && !state.bgPlaying) {
    state.bgWasPlayingBeforeSong = false;
    els.bgAudio
      .play()
      .then(() => {
        state.bgPlaying = true;
      })
      .catch(() => {
        bindBgUnlockListeners();
      });
  }
}

function toggleOurSong() {
  if (state.songPlaying) {
    stopSongPlayback(true);
    return;
  }

  // Remember and pause background music so audio never clashes
  state.bgWasPlayingBeforeSong = state.bgPlaying;
  if (state.bgPlaying) {
    els.bgAudio.pause();
    state.bgPlaying = false;
  }

  // Option A: YouTube embed ONLY if user set youtubeId in CONFIG
  if (CONFIG.song.youtubeId && CONFIG.song.youtubeId.trim() !== "") {
    const id = encodeURIComponent(CONFIG.song.youtubeId.trim());
    els.songEmbedWrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" allow="autoplay; encrypted-media" allowfullscreen title="${CONFIG.song.title}"></iframe>`;
    els.songEmbedWrap.hidden = false;
    els.songEmbedClose.hidden = false;
    els.songPlayBtn.hidden = true;
    state.songPlaying = true;
    els.songStatusNote.textContent = "";
    syncSongPlayUi();
    return;
  }

  // Option B: Local audio file (assets/music/our-song.mp3 or uploaded preview)
  els.songAudio
    .play()
    .then(() => {
      state.songPlaying = true;
      state.songAudioMissing = false;
      els.songStatusNote.textContent = "";
      syncSongPlayUi();
    })
    .catch(() => {
      state.songPlaying = false;
      syncSongPlayUi();
      els.songStatusNote.textContent = "Add assets/music/our-song.mp3 to play this track.";
      showToast("Add assets/music/our-song.mp3 or preview via Customize.");
    });
}

/* ============================================================================
   SCREEN 8 — HOLD OR TAP GLOWING PIXEL HEART
   ============================================================================ */
function setupWishHeartInteraction() {
  let downAt = 0;
  let released = false;

  const startHold = () => {
    released = false;
    downAt = Date.now();
    state.wishCharging = true;
    els.wishHeartWrap.classList.add("is-charging");
    els.wishPrompt.textContent = "Keep holding... or let go to open them";
  };

  const endHold = () => {
    if (!state.wishCharging || released) return;
    released = true;
    state.wishCharging = false;
    els.wishHeartWrap.classList.remove("is-charging");
    const elapsed = Date.now() - downAt;
    if (elapsed >= 0) {
      els.wishPrompt.textContent = "Opening your 2027 wishes...";
      setTimeout(() => goToScreen("finale"), 220);
    }
  };

  els.wishHeartBtn.addEventListener("pointerdown", startHold);
  els.wishHeartBtn.addEventListener("pointerup", endHold);
  els.wishHeartBtn.addEventListener("pointercancel", () => {
    state.wishCharging = false;
    els.wishHeartWrap.classList.remove("is-charging");
  });
  els.wishHeartBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      goToScreen("finale");
    }
  });
}

/* ============================================================================
   LIVE BROWSER ASSET PREVIEW MODAL (CUSTOMIZE)
   ============================================================================ */
function setupCustomizer() {
  const open = () => { els.customModal.hidden = false; };
  const close = () => { els.customModal.hidden = true; };

  els.customizeFab.addEventListener("click", open);
  els.customModalClose.addEventListener("click", close);
  els.customDoneBtn.addEventListener("click", close);
  els.customModal.addEventListener("click", (e) => {
    if (e.target === els.customModal) close();
  });

  $$('input[type="file"]', els.customModal).forEach((input) => {
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const slot = input.dataset.upload;

      if (slot === "letter") {
        const reader = new FileReader();
        reader.onload = () => {
          state.letterFullText = String(reader.result || "").trim() || CONFIG.letter.body;
          if (state.letterOpened) {
            resetEnvelope();
            openEnvelope();
          }
          showToast("Letter loaded for preview!");
        };
        reader.readAsText(file);
        return;
      }

      if (state.uploadedUrls[slot]) {
        URL.revokeObjectURL(state.uploadedUrls[slot]);
      }
      const url = URL.createObjectURL(file);
      state.uploadedUrls[slot] = url;

      if (slot === "photo-1" || slot === "photo-2" || slot === "photo-3") {
        const idx = Number(slot.split("-")[1]) - 1;
        CONFIG.photos[idx].src = url;
        // Also mirror into camera fallback if user didn't upload separate camera photo
        CONFIG.cameraPhotos[idx].fallbackSrc = url;
        renderPolaroids();
        renderCameraLcd();
        showToast(`Polaroid ${idx + 1} updated!`);
      } else if (slot === "cam-1" || slot === "cam-2" || slot === "cam-3") {
        const idx = Number(slot.split("-")[1]) - 1;
        CONFIG.cameraPhotos[idx].src = url;
        renderCameraLcd();
        showToast(`Camera frame ${idx + 1} updated!`);
      } else if (slot === "cover") {
        els.songCover.style.backgroundImage = `url("${url}")`;
        els.songCover.classList.add("has-custom-art");
        showToast("Album cover updated!");
      } else if (slot === "bg-music") {
        els.bgAudio.src = url;
        els.bgAudio.load();
        state.bgPlaying = false;
        state.bgAudioMissing = false;
        startBgMusic(true);
        showToast("Background music loaded!");
      } else if (slot === "our-song") {
        els.songAudio.src = url;
        els.songAudio.load();
        els.songStatusNote.textContent = "";
        showToast("Special song loaded! Open Our Song to play.");
      }
    });
  });
}

/* ============================================================================
   EVENT BINDINGS
   ============================================================================ */
function bindEvents() {
  // Start Recap CTA
  els.btnStart.addEventListener("click", () => {
    goToScreen("hub");
    startBgMusic(true);
  });

  // Hub Surprise Options
  els.pickMemories.addEventListener("click", () => goToScreen("memories"));
  els.pickSong.addEventListener("click", () => goToScreen("song"));
  els.pickLetter.addEventListener("click", () => goToScreen("letter"));
  els.btnSeeGifts.addEventListener("click", () => goToScreen("gifts"));

  // Top Back & Footer Back Buttons
  els.topBackBtn.addEventListener("click", goBack);
  $$('[data-action="back-hub"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      goToScreen("hub", { pushHistory: false, fromSurprise: true });
    });
  });

  // Lightbox Close
  els.lightbox.addEventListener("click", closeLightbox);

  // Song Controls
  els.songPlayBtn.addEventListener("click", toggleOurSong);
  els.songEmbedClose.addEventListener("click", () => stopSongPlayback(true));
  els.songLikeBtn.addEventListener("click", () => {
    const liked = els.songLikeBtn.classList.toggle("is-liked");
    els.songLikeBtn.setAttribute("aria-pressed", String(liked));
  });
  els.songAudio.addEventListener("timeupdate", () => {
    if (!els.songAudio.duration) return;
    const pct = (els.songAudio.currentTime / els.songAudio.duration) * 100;
    els.songProgressFill.style.width = `${pct}%`;
  });
  els.songAudio.addEventListener("ended", () => {
    stopSongPlayback(true);
    els.songProgressFill.style.width = "0%";
  });

  // Envelope Open + Next to Camera Screen
  els.envelopeShell.addEventListener("click", openEnvelope);
  els.envelopeShell.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });
  els.waxSealBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openEnvelope();
  });
  els.btnLetterNext.addEventListener("click", () => goToScreen("camera"));

  // Retro Camera Viewer Controls
  els.camLcd.addEventListener("click", () => stepCamera(1));
  $$("[data-cam]").forEach((btn) => {
    btn.addEventListener("click", () => {
      stepCamera(btn.dataset.cam === "prev" ? -1 : 1);
    });
  });
  els.camWtBtn.addEventListener("click", () => {
    if (state.camIndex === 0 || state.camIndex > CONFIG.cameraPhotos.length) return;
    state.camZoomed = !state.camZoomed;
    els.lcdContent.classList.toggle("is-zoomed", state.camZoomed);
  });
  els.camMenuBtn.addEventListener("click", () => {
    state.camIndex = 0;
    state.camZoomed = false;
    renderCameraLcd();
  });

  // Gifts Heart manual skip/continue
  els.giftsHeartBtn.addEventListener("click", () => {
    clearGiftTimers();
    goToScreen("wish");
  });

  // Replay from Finale
  els.btnReplay.addEventListener("click", () => {
    state.opened = { memories: false, song: false, letter: false };
    state.history = [];
    resetEnvelope();
    state.camIndex = 0;
    state.camZoomed = false;
    goToScreen("intro", { pushHistory: false, force: true });
  });

  // Keyboard Accessibility
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!els.customModal.hidden) {
        els.customModal.hidden = true;
      } else if (!els.lightbox.hidden) {
        closeLightbox();
      }
    }
    if (state.currentScreen === "camera") {
      if (e.key === "ArrowRight") stepCamera(1);
      if (e.key === "ArrowLeft") stepCamera(-1);
    }
  });

  setupWishHeartInteraction();
  setupCustomizer();
}

/* ============================================================================
   INIT
   ============================================================================ */
function init() {
  cacheElements();
  applyPersonalization();
  renderPolaroids();
  buildPixelHeart(els.fillingHeart, false);
  buildPixelHeart(els.wishPixelHeart, true);
  buildPixelHeart(els.finalePixelHeart, true);
  renderCameraLcd();
  bindEvents();

  // Support optional URL hash deep-links (#hub, #memories, #song, #letter, #camera, #gifts, #wish, #finale)
  const initialHash = location.hash.replace("#", "").trim().toLowerCase();
  if (initialHash && SCREEN_ORDER.includes(initialHash) && initialHash !== "intro") {
    if (initialHash === "gifts" || initialHash === "wish" || initialHash === "finale") {
      state.opened = { memories: true, song: true, letter: true };
    }
    goToScreen(initialHash, { pushHistory: false, force: true, instant: true });
  } else {
    updateChromeForScreen("intro");
  }

  // Attempt looping background music automatically (with first-interaction fallback)
  bindBgUnlockListeners();
  startBgMusic(false);
}

document.addEventListener("DOMContentLoaded", init);
