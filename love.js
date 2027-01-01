const $ = s => document.querySelector(s);
const say = t => $('#msg').textContent = t;
const open = () => { $('#next').hidden = false; rain(40); };

// floating hearts in the background
function heart() {
  const h = document.createElement('span');
  h.className = 'fall';
  h.textContent = ['❤️','💕','💖','🌹','💗'][Math.floor(Math.random() * 5)];
  h.style.left = Math.random() * 95 + 'vw';
  h.style.fontSize = 14 + Math.random() * 22 + 'px';
  h.style.animationDuration = 4 + Math.random() * 4 + 's';
  document.body.append(h);
  setTimeout(() => h.remove(), 9000);
}
const rain = n => { for (let i = 0; i < n; i++) setTimeout(heart, i * 40); };
setInterval(heart, 700);

// page 1
if ($('#heart')) $('#heart').onclick = () => rain(60);

// page 2: reasons
const hearts = document.querySelectorAll('[data-msg]');
hearts.forEach(s => s.onclick = () => {
  s.classList.add('lit');
  say(s.dataset.msg);
  if (document.querySelectorAll('.lit').length === hearts.length) open();
});

// page 3: memory game
const cards = $('#cards');
if (cards) {
  const icons = ['❤️','💋','🌹','💍','🧸','🍫'];
  let first = null, lock = false, moves = 0, found = 0;
  [...icons, ...icons].sort(() => Math.random() - .5).forEach(i => {
    const b = document.createElement('button');
    b.textContent = '♥';
    b.onclick = () => {
      if (lock || b === first || b.classList.contains('done')) return;
      b.textContent = i; b.classList.add('up');
      if (!first) { first = b; return; }
      $('#moves').textContent = ++moves;
      if (first.textContent === i) {
        first.classList.add('done'); b.classList.add('done');
        first = null;
        if (++found === icons.length) { say('Every pair matched, like us.'); open(); }
      } else {
        lock = true;
        setTimeout(() => {
          [first, b].forEach(x => { x.textContent = '♥'; x.classList.remove('up'); });
          first = null; lock = false;
        }, 600);
      }
    };
    cards.append(b);
  });
}

// page 4: catch hearts
const area = $('#area');
if (area) {
  let score = 0;
  const timer = setInterval(() => {
    const b = document.createElement('button');
    const bad = Math.random() < .25;
    b.textContent = bad ? '💔' : '❤️';
    b.style.left = Math.random() * 80 + '%';
    b.onclick = () => {
      score = Math.max(0, score + (bad ? -2 : 1));
      $('#score').textContent = score + ' / 15';
      b.remove();
      if (score >= 15) { clearInterval(timer); area.innerHTML = ''; open(); }
    };
    area.append(b);
    setTimeout(() => b.remove(), 4000);
  }, 550);
}

// page 5: hold the heart
const hold = $('#hold');
if (hold) {
  let t, p = 0;
  const go = () => {
    p += 4;
    $('#bar i').style.width = p + '%';
    hold.style.transform = 'scale(' + (1 + p / 200) + ')';
    if (p >= 100) {
      clearInterval(t);
      hold.hidden = true;
      $('#bar').hidden = true;
      $('#end').hidden = false;
      rain(120);
      setInterval(() => rain(20), 2500);
    }
  };
  const stop = () => { clearInterval(t); p = 0; $('#bar i').style.width = 0; hold.style.transform = ''; };
  hold.onpointerdown = () => { clearInterval(t); t = setInterval(go, 60); };
  hold.onpointerup = hold.onpointerleave = hold.onpointercancel = stop;
  hold.oncontextmenu = e => e.preventDefault();
}
