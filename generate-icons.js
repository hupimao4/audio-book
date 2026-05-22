// Run with: node generate-icons.js
const { createCanvas } = require('canvas');
const fs = require('fs');

const sizes = [72, 96, 128, 192, 512];

for (const size of sizes) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const r = size * 0.18;

  // Background
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#C8A050');
  grad.addColorStop(1, '#8B6030');
  ctx.fillStyle = grad;
  roundRect(ctx, 0, 0, size, size, r);
  ctx.fill();

  // Book icon
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  const bw = size * 0.52, bh = size * 0.62;
  const bx = (size - bw) / 2, by = (size - bh) / 2;
  roundRect(ctx, bx, by, bw, bh, size * 0.06);
  ctx.fill();

  // Lines
  ctx.fillStyle = '#C8A050';
  const lw = bw * 0.6, lx = bx + bw * 0.2;
  for (let i = 0; i < 4; i++) {
    const ly = by + bh * 0.25 + i * bh * 0.14;
    ctx.fillRect(lx, ly, lw * (i === 3 ? 0.6 : 1), size * 0.025);
  }

  // Headphone arc
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = size * 0.04;
  ctx.lineCap = 'round';
  const cx = size * 0.72, cy = size * 0.72, ar = size * 0.14;
  ctx.beginPath();
  ctx.arc(cx, cy, ar, Math.PI, 0, false);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - ar, cy);
  ctx.lineTo(cx - ar, cy + ar * 0.6);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + ar, cy);
  ctx.lineTo(cx + ar, cy + ar * 0.6);
  ctx.stroke();

  const out = canvas.toBuffer('image/png');
  fs.writeFileSync(`icons/icon-${size}.png`, out);
  console.log(`Generated icon-${size}.png`);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
