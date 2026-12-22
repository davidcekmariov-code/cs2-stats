// ЛР5, бонус: міні-гра «Aim Trainer» на чистому JavaScript.
// Влучай у мішені, поки вони не зникли. Гра триває 30 секунд.
(() => {
  const GAME_SECONDS = 30;   // тривалість гри
  const TARGET_LIFE = 1300;  // скільки мілісекунд живе мішень на початку
  const MIN_LIFE = 650;      // найкоротший час життя мішені в кінці
  const TARGET_SIZE = 56;    // діаметр мішені в пікселях

  // Розмітка сторінки. Її викликає route() зі script.js.
  window.gamePage = () => `<section class="wrap sec" style="padding-top:2.5rem">
    <div class="shead reveal"><div><p class="eyebrow"><i></i>МІНІ-ГРА · ЛР5 БОНУС</p>
      <h1 style="font-size:clamp(2rem,5vw,3rem)">Aim Trainer</h1>
      <p>Влучай у мішені, поки вони не зникли. Що довше граєш, то швидше вони зникають.</p></div></div>
    <div class="game-info reveal">
      <span>Час <b id="g-time">${GAME_SECONDS}</b></span><span>Влучань <b id="g-hits">0</b></span>
      <span>Промахів <b id="g-miss">0</b></span><span>Рекорд <b id="g-best">${getBest()}</b></span>
    </div>
    <div class="game-field reveal" id="game-field"><button class="btn" type="button" id="game-start">Почати гру</button></div>
    <p class="hint" id="game-result" role="status" style="margin-top:.8rem">Керування: миша або дотик.</p>
  </section>`;

  const el = id => document.getElementById(id);
  let game = null; // поточна гра або null, якщо гра не йде

  function getBest() {
    try { return Number(localStorage.getItem('cs2.aimBest')) || 0; } catch { return 0; }
  }
  function setBest(value) {
    try { localStorage.setItem('cs2.aimBest', String(value)); } catch { /* сховище недоступне */ }
  }

  function startGame() {
    const field = el('game-field');
    field.innerHTML = '';
    game = { field, hits: 0, misses: 0, reaction: 0, end: Date.now() + GAME_SECONDS * 1000 };
    game.clock = setInterval(tick, 200);
    el('game-result').textContent = 'Гра почалася!';
    updateInfo();
    showTarget();
  }

  function secondsLeft() {
    return Math.max(0, Math.ceil((game.end - Date.now()) / 1000));
  }

  function tick() {
    // Якщо користувач перейшов на іншу сторінку, поля вже немає і гру зупиняємо.
    if (!game.field.isConnected) return stopTimers();
    updateInfo();
    if (secondsLeft() === 0) finishGame();
  }

  function updateInfo() {
    el('g-time').textContent = secondsLeft();
    el('g-hits').textContent = game.hits;
    el('g-miss').textContent = game.misses;
  }

  // Ставить мішень у випадкове місце поля і запускає таймер її зникнення.
  function showTarget() {
    game.field.innerHTML = '';
    const target = document.createElement('div');
    target.className = 'game-target';
    target.style.left = Math.random() * (game.field.clientWidth - TARGET_SIZE) + 'px';
    target.style.top = Math.random() * (game.field.clientHeight - TARGET_SIZE) + 'px';
    game.field.append(target);
    game.shownAt = Date.now();
    const life = MIN_LIFE + (TARGET_LIFE - MIN_LIFE) * secondsLeft() / GAME_SECONDS;
    game.timer = setTimeout(() => { game.misses++; nextTarget(); }, life);
  }

  function nextTarget() {
    clearTimeout(game.timer);
    if (!game.field.isConnected) return stopTimers();
    updateInfo();
    showTarget();
  }

  function stopTimers() {
    clearInterval(game.clock);
    clearTimeout(game.timer);
    game = null;
  }

  function finishGame() {
    const { field, hits, misses, reaction } = game;
    stopTimers();
    const accuracy = hits + misses ? Math.round(hits / (hits + misses) * 100) : 0;
    const average = hits ? Math.round(reaction / hits) + ' мс' : '—';
    const record = hits > getBest();
    if (record) setBest(hits);
    el('g-best').textContent = getBest();
    el('game-result').textContent = `${record ? 'Новий рекорд! ' : ''}Влучань: ${hits}, точність: ${accuracy}%, середня реакція: ${average}.`;
    // Невелика пауза, щоб випадковий клік не запустив нову гру.
    field.innerHTML = '';
    setTimeout(() => { field.innerHTML = '<button class="btn" type="button" id="game-start">Грати ще раз</button>'; }, 700);
  }

  document.addEventListener('click', event => {
    if (event.target.id === 'game-start') startGame();
  });
  document.addEventListener('pointerdown', event => {
    if (!game || !game.field.contains(event.target)) return;
    if (event.target.className === 'game-target') {
      game.hits++;
      game.reaction += Date.now() - game.shownAt;
      nextTarget();
    } else {
      game.misses++;
      updateInfo();
    }
  });
})();
