export type ViewportFit = Readonly<{ width: number; height: number; scale: number; x: number; y: number; resolution: number }>;

export function fitViewport(width: number, height: number, dpr: number, logicalWidth = 1000, logicalHeight = 760): ViewportFit {
  const w = Math.max(1, Math.floor(width));
  const h = Math.max(1, Math.floor(height));
  const scale = Math.min(w / logicalWidth, h / logicalHeight);
  // Limit physical backbuffer pixels as well as DPR; avoid full-screen 3x buffers on phones.
  const resolution = Math.max(0.5, Math.min(Number.isFinite(dpr) && dpr > 0 ? dpr : 1, 2, Math.sqrt(2_500_000 / (w * h))));
  return { width: w, height: h, scale, x: (w - logicalWidth * scale) / 2, y: (h - logicalHeight * scale) / 2, resolution };
}
