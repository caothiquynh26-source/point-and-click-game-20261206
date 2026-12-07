// Seeded randomness for The Kite Mender: every cloud, bird and wobble
// comes from one fixed seed, so two runs with the same seed paint the
// same sky. No Math.random anywhere in the game.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A small helper: pick a value in [min, max) from a seeded stream.
export function range(rand, min, max) {
  return min + rand() * (max - min);
}

// Smooth wobble for idle motion: a sum of sines, deterministic in t.
export function wobble(t, speed, amp, phase) {
  return amp * (Math.sin(t * speed + phase) + 0.5 * Math.sin(t * speed * 2.3 + phase * 2));
}
