/* ============================================
   UNTUK KAMU 🌸 — Main JavaScript (FIXED)
   ============================================ */

/* ============================================
   CONFIG — UBAH DI SINI
   ============================================ */
const CONFIG = {
  nama: 'may MBG',           // ← Ganti nama dia di sini

  musik: {
    file:   'music/musik 2.mp3',  // ← Path file musik
    judul:  'Drop dead',          // ← Judul lagu
    artis:  'Olivia Rodrigo',     // ← Nama artis
    label:  'TWS • 2026',         // ← Label / tahun
    cover:  'images/reset.jpg',   // ← Cover lagu
  },

  // Foto-foto kenangan — tambah atau kurangi sesukanya
  fotos: [
    { file: 'images/1.jpeg',  caption: 'Hari itu langit seindah senyummu.' },
    { file: 'images/2.jpeg',  caption: 'Aku selalu ingin mengingatmu seperti ini.' },
    { file: 'images/3.jpeg',  caption: 'Waktu terasa lambat saat bersamamu.' },
    { file: 'images/4.jpeg',  caption: 'Di foto ini, aku menyimpan seribu rasa.' },
    { file: 'images/5.jpeg',  caption: 'Setiap detail darimu tak pernah kulupa.' },
    { file: 'images/6.jpeg',  caption: 'Kehadiran kecilmu mengisi ruang yang besar.' },
    { file: 'images/7.jpeg',  caption: 'Tawamu adalah suara favoritku di dunia.' },
    { file: 'images/8.jpeg',  caption: 'Bersyukur selalu bisa melihat sisi terbaikmu.' },
    { file: 'images/9.jpeg',  caption: 'Inilah momen yang ingin kuputar berulang.' },
    { file: 'images/10.jpeg', caption: 'Dan di sini, waktu terasa sempurna.' },
  ],

  // Foto untuk puzzle — ganti sesuai foto yang kamu mau
  puzzleFoto: 'images/12.jpeg',

  // Target countdown — ganti tanggal hari spesial
  countdown: new Date('2026-01-01T00:00:00'),
};

/* ============================================
   LOADING SCREEN
   ============================================ */
(function initLoading() {
  let pct = 0;
  const pctEl  = document.getElementById('loadPercent');
  const barEl  = document.getElementById('loadBar');

  const interval = setInterval(() => {
    pct += Math.random() * 3.5 + 0.5;
    if (pct >= 100) {
      pct = 100;
      clearInterval(interval);
    }
    if (pctEl) pctEl.textContent = Math.floor(pct) + '%';
    if (barEl) barEl.style.width = pct + '%';
  }, 40);

  window.addEventListener('load', () => {
    setTimeout(() => {
      const loading = document.getElementById('loading');
      loading.classList.add('out');
      setTimeout(() => {
        loading.style.display = 'none';
        document.getElementById('content').classList.remove('hidden');
        initAOS();
        startTypewriter();
        renderPhotos();
        initMusic();
        startHeartGame();
        updateCountdown();
        setInterval(updateCountdown, 1000);
        startFloatingHearts();
        initPuzzleGame();
      }, 800);
    }, 1800);
  });
})();

/* ============================================
   AOS — Animate On Scroll
   ============================================ */
function initAOS() {
  const els = document.querySelectorAll('[data-aos]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity    = '1';
        e.target.style.transform  = 'none';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: .15 });

  els.forEach(el => {
    el.style.opacity    = '0';
    el.style.transition = 'opacity .8s ease, transform .8s ease';
    const anim = el.dataset.aos;
    if (anim === 'fade-up')    el.style.transform = 'translateY(40px)';
    if (anim === 'fade-left')  el.style.transform = 'translateX(40px)';
    if (anim === 'fade-right') el.style.transform = 'translateX(-40px)';
    if (anim === 'zoom-in')    el.style.transform = 'scale(.92)';
    obs.observe(el);
  });
}

/* ============================================
   TYPEWRITER — Nama di Hero
   ============================================ */
function startTypewriter() {
  const el   = document.getElementById('typedName');
  const name = CONFIG.nama;
  let i = 0;

  function type() {
    if (i <= name.length) {
      el.textContent = name.slice(0, i);
      i++;
      setTimeout(type, 80 + Math.random() * 50);
    }
  }
  type();
}

/* ============================================
   RENDER FOTO — Auto dari CONFIG.fotos
   ============================================ */
function renderPhotos() {
  const grid = document.getElementById('photosGrid');
  if (!grid) return;
  grid.innerHTML = '';

  CONFIG.fotos.forEach((foto, idx) => {
    const num = String(idx + 1).padStart(2, '0');

    const card = document.createElement('div');
    card.className = 'photo-card';
    card.setAttribute('onmousemove', 'tilt(event,this)');
    card.setAttribute('onmouseleave', 'resetTilt(this)');

    card.innerHTML = `
      <div class="photo-card-inner">
        <div class="photo-card-img"></div>
        <div class="photo-card-caption">
          <p class="photo-card-num">Momen ${num}</p>
          <p class="photo-card-text">"${foto.caption}"</p>
        </div>
      </div>
      <div class="photo-card-glow"></div>
    `;
    grid.appendChild(card);

    const imgWrap = card.querySelector('.photo-card-img');
    const img = document.createElement('img');
    img.alt = `Momen ${num}`;

    img.onerror = () => {
      console.error('[FOTO GAGAL DIMUAT]', foto.file);
      imgWrap.innerHTML = '<div class="photo-card-img-placeholder">📷</div>';
    };
    img.onload = () => {
      console.log('[FOTO OK]', foto.file);
    };

    img.src = foto.file;
    imgWrap.appendChild(img);
  });
}

/* ============================================
   MUSIK PLAYER — iOS Style
   ============================================ */
function initMusic() {
  const m = CONFIG.musik;

  const titleEl  = document.getElementById('musicTitle');
  const artistEl = document.getElementById('musicArtist');
  const labelEl  = document.getElementById('musicLabel');
  const coverImg = document.getElementById('musicCover');
  const audioEl  = document.getElementById('music');

  if (titleEl)  titleEl.textContent  = m.judul;
  if (artistEl) artistEl.textContent = m.artis;
  if (labelEl)  labelEl.textContent  = m.label;
  if (coverImg) {
    coverImg.src = m.cover;
    coverImg.onerror = () => {
      console.error('[COVER MUSIK GAGAL DIMUAT]', m.cover);
      coverImg.parentElement.innerHTML = '<div class="music-artwork-placeholder">🎵</div>';
    };
  }
  if (audioEl) {
    audioEl.src = m.file;
    audioEl.onerror = () => {
      console.error('[FILE MUSIK GAGAL DIMUAT]', m.file);
    };
  }
}

let playing = false;
function toggleMusic() {
  const m   = document.getElementById('music');
  const btn = document.getElementById('playBtn');
  if (!m) return;
  if (m.paused) { m.play(); btn.textContent = '⏸'; playing = true; }
  else          { m.pause(); btn.textContent = '▶'; playing = false; }
}
function resetMusic() {
  document.getElementById('playBtn').textContent = '▶';
  document.getElementById('progressFill').style.width = '0%';
  playing = false;
}
function updateProgress() {
  const m = document.getElementById('music');
  if (!m || !m.duration) return;
  const pct = m.currentTime / m.duration * 100;
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('currentTime').textContent  = fmt(m.currentTime);
}
function updateTotal() {
  const m = document.getElementById('music');
  if (!m) return;
  document.getElementById('totalTime').textContent = fmt(m.duration);
}
function seekMusic(e) {
  const m   = document.getElementById('music');
  const bar = e.currentTarget;
  const pct = e.offsetX / bar.offsetWidth;
  if (m && m.duration) m.currentTime = pct * m.duration;
}
function fmt(s) {
  if (isNaN(s)) return '0:00';
  const min = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, '0');
  return min + ':' + sec;
}

/* ============================================
   FLOATING HEARTS — Background Dekorasi
   ============================================ */
function startFloatingHearts() {
  setInterval(() => {
    const h     = document.createElement('div');
    h.className = 'floatheart';
    h.innerHTML = ['❤️','🌸','💕','✨','💗'][Math.floor(Math.random() * 5)];
    h.style.left              = Math.random() * 100 + 'vw';
    h.style.fontSize          = (14 + Math.random() * 12) + 'px';
    h.style.animationDuration = (5  + Math.random() * 4)  + 's';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 9000);
  }, 600);
}

/* ============================================
   3D TILT EFFECT — Kartu Foto
   ============================================ */
function tilt(e, card) {
  const rect = card.getBoundingClientRect();
  const x    = e.clientX - rect.left;
  const y    = e.clientY - rect.top;
  const cx   = rect.width  / 2;
  const cy   = rect.height / 2;
  const rotX = ((y - cy) / cy) * -10;
  const rotY = ((x - cx) / cx) *  10;
  card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(10px)`;
}
function resetTilt(card) {
  card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0)';
}

/* ============================================
   COUNTDOWN
   ============================================ */
function updateCountdown() {
  const now  = new Date();
  const diff = CONFIG.countdown - now;

  if (diff <= 0) {
    ['cd-days','cd-hours','cd-mins','cd-secs'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '0';
    });
    return;
  }

  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  set('cd-days',  Math.floor(diff / 86400000));
  set('cd-hours', Math.floor((diff % 86400000) / 3600000));
  set('cd-mins',  Math.floor((diff % 3600000)  / 60000));
  set('cd-secs',  Math.floor((diff % 60000)    / 1000));
}

/* ============================================
   HEART GAME — Mini Game
   ============================================ */
let score = 0;
function startHeartGame() {
  const game = document.getElementById('heartGame');
  if (!game) return;
  spawnHeart(); spawnHeart(); spawnHeart();
}

function spawnHeart() {
  const game = document.getElementById('heartGame');
  if (!game) return;

  const h       = document.createElement('div');
  h.className   = 'game-heart';
  h.innerHTML   = '❤️';
  h.style.left  = Math.random() * 85 + '%';
  h.style.top   = Math.random() * 80 + '%';
  h.style.fontSize = (24 + Math.random() * 20) + 'px';

  let s = 1;
  const pulse = setInterval(() => {
    s = s === 1 ? 1.2 : 1;
    h.style.transform = `scale(${s})`;
  }, 600);

  h.onclick = () => {
    clearInterval(pulse);
    score++;
    const scoreEl = document.getElementById('score');
    if (scoreEl) scoreEl.textContent = score;

    const left = h.style.left;
    const top  = h.style.top;
    h.remove();
    spawnHeart();

    for (let i = 0; i < 4; i++) {
      const p = document.createElement('div');
      p.style.cssText = `position:absolute;font-size:14px;pointer-events:none;left:${left};top:${top};animation:floatup 1s ease forwards`;
      p.textContent   = '❤';
      game.appendChild(p);
      setTimeout(() => p.remove(), 1000);
    }
  };
  game.appendChild(h);
}

/* ============================================
   FINAL QUESTION — Tombol Kabur
   ============================================ */
let noClicks = 0;
function runAway() {
  const btn       = document.getElementById('btnNo');
  const container = document.getElementById('finalBtns');
  if (!btn || !container) return;

  const rect = container.getBoundingClientRect();
  const maxX = rect.width - btn.offsetWidth;

  btn.style.position = 'absolute';
  btn.style.left     = Math.random() * maxX + 'px';
  btn.style.top      = (Math.random() * 40) + 'px';

  noClicks++;
  if (noClicks >= 3) {
    const msgs = ['Beneran tidak mau? 🥺', 'Kasian banget deh...', 'Satu kali lagi ya? 🙏', 'Yakin nih??'];
    btn.textContent = msgs[Math.min(noClicks - 3, msgs.length - 1)] + ' 🙈';
  }
}

function sayYes() {
  const btns = document.getElementById('finalBtns');
  const resp = document.getElementById('finalResponse');
  if (btns) btns.style.display = 'none';
  if (resp) resp.classList.add('show');

  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const h       = document.createElement('div');
      h.className   = 'floatheart';
      h.innerHTML   = '❤️';
      h.style.left  = Math.random() * 100 + 'vw';
      h.style.fontSize = '24px';
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 7000);
    }, i * 100);
  }
}

/* ============================================
   PUZZLE GAME — Susun Fotonya 🧩
   ============================================ */
(function initPuzzle() {
  const GRID = 4;
  const SIZE = 72; // cell px (must match CSS)

  let pieces   = [];
  let cells    = [];
  let selected = null;
  let moves    = 0;
  let srcCanvas = null;

  // Muat foto dari CONFIG.puzzleFoto, lalu panggil callback(canvas)
  function buildSourceImage(w, callback) {
    const c   = document.createElement('canvas');
    c.width   = w;
    c.height  = w;
    const ctx = c.getContext('2d');

    const img = new Image();

    img.onload = () => {
      // Center-crop supaya foto tidak gepeng
      const ratio = img.width / img.height;
      let sx = 0, sy = 0, sw = img.width, sh = img.height;
      if (ratio > 1) { sw = img.height; sx = (img.width - sw) / 2; }
      else           { sh = img.width;  sy = (img.height - sh) / 2; }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, w);
      srcCanvas = c;
      callback(c);
    };

    img.onerror = () => {
      // Fallback: gradien merah kalau foto gagal dimuat
      console.error('[PUZZLE FOTO GAGAL DIMUAT]', CONFIG.puzzleFoto);
      const hg = ctx.createLinearGradient(0, 0, w, w);
      hg.addColorStop(0, '#ff758c');
      hg.addColorStop(1, '#c9184a');
      ctx.fillStyle = hg;
      ctx.fillRect(0, 0, w, w);
      srcCanvas = c;
      callback(c);
    };

    img.src = CONFIG.puzzleFoto;
  }

  // Gambar satu potongan puzzle dari srcCanvas ke targetCtx
  function drawPiece(targetCtx, pieceIdx, targetSize) {
    const col = pieceIdx % GRID;
    const row = Math.floor(pieceIdx / GRID);
    const sw  = srcCanvas.width  / GRID;
    const sh  = srcCanvas.height / GRID;
    targetCtx.drawImage(
      srcCanvas,
      col * sw, row * sh, sw, sh,
      0, 0, targetSize, targetSize
    );
  }

  function buildBoard() {
    const board = document.getElementById('puzzleBoard');
    if (!board) return;
    board.innerHTML = '';
    cells = [];

    for (let i = 0; i < GRID * GRID; i++) {
      const cell = document.createElement('div');
      cell.className    = 'puzzle-cell empty';
      cell.dataset.pos  = i;
      cell.addEventListener('click', () => onCellClick(i));
      board.appendChild(cell);
      cells.push(cell);
    }
  }

  function placePieces() {
    cells.forEach((cell, pos) => {
      cell.innerHTML = '';
      const piece = pieces.find(p => p.currentPos === pos);
      if (piece !== undefined) {
        const c = document.createElement('canvas');
        c.width  = SIZE;
        c.height = SIZE;
        drawPiece(c.getContext('2d'), piece.idx, SIZE);
        cell.appendChild(c);
        cell.classList.remove('empty');
        cell.classList.add('has-piece');
        cell.dataset.pieceIdx = piece.idx;
      } else {
        cell.classList.remove('has-piece', 'selected');
        cell.classList.add('empty');
        delete cell.dataset.pieceIdx;
      }
    });
  }

  function shuffle() {
    const total   = GRID * GRID;
    const indices = Array.from({ length: total - 1 }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    pieces = indices.map((idx, pos) => ({ idx, currentPos: pos }));
  }

  function onCellClick(pos) {
    const piece = pieces.find(p => p.currentPos === pos);

    if (selected === null) {
      if (!piece) return;
      selected = pos;
      cells[pos].classList.add('selected');
    } else {
      if (selected === pos) {
        cells[pos].classList.remove('selected');
        selected = null;
        return;
      }
      const selPiece = pieces.find(p => p.currentPos === selected);
      if (piece) piece.currentPos = selected;
      selPiece.currentPos = pos;

      cells[selected].classList.remove('selected');
      selected = null;
      moves++;
      document.getElementById('puzzleMoves').textContent = moves;
      placePieces();
      checkWin();
    }
  }

  function checkWin() {
    const won = pieces.every(p => p.idx === p.currentPos);
    if (won) setTimeout(showWin, 400);
  }

  function showWin() {
    const win = document.getElementById('puzzleWin');
    if (!win) return;
    win.classList.add('show');
    win.addEventListener('click', () => win.classList.remove('show'), { once: true });

    const cc = document.getElementById('puzzleComplete');
    if (cc) {
      cc.getContext('2d').drawImage(srcCanvas, 0, 0, cc.width, cc.height);
    }

    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const h = document.createElement('div');
        h.className  = 'floatheart';
        h.innerHTML  = ['❤️','🌸','💕','✨','💗'][Math.floor(Math.random() * 5)];
        h.style.left = Math.random() * 100 + 'vw';
        h.style.fontSize = (18 + Math.random() * 14) + 'px';
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 8000);
      }, i * 80);
    }
  }

  window.resetPuzzle = function() {
    moves    = 0;
    selected = null;
    document.getElementById('puzzleMoves').textContent = '0';
    shuffle();
    placePieces();
  };

  window.initPuzzleGame = function() {
    buildSourceImage(GRID * SIZE, (canvas) => {
      const preview = document.getElementById('puzzlePreview');
      if (preview) {
        preview.getContext('2d').drawImage(canvas, 0, 0, preview.width, preview.height);
      }
      buildBoard();
      shuffle();
      placePieces();
    });
  };

})();