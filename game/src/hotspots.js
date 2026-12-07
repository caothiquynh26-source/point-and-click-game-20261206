// The hotspots: what the player can click. Each one knows its rectangle,
// its name, and how it should glow when the mouse is over it. The kite,
// the spool, the door and Bram himself are the four clickable things in
// the scene; the spool vanishes once it is picked up.

// Order matters: later entries draw their glow on top.
export function hotspotList(flags) {
  const list = [
    {
      id: 'kite',
      name: 'Torn kite',
      rect: { x: 690, y: 150, w: 150, h: 200 },
    },
    {
      id: 'bram',
      name: 'Master Bram',
      rect: { x: 440, y: 130, w: 110, h: 250 },
    },
    {
      id: 'door',
      name: 'Roof door',
      rect: { x: 1052, y: 140, w: 168, h: 240 },
    },
  ];
  if (!flags.hasThread) {
    list.push({
      id: 'spool',
      name: 'Spool of thread',
      rect: { x: 170, y: 280, w: 110, h: 60 },
    });
  }
  return list;
}

export function hotspotAt(list, x, y) {
  for (let i = list.length - 1; i >= 0; i -= 1) {
    const h = list[i];
    if (x >= h.rect.x && x < h.rect.x + h.rect.w && y >= h.rect.y && y < h.rect.y + h.rect.h) {
      return h;
    }
  }
  return null;
}

// A soft golden outline that breathes with t, so a hotspot reads as
// usable without shouting.
export function drawHotspotGlow(ctx, t, hotspot) {
  const pulse = 0.55 + 0.35 * Math.sin(t * 0.004);
  const r = hotspot.rect;
  ctx.save();
  ctx.strokeStyle = `rgba(255, 220, 140, ${pulse})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 7]);
  ctx.lineDashOffset = -t * 0.01;
  ctx.beginPath();
  ctx.roundRect(r.x - 6, r.y - 6, r.w + 12, r.h + 12, 12);
  ctx.stroke();
  ctx.restore();
}

// The little sparkle that marks each hotspot even before the mouse
// arrives, so the scene reads as a point and click game at a glance.
export function drawHotspotSparkles(ctx, t, list) {
  for (const h of list) {
    const r = h.rect;
    const sx = r.x + r.w - 14;
    const sy = r.y + 10;
    const tw = 0.5 + 0.5 * Math.sin(t * 0.005 + r.x);
    ctx.fillStyle = `rgba(255, 230, 160, ${0.45 + 0.45 * tw})`;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 7);
    ctx.lineTo(sx + 2.5, sy - 2.5);
    ctx.lineTo(sx + 7, sy);
    ctx.lineTo(sx + 2.5, sy + 2.5);
    ctx.lineTo(sx, sy + 7);
    ctx.lineTo(sx - 2.5, sy + 2.5);
    ctx.lineTo(sx - 7, sy);
    ctx.lineTo(sx - 2.5, sy - 2.5);
    ctx.closePath();
    ctx.fill();
  }
}
