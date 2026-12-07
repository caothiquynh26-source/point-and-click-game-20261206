// Master Bram, the kite mender: a round old man in a rust-red apron and
// a tall brown hat, white beard, kind eyes. He stands by the bench and
// bobs gently; when the kite flies he raises one arm to wave.
export function drawBram(ctx, t, flags) {
  const x = 492;
  const feetY = 380;
  const bob = Math.sin(t * 0.0016) * 2;
  const waving = flags.won;

  // Shadow.
  ctx.fillStyle = 'rgba(40, 15, 5, 0.3)';
  ctx.beginPath();
  ctx.ellipse(x, feetY - 2, 46, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs and boots.
  ctx.fillStyle = '#4a3226';
  ctx.fillRect(x - 26, feetY - 58, 20, 58);
  ctx.fillRect(x + 6, feetY - 58, 20, 58);
  ctx.fillStyle = '#2b1a12';
  ctx.beginPath();
  ctx.ellipse(x - 16, feetY - 4, 14, 6, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 16, feetY - 4, 14, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body: a round rust-red apron over a cream shirt.
  ctx.fillStyle = '#f2e3c0';
  ctx.beginPath();
  ctx.ellipse(x, feetY - 108 + bob, 42, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a8432a';
  ctx.beginPath();
  ctx.moveTo(x - 34, feetY - 140 + bob);
  ctx.quadraticCurveTo(x, feetY - 152 + bob, x + 34, feetY - 140 + bob);
  ctx.lineTo(x + 30, feetY - 56);
  ctx.quadraticCurveTo(x, feetY - 48, x - 30, feetY - 56);
  ctx.closePath();
  ctx.fill();
  // Apron pocket and a spool peeking out of it.
  ctx.fillStyle = '#8a3520';
  ctx.fillRect(x - 12, feetY - 92 + bob, 24, 18);
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(x, feetY - 96 + bob, 6, 0, Math.PI * 2);
  ctx.fill();

  // Arms: left arm rests, right arm waves when the kite flies.
  ctx.strokeStyle = '#f2e3c0';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 34, feetY - 128 + bob);
  ctx.quadraticCurveTo(x - 52, feetY - 100 + bob, x - 44, feetY - 76 + bob);
  ctx.stroke();
  ctx.beginPath();
  if (waving) {
    const wave = Math.sin(t * 0.008) * 10;
    ctx.moveTo(x + 34, feetY - 128 + bob);
    ctx.quadraticCurveTo(x + 62, feetY - 168 + bob, x + 52 + wave, feetY - 196 + bob);
  } else {
    ctx.moveTo(x + 34, feetY - 128 + bob);
    ctx.quadraticCurveTo(x + 52, feetY - 100 + bob, x + 44, feetY - 76 + bob);
  }
  ctx.stroke();
  // Hands.
  ctx.fillStyle = '#e8b88a';
  ctx.beginPath();
  ctx.arc(x - 44, feetY - 74 + bob, 7, 0, Math.PI * 2);
  ctx.fill();
  if (waving) {
    const wave = Math.sin(t * 0.008) * 10;
    ctx.beginPath();
    ctx.arc(x + 52 + wave, feetY - 198 + bob, 7, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(x + 44, feetY - 74 + bob, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Head, beard and tall hat.
  ctx.fillStyle = '#e8b88a';
  ctx.beginPath();
  ctx.arc(x, feetY - 168 + bob, 24, 0, Math.PI * 2);
  ctx.fill();
  // White beard, round and full.
  ctx.fillStyle = '#f4f0e8';
  ctx.beginPath();
  ctx.moveTo(x - 20, feetY - 158 + bob);
  ctx.quadraticCurveTo(x - 24, feetY - 128 + bob, x, feetY - 122 + bob);
  ctx.quadraticCurveTo(x + 24, feetY - 128 + bob, x + 20, feetY - 158 + bob);
  ctx.quadraticCurveTo(x, feetY - 148 + bob, x - 20, feetY - 158 + bob);
  ctx.fill();
  // Eyes, smiling; a round nose.
  ctx.fillStyle = '#2b1a12';
  ctx.beginPath();
  ctx.arc(x - 9, feetY - 172 + bob, 2.5, 0, Math.PI * 2);
  ctx.arc(x + 9, feetY - 172 + bob, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d99a6a';
  ctx.beginPath();
  ctx.arc(x, feetY - 164 + bob, 4, 0, Math.PI * 2);
  ctx.fill();
  // Tall brown hat with a copper band.
  ctx.fillStyle = '#6e4526';
  ctx.beginPath();
  ctx.moveTo(x - 26, feetY - 182 + bob);
  ctx.quadraticCurveTo(x - 22, feetY - 214 + bob, x, feetY - 214 + bob);
  ctx.quadraticCurveTo(x + 22, feetY - 214 + bob, x + 26, feetY - 182 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(x - 24, feetY - 190 + bob, 48, 6);
  ctx.fillStyle = '#5d3a1e';
  ctx.beginPath();
  ctx.ellipse(x, feetY - 182 + bob, 34, 7, 0, 0, Math.PI * 2);
  ctx.fill();
}
