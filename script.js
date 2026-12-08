/* ============ PROPOSAL PRESENTATION - script.js (mobile fixed) ============ */

const slides = document.querySelectorAll('.slide');
const dotsBox = document.getElementById('dots');
const counter = document.getElementById('counter');
let current = 0;
let yesClicked = false;
const isMobile = window.matchMedia('(max-width: 600px)').matches;

/* ---------- build dots ---------- */
slides.forEach((s, i) => {
  const d = document.createElement('div');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.onclick = () => goTo(i);
  dotsBox.appendChild(d);
});

/* ---------- navigation ---------- */
function goTo(n) {
  if (n < 0 || n >= slides.length) return;
  if (n === 6 && !yesClicked) return; // celebration only after YES
  slides[current].classList.remove('active');
  current = n;
  slides[current].classList.add('active');
  slides[current].scrollTop = 0;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
  counter.textContent = (current + 1) + ' / ' + slides.length;

  if (slides[current].dataset.romantic === 'true') {
    document.body.classList.add('romantic-mode');
    startHearts();
  } else {
    document.body.classList.remove('romantic-mode');
  }

  if (current === 3) runTypewriter();
}
function goNext() { if (current < slides.length - 1) goTo(current + 1); }
function goPrev() { if (current > 0) goTo(current - 1); }

/* ---------- keyboard ---------- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); goNext(); }
  if (e.key === 'ArrowLeft') goPrev();
});

/* ---------- SWIPE navigation (mobile) ---------- */
let touchStartX = 0, touchStartY = 0, touchEndX = 0, touchEndY = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
  touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  touchEndY = e.changedTouches[0].screenY;
  handleSwipe();
}, { passive: true });

function handleSwipe() {
  const dx = touchEndX - touchStartX;
  const dy = touchEndY - touchStartY;
  // ignore small or mostly-vertical swipes (that's scrolling)
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  if (dx < 0) goNext(); else goPrev();
}

/* ---------- typewriter (slide 4) ---------- */
let twDone = false;
function runTypewriter() {
  if (twDone) return;
  twDone = true;
  const el = document.getElementById('typewriter');
  const text = "All of my favourite memories somehow, every single one of them has you in it. It took me a while to understand why.";
  el.innerHTML = '';
  let i = 0;
  const timer = setInterval(() => {
    el.innerHTML = text.slice(0, ++i) + '<span class="cursor"></span>';
    if (i >= text.length) {
      clearInterval(timer);
      el.innerHTML = text;
      document.getElementById('slide4Btn').classList.remove('hidden');
    }
  }, 38);
}

/* ---------- toast ---------- */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------- floating background hearts ---------- */
let heartsOn = false;
function startHearts() {
  if (heartsOn) return;
  heartsOn = true;
  setInterval(() => {
    if (!document.body.classList.contains('romantic-mode')) return;
    const h = document.createElement('div');
    h.className = 'fheart';
    h.textContent = ['â¤', 'ðŸ’–', 'âœ¨'][Math.floor(Math.random() * 3)];
    h.style.left = Math.random() * 100 + 'vw';
    h.style.animationDuration = 6 + Math.random() * 6 + 's';
    h.style.fontSize = (12 + Math.random() * 20) + 'px';
    document.getElementById('bgHearts').appendChild(h);
    setTimeout(() => h.remove(), 12000);
  }, isMobile ? 700 : 500);
}

/* ---------- the shy "No" button (mobile-safe) ---------- */
const noBtn = document.getElementById('noBtn');
const noLines = [
  'Are you sure? ðŸ¥º',
  'Really really sure??',
  'It will keep running awayâ€¦',
  'You cannot catch me! ðŸ˜„',
  'The YES button is getting lonelyâ€¦',
  'Okay, now you are just trying! Just press YES â¤ï¸'
];
let dodgeCount = 0;

function dodge() {
  dodgeCount++;
  const w = Math.min(window.innerWidth, document.documentElement.clientWidth);
  const h = Math.min(window.innerHeight, document.documentElement.clientHeight);
  const bw = noBtn.offsetWidth  || 80;
  const bh = noBtn.offsetHeight || 48;
  const pad = isMobile ? 20 : 80;

  // keep fully inside the visible screen
  const maxX = Math.max(pad, w - bw - pad);
  const maxY = Math.max(pad, h - bh - pad);
  const x = pad + Math.random() * Math.max(1, maxX - pad);
  const y = pad + Math.random() * Math.max(1, maxY - pad);

  noBtn.style.position = 'fixed';
  noBtn.style.margin = '0';
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
  noBtn.style.transition = 'all .3s cubic-bezier(.68,-0.55,.27,1.55)';

  // shrink a little each dodge so it stays reachable but hopeless
  if (isMobile && dodgeCount > 2) {
    const s = Math.max(0.6, 1 - dodgeCount * 0.06);
    noBtn.style.transform = 'scale(' + s + ')';
  }

  document.getElementById('noHint').textContent = noLines[Math.min(dodgeCount - 1, noLines.length - 1)];
}

noBtn.addEventListener('mouseenter', dodge);
noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); dodge(); }, { passive: false });
noBtn.addEventListener('click', dodge);

/* ---------- YES! confetti + celebration ---------- */
document.getElementById('yesBtn').addEventListener('click', function sayYes() {
  if (yesClicked) return;
  yesClicked = true;
  burstConfetti();
  setTimeout(() => goTo(6), 1400);
});

function burstConfetti() {
  const pieces = ['â¤ï¸', 'ðŸ’–', 'ðŸŽ‰', 'âœ¨', 'ðŸŽŠ', 'ðŸ’˜'];
  const count = isMobile ? 55 : 90; // lighter on phones = smoother
  for (let i = 0; i < count; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.textContent = pieces[Math.floor(Math.random() * pieces.length)];
    c.style.left = Math.random() * 100 + 'vw';
    c.style.fontSize = (14 + Math.random() * 22) + 'px';
    c.style.animationDuration = 2.5 + Math.random() * 2.5 + 's';
    c.style.animationDelay = Math.random() * 0.8 + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6000);
  }
}

/* keep correct size when mobile browser bars show/hide */
window.addEventListener('resize', () => {
  if (noBtn.style.position === 'fixed' && (noBtn.offsetLeft > window.innerWidth || noBtn.offsetTop > window.innerHeight)) {
    dodge();
  }
});

counter.textContent = '1 / ' + slides.length;