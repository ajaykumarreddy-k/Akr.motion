// Procedural crisp Google Workspace vector icons, collaborative cursors, and selection boxes

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function drawGeminiSparkle(ctx, x, y, r, rot = 0, c1 = '#A8C7FA', c2 = '#669DF6') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  const g = ctx.createLinearGradient(-r, -r, r, r);
  g.addColorStop(0, c1);
  g.addColorStop(1, c2);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.14, -r * 0.14, r, 0);
  ctx.quadraticCurveTo(r * 0.14, r * 0.14, 0, r);
  ctx.quadraticCurveTo(-r * 0.14, r * 0.14, -r, 0);
  ctx.quadraticCurveTo(-r * 0.14, -r * 0.14, 0, -r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawWorkspaceIcon(ctx, kind, x, y, size, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  const s = size / 64;
  ctx.scale(s, s);

  if (kind === 'docs') {
    ctx.fillStyle = '#4285F4';
    ctx.beginPath();
    ctx.moveTo(-20, -28);
    ctx.lineTo(10, -28);
    ctx.lineTo(22, -16);
    ctx.lineTo(22, 26);
    ctx.arcTo(22, 30, 18, 30, 4);
    ctx.lineTo(-20, 30);
    ctx.arcTo(-24, 30, -24, 26, 4);
    ctx.lineTo(-24, -24);
    ctx.arcTo(-24, -28, -20, -28, 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#1967D2';
    ctx.beginPath();
    ctx.moveTo(10, -28);
    ctx.lineTo(22, -16);
    ctx.lineTo(10, -16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-14, -4, 26, 4);
    ctx.fillRect(-14, 5, 26, 4);
    ctx.fillRect(-14, 14, 18, 4);
  } else if (kind === 'sheets') {
    ctx.fillStyle = '#0F9D58';
    ctx.beginPath();
    ctx.moveTo(-20, -28);
    ctx.lineTo(10, -28);
    ctx.lineTo(22, -16);
    ctx.lineTo(22, 26);
    ctx.arcTo(22, 30, 18, 30, 4);
    ctx.lineTo(-20, 30);
    ctx.arcTo(-24, 30, -24, 26, 4);
    ctx.lineTo(-24, -24);
    ctx.arcTo(-24, -28, -20, -28, 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#0B8043';
    ctx.beginPath();
    ctx.moveTo(10, -28);
    ctx.lineTo(22, -16);
    ctx.lineTo(10, -16);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    ctx.strokeRect(-14, -4, 26, 20);
    ctx.beginPath();
    ctx.moveTo(-14, 6); ctx.lineTo(12, 6);
    ctx.moveTo(-1, -4); ctx.lineTo(-1, 16);
    ctx.stroke();
  } else if (kind === 'slides') {
    ctx.fillStyle = '#F4B400';
    ctx.beginPath();
    ctx.moveTo(-20, -28);
    ctx.lineTo(10, -28);
    ctx.lineTo(22, -16);
    ctx.lineTo(22, 26);
    ctx.arcTo(22, 30, 18, 30, 4);
    ctx.lineTo(-20, 30);
    ctx.arcTo(-24, 30, -24, 26, 4);
    ctx.lineTo(-24, -24);
    ctx.arcTo(-24, -28, -20, -28, 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#E37400';
    ctx.beginPath();
    ctx.moveTo(10, -28);
    ctx.lineTo(22, -16);
    ctx.lineTo(10, -16);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3.2;
    ctx.strokeRect(-14, -3, 26, 17);
  } else if (kind === 'drive') {
    ctx.lineWidth = 10;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    // Green left leg
    ctx.strokeStyle = '#0F9D58';
    ctx.beginPath(); ctx.moveTo(-6, -22); ctx.lineTo(-24, 10); ctx.lineTo(-16, 22); ctx.stroke();
    // Yellow right leg
    ctx.strokeStyle = '#FBBC04';
    ctx.beginPath(); ctx.moveTo(-6, -22); ctx.lineTo(6, -22); ctx.lineTo(24, 10); ctx.stroke();
    // Blue bottom bar
    ctx.strokeStyle = '#4285F4';
    ctx.beginPath(); ctx.moveTo(-16, 22); ctx.lineTo(16, 22); ctx.lineTo(24, 10); ctx.stroke();
  } else if (kind === 'calendar') {
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, -24, -24, 48, 48, 8);
    ctx.fill();
    ctx.strokeStyle = '#4285F4';
    ctx.lineWidth = 6;
    roundRect(ctx, -22, -22, 44, 44, 6);
    ctx.stroke();
    ctx.fillStyle = '#1967D2';
    ctx.font = '700 22px Google Sans, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('31', 0, 2);
  } else if (kind === 'gmail') {
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, -26, -18, 52, 36, 5);
    ctx.fill();
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#EA4335';
    ctx.beginPath(); ctx.moveTo(-22, -14); ctx.lineTo(0, 2); ctx.lineTo(22, -14); ctx.stroke();
    ctx.strokeStyle = '#4285F4';
    ctx.beginPath(); ctx.moveTo(-22, -14); ctx.lineTo(-22, 14); ctx.stroke();
    ctx.strokeStyle = '#34A853';
    ctx.beginPath(); ctx.moveTo(22, -14); ctx.lineTo(22, 14); ctx.stroke();
  } else if (kind === 'meet') {
    ctx.fillStyle = '#00832D';
    roundRect(ctx, -24, -18, 34, 36, 6);
    ctx.fill();
    ctx.fillStyle = '#2684FC';
    ctx.fillRect(-24, -18, 14, 16);
    ctx.fillStyle = '#FFBA00';
    ctx.fillRect(-24, 2, 14, 16);
    ctx.fillStyle = '#00AC47';
    ctx.beginPath();
    ctx.moveTo(10, -6); ctx.lineTo(26, -16); ctx.lineTo(26, 16); ctx.lineTo(10, 6);
    ctx.closePath(); ctx.fill();
  } else if (kind === 'chat') {
    ctx.fillStyle = '#00AC47';
    roundRect(ctx, -24, -20, 48, 36, 8);
    ctx.fill();
    ctx.beginPath(); ctx.moveTo(-14, 16); ctx.lineTo(-24, 26); ctx.lineTo(-24, 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, -14, -10, 28, 16, 3);
    ctx.fill();
  } else if (kind === 'vids') {
    ctx.fillStyle = '#9334E6';
    roundRect(ctx, -20, -26, 40, 52, 8);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-6, -10); ctx.lineTo(12, 0); ctx.lineTo(-6, 10);
    ctx.closePath();
    ctx.fill();
  } else if (kind === 'notebook') {
    ctx.fillStyle = '#111111';
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3.2;
    for (let r = 8; r <= 18; r += 5) {
      ctx.beginPath();
      ctx.arc(0, 6, r, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    }
  } else if (kind === 'gemini') {
    drawGeminiSparkle(ctx, 0, 0, 30, 0, '#A8C7FA', '#669DF6');
  }

  ctx.restore();
}

export function drawSelectionBox(ctx, x, y, w, h, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = '#1A73E8';
  ctx.lineWidth = 2;
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  // Top rotation stem
  ctx.beginPath();
  ctx.moveTo(0, -h / 2);
  ctx.lineTo(0, -h / 2 - 18);
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  const pts = [
    [-w / 2, -h / 2], [0, -h / 2], [w / 2, -h / 2],
    [-w / 2, 0], [w / 2, 0],
    [-w / 2, h / 2], [0, h / 2], [w / 2, h / 2],
    [0, -h / 2 - 18],
  ];
  for (const [px, py] of pts) {
    ctx.fillRect(px - 4, py - 4, 8, 8);
    ctx.strokeRect(px - 4, py - 4, 8, 8);
  }
  ctx.restore();
}

export function drawCursorTag(ctx, x, y, name, color, { isTextCaret = false, caretH = 110 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  if (isTextCaret) {
    ctx.fillStyle = color;
    ctx.fillRect(-2, -caretH * 0.5, 4, caretH);
    ctx.font = '600 18px Google Sans, Inter, sans-serif';
    const tw = Math.max(76, ctx.measureText(name).width + 24);
    ctx.beginPath();
    ctx.roundRect(0, -caretH * 0.5 - 32, tw, 32, 7);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(name, tw * 0.5, -caretH * 0.5 - 16);
  } else {
    // Pointer arrow
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(5, 26);
    ctx.lineTo(13, 18);
    ctx.lineTo(24, 18);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = '600 18px Google Sans, Inter, sans-serif';
    const tw = ctx.measureText(name).width + 26;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(14, 20, tw, 32, 8);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(name, 14 + tw / 2, 36);
  }
  ctx.restore();
}
