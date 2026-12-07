// The story: a small state machine over five flags. The puzzle is a
// chain, not a combination hunt — each step follows from what Bram said:
// thread stitches the tear, glue seals the seam, the brass key opens
// the roof door, and then the kite flies.

export function freshFlags() {
  return {
    hasThread: false,
    stitched: false,
    glued: false,
    mended: false,
    doorOpen: false,
    won: false,
    winT: 0, // 0..1, the kite's flight once the door opens
  };
}

// Apply a click on a hotspot. Returns the dialogue line key to show.
export function clickHotspot(flags, hotspotId, selectedId) {
  if (hotspotId === 'spool') {
    if (!flags.hasThread) {
      flags.hasThread = true;
      return 'spool';
    }
    return 'spoolGone';
  }
  if (hotspotId === 'kite') {
    if (flags.mended) return 'kiteDone';
    if (selectedId === 'thread' && !flags.stitched) {
      flags.stitched = true;
      return 'kiteThreaded';
    }
    if (selectedId === 'glue' && flags.stitched && !flags.glued) {
      flags.glued = true;
      flags.mended = true;
      return 'kiteMended';
    }
    if (selectedId === 'thread' && flags.stitched) return 'kiteThreaded';
    if (selectedId === 'glue' && !flags.stitched) return 'kitePlain';
    if (selectedId && selectedId !== 'thread' && selectedId !== 'glue') return 'wrongItem';
    return 'kitePlain';
  }
  if (hotspotId === 'door') {
    if (flags.won) return 'doorOpen';
    if (selectedId === 'key' && flags.mended) {
      flags.doorOpen = true;
      flags.won = true;
      return 'doorOpen';
    }
    if (!flags.mended) return 'doorLocked';
    return 'doorKeyHint';
  }
  if (hotspotId === 'bram') {
    if (flags.won) return 'bramWon';
    if (flags.mended) return 'bramMended';
    if (flags.stitched) return 'bramGlue';
    if (flags.hasThread) return 'bramThread';
    return 'bramStart';
  }
  return 'intro';
}

// Advance the win animation: the kite climbs from the roof into the sky
// over about two seconds. dt is in milliseconds.
export function tickWin(flags, dt) {
  if (flags.won && flags.winT < 1) {
    flags.winT = Math.min(1, flags.winT + dt / 2000);
  }
}

// Where the kite is drawn: on its crate until the win, then climbing
// into the sky as winT goes 0..1.
export function kitePosition(flags) {
  if (!flags.won) return { x: 758, y: 250, scale: 1 };
  const e = 1 - (1 - flags.winT) * (1 - flags.winT);
  return {
    x: 758 - e * 260,
    y: 250 - e * 190,
    scale: 1 - e * 0.45,
  };
}

// The four staged states the screenshot driver asks for. Each one is a
// complete, honest state of the real game — no special rendering path.
export function shotState(name) {
  const flags = freshFlags();
  if (name === 'cover' || name === 'start') {
    return { flags, lineKey: 'intro', selected: null };
  }
  if (name === 'thread') {
    flags.hasThread = true;
    return { flags, lineKey: 'spool', selected: 'thread' };
  }
  if (name === 'mended') {
    flags.hasThread = true;
    flags.stitched = true;
    flags.glued = true;
    flags.mended = true;
    return { flags, lineKey: 'kiteMended', selected: null };
  }
  if (name === 'flight' || name === 'end') {
    flags.hasThread = true;
    flags.stitched = true;
    flags.glued = true;
    flags.mended = true;
    flags.doorOpen = true;
    flags.won = true;
    flags.winT = 1;
    return { flags, lineKey: 'doorOpen', selected: null };
  }
  return { flags, lineKey: 'intro', selected: null };
}
