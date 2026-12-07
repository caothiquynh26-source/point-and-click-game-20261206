// The painted rooftop: golden-hour sky, distant skyline, terracotta roof,
// workbench, clothesline and the locked roof door. Everything is drawn
// with canvas paths and gradients — no image files, no network. The paint
// functions take (ctx, t, flags) so a frozen t paints a frozen picture.

export const SCENE = { w: 1280, h: 380, floorY: 300 };

// Clouds and birds are placed once from the seeded stream, so the sky
// never changes between runs with the same seed.
export function makeSky(rand) {
  const clouds = [];
  for (let i = 0; i < 3; i += 1) {
    clouds.push({
      x: 120 + rand() * 1000,
      y: 42 + rand() * 110,
      s: 0.7 + rand() * 0.8,
      speed: 4 + rand() * 5,
    });
  }
  const birds = [];
  for (let i = 0; i < 3; i += 1) {
    birds.push({ x: 300 + rand() * 700, y: 60 + rand() * 90, s: 0.8 + rand() * 0.5 });
  }
  return { clouds, birds };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function paintSky(ctx, t, sky) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE.h);
  g.addColorStop(0, '#2b1a4e');
  g.addColorStop(0.42, '#7a3a63');
  g.addColorStop(0.72, '#d9705f');
  g.addColorStop(1, '#f6b25e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE.w, SCENE.h);

  // Low sun, pale gold, with a soft halo.
  const halo = ctx.createRadialGradient(1060, 95, 8, 1060, 95, 150);
  halo.addColorStop(0, 'rgba(255, 217, 138, 0.85)');
  halo.addColorStop(0.5, 'rgba(255, 190, 110, 0.25)');
  halo.addColorStop(1, 'rgba(255, 190, 110, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(880, -55, 360, 300);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(1060, 95, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 240, 200, 0.9)';
  ctx.beginPath();
  ctx.arc(1046, 82, 34, 0, Math.PI * 2);
  ctx.fill();

  // Slow clouds, drifting with t (frozen when t is frozen).
  ctx.fillStyle = 'rgba(255, 222, 192, 0.8)';
  for (const c of sky.clouds) {
    const cx = ((c.x + t * 0.001 * c.speed) % 1400) - 60;
    ctx.beginPath();
    ctx.ellipse(cx, c.y, 62 * c.s, 15 * c.s, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 34 * c.s, c.y + 6, 44 * c.s, 12 * c.s, 0, 0, Math.PI * 2);
    ctx.ellipse(cx - 38 * c.s, c.y + 7, 36 * c.s, 10 * c.s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Birds, far away, wings mid-flap.
  ctx.strokeStyle = 'rgba(43, 26, 78, 0.85)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (const b of sky.birds) {
    const flap = Math.sin(t * 0.004 + b.x) * 4;
    const bx = ((b.x + t * 0.008) % 1350) - 35;
    ctx.beginPath();
    ctx.moveTo(bx - 9 * b.s, b.y + flap);
    ctx.quadraticCurveTo(bx, b.y - 5 * b.s, bx, b.y);
    ctx.quadraticCurveTo(bx, b.y - 5 * b.s, bx + 9 * b.s, b.y + flap);
    ctx.stroke();
  }
}

export function paintSkyline(ctx) {
  // Distant rooftops, one dark violet silhouette with a water tower.
  ctx.fillStyle = '#3a2350';
  const roofs = [
    [0, 262, 120, 38], [110, 248, 150, 52], [250, 268, 110, 32],
    [350, 240, 170, 60], [510, 264, 130, 36], [630, 250, 150, 50],
    [770, 270, 120, 30], [880, 244, 160, 56], [1030, 266, 130, 34],
    [1150, 252, 130, 48],
  ];
  for (const [x, y, w, h] of roofs) ctx.fillRect(x, y, w, h);
  // Chimneys and a water tower give the skyline its silhouette.
  ctx.fillRect(140, 228, 14, 24);
  ctx.fillRect(400, 218, 16, 26);
  ctx.fillRect(900, 224, 14, 24);
  ctx.fillRect(120, 196, 10, 68);
  ctx.fillRect(178, 196, 10, 68);
  ctx.beginPath();
  ctx.ellipse(149, 192, 46, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(103, 208, 92, 6);
  // Windows, a few lit, warm against the dusk.
  ctx.fillStyle = 'rgba(255, 205, 120, 0.85)';
  for (const [x, y] of [[140, 262], [300, 252], [420, 256], [680, 264], [930, 258], [1190, 264]]) {
    ctx.fillRect(x, y, 8, 10);
  }
}

export function paintRoof(ctx) {
  // Terracotta roof tiles, warm and worn, with a low parapet at the back.
  ctx.fillStyle = '#8a4a30';
  ctx.fillRect(0, 292, SCENE.w, 12);
  ctx.fillStyle = '#b4623a';
  ctx.fillRect(0, 304, SCENE.w, SCENE.h - 304);
  ctx.strokeStyle = 'rgba(90, 40, 20, 0.55)';
  ctx.lineWidth = 2;
  for (let y = 322; y < SCENE.h; y += 18) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(SCENE.w, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(90, 40, 20, 0.35)';
  for (let x = 20; x < SCENE.w; x += 46) {
    ctx.beginPath();
    ctx.moveTo(x, 304);
    ctx.lineTo(x - 14, SCENE.h);
    ctx.stroke();
  }
  // Long shadows from the low sun.
  ctx.fillStyle = 'rgba(60, 25, 10, 0.18)';
  ctx.beginPath();
  ctx.moveTo(0, 304);
  ctx.lineTo(420, 304);
  ctx.lineTo(300, SCENE.h);
  ctx.lineTo(0, SCENE.h);
  ctx.closePath();
  ctx.fill();
}

export function paintBench(ctx) {
  // The workbench: thick planks, two legs, a small vise and scattered tools.
  ctx.fillStyle = '#5d3a1e';
  ctx.fillRect(72, 336, 16, 44);
  ctx.fillRect(368, 336, 16, 44);
  ctx.fillStyle = '#8a5a34';
  ctx.fillRect(60, 318, 336, 20);
  ctx.fillStyle = '#a06a3e';
  ctx.fillRect(60, 318, 336, 6);
  ctx.strokeStyle = 'rgba(60, 35, 15, 0.6)';
  ctx.lineWidth = 1.5;
  for (const y of [326, 332]) {
    ctx.beginPath();
    ctx.moveTo(64, y);
    ctx.lineTo(392, y);
    ctx.stroke();
  }
  // Vise at the right end of the bench.
  ctx.fillStyle = '#4a4a55';
  ctx.fillRect(356, 296, 26, 22);
  ctx.fillStyle = '#6a6a78';
  ctx.fillRect(360, 290, 18, 8);
  // Hammer and a small brush, lying flat on the bench top.
  ctx.strokeStyle = '#7a4a22';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(300, 316);
  ctx.lineTo(344, 312);
  ctx.stroke();
  ctx.fillStyle = '#55555f';
  ctx.fillRect(340, 306, 16, 12);
  ctx.fillStyle = '#c9a86a';
  ctx.fillRect(96, 310, 26, 5);
  ctx.fillStyle = '#8a6a3e';
  ctx.fillRect(90, 308, 8, 9);
  // Terracotta pot with a green sprout beside the bench.
  ctx.fillStyle = '#a85a34';
  ctx.beginPath();
  ctx.moveTo(420, 344);
  ctx.lineTo(452, 344);
  ctx.lineTo(446, 378);
  ctx.lineTo(426, 378);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3f7a3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(436, 344);
  ctx.quadraticCurveTo(428, 322, 414, 314);
  ctx.moveTo(436, 344);
  ctx.quadraticCurveTo(444, 320, 458, 312);
  ctx.moveTo(436, 344);
  ctx.quadraticCurveTo(436, 318, 436, 306);
  ctx.stroke();
}

export function paintSpool(ctx) {
  // The spool of thread on the bench: a gold cylinder wrapped in red
  // thread, with one loose end curling across the planks. Drawn only
  // until the player picks it up.
  const x = 225;
  const y = 306;
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.ellipse(x, y, 17, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#a8432a';
  ctx.lineWidth = 2;
  for (let i = -1; i <= 1; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x - 15, y + i * 4);
    ctx.lineTo(x + 15, y + i * 4);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a5a34';
  ctx.fillRect(x - 20, y - 4, 4, 8);
  ctx.fillRect(x + 16, y - 4, 4, 8);
  // Loose thread curling off the spool across the bench.
  ctx.strokeStyle = '#a8432a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 16, y + 8);
  ctx.quadraticCurveTo(x + 34, y + 12, x + 44, y + 6);
  ctx.stroke();
}

export function paintClothesline(ctx, t) {
  // A line strung across the top right, a red flag and a paper lantern.
  const sway = Math.sin(t * 0.0012) * 2;
  ctx.strokeStyle = '#2b1a4e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(850, 66);
  ctx.quadraticCurveTo(1050, 84, 1250, 70);
  ctx.stroke();
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.moveTo(960, 74);
  ctx.lineTo(984, 74);
  ctx.lineTo(972, 104 + sway);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f7e8c8';
  ctx.beginPath();
  ctx.moveTo(1120, 78);
  ctx.lineTo(1144, 78);
  ctx.lineTo(1132, 106 - sway);
  ctx.closePath();
  ctx.fill();
  // Paper lantern, glowing warm.
  const glow = ctx.createRadialGradient(1206, 96, 2, 1206, 96, 26);
  glow.addColorStop(0, 'rgba(255, 205, 120, 0.9)');
  glow.addColorStop(1, 'rgba(255, 205, 120, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(1176, 66, 60, 60);
  ctx.fillStyle = '#f2a65a';
  ctx.beginPath();
  ctx.ellipse(1206, 96, 11, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a4a20';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(1206, 96, 11, 14, 0, 0, Math.PI * 2);
  ctx.stroke();
}

export function paintDoor(ctx, open) {
  // The arched roof door on the right, planks and brass, locked until the
  // kite is mended. When open, warm light spills out.
  ctx.fillStyle = '#3a2350';
  ctx.beginPath();
  ctx.moveTo(1052, 380);
  ctx.lineTo(1052, 196);
  ctx.quadraticCurveTo(1136, 128, 1220, 196);
  ctx.lineTo(1220, 380);
  ctx.closePath();
  ctx.fill();
  if (open) {
    const light = ctx.createLinearGradient(1076, 160, 1076, 380);
    light.addColorStop(0, '#ffd98a');
    light.addColorStop(1, '#f2a65a');
    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.moveTo(1076, 380);
    ctx.lineTo(1076, 210);
    ctx.quadraticCurveTo(1136, 156, 1196, 210);
    ctx.lineTo(1196, 380);
    ctx.closePath();
    ctx.fill();
    // Light spilling onto the roof.
    ctx.fillStyle = 'rgba(255, 205, 120, 0.35)';
    ctx.beginPath();
    ctx.moveTo(1076, 380);
    ctx.lineTo(1196, 380);
    ctx.lineTo(1240, 380);
    ctx.lineTo(1030, 380);
    ctx.closePath();
    ctx.fill();
    return;
  }
  ctx.fillStyle = '#6e4526';
  ctx.beginPath();
  ctx.moveTo(1076, 380);
  ctx.lineTo(1076, 210);
  ctx.quadraticCurveTo(1136, 156, 1196, 210);
  ctx.lineTo(1196, 380);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(40, 20, 8, 0.7)';
  ctx.lineWidth = 2;
  for (const x of [1106, 1136, 1166]) {
    ctx.beginPath();
    ctx.moveTo(x, 380);
    ctx.lineTo(x, 176);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(1076, 260);
  ctx.lineTo(1196, 260);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(1076, 320);
  ctx.lineTo(1196, 320);
  ctx.stroke();
  // Brass keyhole and the padlock that holds the door shut.
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(1136, 268, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(1133, 272, 6, 10);
  ctx.fillStyle = '#8a8a96';
  roundRect(ctx, 1152, 292, 26, 22, 4);
  ctx.fill();
  ctx.strokeStyle = '#8a8a96';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(1165, 292, 9, Math.PI, 0);
  ctx.stroke();
}

export function paintKite(ctx, t, state, fly = null) {
  // The festival kite, leaning on a crate: a diamond of cream paper with
  // a red border, a tail of three bows, and — until it is mended — a
  // jagged tear with one corner flapping in the wind. When `fly` is
  // given, the kite is drawn mid-flight at that spot and scale, and the
  // crate stays behind on the roof.
  const cx = 758;
  const cy = 250;
  if (!fly) {
    // Crate it leans on.
    ctx.fillStyle = '#7a4a22';
    ctx.fillRect(700, 330, 120, 50);
    ctx.strokeStyle = 'rgba(50, 25, 8, 0.6)';
    ctx.lineWidth = 2;
    ctx.strokeRect(700, 330, 120, 50);
    ctx.beginPath();
    ctx.moveTo(700, 355);
    ctx.lineTo(820, 355);
    ctx.stroke();
  }
  ctx.save();
  if (fly) {
    ctx.translate(fly.x, fly.y);
    ctx.scale(fly.scale, fly.scale);
    ctx.translate(-cx, -cy);
  }
  const flap = state.mended ? 0 : Math.sin(t * 0.006) * 5;
  // Glow once mended.
  if (state.mended) {
    const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, 120);
    glow.addColorStop(0, 'rgba(255, 230, 150, 0.55)');
    glow.addColorStop(1, 'rgba(255, 230, 150, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(cx - 120, cy - 120, 240, 240);
  }
  // Diamond body.
  ctx.fillStyle = '#f7e3c0';
  ctx.beginPath();
  ctx.moveTo(cx, cy - 92);
  ctx.lineTo(cx + 62, cy);
  ctx.lineTo(cx, cy + 92);
  ctx.lineTo(cx - 62, cy);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 5;
  ctx.stroke();
  // Cross spars.
  ctx.strokeStyle = '#8a5a34';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 92);
  ctx.lineTo(cx, cy + 92);
  ctx.moveTo(cx - 62, cy);
  ctx.lineTo(cx + 62, cy);
  ctx.stroke();
  // The tear: a dark jagged rip across the lower right panel.
  if (!state.glued) {
    ctx.fillStyle = '#5a2a1a';
    ctx.beginPath();
    ctx.moveTo(cx + 8, cy + 18);
    ctx.lineTo(cx + 30, cy + 34);
    ctx.lineTo(cx + 18, cy + 44);
    ctx.lineTo(cx + 40, cy + 58);
    ctx.lineTo(cx + 14, cy + 62);
    ctx.lineTo(cx + 26, cy + 76);
    ctx.lineTo(cx - 2, cy + 52);
    ctx.closePath();
    ctx.fill();
    // One loose corner flapping.
    if (!state.stitched) {
      ctx.fillStyle = '#f7e3c0';
      ctx.beginPath();
      ctx.moveTo(cx + 40, cy + 58);
      ctx.lineTo(cx + 62, cy + 30 + flap);
      ctx.lineTo(cx + 46, cy + 78);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#c0392b';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  // Stitches along the tear once threaded.
  if (state.stitched) {
    ctx.strokeStyle = '#3f7a3a';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 5; i += 1) {
      const y = cy + 26 + i * 11;
      ctx.beginPath();
      ctx.moveTo(cx + 6, y);
      ctx.lineTo(cx + 34, y + 5);
      ctx.stroke();
    }
  }
  // Glossy glue seal over the seam.
  if (state.glued) {
    ctx.fillStyle = 'rgba(255, 250, 220, 0.5)';
    ctx.beginPath();
    ctx.ellipse(cx + 20, cy + 50, 26, 12, 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Tail with three bows, swaying gently.
  const sway = Math.sin(t * 0.002) * 4;
  ctx.strokeStyle = '#8a5a34';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy + 92);
  ctx.quadraticCurveTo(cx + sway, cy + 130, cx + sway * 1.5, cy + 158);
  ctx.stroke();
  ctx.fillStyle = '#c0392b';
  for (const [bx, by] of [[cx + sway * 0.5, cy + 112], [cx + sway, cy + 134], [cx + sway * 1.5, cy + 156]]) {
    ctx.beginPath();
    ctx.moveTo(bx - 8, by - 4);
    ctx.lineTo(bx + 8, by - 4);
    ctx.lineTo(bx, by + 8);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
