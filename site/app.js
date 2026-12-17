// inq.pm desktop: a tiny window manager. No dependencies, no build step.
'use strict';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const desktop = $('#desktop');
const layer = $('#windows');
const tasks = $('#tasks');
const phone = matchMedia('(max-width: 640px)');
const coarse = matchMedia('(pointer: coarse)');

const wins = new Map(); // id -> { el, task }
let z = 10;
let cascade = 0;

function svgUse(icon) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  const use = document.createElementNS(ns, 'use');
  use.setAttribute('href', '#' + icon);
  svg.append(use);
  svg.setAttribute('aria-hidden', 'true');
  return svg;
}

function button(label, cls, text) {
  const b = document.createElement('button');
  b.className = cls;
  b.type = 'button';
  b.textContent = text;
  b.setAttribute('aria-label', label);
  return b;
}

function open(id) {
  if (wins.has(id)) {
    wins.get(id).el.hidden = false;
    focus(id);
    return;
  }
  const tpl = document.getElementById('w-' + id);
  if (!tpl) {
    // Not a window: a program like piko.exe, which listens for its own launch.
    document.dispatchEvent(new CustomEvent('run', { detail: id }));
    return;
  }
  const { title, icon, w, h } = tpl.dataset;

  const el = document.createElement('section');
  el.className = 'window opening';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', title);
  el.addEventListener('animationend', () => el.classList.remove('opening'), { once: true });

  const bar = document.createElement('div');
  bar.className = 'titlebar';
  const name = document.createElement('span');
  name.className = 'title';
  name.textContent = title;
  const minB = button('Minimize', 'min-btn', '_');
  const maxB = button('Maximize', 'max-btn', '□');
  const closeB = button('Close', 'close', '×');
  bar.append(svgUse(icon), name, minB, maxB, closeB);

  const body = document.createElement('div');
  body.className = 'window-body';
  body.append(tpl.content.cloneNode(true));
  el.append(bar, body);

  // Place it: cascade from the top left, but keep it on screen.
  const area = desktop.getBoundingClientRect();
  const width = Math.min(+w || 520, area.width - 16);
  el.style.width = width + 'px';
  if (h) el.style.height = Math.min(+h, area.height - 16) + 'px';
  const x = Math.max(8, Math.min(130 + cascade * 40, area.width - width - 8));
  const y = Math.max(8, Math.min(20 + cascade * 34, area.height - 200));
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  cascade = (cascade + 1) % 8;

  const task = document.createElement('button');
  task.className = 'task';
  task.type = 'button';
  const tName = document.createElement('span');
  tName.textContent = title;
  task.append(svgUse(icon), tName);
  task.addEventListener('click', () => {
    if (!el.hidden && el.classList.contains('active')) minimize(id);
    else { el.hidden = false; focus(id); }
  });

  el.addEventListener('pointerdown', () => focus(id));
  minB.addEventListener('click', (e) => { e.stopPropagation(); minimize(id); });
  maxB.addEventListener('click', () => el.classList.toggle('max'));
  closeB.addEventListener('click', (e) => { e.stopPropagation(); close(id); });
  bar.addEventListener('dblclick', (e) => { if (e.target.closest('button') === null) el.classList.toggle('max'); });
  draggable(el, bar);

  layer.append(el);
  tasks.append(task);
  wins.set(id, { el, task });
  focus(id);
}

function focus(id) {
  const win = wins.get(id);
  if (!win) return;
  win.el.style.zIndex = ++z;
  for (const [other, w] of wins) {
    const on = other === id;
    w.el.classList.toggle('active', on);
    w.task.classList.toggle('active', on);
  }
  if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
}

function focusTop() {
  let top = null;
  for (const [id, w] of wins) if (!w.el.hidden && (!top || +w.el.style.zIndex > +wins.get(top).el.style.zIndex)) top = id;
  if (top) focus(top);
  else {
    for (const w of wins.values()) { w.el.classList.remove('active'); w.task.classList.remove('active'); }
    history.replaceState(null, '', location.pathname);
  }
}

function minimize(id) {
  const w = wins.get(id);
  w.el.hidden = true;
  w.el.classList.remove('active');
  w.task.classList.remove('active');
  focusTop();
}

function close(id) {
  const w = wins.get(id);
  w.el.remove();
  w.task.remove();
  wins.delete(id);
  focusTop();
}

function draggable(el, handle) {
  let start = null;
  handle.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.target.closest('button') || el.classList.contains('max') || phone.matches) return;
    start = { px: e.clientX, py: e.clientY, x: el.offsetLeft, y: el.offsetTop };
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', (e) => {
    if (!start) return;
    const area = desktop.getBoundingClientRect();
    const x = Math.min(Math.max(start.x + e.clientX - start.px, 60 - el.offsetWidth), area.width - 60);
    const y = Math.min(Math.max(start.y + e.clientY - start.py, 0), area.height - 28);
    el.style.left = x + 'px';
    el.style.top = y + 'px';
  });
  const stop = () => { start = null; };
  handle.addEventListener('pointerup', stop);
  handle.addEventListener('pointercancel', stop);
}

// Desktop icons: click selects, double-click opens. Keyboard (Enter) and touch open on one go.
for (const icon of $$('.icon')) {
  icon.addEventListener('click', (e) => {
    $$('.icon.selected').forEach((i) => i.classList.remove('selected'));
    icon.classList.add('selected');
    if (e.detail === 0 || coarse.matches) open(icon.dataset.open);
  });
  icon.addEventListener('dblclick', () => open(icon.dataset.open));
}
desktop.addEventListener('pointerdown', (e) => {
  if (e.target === desktop || e.target.classList.contains('icons')) $$('.icon.selected').forEach((i) => i.classList.remove('selected'));
});

// Start menu
const start = $('#start');
const menu = $('#startmenu');
function toggleMenu(show = menu.hidden) {
  menu.hidden = !show;
  start.setAttribute('aria-expanded', String(show));
  if (show) $('button, a', menu).focus();
}
start.addEventListener('click', () => toggleMenu());
document.addEventListener('pointerdown', (e) => { if (!menu.hidden && !menu.contains(e.target) && !start.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { toggleMenu(false); start.focus(); } });
menu.addEventListener('click', (e) => {
  const item = e.target.closest('[data-open], [data-action]');
  if (!item) return;
  toggleMenu(false);
  if (item.dataset.open) open(item.dataset.open);
  if (item.dataset.action === 'shutdown') shutdown();
});

const off = $('#shutdown');
function shutdown() { off.hidden = false; }
off.addEventListener('click', () => { off.hidden = true; });

// Clock
const clock = $('#clock');
function tick() { clock.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }
tick();
setInterval(tick, 15000);

// Open what the URL asks for (inq.pm/#rofinq), or the readme on a first visit.
const first = location.hash.slice(1);
if (document.getElementById('w-' + first)) open(first);
else if (!phone.matches) open('readme');
addEventListener('hashchange', () => { const id = location.hash.slice(1); if (document.getElementById('w-' + id)) open(id); });
