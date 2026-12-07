// The inventory strip: the player's satchel, always visible at the
// bottom of the screen. It starts with two objects — the brass key and
// the tin of glue — and gains the spool of thread when the player picks
// it up. Click an item to select it, then click a hotspot to use it.

export const ITEMS = {
  key: { name: 'Brass key', hint: 'Unlocks the roof door' },
  glue: { name: 'Glue tin', hint: 'Seals the kite’s seam' },
  thread: { name: 'Spool of thread', hint: 'Stitches the torn kite' },
};

const SLOT = { x0: 40, y: 440, w: 64, h: 34, gap: 12 };

export function inventorySlots(flags) {
  const ids = ['key', 'glue'];
  if (flags.hasThread) ids.push('thread');
  return ids.map((id, i) => ({
    id,
    x: SLOT.x0 + i * (SLOT.w + SLOT.gap),
    y: SLOT.y,
    w: SLOT.w,
    h: SLOT.h,
  }));
}

export function slotAt(flags, x, y) {
  for (const s of inventorySlots(flags)) {
    if (x >= s.x && x < s.x + s.w && y >= s.y && y < s.y + s.h) return s;
  }
  return null;
}

function drawKeyIcon(ctx, x, y, s) {
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 7 * s, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 6 * s, y + 4 * s);
  ctx.lineTo(x + 16 * s, y + 12 * s);
  ctx.moveTo(x + 12 * s, y + 8 * s);
  ctx.lineTo(x + 14 * s, y + 4 * s);
  ctx.stroke();
}

function drawGlueIcon(ctx, x, y, s) {
  ctx.fillStyle = '#7a8a9a';
  ctx.fillRect(x - 9 * s, y - 8 * s, 18 * s, 16 * s);
  ctx.fillStyle = '#a8432a';
  ctx.fillRect(x - 9 * s, y - 8 * s, 18 * s, 6 * s);
  ctx.fillStyle = '#f2e3c0';
  ctx.fillRect(x - 3 * s, y - 11 * s, 6 * s, 4 * s);
}

function drawThreadIcon(ctx, x, y, s) {
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.ellipse(x, y, 11 * s, 8 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#a8432a';
  ctx.lineWidth = 2;
  for (let i = -1; i <= 1; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x - 10 * s, y + i * 4 * s);
    ctx.lineTo(x + 10 * s, y + i * 4 * s);
    ctx.stroke();
  }
  ctx.strokeStyle = '#a8432a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x + 10 * s, y + 6 * s);
  ctx.quadraticCurveTo(x + 18 * s, y + 12 * s, x + 8 * s, y + 14 * s);
  ctx.stroke();
}

export function drawItemIcon(ctx, id, x, y, s) {
  if (id === 'key') drawKeyIcon(ctx, x, y, s);
  else if (id === 'glue') drawGlueIcon(ctx, x, y, s);
  else if (id === 'thread') drawThreadIcon(ctx, x, y, s);
}

// The strip itself: dark wood, slots with icons, the selected slot in
// gold, and a quiet hint on the right.
export function drawInventory(ctx, flags, selectedId) {
  ctx.fillStyle = '#4a3226';
  ctx.fillRect(0, 432, 1280, 48);
  ctx.fillStyle = '#6e4a30';
  ctx.fillRect(0, 432, 1280, 3);
  for (const s of inventorySlots(flags)) {
    const selected = s.id === selectedId;
    ctx.fillStyle = selected ? '#6e4a30' : '#3a2418';
    ctx.beginPath();
    ctx.roundRect(s.x, s.y, s.w, s.h, 6);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd98a' : '#8a6a4a';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.stroke();
    drawItemIcon(ctx, s.id, s.x + s.w / 2, s.y + s.h / 2, 1);
  }
  // Name of the selected item, so the player always knows what is in hand.
  if (selectedId) {
    ctx.fillStyle = '#ffd98a';
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText(`Holding: ${ITEMS[selectedId].name} — ${ITEMS[selectedId].hint}`, 300, 462);
  } else {
    ctx.fillStyle = 'rgba(242, 227, 192, 0.75)';
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText('Click an item, then click where to use it.', 300, 462);
  }
}
