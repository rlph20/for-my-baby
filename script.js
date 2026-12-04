/* =========================================
   ROMANTIC APPRECIATION WEBSITE — SCRIPT
   ========================================= */

/* ---------- IMAGE CONFIG — EASY TO REPLACE ---------- */
const galleryImages = [
  { local: 'photo 1.jpg', fallback: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80', caption: 'Where it all started' },
  { local: 'photo 5.jpg', fallback: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80', caption: 'Golden hour with you' },
  { local: 'photo 3.jpg', fallback: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800&q=80', caption: 'Closer than before' },
  { local: 'photo 4.jpg', fallback: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80', caption: 'My favorite' },
  { local: 'photo 8.jpg', fallback: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80', caption: 'A little gesture' },
  { local: 'photo 2.png', fallback: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80', caption: 'Somewhere with you' },
  { local: 'photo 6.jpg', fallback: 'https://images.unsplash.com/photo-1501901609772-df0848060b33?w=800&q=80', caption: 'Getting to know you' },
  { local: 'photo 7.jpg', fallback: 'https://images.unsplash.com/photo-1503516459261-40c66117780a?w=800&q=80', caption: 'So glad i met you' }
];

const reasonsData = [
  { img: 'photo_2026-11-24_11-36-22.jpg', title: 'Your Smile', text: 'It lights up every room — and my whole heart.' },
  { img: 'photo_2026-11-24_11-36-21.jpg', title: 'Your Kindness', text: 'The way you care for people shows a beautiful soul.' },
  { img: 'photo_2026-11-24_11-36-36.jpg', title: 'Your Laugh', text: 'The best sound in the world. I could listen forever.' },
  { img: 'photo_2026-11-24_11-36-28.jpg', title: 'Your Strength', text: 'You handle everything with such quiet grace.' },
  { img: 'photo_2026-11-24_11-36-24.jpg', title: 'Your Eyes', text: 'They hold the whole universe — and they see me.' },
  { img: 'photo_2026-11-24_11-36-23.jpg', title: 'Your Heart', text: 'The most generous, loving heart I have ever known.' }
];

const timelineData = [
  { type: 'image', img: 'pic 1.jpg', date: 'The First Hello', title: 'Where it all began', text: 'The moment our eyes met, something in me knew.' },
  { type: 'video', local: 'video 2.mp4', date: 'First Date', title: 'Mall of Asia & butterflies', text: 'Hours felt like minutes. I never wanted it to end.' },
  { type: 'image', img: 'pic 2.jpg', date: 'Milestone"', title: 'When I realized', text: 'It was a big moment. I just looked at you and realized it' },
  { type: 'video', local: 'video 3.mp4', date: 'Our Adventure', title: 'Together everywhere', text: 'Every place becomes special when you are by my side.' },
  { type: 'image', img: 'pic 3.jpg', date: 'Today & Always', title: 'Still choosing you', text: 'Every single day, I fall a little deeper.' }
];

const HER_NAME = 'Jantra Nash';
const FALLBACK = 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80';

/* =========================================
   INIT
========================================= */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('.hero-name').textContent = HER_NAME;
  buildGallery();
  buildReasons();
  buildTimeline();
  initReveal();
  initCursor();
  initPetals();
  initMusic();
  initLightbox();
  initEnvelope();
  initFinalSurprise();
  initOpenHeart();
});

/* ---------- Gallery ---------- */
function buildGallery() {
  const grid = document.getElementById('galleryGrid');
  galleryImages.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'gallery-item polaroid';
    div.style.setProperty('--rot', (i % 2 === 0 ? -1.5 : 1.5) + 'deg');
    div.innerHTML = `
      <img src="${item.local}" alt="${item.caption}" loading="lazy"
           data-fallback="${item.fallback}" data-caption="${item.caption}">
      <p class="gallery-caption">${item.caption}</p>`;
    grid.appendChild(div);

    const img = div.querySelector('img');
    img.addEventListener('error', () => {
      img.src = img.dataset.fallback || FALLBACK;
    });
    // Gallery uses default 'image' type in lightbox
    div.addEventListener('click', () => openLightbox(img.src, item.caption));
  });
}

/* ---------- Reasons ---------- */
function buildReasons() {
  const grid = document.getElementById('reasonsGrid');
  reasonsData.forEach(r => {
    const card = document.createElement('div');
    card.className = 'reason-card reveal';
    card.innerHTML = `
      <img src="${r.img}" alt="${r.title}" loading="lazy">
      <div class="reason-overlay">
        <h3>${r.title}</h3>
        <p>${r.text}</p>
      </div>`;
    card.addEventListener('click', () => card.classList.toggle('open'));
    grid.appendChild(card);
  });
}

/* ---------- Timeline ---------- */
function buildTimeline() {
  const tl = document.getElementById('timeline');
  timelineData.forEach(item => {
    const el = document.createElement('div');
    el.className = 'timeline-item';

    const isVideo = item.type === 'video';
    const src = isVideo ? item.local : item.img;

    const media = isVideo
      ? `<video src="${src}" muted loop playsinline preload="metadata"></video>`
      : `<img src="${src}" alt="${item.title}" loading="lazy">`;

    el.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-media" style="cursor: pointer;">
          ${media}
        </div>
        <div class="timeline-info">
          <span class="timeline-date">${item.date}</span>
          <h4>${item.title}</h4>
          <p>${item.text}</p>
        </div>
      </div>`;
    tl.appendChild(el);

    // Hover preview
    const vid = el.querySelector('video');
    if (vid) {
      el.addEventListener('mouseenter', () => vid.play().catch(() => {}));
      el.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
    }

    // Click to open lightbox
    const mediaWrap = el.querySelector('.timeline-media');
    mediaWrap.addEventListener('click', () => {
      if (vid) vid.pause(); 
      openLightbox(src, item.title, isVideo ? 'video' : 'image');
    });
  });
}

/* ---------- Reveal on Scroll ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal, .timeline-item');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => obs.observe(el));
}

/* ---------- Custom Cursor ---------- */
function initCursor() {
  if (window.matchMedia('(hover: none)').matches) return;
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;

  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
  });

  function loop() {
    rx += (mx - rx) * 0.15;
    ry += (my - ry) * 0.15;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  document.querySelectorAll('a, button, .gallery-item, .reason-card, .envelope')
    .forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
}

/* ---------- Floating Petals ---------- */
function initPetals() {
  const container = document.getElementById('petalsContainer');
  const count = window.innerWidth < 700 ? 14 : 26;
  for (let i = 0; i < count; i++) {
    setTimeout(() => spawnPetal(container), i * 400);
  }
  setInterval(() => spawnPetal(container), 1600);
}
function spawnPetal(container) {
  const p = document.createElement('div');
  p.className = 'petal';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.width = (12 + Math.random() * 14) + 'px';
  p.style.height = p.style.width;
  const dur = 9 + Math.random() * 8;
  p.style.animationDuration = dur + 's';
  p.style.opacity = 0.5 + Math.random() * 0.4;
  container.appendChild(p);
  setTimeout(() => p.remove(), dur * 1000);
}

/* ---------- Music ---------- */
function initMusic() {
  const btn = document.getElementById('musicBtn');
  const audio = document.getElementById('bgMusic');
  let started = false;
  btn.addEventListener('click', () => {
    if (!started) {
      audio.play().then(() => {
        btn.classList.add('playing');
        started = true;
        btn.querySelector('i').className = 'fas fa-pause';
        btn.setAttribute('aria-label', 'Pause background music');
      }).catch(() => {});
    } else if (audio.paused) {
      audio.play();
      btn.classList.add('playing');
      btn.querySelector('i').className = 'fas fa-pause';
    } else {
      audio.pause();
      btn.classList.remove('playing');
      btn.querySelector('i').className = 'fas fa-music';
    }
  });
}

/* ---------- Lightbox ---------- */
function initLightbox() {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbVid = document.getElementById('lightboxVideo');
  const lbCap = document.getElementById('lightboxCaption');
  const close = document.getElementById('lightboxClose');

  window.openLightbox = (src, caption, type = 'image') => {
    if (type === 'video') {
      lbImg.style.display = 'none';
      lbVid.style.display = 'block';
      lbVid.src = src;
      lbVid.currentTime = 0;
      lbVid.play().catch(() => {});
    } else {
      lbVid.style.display = 'none';
      lbVid.pause();
      lbVid.removeAttribute('src');
      lbImg.style.display = 'block';
      lbImg.src = src;
    }
    lbCap.textContent = caption || '';
    lb.classList.add('active');
  };

  const closeLb = () => {
    lbVid.pause();
    lb.classList.remove('active');
  };

  close.addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLb();
  });
}

/* ---------- Envelope / Typed Letter ---------- */
const LOVE_LETTER = `My Baby,

I don't know how to put into words what you mean to me, but I'll try. You are the softest, brightest part of my life — the person I think about when I wake up and the last thought before I fall asleep.

Thank you for every little thing you do. For your patience, your warmth, and the way you make even the most ordinary days feel like something worth remembering.

I adore your laugh, your kindness, and the way your eyes light up when you talk about the things you love. You inspire me to be better.

No matter where life takes us, I will always treasure every memory we make together. You are my favorite chapter, my safest place, my home.

I love you — today, tomorrow, and always.`;

function initEnvelope() {
  const env = document.getElementById('envelope');
  const textEl = document.getElementById('letterText');
  let opened = false;

  env.addEventListener('click', () => {
    if (opened) return;
    opened = true;
    env.classList.add('open');
    setTimeout(() => typeLetter(textEl, LOVE_LETTER), 700);
  });
}

function typeLetter(el, text) {
  if (el.dataset.typing === '1') return;
  el.dataset.typing = '1';
  el.textContent = '';
  let i = 0;
  const caret = document.createElement('span');
  caret.className = 'caret';
  el.appendChild(caret);

  const speed = 22;
  function tick() {
    if (i < text.length) {
      caret.insertAdjacentText('beforebegin', text.charAt(i));
      i++;
      const paper = el.closest('.letter-paper');
      if (paper) paper.scrollTop = paper.scrollHeight;
      setTimeout(tick, speed);
    } else {
      caret.remove();
      el.dataset.typing = '0';
    }
  }
  setTimeout(tick, 300);
}

/* ---------- Final Surprise ---------- */
function initFinalSurprise() {
  const section = document.getElementById('finalSurprise');
  const heartCount = window.innerWidth < 700 ? 14 : 22;
  for (let i = 0; i < heartCount; i++) {
    setTimeout(() => spawnHeart(section), i * 500);
  }
  setInterval(() => spawnHeart(section), 1400);

  const btn = document.getElementById('finalSurpriseBtn');
  const msg = document.getElementById('finalMessage');
  const messages = [
    'I love you so much 💕',
    'Every day with you is my favorite day.',
    'I love you more than words can say.',
    'You are the best thing that ever happened to me.'
  ];
  let idx = 0;
  btn.addEventListener('click', () => {
    msg.textContent = messages[idx % messages.length];
    msg.style.opacity = 0;
    requestAnimationFrame(() => { msg.style.opacity = 1; });
    idx++;
  });
}

function spawnHeart(section) {
  const h = document.createElement('i');
  h.className = 'fas fa-heart floating-heart';
  h.style.left = Math.random() * 100 + '%';
  h.style.bottom = '-30px';
  const dur = 8 + Math.random() * 7;
  h.style.animationDuration = dur + 's';
  h.style.fontSize = (0.8 + Math.random() * 1.4) + 'rem';
  section.appendChild(h);
  setTimeout(() => h.remove(), dur * 1000);
}

/* ---------- Open My Heart Button ---------- */
function initOpenHeart() {
  document.getElementById('openHeartBtn').addEventListener('click', () => {
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
  });
}