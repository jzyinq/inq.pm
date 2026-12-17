// Piko, the desktop dog (piko.exe). Wanders along the bottom of the desktop, naps, and woofs when petted.
// The sprite is plain text: . clear  # black  % dark grey  + light grey  o white.
// Frames are made from it at runtime (tail wag, steps, blink, panting) and get a white sticker outline.
'use strict';

(() => {
  const ART = `
...#####...................................####+...................................
...#####...................................####+...................................
..#########.............................#########..................................
..#########.............................#########..................................
%############.........................############.................................
%############.........................############.................................
%#####%++#####%.....................######++######.................................
%#####%%+#####%.....................######++######.................................
%###%%%%++++%###+.................####+++++++%####.................................
%###%%%%+++++###+.................####+++++++%####.................................
%###%%%%+oo+++%###+.............####++++oo++++####.................................
%###%%%%+oo+++%###+.............####++++oo++++####.................................
%###%%%%+++oo+%###+...######....####++oo+++++%####.................................
%###%%%++++oo+%###+...######....####++oo++++++####.................................
%#+++++++++##+%#%%####.oooo.####%%##++##++++++++##.................................
%#+++++++++##+%#%%####oooooo####%%##++##++++++++##.................................
%#oo++ooo++###########oooooo############++ooo+oo##.................................
%#.o++ooo++###########oooooo############++ooo+o.##.................................
..##ooooo%%#####+ooo##oooooo##oooo######++oooo##..........................++++.....
..##oo+++#######+ooo##oooooo##oooo########+++o##..........................++o......
..##oo+++######++##+++oooooo++++##++######+++o##........................##.oo......
..##oo+++#####%++##+++oooooo++++##++######+++o##........................##oooo.....
..####o###############oooooo###############oo###.......................+.oooooo.##.
..####o##########oo###oooooo####oo#########oo###.......................+oooooooo##.
....#############oo###oooooo####oo############.........................#++++ooooo.+
....###########o######oooooo######o%##########.........................#++++oooooo+
.......####%%##%####oooooooooo####%%##%%####...........................###oo##oooo+
.......####%%%#%####oooooooooo####%%#%%%####...........................###oo##oooo+
......#####%%%##%%##oooooooooo##%%##%%%######........................#######%%#o##.
......###++++%####%oooooooo+oooo####%++++####........................#######%%#o##.
....####ooooo####oooo#%%ooo%#ooooo###oooooo###.......................##############
....####ooooo###%oooo#%%ooo%#ooooo###oooooo###.......................##############
..####oooooooooooooo####%%%###oooooooooooooo####.....................#########%%###
..####oooooooooooooo##########oooooooooooooo####.....................#########%%###
..####ooooooo+#+ooooo########oooooo#++oooooo####...................###############.
..####ooooooo+#+ooooo########oooooo#++oooooo####...................###############.
....##ooooooo##+++oooo######oooo+++###oooooo##o..................#################.
....##oooooooo#+++oooo++++++oooo+++#oooooooo##o..................#################.
..##++++ooooooo##+++++++##++++++++#oooooooo+++##...............###################.
..##++++ooooooo###++++++##+++++++##oooooooo+++##...............###################.
....+++++ooooooo+#################oooooooo++++####....#####.....ooo#############...
....+++++ooooooo+#################oooooooo++++####....#####oooooooo#############...
......#++++ooooooo##############oooooooo++++##########.oooo##oo%%##oo##########....
......#++++ooooooo++#++%%#%%+#++oooooooo++++##########ooooo##oo%%##oo##########....
.......##++++oooo+oo#++%%#%++#oo++oooo++++##########%%##%%###%%oo%%##%%#####.......
.......##++++oooo+oo#++++#+++#oo++oooo++++##########%%##%%###%%oo%%##%%#####.......
.........##+++++++++#++++%+++#++++++++++##################%%%######%%#####.........
.........##+++++++++#++++%+++#++++++++++####%%############%%%######%%#####.........
.........####++++++++%%+++++%+++++oo++##++oo##%%#############%%%%######%%%##.......
.........####+++++++++%+++++%+++++oo++##++oo##%%#############%%%%######%%%##.......
.........#######%+++++##++##++++++++++oooo++oo###################%%##%%###%%##.....
.........#######++++++##++##++++++++++oooo++oo###################%%##%%###%%##.....
.........######+++++++++##++++++++oo++oooooooo%%###################%%##%%%##%%##...
.........#####%+++++++++##++++++++oo++oooooooo%%###################%%##%%%##%%##...
.........##%%+++++++++++++++++++oooooooooooo#########################%%#######%%##.
.........##+++++++++++++++++++++oooooooooooo#########################%%#######%%##.
.........##+++++++++++++++++oooooooooo++oo########################################.
.........##+++++++++++++++++oooooooooo++oo########################################.
...........##+++++++++++oooooooooooooooooo################################%%######.
...........##+++++++++++oooooooooooooooooo################################%%######.
...........##+++++++oooooooooooooooooooo##########################################.
...........##+++oooooooooooooooooooooooo####################################%%####.
...........##+++oooooooooooooooooooooooo##########################################.
...........####+++oooooooooooooooooooo############################################.
...........####+++oooooooooooooooooooo############################################.
.............##%++++oooooooooooooooo++#######################++++++###############.
.............##%++++oooooooooooooooo++#######################++++++###############.
.............###++++oooooooooooooo++++++###################++++++++++#############.
.............###%+++oooooooooooooo++++++oo#################++++++++++#############.
.............#####++++++oooooooo++++++++oo############+++++++++####++++.##########.
.............######%%%++++oooo++++++++oooooooooo##%%%%++++.....####..++.##########.
.............#########++++oooo++++++++oooooooooo##++++++++#####....##+++++++##oo##.
.............#############++++++####++oooooooooooo##%%#########......###++++#%oo##.
.............#############++++++####++oooooooooooo##%%#########......###++++oooo##.
.............##+++######..##########++oooooooooo++oo###########.........##++oooo...
.............##+++######..##########++oooooooooo++oo###########.........##++oooo...
.............##+++++####............##oo++oooooooooo#########...........##oooooo...
.............##+++++####............##oo++oooooooooo#########...........##oooooo...
...........##+++++++++##............##++oooooooooo##++++####...........#++oo++oo...
...........##+++++++++##............##++oooooooooo##++++####...........#++oo++oo...
.........##+++++++++##............##++oooooooooo####++++##...........##+oo++oooo...
.........##+++++++++##............##++oooooooooo####++++##...........##+oo++oooo...
.........####+++++################++oooooooooo##########################++++++++#..
.........####+++++################++oooooooooo##########################++++++++#..`.trim().split('\n');

  const H = ART.length;
  const W = ART[0].length;
  const PAD = { x: 6, top: 2, bottom: 1 }; // room for the wagging tail and the outline
  const FW = W + PAD.x * 2;
  const FH = H + PAD.top + PAD.bottom;
  const CODES = '.#%+o';
  const RGB = [null, [11, 12, 13], [80, 83, 89], [168, 166, 160], [243, 241, 236]];
  const OUTLINE = 4; // the outline is drawn in the white

  const base = ART.map((row) => [...row].map((c) => CODES.indexOf(c)));
  const at = (g, x, y) => (y >= 0 && y < H && x >= 0 && x < W ? g[y][x] : 0);

  // Regions of the sprite, in sprite cells.
  const TAIL = { bottom: 39, left: 55 }; // tail rows end at 39, right of column 55
  const LEG_TOP = 74;
  const LEGS = [[0, 23], [34, 49], [50, 58], [68, W - 1]]; // front-left, front-right, back-left, back-right
  const EYES = [{ clear: [14, 20], lid: [16, 19] }, { clear: [30, 36], lid: [31, 34] }]; // rows 22..25
  const TONGUE = { top: 46, bottom: 53, left: 21, right: 28 };

  // Build one frame: { wag: tail tip offset in px, step: 0 | 1 | 2, bob, shut, pant }
  function build({ wag = 0, step = 0, bob = 0, shut = false, pant = false }) {
    const g = base.map((r) => r.slice());
    const src = base;

    if (pant) {
      // Stretch the tongue 2px down, repeating its top row.
      for (let y = TONGUE.bottom + 2; y > TONGUE.top; y--) {
        for (let x = TONGUE.left; x <= TONGUE.right; x++) g[y][x] = src[Math.max(y - 2, TONGUE.top)][x];
      }
    }
    if (shut) {
      for (const { clear: [x0, x1], lid: [l0, l1] } of EYES) {
        for (let y = 22; y <= 25; y++) for (let x = x0; x <= x1; x++) if (g[y][x] > 1) g[y][x] = 1;
        for (let x = l0; x <= l1; x++) g[24][x] = 2;
      }
    }
    if (wag) {
      for (let y = 0; y <= TAIL.bottom; y++) {
        const shift = Math.round((wag * (TAIL.bottom - y)) / (TAIL.bottom - 17));
        if (!shift) continue;
        const row = src[y];
        for (let x = TAIL.left; x < W; x++) g[y][x] = 0;
        for (let x = TAIL.left; x < W; x++) {
          const nx = x + shift;
          if (row[x] && nx >= TAIL.left && nx < W + PAD.x) setWide(g, nx, y, row[x]);
        }
      }
    }
    if (step) {
      // Lift a diagonal pair of legs by 2px: front-left + back-right, or front-right + back-left.
      const lifted = step === 1 ? [LEGS[0], LEGS[3]] : [LEGS[1], LEGS[2]];
      for (const [x0, x1] of lifted) {
        for (let y = LEG_TOP; y < H; y++) {
          for (let x = x0; x <= x1; x++) g[y][x] = y + 2 < H ? g[y + 2][x] : 0;
        }
      }
    }

    // Paint into a padded frame, raising the body by `bob` (row LEG_TOP - 1 is repeated to fill the gap).
    const f = new Uint8Array(FW * FH);
    for (let y = 0; y < H; y++) {
      const dy = y < LEG_TOP ? -bob : 0;
      const row = g[y];
      const wide = g.wide && g.wide[y];
      for (let x = -PAD.x; x < W + PAD.x; x++) {
        const v = x >= 0 && x < W ? row[x] : wide ? wide.get(x) || 0 : 0;
        if (v) f[(y + dy + PAD.top) * FW + x + PAD.x] = v;
      }
    }
    if (bob) {
      for (let x = 0; x < W; x++) {
        const v = g[LEG_TOP - 1][x];
        if (v) for (let b = 0; b < bob; b++) f[(LEG_TOP - 1 - b + PAD.top) * FW + x + PAD.x] ||= v;
      }
    }

    // Sticker outline: every clear cell touching the dog (8 ways) turns white.
    const out = f.slice();
    for (let y = 0; y < FH; y++) {
      for (let x = 0; x < FW; x++) {
        if (f[y * FW + x]) continue;
        search: for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < FW && ny >= 0 && ny < FH && f[ny * FW + nx]) { out[y * FW + x] = OUTLINE; break search; }
          }
        }
      }
    }

    const img = new ImageData(FW, FH);
    for (let i = 0; i < out.length; i++) {
      const c = RGB[out[i]];
      if (!c) continue;
      img.data.set(c, i * 4);
      img.data[i * 4 + 3] = 255;
    }
    return img;
  }

  // The tail can swing past the sprite's right edge, into the padding.
  function setWide(g, x, y, v) {
    if (x < W) { g[y][x] = v; return; }
    g.wide ||= [];
    (g.wide[y] ||= new Map()).set(x, v);
  }

  const cache = new Map();
  function frame(opts) {
    const key = JSON.stringify(opts);
    if (!cache.has(key)) cache.set(key, build(opts));
    return cache.get(key);
  }

  // --- On the desktop ---------------------------------------------------------------------------
  // Piko is a program: piko.exe (desktop icon or Start menu) launches him, his tray icon sends him home.
  // app.js announces launches with a 'run' event on document, detail = 'piko'.

  const desktop = document.getElementById('desktop');
  const tray = document.querySelector('.tray');
  if (!desktop || !tray) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const rand = (a, b) => a + Math.random() * (b - a);
  const now = () => performance.now();
  const floorW = () => desktop.clientWidth;
  const clampX = (x) => Math.max(0, Math.min(x, floorW() - FW));

  let el, canvas, ctx, bubble, trayBtn;
  let pet = null; // null while Piko isn't running

  function launch() {
    if (pet) {
      // Already out: he comes back if he was leaving, and says hello.
      pet.leaving = false;
      say('Woof!');
      if (pet.state === 'walk' || pet.state === 'sleep') setState('idle', rand(1500, 3000));
      return;
    }
    el = document.createElement('div');
    el.className = 'piko';
    canvas = document.createElement('canvas');
    canvas.width = FW;
    canvas.height = FH;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Piko the dog');
    canvas.title = 'Piko';
    ctx = canvas.getContext('2d');
    bubble = document.createElement('div');
    bubble.className = 'piko-say';
    bubble.hidden = true;
    el.append(bubble, canvas);
    desktop.append(el);
    handlers();

    trayBtn = document.createElement('button');
    trayBtn.type = 'button';
    trayBtn.className = 'tray-piko';
    trayBtn.title = 'piko.exe: click to send Piko home';
    trayBtn.setAttribute('aria-label', 'Send Piko home');
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    const use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#i-piko');
    svg.append(use);
    trayBtn.append(svg);
    trayBtn.addEventListener('click', leave);
    tray.prepend(trayBtn);

    pet = {
      x: 0, y: 0,           // left edge, height above the floor (px)
      vy: 0,
      face: -1,             // -1 looks left (as drawn), 1 looks right
      state: 'idle',
      until: 0,             // when the current state ends (ms)
      target: 0,
      t: 0,                 // animation clock (s)
      blinkAt: 0,
      nextBlink: 0,
      zzz: 0,
      leaving: false,
      shown: '',
    };
    // Trot in from the right edge (or just be there, for reduced motion).
    if (still.matches) {
      pet.x = clampX(floorW() - FW - 40);
      setState('idle', 8000);
      say('Woof!');
    } else {
      pet.x = floorW();
      pet.target = clampX(floorW() * rand(0.55, 0.8));
      setState('walk');
    }
    last = now();
    requestAnimationFrame(tick);
  }

  function leave() {
    if (!pet) return;
    if (still.matches) return quit();
    pet.leaving = true;
    say('Bye!', 1200);
    if (pet.state !== 'held' && pet.state !== 'fall') next();
  }

  function quit() {
    clearTimeout(say.timer);
    el.remove();
    trayBtn.remove();
    pet = null;
  }

  function setState(state, ms) {
    pet.state = state;
    pet.t = 0;
    pet.until = now() + (ms ?? Infinity);
  }

  function say(text, ms = 1600) {
    bubble.textContent = text;
    bubble.hidden = false;
    clearTimeout(say.timer);
    say.timer = setTimeout(() => { bubble.hidden = true; }, ms);
  }

  function walkTo(x) {
    pet.target = clampX(x);
    if (Math.abs(pet.target - pet.x) < 8) return setState('idle', rand(2000, 5000));
    pet.face = pet.target > pet.x ? 1 : -1;
    setState('walk');
  }

  // What to do next, once a state runs out.
  function next() {
    if (pet.leaving) {
      // Off the right edge, the way he came in.
      pet.target = floorW() + 10;
      pet.face = 1;
      return setState('walk');
    }
    if (still.matches) return setState('idle', 8000);
    const r = Math.random();
    if (pet.state === 'walk' || pet.state === 'happy' || pet.state === 'land') {
      return setState(r < 0.35 ? 'pant' : 'idle', rand(2500, 6000));
    }
    if (r < 0.55) return walkTo(rand(0, floorW()));
    if (r < 0.75) return setState('pant', rand(2500, 5000));
    if (r < 0.9) return setState('sleep', rand(12000, 25000));
    setState('idle', rand(2000, 5000));
  }

  function look() {
    const t = pet.t;
    const blink = now() < pet.blinkAt + 140;
    switch (pet.state) {
      case 'walk': {
        const s = Math.floor(t * 8) % 4; // stand, lift A, stand, lift B
        return { wag: [2, 3, 2, 1][s], step: [0, 1, 0, 2][s], bob: s % 2, shut: blink };
      }
      case 'pant':
        return { wag: [0, 3, 0, -3][Math.floor(t * 5) % 4], pant: Math.floor(t * 4) % 2 === 1, shut: blink };
      case 'sleep':
        return { shut: true, bob: Math.floor(t / 1.6) % 2 };
      case 'happy': case 'held':
        return { wag: [4, -4][Math.floor(t * 12) % 2], pant: true, shut: pet.state === 'happy' && t < 0.6 };
      case 'fall':
        return { wag: 4, step: 1, pant: true };
      default:
        return { wag: still.matches ? 0 : [0, 2, 0, -2][Math.floor(t * 3) % 4], shut: blink };
    }
  }

  // --- Petting and dragging ---------------------------------------------------------------------

  function handlers() {
    let grab = null;
    canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      grab = { px: e.clientX, py: e.clientY, x: pet.x, y: pet.y, moved: false };
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!grab) return;
      const dx = e.clientX - grab.px, dy = e.clientY - grab.py;
      if (!grab.moved && Math.hypot(dx, dy) < 5) return;
      if (!grab.moved) { grab.moved = true; setState('held'); say('!', 700); }
      pet.x = clampX(grab.x + dx);
      pet.y = Math.max(0, Math.min(grab.y - dy, desktop.clientHeight - FH));
    });
    const release = () => {
      if (!grab || !pet) return;
      const moved = grab.moved;
      grab = null;
      if (moved) { pet.vy = 0; if (pet.y > 0) setState('fall'); else setState('land', 500); return; }
      // A click is a pat.
      if (pet.leaving) return say('Bye!', 1200);
      const waking = pet.state === 'sleep';
      say(waking ? '…woof?' : ['Woof!', 'Woof woof!', 'Arf!', '♥'][Math.floor(Math.random() * 4)]);
      if (still.matches) return setState('pant', 2500);
      setState('happy', 900);
      if (pet.y === 0) pet.vy = 260;
    };
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
  }

  // --- Main loop --------------------------------------------------------------------------------

  let last = 0;
  function tick(ms) {
    if (!pet) return;
    const dt = Math.min(Math.max(ms - last, 0) / 1000, 0.1);
    last = ms;
    pet.t += dt;

    if (pet.state === 'walk') {
      const dir = Math.sign(pet.target - pet.x);
      pet.x += dir * (pet.leaving ? 90 : 42) * dt;
      if (Math.sign(pet.target - pet.x) !== dir) {
        pet.x = pet.target;
        if (pet.leaving) return quit();
        next();
      }
    } else if (pet.state !== 'held' && (pet.y > 0 || pet.vy > 0)) {
      pet.vy -= 1400 * dt;
      pet.y = Math.max(0, pet.y + pet.vy * dt);
      if (pet.y === 0) {
        pet.vy = 0;
        if (pet.state === 'fall') { setState('land', 500); say(pet.leaving ? 'Bye!' : 'Oof.', 900); }
      }
    } else if (ms > pet.until) next();

    if (ms > pet.nextBlink) { pet.blinkAt = ms; pet.nextBlink = ms + rand(2500, 6000); }

    // Sleepy z's
    if (pet.state === 'sleep' && ms > pet.zzz) {
      pet.zzz = ms + 1400;
      const z = document.createElement('span');
      z.className = 'piko-z';
      z.textContent = 'z';
      z.addEventListener('animationend', () => z.remove());
      el.append(z);
    }

    const opts = look();
    const key = JSON.stringify(opts);
    if (key !== pet.shown) { ctx.putImageData(frame(opts), 0, 0); pet.shown = key; }
    el.style.transform = `translate(${Math.round(pet.x)}px, ${-Math.round(pet.y)}px)`;
    el.classList.toggle('right', pet.face === 1);
    requestAnimationFrame(tick);
  }

  document.addEventListener('run', (e) => { if (e.detail === 'piko') launch(); });
  addEventListener('resize', () => {
    if (!pet) return;
    pet.x = clampX(pet.x);
    if (pet.state === 'walk' && !pet.leaving) pet.target = clampX(pet.target);
  });
})();
