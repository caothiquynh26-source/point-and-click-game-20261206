// Dialogue: every line Bram and the game ever say, and the bar that
// shows them. Bram remembers what the player did — his lines change with
// the story flags, so the same click says something new after progress.

// speaker, text
export const LINES = {
  intro: ['Master Bram', 'The festival kite tore in the morning wind. Thread will stitch her, glue will seal her — the spool is on my bench.'],
  spool: ['Master Bram', 'Good thread — strong as a promise. Take it, and mind the needle’s eye.'],
  kitePlain: ['Master Bram', 'The tear runs right through her. She needs thread first, then glue.'],
  kiteThreaded: ['Master Bram', 'Stitched tight as a drum. Now seal the seam with glue, or the wind will find it.'],
  kiteMended: ['Master Bram', 'She’s whole again! The wind is waiting — unlock the roof door with your brass key.'],
  kiteDone: ['Master Bram', 'A kite that flies is a promise kept. Look at her go!'],
  doorLocked: ['Master Bram', 'Not yet — mend the kite first, then we’ll let her fly.'],
  doorKeyHint: ['Master Bram', 'The door takes the brass key. Select it in your satchel first, then click the door.'],
  doorOpen: ['Master Bram', 'There she goes! Fly straight, little one.'],
  bramStart: ['Master Bram', 'Forty years I’ve mended kites on this roof, and not one has ever stayed down.'],
  bramThread: ['Master Bram', 'You’ve got the thread. Stitch along the tear, neat as a hem.'],
  bramGlue: ['Master Bram', 'One thin line of glue along the seam. Too much and she’ll fly heavy.'],
  bramMended: ['Master Bram', 'She’s ready. The door, the key, the wind — that’s all that’s left.'],
  bramWon: ['Master Bram', 'Best kite I ever mended. And I only watched!'],
  wrongItem: ['Master Bram', 'That won’t do there. Try the right tool for the job.'],
  spoolGone: ['Master Bram', 'The spool’s in your satchel now. Stitch the tear with it.'],
};

// Pick the line for a click on a hotspot, given the story flags and the
// selected inventory item (or null when nothing is selected).
export function lineFor(flags, hotspotId, selectedId) {
  if (hotspotId === 'spool') return LINES.spool;
  if (hotspotId === 'bram') {
    if (flags.won) return LINES.bramWon;
    if (flags.mended) return LINES.bramMended;
    if (flags.stitched) return LINES.bramGlue;
    if (flags.hasThread) return LINES.bramThread;
    return LINES.bramStart;
  }
  if (hotspotId === 'kite') {
    if (flags.mended) return LINES.kiteDone;
    if (selectedId === 'thread' && !flags.stitched) return LINES.kiteThreaded;
    if (selectedId === 'glue' && flags.stitched && !flags.glued) return LINES.kiteMended;
    if (selectedId && selectedId !== 'thread' && selectedId !== 'glue') return LINES.wrongItem;
    return LINES.kitePlain;
  }
  if (hotspotId === 'door') {
    if (flags.won) return LINES.doorOpen;
    if (!flags.mended) return LINES.doorLocked;
    if (selectedId === 'key') return LINES.doorOpen;
    return LINES.doorKeyHint;
  }
  return LINES.intro;
}

// The objective line at the top of the scene, always telling the player
// the next thing to do.
export function objectiveFor(flags) {
  if (flags.won) return 'The kite is flying again!';
  if (flags.mended) return 'Unlock the roof door with the brass key.';
  if (flags.stitched) return 'Seal the seam with glue.';
  if (flags.hasThread) return 'Stitch the tear with the thread.';
  return 'Mend the festival kite before dusk.';
}

// Draw the parchment dialogue bar across the bottom of the scene.
export function drawDialogueBar(ctx, line) {
  const y = 380;
  ctx.fillStyle = '#f7e8c8';
  ctx.fillRect(0, y, 1280, 52);
  ctx.fillStyle = '#c9a86a';
  ctx.fillRect(0, y, 1280, 3);
  ctx.fillStyle = '#8a4a20';
  ctx.fillRect(0, y + 49, 1280, 3);
  ctx.fillStyle = '#a8432a';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(line[0].toUpperCase(), 24, y + 20);
  ctx.fillStyle = '#3a2418';
  ctx.font = '19px Georgia, serif';
  wrapText(ctx, line[1], 24, y + 42, 1232, 22);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, cy);
}
