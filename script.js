(() => {
  "use strict";

  const STORAGE_KEY = "hbd_ruby_twin_v3";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const DEFAULT_DATA = {
    recipient: "Kaluna",
    badge: "Surat Ulang Tahun",
    date: "24 Desember 2026",
    sender: "Apaan Bae Community",
    message: `Untuk Seseorang yang Berharga,

Selamat bertambah usia!

Hari ini adalah hari yang baik untuk merayakan keberadaanmu. Terima kasih sudah menjadi dirimu sendiri, sudah melewati banyak hal, dan tetap melangkah meskipun tidak semua hari berjalan sesuai harapan.

Di usia ke-21 ini, semoga kamu menemukan lebih banyak alasan untuk tersenyum. Semoga hal-hal yang selama ini kamu usahakan perlahan menemukan jalannya, dan segala sesuatu yang membuatmu khawatir digantikan dengan ketenangan.

Jangan terlalu keras pada dirimu sendiri. Kamu tidak harus selalu kuat, tidak harus selalu tahu arah, dan tidak perlu membandingkan perjalananmu dengan siapa pun. Setiap orang punya waktunya masing-masing, begitu juga denganmu.

Semoga hari-hari mendatang dipenuhi pertemuan baik, kesempatan baru, kebahagiaan sederhana, serta orang-orang yang tulus menyayangimu. Semoga kamu selalu punya keberanian untuk bermimpi dan kekuatan untuk mewujudkannya.

Selamat ulang tahun. Semoga hidup selalu punya banyak hal baik untuk diberikan kepadamu.

"Untuk setiap cerita yang belum selesai, semoga bab berikutnya membawa lebih banyak kebahagiaan daripada yang pernah kamu bayangkan."`,
    quote:
      "“Di antara banyak hal baik dalam hidup, semoga kamu selalu ingat bahwa dirimu berharga, disayangi, dan pantas mendapatkan kebahagiaan.”",
    secretWish:
      "Semoga setiap harapan yang kamu panjatkan perlahan menemukan jalannya — dan kita tetap saling menemukan di setiap babak baru.",
    captions: [
      "jaman jaman rp yang penuh warna",
      "jadi keluarga dari jarak yang panjang",
      "Kenangan manis yang tersimpan rapi selamanya"
    ],
    trackTitle: "twin",
    trackArtist: "JENNIE (BLACKPINK) · Album Ruby (2025)"
  };

  const OPEN_WHEN_NOTES = [
    {
      kicker: "PESAN PENGUAT",
      title: "Saat Kamu Sedang Lelah",
      body: [
        "Untuk kamu yang sedang lelah,",
        "",
        "Tidak apa-apa kalau hari ini terasa lebih berat dari biasanya. Kamu tidak harus menyelesaikan semuanya sekaligus, dan kamu juga tidak perlu memaksakan diri untuk selalu terlihat baik-baik saja.",
        "",
        "Beristirahatlah sebentar. Tarik napas dalam-dalam dan beri dirimu waktu untuk tenang. Tidak semua hal harus diselesaikan hari ini.",
        "",
        "Aku harap kamu tidak lupa bahwa sejauh ini kamu sudah berusaha dengan baik. Bahkan ketika tidak ada yang melihat, setiap langkah kecil yang kamu ambil tetap berarti.",
        "",
        "Jangan menyerah pada dirimu sendiri, ya. Besok masih ada kesempatan baru untuk mencoba lagi.",
        "",
        "Kamu boleh lelah, tetapi jangan lupa bahwa kamu juga pantas mendapatkan ketenangan."
      ].join("\n")
    },
    {
      kicker: "PENGINGAT KECIL",
      title: "Saat kamu ingin tersenyum",
      body:
        `Kalau hari ini belum ada sesuatu yang membuatmu tersenyum, izinkan pesan kecil ini menjadi salah satunya.

Tahukah kamu? Tidak harus selalu ada alasan besar untuk merasa bahagia. Terkadang, hal-hal sederhana seperti makanan kesukaan, lagu favorit, percakapan singkat, atau langit yang indah sudah cukup untuk membuat hari terasa lebih baik.

Semoga kamu segera menemukan hal-hal kecil yang membuat hatimu hangat. Semoga ada kabar baik yang datang tanpa diduga, seseorang yang membuatmu tertawa, dan kejadian sederhana yang ingin kamu kenang.

Jangan lupa tersenyum, karena kamu juga layak menikmati hari-hari yang menyenangkan.

Semoga hari ini memperlakukanmu dengan lebih lembut.`
    },
    {
      kicker: "DOA UNTUKMU",
      title: "Saat kamu ragu",
      body:
        `Untuk dirimu yang sedang kehilangan kepercayaan diri,

Aku tahu terkadang kamu bisa merasa tertinggal, merasa kurang baik, atau bertanya-tanya apakah semua usaha yang kamu lakukan akan membuahkan hasil.

Tapi, tolong jangan terlalu sering meragukan kemampuanmu sendiri. Kamu mungkin belum sampai di tempat yang kamu inginkan, tetapi bukan berarti kamu tidak sedang berkembang.

Tidak apa-apa jika perjalananmu berbeda dari orang lain. Kamu tidak perlu membuktikan apa pun kepada semua orang. Cukup terus belajar, mencoba, dan menjadi lebih baik dari dirimu yang kemarin.

Ingat, kegagalan tidak membuatmu menjadi seseorang yang tidak mampu, dan kesalahan tidak mengurangi nilai dirimu.

Percayalah sedikit lebih banyak pada dirimu sendiri. Ada banyak hal baik yang masih menunggumu di depan sana.`
    }
  ];

  /* Declare state BEFORE loadData() to prevent TDZ errors */
  let heartCount = 0;
  let lanternWishes = [];
  let typewriterToken = 0;
  let letterData = loadData();

  /* Elements */
  const envelopeStage = document.getElementById("envelope-stage");
  const envelopeBtn = document.getElementById("envelope-btn");
  const tapHint = document.getElementById("tap-hint");
  const letterStage = document.getElementById("letter-stage");
  const chapterNav = document.getElementById("chapter-nav");
  const chapterMenuToggle = document.getElementById("btn-chapter-menu");
  const chapterNavLinks = document.getElementById("chapter-nav-links");
  const btnBackTop = document.getElementById("btn-back-top");
  const scrollProgress = document.getElementById("scroll-progress");

  const previewRecipientEl = document.getElementById("envelope-recipient-preview");
  const previewDateEl = document.getElementById("envelope-date-preview");
  const bannerRecipientEl = document.getElementById("banner-recipient");
  const badgeEl = document.getElementById("letter-age-badge");
  const dateEl = document.getElementById("letter-date");
  const postmarkYearEl = document.getElementById("postmark-year");
  const salutationEl = document.getElementById("letter-salutation");
  const paragraphsEl = document.getElementById("letter-paragraphs");
  const quoteEl = document.getElementById("letter-quote");
  const senderEl = document.getElementById("letter-sender");
  const secretWishEl = document.getElementById("secret-wish-text");

  const btnTypewriter = document.getElementById("btn-typewriter");
  const btnSendHeart = document.getElementById("btn-send-heart");
  const heartCounterEl = document.getElementById("heart-counter");
  const btnConfetti = document.getElementById("btn-confetti");
  const btnCloseLetter = document.getElementById("btn-close-letter");
  const btnMusic = document.getElementById("btn-music");
  const btnCandlelight = document.getElementById("btn-candlelight");

  /* Soundtrack Elements */
  const trackArtwork = document.getElementById("track-artwork");
  const btnTogglePlayer = document.getElementById("btn-toggle-player");
  const playerBtnLabel = document.getElementById("player-btn-label");
  const trackAudio = document.getElementById("track-audio");
  trackAudio.volume = 0.5;
  const trackAudioStatus = document.getElementById("track-audio-status");
  const trackSeek = document.getElementById("track-seek");
  const trackCurrentTime = document.getElementById("track-current-time");
  const trackDuration = document.getElementById("track-duration");
  const trackVolume = document.getElementById("track-volume");
  const trackVolumeValue = document.getElementById("track-volume-value");
  const trackTitleEl = document.getElementById("track-heading");
  const trackArtistEl = document.querySelector(".track-artist");

  /* Cake Elements */
  const candles = Array.from(document.querySelectorAll(".candle"));
  const candleHalo = document.getElementById("candle-halo");
  const cakeInstruction = document.getElementById("cake-instruction");
  const wishReveal = document.getElementById("wish-reveal");
  const btnMicBlow = document.getElementById("btn-mic-blow");
  const micBtnLabel = document.getElementById("mic-btn-label");
  const btnRelight = document.getElementById("btn-relight");
  const micStatus = document.getElementById("mic-status");
  const micMeter = document.getElementById("mic-meter");
  const micMeterFill = document.getElementById("mic-meter-fill");

  /* Mini Envelope Modal */
  const noteModal = document.getElementById("note-modal");
  const noteKickerEl = document.getElementById("note-modal-kicker");
  const noteTitleEl = document.getElementById("note-modal-title");
  const noteBodyEl = document.getElementById("note-modal-body");
  const btnCloseNote = document.getElementById("btn-close-note");
  const btnNoteOk = document.getElementById("btn-note-ok");
  let noteModalReturnFocus = null;

  /* Lantern Elements */
  const lanternLayer = document.getElementById("lantern-layer");
  const lanternForm = document.getElementById("lantern-form");
  const lanternInput = document.getElementById("lantern-input");
  const lanternLog = document.getElementById("lantern-log");
  const skyWishesList = document.getElementById("sky-wishes-list");

  /* ===========================
     SAFE STORAGE & DATA
     =========================== */
  function safeReadStorage() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function safeWriteStorage(obj) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch {
      /* ignore quota / privacy mode */
    }
  }

  function loadData() {
    const stored = safeReadStorage();
    if (stored && typeof stored.heartCount === "number") {
      heartCount = stored.heartCount;
    }
    return { ...DEFAULT_DATA, captions: [...DEFAULT_DATA.captions] };
  }

  function persistState() {
    safeWriteStorage({ heartCount });
  }

  function getParagraphs() {
    const blocks = (letterData.message || DEFAULT_DATA.message)
      .split(/\n\s*\n/)
      .map((item) => item.trim())
      .filter(Boolean);
    return blocks.length ? blocks : [DEFAULT_DATA.message];
  }

  function renderLetter(useTypewriter = false) {
    const recipient = letterData.recipient.trim() || DEFAULT_DATA.recipient;
    const badge = letterData.badge.trim() || DEFAULT_DATA.badge;
    const date = letterData.date.trim() || DEFAULT_DATA.date;
    const sender = letterData.sender.trim() || DEFAULT_DATA.sender;
    const quote = letterData.quote.trim() || DEFAULT_DATA.quote;
    const secret = letterData.secretWish.trim() || DEFAULT_DATA.secretWish;

    const yearMatch = date.match(/\b(19|20)\d{2}\b/);
    postmarkYearEl.textContent = yearMatch ? yearMatch[0] : "2026";

    previewRecipientEl.textContent = recipient;
    previewDateEl.textContent = date;
    bannerRecipientEl.textContent = recipient;
    badgeEl.textContent = badge;
    dateEl.textContent = date;
    salutationEl.textContent = `${recipient}, Kak Lulu`;
    senderEl.textContent = sender;
    quoteEl.textContent = quote;
    secretWishEl.textContent = secret;
    trackTitleEl.textContent = letterData.trackTitle || DEFAULT_DATA.trackTitle;
    trackArtistEl.textContent = letterData.trackArtist || DEFAULT_DATA.trackArtist;
    updateTrackPlaybackUI(!trackAudio.paused);
    heartCounterEl.textContent = `${heartCount} tanda hangat`;

    letterData.captions.forEach((cap, idx) => {
      const el = document.getElementById(`cap-${idx}`);
      if (el) el.textContent = cap || DEFAULT_DATA.captions[idx];
    });

    document.title = "Selamat Ulang Tahun — " + recipient;

    typewriterToken += 1;
    const currentToken = typewriterToken;
    const blocks = getParagraphs();

    paragraphsEl.textContent = "";

    if (!useTypewriter || prefersReducedMotion) {
      blocks.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        paragraphsEl.appendChild(p);
      });
      return;
    }

    const cursor = document.createElement("span");
    cursor.className = "type-cursor";
    let pIndex = 0;
    let cIndex = 0;
    let activeP = document.createElement("p");
    paragraphsEl.appendChild(activeP);
    activeP.appendChild(cursor);

    function stepType() {
      if (currentToken !== typewriterToken) return;
      const text = blocks[pIndex];
      if (cIndex < text.length) {
        cursor.before(text.slice(cIndex, cIndex + 2));
        cIndex += 2;
        setTimeout(stepType, 18);
      } else if (pIndex < blocks.length - 1) {
        pIndex += 1;
        cIndex = 0;
        activeP = document.createElement("p");
        paragraphsEl.appendChild(activeP);
        activeP.appendChild(cursor);
        setTimeout(stepType, 200);
      } else {
        cursor.remove();
      }
    }

    stepType();
  }

  /* ===========================
     VELVET NIGHT MODE TOGGLE
     =========================== */
  function toggleCandlelight() {
    const active = document.body.classList.toggle("mode-candlelight");
    btnCandlelight.setAttribute("aria-pressed", String(active));
    btnCandlelight.setAttribute(
      "aria-label",
      active ? "Kembali ke mode ruby blush" : "Aktifkan mode malam velvet"
    );
    playSparkleChime(active ? 440 : 587.33);
  }
  btnCandlelight.addEventListener("click", toggleCandlelight);

  /* ===========================
     LOCAL TRACK PLAYBACK
     =========================== */
  function updateTrackPlaybackUI(playing) {
    const trackTitle = letterData.trackTitle || DEFAULT_DATA.trackTitle;
    const action = playing ? "Jeda" : "Putar";
    btnMusic.setAttribute("aria-pressed", String(playing));
    btnMusic.setAttribute("aria-label", `${action} ${trackTitle}`);
    btnMusic.title = `${action} ${trackTitle}`;
    btnTogglePlayer.setAttribute("aria-pressed", String(playing));
    btnTogglePlayer.classList.toggle("is-playing", playing);
    playerBtnLabel.textContent = `${action} Lagu`;
    trackArtwork.classList.toggle("is-playing", playing);
  }

  function formatTrackTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainingSeconds}`;
  }

  function updateTrackProgress() {
    const duration = trackAudio.duration;
    const hasDuration = Number.isFinite(duration) && duration > 0;
    const canSeek = hasDuration && trackAudio.seekable.length > 0;
    trackSeek.disabled = !canSeek;
    trackSeek.max = hasDuration ? String(duration) : "0";
    trackSeek.value = hasDuration ? String(Math.min(trackAudio.currentTime, duration)) : "0";
    trackCurrentTime.textContent = formatTrackTime(trackAudio.currentTime);
    trackDuration.textContent = formatTrackTime(duration);
  }

  function updateTrackVolume() {
    trackVolume.value = String(trackAudio.volume);
    trackVolumeValue.textContent = `${Math.round(trackAudio.volume * 100)}%`;
  }

  function startTrackAudio() {
    if (!trackAudio.paused) return;
    trackAudioStatus.textContent = "Memuat lagu...";
    const playRequest = trackAudio.play();
    if (playRequest && typeof playRequest.catch === "function") {
      playRequest.catch((error) => {
        updateTrackPlaybackUI(false);
        trackAudioStatus.textContent = error.name === "NotAllowedError"
          ? "Pemutaran otomatis diblokir browser. Tekan tombol Putar untuk memulai lagu."
          : "File MP3 tidak dapat diputar. Pastikan file berada di folder yang sama dengan index.html.";
      });
    }
  }

  function toggleTrackAudio() {
    if (!trackAudio.paused) {
      trackAudio.pause();
      return;
    }
    startTrackAudio();
  }

  trackSeek.addEventListener("input", () => {
    if (!Number.isFinite(trackAudio.duration) || trackAudio.seekable.length === 0) return;
    trackAudio.currentTime = Number(trackSeek.value);
    trackCurrentTime.textContent = formatTrackTime(trackAudio.currentTime);
  });
  trackVolume.addEventListener("input", () => {
    trackAudio.volume = Number(trackVolume.value);
  });
  trackAudio.addEventListener("loadedmetadata", updateTrackProgress);
  trackAudio.addEventListener("durationchange", updateTrackProgress);
  trackAudio.addEventListener("timeupdate", updateTrackProgress);
  trackAudio.addEventListener("volumechange", updateTrackVolume);
  trackAudio.addEventListener("playing", () => {
    updateTrackPlaybackUI(true);
    trackAudioStatus.textContent = `Memutar ${letterData.trackTitle || DEFAULT_DATA.trackTitle} dari file lokal.`;
  });
  trackAudio.addEventListener("pause", () => {
    updateTrackPlaybackUI(false);
    if (!trackAudio.ended) trackAudioStatus.textContent = "Lagu dijeda.";
  });
  trackAudio.addEventListener("ended", () => {
    updateTrackPlaybackUI(false);
    trackAudioStatus.textContent = "Lagu selesai.";
  });
  trackAudio.addEventListener("error", () => {
    updateTrackPlaybackUI(false);
    trackAudioStatus.textContent =
      "File MP3 tidak ditemukan atau tidak dapat dibaca. Pastikan file berada di folder yang sama dengan index.html.";
  });
  updateTrackProgress();
  updateTrackVolume();

  btnTogglePlayer.addEventListener("click", toggleTrackAudio);
  btnMusic.addEventListener("click", toggleTrackAudio);

  /* ===========================
     ENVELOPE OPEN / CLOSE
     =========================== */
  let isOpening = false;
  let revealObserver = null;

  function scrollToTop() {
    if (window.lenis) {
      window.lenis.scrollTo(0);
      return;
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  function setupScrollReveal() {
    const blocks = Array.from(document.querySelectorAll(".reveal-block"));
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      blocks.forEach((b) => b.classList.add("is-visible"));
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    blocks.forEach((b) => revealObserver.observe(b));
  }

  function setChapterMenuOpen(isOpen) {
    chapterMenuToggle.setAttribute("aria-expanded", String(isOpen));
    chapterNav.classList.toggle("is-menu-open", isOpen);
  }

  chapterMenuToggle.addEventListener("click", () => {
    setChapterMenuOpen(chapterMenuToggle.getAttribute("aria-expanded") !== "true");
  });
  chapterNavLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) setChapterMenuOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (!chapterNav.contains(event.target)) setChapterMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && chapterMenuToggle.getAttribute("aria-expanded") === "true") {
      setChapterMenuOpen(false);
      chapterMenuToggle.focus();
    }
  });

  function openEnvelope() {
    if (isOpening) return;
    isOpening = true;
    startTrackAudio();
    envelopeBtn.classList.add("is-opening");
    tapHint.style.opacity = "0";
    playSparkleChime(523.25);

    setTimeout(() => {
      envelopeStage.classList.add("is-fading-out");
    }, 680);

    setTimeout(() => {
      envelopeStage.hidden = true;
      envelopeStage.classList.remove("is-fading-out");
      letterStage.hidden = false;
      chapterNav.hidden = false;
      btnMusic.hidden = false;
      scrollToTop();
      requestAnimationFrame(updateScrollProgress);
      setupScrollReveal();
      launchConfetti(120);
      isOpening = false;
    }, 1050);
  }

  function closeEnvelope() {
    trackAudio.pause();
    letterStage.hidden = true;
    chapterNav.hidden = true;
    setChapterMenuOpen(false);
    btnMusic.hidden = true;
    envelopeBtn.classList.remove("is-opening");
    tapHint.style.opacity = "1";
    envelopeStage.hidden = false;
    scrollToTop();
  }

  envelopeBtn.addEventListener("click", openEnvelope);
  tapHint.addEventListener("click", openEnvelope);
  btnCloseLetter.addEventListener("click", closeEnvelope);
  btnConfetti.addEventListener("click", () => {
    launchConfetti(140);
    playSparkleChime(587.33);
  });
  btnTypewriter.addEventListener("click", () => renderLetter(true));

  /* ===========================
     HEART STAMP INTERACTION
     =========================== */
  btnSendHeart.addEventListener("click", (event) => {
    heartCount += 1;
    heartCounterEl.textContent = `${heartCount} tanda hangat`;
    persistState();
    playSparkleChime(659.25);

    btnSendHeart.classList.add("is-pop");
    setTimeout(() => btnSendHeart.classList.remove("is-pop"), 160);

    if (!prefersReducedMotion) {
      const rect = event.currentTarget.getBoundingClientRect();
      for (let i = 0; i < 6; i++) {
        const heart = document.createElement("span");
        heart.className = "floating-heart";
        heart.textContent = i % 2 === 0 ? "❤" : "✦";
        heart.style.left = `${rect.left + rect.width / 2 + (Math.random() - 0.5) * 40}px`;
        heart.style.top = `${rect.top}px`;
        heart.style.fontSize = `${14 + Math.random() * 12}px`;
        heart.style.setProperty("--hx", `${(Math.random() - 0.5) * 80}px`);
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1150);
      }
    }
  });

  /* ===========================
     OPEN-WHEN MINI ENVELOPES
     =========================== */
  function openNoteModal(index) {
    const note = OPEN_WHEN_NOTES[index];
    if (!note) return;
    noteKickerEl.textContent = note.kicker;
    noteTitleEl.textContent = note.title;
    noteBodyEl.textContent = note.body;
    noteModalReturnFocus = document.activeElement;
    noteModal.hidden = false;
    btnCloseNote.focus();
    playSparkleChime(523.25);
  }

  function closeNoteModal() {
    noteModal.hidden = true;
    if (noteModalReturnFocus instanceof HTMLElement) {
      noteModalReturnFocus.focus();
      noteModalReturnFocus = null;
    }
  }

  document.querySelectorAll(".mini-env-card").forEach((card) => {
    card.addEventListener("click", () => {
      openNoteModal(Number(card.dataset.note));
    });
  });

  btnCloseNote.addEventListener("click", closeNoteModal);
  btnNoteOk.addEventListener("click", closeNoteModal);
  btnBackTop.addEventListener("click", scrollToTop);
  noteModal.addEventListener("click", (event) => {
    if (event.target === noteModal) closeNoteModal();
  });

  /* ===========================
     CAKE CANDLES & CALIBRATED MIC BLOW
     =========================== */
  let micStream = null;
  let micSource = null;
  let micRaf = null;
  let isStartingMic = false;

  function setCandlesBlowing(active) {
    candles.forEach((candle) => {
      if (candle.classList.contains("is-out")) {
        candle.classList.remove("is-blowing");
      } else {
        candle.classList.toggle("is-blowing", active);
      }
    });
  }

  function stopMicBlow() {
    if (micRaf) {
      cancelAnimationFrame(micRaf);
      micRaf = null;
    }
    if (micSource) {
      try {
        micSource.disconnect();
      } catch {
        /* ignore */
      }
      micSource = null;
    }
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    setCandlesBlowing(false);
    micMeter.hidden = true;
    micMeterFill.style.width = "0%";
    micBtnLabel.textContent = "Aktifkan Mikrofon";
  }

  function blowAllSequentially() {
    let delay = 0;
    const lit = candles.filter((c) => !c.classList.contains("is-out"));
    lit.forEach((candle, idx) => {
      setTimeout(() => {
        candle.classList.add("is-out");
        playSoftPuff();
        if (idx === lit.length - 1) updateCakeState();
      }, delay);
      delay += 170;
    });
  }

  function updateCakeState() {
    const blownCount = candles.filter((c) => c.classList.contains("is-out")).length;
    const allOut = blownCount === candles.length;

    if (allOut) {
      stopMicBlow();
      candleHalo.classList.add("is-dim");
      cakeInstruction.textContent = "Semua lilin telah padam. Semoga doa baikmu terkabul!";
      wishReveal.hidden = false;
      btnMicBlow.hidden = true;
      btnRelight.hidden = false;
      micStatus.textContent = "";
      launchConfetti(160);
      spawnLantern("Semoga kita selalu saling menemukan");
    } else if (blownCount > 0) {
      candleHalo.classList.remove("is-dim");
      cakeInstruction.textContent = `Tinggal ${candles.length - blownCount} lilin lagi — teruskan tiupnya.`;
      wishReveal.hidden = true;
      btnMicBlow.hidden = false;
      btnRelight.hidden = true;
    } else {
      candleHalo.classList.remove("is-dim");
      cakeInstruction.textContent = "Aktifkan mikrofon, lalu tiup ke arahnya hingga semua lilin padam.";
      wishReveal.hidden = true;
      btnMicBlow.hidden = false;
      btnRelight.hidden = true;
    }
  }

  btnRelight.addEventListener("click", () => {
    candles.forEach((candle) => {
      candle.classList.remove("is-out");
    });
    updateCakeState();
    playSparkleChime(523.25);
  });

  btnMicBlow.addEventListener("click", async () => {
    if (isStartingMic) return;
    if (micStream) {
      stopMicBlow();
      micStatus.textContent = "Deteksi mikrofon dimatikan.";
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      micStatus.textContent = "Mikrofon tidak tersedia. Buka halaman lewat HTTPS atau localhost dan izinkan akses mikrofon.";
      return;
    }

    isStartingMic = true;
    try {
      const ctxAudio = ensureAudioContext();
      if (!ctxAudio) throw new Error("Web Audio tidak didukung browser ini.");
      micStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        }
      });
      if (ctxAudio.state !== "running") await ctxAudio.resume();

      micSource = ctxAudio.createMediaStreamSource(micStream);
      const analyser = ctxAudio.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.25;
      micSource.connect(analyser);

      const freqData = new Uint8Array(analyser.frequencyBinCount);
      const timeData = new Uint8Array(analyser.fftSize);
      const binWidth = ctxAudio.sampleRate / analyser.fftSize;
      const lowStart = Math.max(1, Math.floor(80 / binWidth));
      const lowEnd = Math.min(freqData.length - 1, Math.ceil(1200 / binWidth));

      const startTime = performance.now();
      let lastTime = startTime;
      const warmupMs = 180;
      const calibrateEndMs = 1200;
      const baselineSamples = [];
      let calibrated = false;
      let baseline = 0;
      let blowThreshold = 24;
      let smoothedEnergy = 0;
      let blowHoldMs = 0;
      const requiredHoldMs = 280;

      micBtnLabel.textContent = "Hentikan Mikrofon";
      micMeter.hidden = false;
      micMeterFill.style.width = "0%";
      micStatus.textContent = "Kalibrasi suara sekitar—diam sebentar, lalu tiup pelan dari dekat mikrofon.";

      const checkVolume = (now) => {
        if (!micStream) return;
        const dt = Math.min(60, Math.max(0, now - lastTime));
        lastTime = now;
        const elapsed = now - startTime;

        analyser.getByteFrequencyData(freqData);
        analyser.getByteTimeDomainData(timeData);

        let lowSum = 0;
        let lowCount = 0;
        for (let i = lowStart; i <= lowEnd; i++) {
          lowSum += freqData[i];
          lowCount += 1;
        }
        const lowAvg = lowCount ? lowSum / lowCount : 0;

        let sqSum = 0;
        for (let i = 0; i < timeData.length; i++) {
          const norm = (timeData[i] - 128) / 128;
          sqSum += norm * norm;
        }
        const rmsScaled = Math.sqrt(sqSum / timeData.length) * 255;

        const rawEnergy = lowAvg * 0.4 + rmsScaled * 0.6;
        smoothedEnergy = smoothedEnergy * 0.4 + rawEnergy * 0.6;

        if (elapsed < warmupMs) {
          micRaf = requestAnimationFrame(checkVolume);
          return;
        }

        if (elapsed < calibrateEndMs) {
          baselineSamples.push(rawEnergy);
          micMeterFill.style.width = `${Math.min(100, (elapsed / calibrateEndMs) * 35)}%`;
          micRaf = requestAnimationFrame(checkVolume);
          return;
        }

        if (!calibrated) {
          calibrated = true;
          const sortedSamples = baselineSamples.slice().sort((a, b) => a - b);
          baseline = sortedSamples.length
            ? sortedSamples[Math.floor(sortedSamples.length / 2)]
            : 0;
          blowThreshold = baseline + Math.max(8, baseline * 0.35, 14 - baseline);
          micStatus.textContent = "Siap! Tiup pelan dari dekat mikrofon hingga lilin padam.";
        }

        const ratio = Math.min(
          1,
          Math.max(0, (smoothedEnergy - baseline) / (blowThreshold - baseline))
        );
        micMeterFill.style.width = `${Math.round(ratio * 100)}%`;

        const isNearBlow =
          smoothedEnergy >= baseline + (blowThreshold - baseline) * 0.55;
        setCandlesBlowing(isNearBlow);

        if (smoothedEnergy >= blowThreshold) {
          blowHoldMs += dt;
          micStatus.textContent = "Bagus, terus tiup sebentar lagi...";
          if (blowHoldMs >= requiredHoldMs) {
            setCandlesBlowing(false);
            blowAllSequentially();
            return;
          }
        } else {
          blowHoldMs = Math.max(0, blowHoldMs - dt * 1.4);
          if (!isNearBlow) {
            micStatus.textContent = "Siap! Tiup pelan dari dekat mikrofon hingga lilin padam.";
          } else {
            micStatus.textContent = "Suara terdeteksi—tiup pelan sedikit lebih dekat ke mikrofon.";
          }
        }

        micRaf = requestAnimationFrame(checkVolume);
      };

      micRaf = requestAnimationFrame(checkVolume);
    } catch (error) {
      stopMicBlow();
      if (error.name === "NotAllowedError" || error.name === "SecurityError") {
        micStatus.textContent = "Izin mikrofon ditolak. Aktifkan izin mikrofon untuk situs ini, lalu coba lagi.";
      } else if (error.name === "NotFoundError") {
        micStatus.textContent = "Mikrofon tidak ditemukan. Sambungkan atau pilih perangkat mikrofon.";
      } else if (error.name === "NotReadableError") {
        micStatus.textContent = "Mikrofon sedang digunakan aplikasi lain. Tutup aplikasi tersebut lalu coba lagi.";
      } else {
        micStatus.textContent = `Mikrofon gagal diaktifkan: ${error.message || "periksa perangkat dan izin mikrofon."}`;
      }
    } finally {
      isStartingMic = false;
    }
  });

  /* ===========================
     SKY LANTERN WISH LAUNCHER
     =========================== */
  function spawnLantern(text) {
    if (prefersReducedMotion) return;
    const lantern = document.createElement("div");
    lantern.className = "floating-lantern";
    lantern.style.left = `${14 + Math.random() * 72}%`;
    lantern.style.setProperty("--sway", `${(Math.random() - 0.5) * 110}px`);
    lantern.style.setProperty("--duration", `${9 + Math.random() * 5}s`);

    const body = document.createElement("div");
    body.className = "l-body";
    lantern.appendChild(body);

    if (text) {
      const label = document.createElement("span");
      label.className = "l-wish";
      label.textContent = text;
      lantern.appendChild(label);
    }

    lanternLayer.appendChild(lantern);
    setTimeout(() => lantern.remove(), 14500);
  }

  lanternForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const wish = lanternInput.value.trim() || "Semoga kita selalu saling menemukan di setiap musim";
    lanternWishes.unshift(wish);
    lanternInput.value = "";

    spawnLantern(wish);
    setTimeout(() => spawnLantern(""), 450);
    playSparkleChime(587.33);

    lanternLog.textContent = `${lanternWishes.length} lampion harapan sudah terbang ke langit ruby!`;
    skyWishesList.textContent = "";
    lanternWishes.slice(0, 6).forEach((item) => {
      const chip = document.createElement("span");
      chip.className = "sky-wish-chip";
      chip.textContent = item;
      skyWishesList.appendChild(chip);
    });
  });

  /* ===========================
     AMBIENT BOKEH CANVAS (RUBY & CHAMPAGNE)
     =========================== */
  const ambientCanvas = document.getElementById("ambient-canvas");
  const ambCtx = ambientCanvas.getContext("2d");
  let bokehParticles = [];

  function resizeAmbient() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ambientCanvas.width = window.innerWidth * dpr;
    ambientCanvas.height = window.innerHeight * dpr;
    ambCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initBokeh() {
    resizeAmbient();
    const count = Math.min(28, Math.max(14, Math.floor(window.innerWidth / 55)));
    bokehParticles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 3 + Math.random() * 14,
      vy: 0.14 + Math.random() * 0.3,
      vx: (Math.random() - 0.5) * 0.22,
      alpha: 0.12 + Math.random() * 0.22,
      color: Math.random() > 0.45 ? "#d6455d" : "#f3d5b5"
    }));
  }

  function drawAmbient() {
    ambCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    bokehParticles.forEach((p) => {
      p.y -= p.vy;
      p.x += p.vx;
      if (p.y + p.r < 0) {
        p.y = window.innerHeight + p.r;
        p.x = Math.random() * window.innerWidth;
      }
      if (p.x < -p.r) p.x = window.innerWidth + p.r;
      if (p.x > window.innerWidth + p.r) p.x = -p.r;

      ambCtx.save();
      ambCtx.globalAlpha = document.body.classList.contains("mode-candlelight")
        ? p.alpha * 1.35
        : p.alpha;
      ambCtx.fillStyle = p.color;
      ambCtx.beginPath();
      ambCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ambCtx.fill();
      ambCtx.restore();
    });
    if (!prefersReducedMotion) requestAnimationFrame(drawAmbient);
  }

  window.addEventListener("resize", () => {
    resizeAmbient();
    resizeConfettiCanvas();
    updateScrollProgress();
  });
  let scrollProgressRaf = null;
  function updateScrollProgress() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    chapterNav.classList.toggle("is-scrolled", window.scrollY > 24);
    btnBackTop.hidden = letterStage.hidden || window.scrollY < 480;
  }
  window.addEventListener("scroll", () => {
    if (scrollProgressRaf !== null) return;
    scrollProgressRaf = requestAnimationFrame(() => {
      updateScrollProgress();
      scrollProgressRaf = null;
    });
  }, { passive: true });
  initBokeh();
  updateScrollProgress();
  if (!prefersReducedMotion) requestAnimationFrame(drawAmbient);

  /* ===========================
     RUBY PETALS / CONFETTI ENGINE
     =========================== */
  const confettiCanvas = document.getElementById("confetti-canvas");
  const ctx = confettiCanvas.getContext("2d");
  const CONFETTI_COLORS = [
    "#991b2a",
    "#b91c34",
    "#d6455d",
    "#f3b5bd",
    "#f3d5b5",
    "#fff8f6",
    "#540c18"
  ];
  let particles = [];
  let confettiRaf = null;

  function resizeConfettiCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = window.innerWidth * dpr;
    confettiCanvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeConfettiCanvas();

  function launchConfetti(count = 100) {
    if (prefersReducedMotion) return;
    const originX = window.innerWidth / 2;
    const originY = window.innerHeight * 0.28;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3.5 + Math.random() * 8.5;
      particles.push({
        x: originX + (Math.random() - 0.5) * 160,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5,
        size: 6 + Math.random() * 6,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        shape: Math.random() > 0.35 ? "petal" : "circle",
        alpha: 1,
        decay: 0.005 + Math.random() * 0.006
      });
    }

    if (!confettiRaf) confettiRaf = requestAnimationFrame(stepConfetti);
  }

  function stepConfetti() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter((p) => p.alpha > 0.02 && p.y < window.innerHeight + 30);

    particles.forEach((p) => {
      p.vy += 0.19;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      p.alpha -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(p.alpha, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      if (p.shape === "petal") {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.62, p.size * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    if (particles.length > 0) {
      confettiRaf = requestAnimationFrame(stepConfetti);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      confettiRaf = null;
    }
  }

  /* ===========================
     SOUND EFFECTS
     =========================== */
  let audioCtx = null;

  function ensureAudioContext() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playSparkleChime(freq = 587.33) {
    const context = audioCtx;
    if (!context || context.state !== "running") return;
    const now = context.currentTime;
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
    osc.connect(gain);
    gain.connect(context.destination);
    osc.start(now);
    osc.stop(now + 0.55);
  }

  function playSoftPuff() {
    const context = ensureAudioContext();
    if (!context) return;
    const now = context.currentTime;
    const bufferSize = context.sampleRate * 0.14;
    const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const source = context.createBufferSource();
    source.buffer = buffer;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(750, now);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);
    source.start(now);
  }

  document.addEventListener("keydown", (event) => {
    if (noteModal.hidden) return;
    if (event.key === "Escape") {
      closeNoteModal();
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = Array.from(
      noteModal.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((element) => !element.hidden);
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* Render the source-defined content without browser-side overrides. */
  renderLetter(false);
})();
