// ---------- Landing page ----------
const emailForm = document.getElementById('emailForm');
const emailForm2 = document.getElementById('emailForm2');
const signInBtn = document.getElementById('signInBtn');

function goToBrowse(e) {
  if (e) e.preventDefault();
  window.location.href = 'browse.html';
}
if (emailForm) emailForm.addEventListener('submit', goToBrowse);
if (emailForm2) emailForm2.addEventListener('submit', goToBrowse);
if (signInBtn) signInBtn.addEventListener('click', goToBrowse);

// FAQ accordion
document.querySelectorAll('.accordion-header').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.accordion-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// ---------- Browse page ----------
const rowsContainer = document.querySelector('.rows-container');

if (rowsContainer && typeof ROWS !== 'undefined') {
  // Build rows from data.js
  ROWS.forEach(rowDef => {
    const items = CATALOG[rowDef.key] || [];
    const row = document.createElement('div');
    row.className = 'row';

    const title = document.createElement('h3');
    title.className = 'row-title';
    title.textContent = rowDef.title;
    row.appendChild(title);

    const track = document.createElement('div');
    track.className = 'row-track';

    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img src="${backdrop(item.seed)}" alt="${item.title}" loading="lazy">
        <div class="card-hover-info">
          <span class="card-title">${item.title}</span>
          <span class="card-meta">${item.year} · ${item.genre}</span>
        </div>
      `;
      card.addEventListener('click', (e) => {
        if (e.target.closest('.card-play-btn')) {
          playVideo(item.video, item.title);
        } else {
          openModal(item);
        }
      });
      const playIcon = document.createElement('button');
      playIcon.className = 'card-play-btn';
      playIcon.setAttribute('aria-label', `Play ${item.title}`);
      playIcon.textContent = '▶';
      card.appendChild(playIcon);
      track.appendChild(card);
    });

    row.appendChild(track);
    rowsContainer.appendChild(row);
  });

  // Populate hero banner
  document.getElementById('heroTitle').textContent = HERO.title;
  document.getElementById('heroDesc').textContent = HERO.desc;

  document.getElementById('heroInfoBtn').addEventListener('click', () => openModal(HERO));
  document.getElementById('heroPlayBtn').addEventListener('click', () => playVideo(HERO.video, HERO.title));

  // Header background on scroll
  const header = document.getElementById('browseHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('solid', window.scrollY > 10);
  });

  // Modal
  const overlay = document.getElementById('modalOverlay');
  const modalImg = document.getElementById('modalImg');
  const modalDesc = document.getElementById('modalDesc');
  const modalYear = document.getElementById('modalYear');
  const modalSeasons = document.getElementById('modalSeasons');
  const modalGenre = document.getElementById('modalGenre');

  let currentModalItem = null;

  function openModal(item) {
    currentModalItem = item;
    modalImg.src = backdrop(item.backdropSeed || item.seed);
    modalImg.alt = item.title;
    modalDesc.textContent = item.desc;
    modalYear.textContent = item.year;
    modalSeasons.textContent = item.seasons;
    modalGenre.textContent = item.genre;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalPlayBtn').addEventListener('click', () => {
    if (currentModalItem) playVideo(currentModalItem.video, currentModalItem.title);
  });
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // ---------- Video player (catalog videos + local file uploads) ----------
  const playerOverlay = document.getElementById('playerOverlay');
  const playerVideo = document.getElementById('playerVideo');
  const playerTitle = document.getElementById('playerTitle');
  let objectUrlToRevoke = null;

  function playVideo(src, title) {
    closeModal();
    playerTitle.textContent = title || '';
    playerVideo.src = src;
    playerOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    playerVideo.play().catch(() => {}); // autoplay may be blocked until user interacts
  }

  function closePlayer() {
    playerVideo.pause();
    playerVideo.removeAttribute('src');
    playerVideo.load();
    playerOverlay.classList.remove('open');
    document.body.style.overflow = '';
    if (objectUrlToRevoke) {
      URL.revokeObjectURL(objectUrlToRevoke);
      objectUrlToRevoke = null;
    }
  }
  document.getElementById('playerClose').addEventListener('click', closePlayer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && playerOverlay.classList.contains('open')) closePlayer();
  });

  // Play a video file picked from the user's own computer
  const localVideoInput = document.getElementById('localVideoInput');
  if (localVideoInput) {
    localVideoInput.addEventListener('change', () => {
      const file = localVideoInput.files[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      objectUrlToRevoke = url;
      playVideo(url, file.name);
      localVideoInput.value = ''; // allow re-selecting the same file later
    });
  }
}
