export const CINEMA_RENDER_CONFIG = {
  maxDollyScaleDelta: 0.045,
  bottomScrimAlpha: 0.88,
  topScrimAlpha: 0.42,
} as const;

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  source: ImageBitmap | HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
  zoomScale: number,
  alpha: number,
): void {
  const sourceWidth = 'naturalWidth' in source ? source.naturalWidth : source.width;
  const sourceHeight = 'naturalHeight' in source ? source.naturalHeight : source.height;
  if (sourceWidth === 0 || sourceHeight === 0) return;

  const canvasRatio = canvasWidth / Math.max(canvasHeight, 1);
  const imageRatio = sourceWidth / sourceHeight;

  let drawWidth = canvasWidth;
  let drawHeight = canvasHeight;

  if (canvasRatio > imageRatio) {
    drawWidth = canvasWidth;
    drawHeight = canvasWidth / imageRatio;
  } else {
    drawHeight = canvasHeight;
    drawWidth = canvasHeight * imageRatio;
  }

  drawWidth *= zoomScale;
  drawHeight *= zoomScale;

  const offsetX = (canvasWidth - drawWidth) * 0.5;
  const offsetY = (canvasHeight - drawHeight) * 0.46;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(source, offsetX, offsetY, drawWidth, drawHeight);
  ctx.restore();
}

export function drawInterpolatedCinemaFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  frames: readonly (ImageBitmap | HTMLImageElement)[],
  progress: number,
): void {
  if (frames.length === 0 || width === 0 || height === 0) return;

  const clamped = Math.min(1, Math.max(0, progress));
  const scaledIndex = clamped * (frames.length - 1);
  const idxA = Math.floor(scaledIndex);
  const idxB = Math.min(frames.length - 1, idxA + 1);
  const rawFraction = scaledIndex - idxA;
  // Smoothstep blend eliminates abrupt cuts across sequence keyframes
  const smoothBlend = rawFraction * rawFraction * (3 - 2 * rawFraction);

  const frameA = frames[idxA];
  const frameB = frames[idxB];

  ctx.clearRect(0, 0, width, height);

  if (frameA) {
    const scaleA = 1 + rawFraction * CINEMA_RENDER_CONFIG.maxDollyScaleDelta;
    drawCoverImage(ctx, frameA, width, height, scaleA, 1);
  }

  if (frameB && idxB !== idxA && smoothBlend > 0.01) {
    const scaleB = 1 + (1 - rawFraction) * (CINEMA_RENDER_CONFIG.maxDollyScaleDelta * 0.4);
    drawCoverImage(ctx, frameB, width, height, scaleB, smoothBlend);
  }

  // Subtle top/bottom gradient letterbox scrim so HUD typography reads crisply over film
  const topGrad = ctx.createLinearGradient(0, 0, 0, height * 0.25);
  topGrad.addColorStop(0, `rgba(9, 17, 27, ${CINEMA_RENDER_CONFIG.topScrimAlpha})`);
  topGrad.addColorStop(1, 'rgba(9, 17, 27, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, width, height * 0.25);

  const bottomGrad = ctx.createLinearGradient(0, height * 0.45, 0, height);
  bottomGrad.addColorStop(0, 'rgba(9, 17, 27, 0)');
  bottomGrad.addColorStop(1, `rgba(9, 17, 27, ${CINEMA_RENDER_CONFIG.bottomScrimAlpha})`);
  ctx.fillStyle = bottomGrad;
  ctx.fillRect(0, height * 0.45, width, height * 0.55);
}
