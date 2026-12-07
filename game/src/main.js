// The Kite Mender — bootstrap, game loop, input and the screenshot API.
// One canvas, 1280×480, painted fresh every frame from the story flags.
// A `?shot=` query freezes the game in one of its real states at a fixed
// time, so the screenshots are renders of the game itself, byte-stable.

import { mulberry32 } from './rng.js';
import { SCENE, makeSky, paintSky, paintSkyline, paintRoof, paintBench, paintSpool, paintClothesline, paintDoor, paintKite } from './scene.js';
import { drawBram } from './character.js';
import { hotspotList, hotspotAt, drawHotspotGlow, drawHotspotSparkles } from './hotspots.js';
import { LINES, lineFor, objectiveFor, drawDialogueBar } from './dialogue.js';
import { ITEMS, inventorySlots, slotAt, drawInventory } from './inventory.js';
import { freshFlags, clickHotspot, tickWin, kitePosition, shotState } from './story.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(location.search);
const seed = Number.parseInt(params.get('seed') ?? '20261206', 10) || 20261206;
const shotName = params.get('shot');
const rand = mulberry32(seed);
const sky = makeSky(rand);

// The clock: frozen in a staged shot, live in play.
const SHOT_T = 1500;
let flags = freshFlags();
let lineKey = 'intro';
let selected = null;
let mouse = { x: -1, y: -1 };
let hover = null;
let lastT = 0;
let shotReady = false;

if (shotName) {
  const staged = shotState(shotName);
  flags = staged.flags;
  lineKey = staged.lineKey;
  selected = staged.selected;
}

function line() {
  return LINES[lineKey];
}

function render(t) {
  // Sky and skyline.
  paintSky(ctx, t, sky);
  paintSkyline(ctx);
  paintRoof(ctx);
  paintBench(ctx);
  if (!flags.hasThread) paintSpool(ctx);
  paintClothesline(ctx, t);

  // The door, open once the kite is mended and the key turned.
  paintDoor(ctx, flags.doorOpen);

  // The kite: on its crate, or climbing into the sky after the win.
  const kp = kitePosition(flags);
  paintKite(ctx, t, flags, flags.won && flags.winT > 0 ? kp : null);

  // Bram, by the bench.
  drawBram(ctx, t, flags);

  // Hotspot sparkles and the hover glow.
  const list = hotspotList(flags);
  drawHotspotSparkles(ctx, t, list);
  if (hover) drawHotspotGlow(ctx, t, hover);

  // Objective pill at the top left.
  drawObjective(ctx);

  // Dialogue bar and inventory strip.
  drawDialogueBar(ctx, line());
  drawInventory(ctx, flags, selected);

  // End panel once the kite is up.
  if (flags.won && flags.winT >= 1) drawEndPanel(ctx);

  // Cursor label near the mouse.
  if (mouse.x >= 0) drawCursorLabel(ctx);
}

function drawObjective(ctx) {
  const text = `OBJECTIVE — ${objectiveFor(flags)}`;
  ctx.font = 'bold 13px Georgia, serif';
  const w = ctx.measureText(text).width + 28;
  ctx.fillStyle = 'rgba(43, 26, 78, 0.72)';
  ctx.beginPath();
  ctx.roundRect(16, 14, w, 26, 13);
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillText(text, 30, 32);
}

function drawEndPanel(ctx) {
  ctx.fillStyle = 'rgba(43, 26, 78, 0.55)';
  ctx.fillRect(0, 0, 1280, 380);
  ctx.fillStyle = '#f7e8c8';
  ctx.beginPath();
  ctx.roundRect(340, 110, 600, 150, 12);
  ctx.fill();
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#a8432a';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE KITE IS FLYING AGAIN', 640, 168);
  ctx.fillStyle = '#3a2418';
  ctx.font = 'italic 18px Georgia, serif';
  ctx.fillText('Master Bram smiles. The festival will have its kite.', 640, 202);
  ctx.fillStyle = '#a8432a';
  ctx.beginPath();
  ctx.roundRect(540, 216, 200, 32, 8);
  ctx.fill();
  ctx.fillStyle = '#f7e8c8';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('Play again', 640, 238);
  ctx.textAlign = 'left';
}

function drawCursorLabel(ctx) {
  let text = null;
  if (hover) {
    text = selected ? `Use ${ITEMS[selected].name} on ${hover.name}` : hover.name;
  } else if (selected) {
    text = ITEMS[selected].name;
  }
  if (!text) return;
  ctx.font = '13px Georgia, serif';
  const w = ctx.measureText(text).width + 16;
  let x = mouse.x + 16;
  let y = mouse.y - 12;
  if (x + w > 1276) x = mouse.x - w - 8;
  if (y < 8) y = mouse.y + 20;
  ctx.fillStyle = 'rgba(43, 26, 78, 0.9)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 22, 6);
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillText(text, x + 8, y + 15);
}

function canvasPos(ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - r.left) / r.width) * 1280,
    y: ((ev.clientY - r.top) / r.height) * 480,
  };
}

function updateHover(pos) {
  mouse = pos;
  const list = hotspotList(flags);
  hover = pos.y < 380 ? hotspotAt(list, pos.x, pos.y) : null;
  canvas.style.cursor = hover ? 'pointer' : 'default';
  if (pos.y >= 432) {
    const slot = slotAt(flags, pos.x, pos.y);
    if (slot) canvas.style.cursor = 'pointer';
  }
}

canvas.addEventListener('mousemove', (ev) => updateHover(canvasPos(ev)));
canvas.addEventListener('mouseleave', () => {
  mouse = { x: -1, y: -1 };
  hover = null;
  canvas.style.cursor = 'default';
});

canvas.addEventListener('click', (ev) => {
  const pos = canvasPos(ev);
  // Play Again button on the end panel.
  if (flags.won && flags.winT >= 1 && pos.x >= 540 && pos.x <= 740 && pos.y >= 216 && pos.y <= 248) {
    flags = freshFlags();
    lineKey = 'intro';
    selected = null;
    return;
  }
  // Inventory slots select and deselect.
  if (pos.y >= 432) {
    const slot = slotAt(flags, pos.x, pos.y);
    if (slot) {
      selected = selected === slot.id ? null : slot.id;
      return;
    }
  }
  // Hotspots in the scene.
  if (pos.y < 380) {
    const list = hotspotList(flags);
    const hit = hotspotAt(list, pos.x, pos.y);
    if (hit) {
      lineKey = clickHotspot(flags, hit.id, selected);
      if (hit.id === 'spool') selected = null;
    }
  }
});

function frame(now) {
  const t = shotName ? SHOT_T : now;
  tickWin(flags, shotName ? 0 : now - lastT);
  lastT = now;
  render(t);
  if (shotName && !shotReady) {
    shotReady = true;
    window.__shotReady = true;
  }
  if (!shotName) requestAnimationFrame(frame);
}

// Staged shots render once, at the frozen time; live play animates.
if (shotName) {
  lastT = SHOT_T;
  render(SHOT_T);
  window.__shotReady = true;
  shotReady = true;
} else {
  requestAnimationFrame(frame);
}

// The driver API: what the play-test and the screenshot states read.
window.__kite = {
  state() {
    return {
      screen: flags.won ? 'end' : 'play',
      flags: { ...flags },
      lineKey,
      selected,
      inventory: inventorySlots(flags).map((s) => s.id),
      objective: objectiveFor(flags),
      dialogue: line(),
    };
  },
  hotspots() {
    return hotspotList(flags).map((h) => ({ id: h.id, name: h.name, rect: h.rect }));
  },
  slots() {
    return inventorySlots(flags);
  },
};
