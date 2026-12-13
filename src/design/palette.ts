// Semantic colors mirrored in tokens.css; the parity test detects drift.
export const PALETTE = Object.freeze({
  obsidian: 0x100d0e,
  canvas: 0x110e10,
  surface: 0x171114,
  frame: 0x181215,
  tile: 0x221a1d,
  raised: 0x21191c,
  burgundy: 0x3b1725,
  gilt: 0xb8965c,
  champagne: 0xe2c694,
  ivory: 0xe7d6b7,
  muted: 0xbda68a,
  edge: 0x69533c,
  rule: 0x48382c,
  inset: 0x49343a,
  bronze: 0x785331,
  gem: 0x644552,
  leather: 0x44302a,
  mask: 0x483039,
  hover: 0xdfc28a,
  track: 0x392a24,
  notice: 0xc4af93,
  focus: 0xffffff,
});
export function contrastRatio(a:number,b:number):number {
  const luminance=(c:number)=>{
    const linear=(v:number)=>{const s=v/255;return s<=0.04045?s/12.92:((s+0.055)/1.055)**2.4;};
    return .2126*linear((c>>16)&255)+.7152*linear((c>>8)&255)+.0722*linear(c&255);
  };
  const x=luminance(a),y=luminance(b);
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
