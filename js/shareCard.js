// ==========================================================================
// SON TOP — 1080x1080 Canvas PNG Share Card Generator
// ==========================================================================

export function downloadShareCard(state, summary) {
  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Obsidian background with subtle ember-gold radial glow
  ctx.fillStyle = '#0d0c0b';
  ctx.fillRect(0, 0, size, size);

  const grad = ctx.createRadialGradient(size / 2, 0, 40, size / 2, 120, 760);
  grad.addColorStop(0, 'rgba(212, 162, 76, 0.22)');
  grad.addColorStop(0.45, 'rgba(217, 75, 38, 0.08)');
  grad.addColorStop(1, 'rgba(13, 12, 11, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Outer dossier frame
  const pad = 64;
  ctx.fillStyle = '#151311';
  ctx.fillRect(pad, pad, size - pad * 2, size - pad * 2);
  ctx.strokeStyle = '#4c3e2d';
  ctx.lineWidth = 2;
  ctx.strokeRect(pad, pad, size - pad * 2, size - pad * 2);

  // Corner gold ticks
  ctx.strokeStyle = '#d4a24c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(pad, pad + 26);
  ctx.lineTo(pad, pad);
  ctx.lineTo(pad + 26, pad);
  ctx.moveTo(size - pad, size - pad - 26);
  ctx.lineTo(size - pad, size - pad);
  ctx.lineTo(size - pad - 26, size - pad);
  ctx.stroke();

  // Header brand
  ctx.fillStyle = '#f1e9dc';
  ctx.font = '700 32px Georgia, serif';
  ctx.fillText('SON TOP', pad + 48, pad + 82);

  ctx.fillStyle = '#d4a24c';
  ctx.font = '600 20px monospace';
  ctx.fillText('61. OYUNLAR · BAŞKENT ARŞİVİ', pad + 225, pad + 80);

  ctx.fillStyle = '#a5998a';
  ctx.font = '400 22px monospace';
  ctx.fillText(`MINTIKA ${state.sector.id} · ${state.age} YAŞ · ${state.arena.name.toUpperCase()}`, pad + 48, pad + 122);

  // Divider
  ctx.strokeStyle = '#2d2721';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(pad + 48, pad + 150);
  ctx.lineTo(size - pad - 48, pad + 150);
  ctx.stroke();

  // Eyebrow
  ctx.fillStyle = summary.won ? '#eab962' : '#ec623c';
  ctx.font = '700 22px monospace';
  ctx.fillText(summary.eyebrow, pad + 48, pad + 212);

  // Headline (wrapped)
  ctx.fillStyle = summary.won ? '#eab962' : '#f1e9dc';
  ctx.font = '700 54px Georgia, serif';
  let y = wrapText(ctx, summary.headline, pad + 48, pad + 284, size - pad * 2 - 96, 66);

  // Detail
  ctx.fillStyle = '#dfd5c5';
  ctx.font = '400 30px Georgia, serif';
  y = wrapText(ctx, summary.detail, pad + 48, y + 36, size - pad * 2 - 96, 44);

  // Metrics box
  const boxY = Math.max(y + 44, 560);
  ctx.fillStyle = '#100e0c';
  ctx.fillRect(pad + 48, boxY, size - pad * 2 - 96, 86);
  ctx.strokeStyle = '#2d2721';
  ctx.strokeRect(pad + 48, boxY, size - pad * 2 - 96, 86);

  ctx.fillStyle = '#d4a24c';
  ctx.font = '600 22px monospace';
  const metricsText = `KALAN: ${state.alive}/24    SPONSORLUK: ${state.sponsorluk}    PUAN: ${state.score ?? '—'}`;
  ctx.fillText(metricsText, pad + 72, boxY + 52);

  // Diary highlights
  let dy = boxY + 136;
  ctx.fillStyle = '#d4a24c';
  ctx.font = '700 18px monospace';
  ctx.fillText('FARKI YARATANLAR', pad + 48, dy);
  dy += 38;

  const items = state.diary.slice(0, 4);
  ctx.font = '400 24px Georgia, serif';
  items.forEach((item) => {
    ctx.fillStyle = item.good ? '#eab962' : '#e85a50';
    ctx.fillText(item.good ? '✓' : '✕', pad + 48, dy);
    ctx.fillStyle = '#f1e9dc';
    ctx.fillText(item.text.slice(0, 56), pad + 82, dy);
    dy += 38;
  });

  // Trigger PNG download
  const link = document.createElement('a');
  link.download = `son-top-${state.name.toLowerCase().replace(/[^a-z0-9ğüşıöç]+/gi, '-')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[i] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
  }
  return currentY;
}
