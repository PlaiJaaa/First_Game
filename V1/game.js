// ===== Canvas Setup =====
if (aliveCount === 0) {
if (level >= 8) return gameOver(true);
nextLevel();
}



// ===== Draw =====
function draw() {
// Clear
ctx.clearRect(0, 0, canvas.width, canvas.height);


// BG grid
ctx.save();
ctx.globalAlpha = 0.15;
ctx.fillStyle = '#0e1732';
for (let y = 0; y < canvas.height / DPR; y += 20) {
ctx.fillRect(0, y, canvas.width / DPR, 1);
}
ctx.restore();


// Paddle
ctx.fillStyle = '#22d3ee';
roundRect(ctx, paddle.x, paddle.y, paddle.w, paddle.h, 8, true);


// Ball (glow)
ctx.beginPath();
ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
ctx.fillStyle = '#4f46e5';
ctx.shadowColor = '#4f46e5';
ctx.shadowBlur = 14;
ctx.fill();
ctx.shadowBlur = 0;


// Bricks
for (const b of bricks) {
if (!b.alive) continue;
const hp = b.hp;
const col = hp >= 3 ? '#f97316' : hp === 2 ? '#a78bfa' : '#22c55e';
ctx.fillStyle = col;
roundRect(ctx, b.x, b.y, b.w, b.h, 6, true);
}
}


function roundRect(ctx, x, y, w, h, r, fill = true, stroke = false) {
ctx.beginPath();
ctx.moveTo(x + r, y);
ctx.arcTo(x + w, y, x + w, y + h, r);
ctx.arcTo(x + w, y + h, x, y + h, r);
ctx.arcTo(x, y + h, x, y, r);
ctx.arcTo(x, y, x + w, y, r);
if (fill) ctx.fill();
if (stroke) ctx.stroke();
}


// ===== Loop =====
function loop() {
update();
draw();
requestAnimationFrame(loop);
}


// Init
buildBricks();
resetBall();
updateHUD();
requestAnimationFrame(loop);


// Handle resize crispness if canvas size attr changes
const ro = new ResizeObserver(() => resizeCanvas());
ro.observe(canvas);