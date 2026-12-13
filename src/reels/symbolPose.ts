export type SymbolPhase = 'hidden' | 'stationary' | 'moving' | 'settling';
export type SymbolPose = Readonly<{ phase: SymbolPhase; visible: boolean; scale: number; alpha: number }>;
export const SETTLE_MS = 120;
export const REST_POSE: SymbolPose = Object.freeze({phase:'stationary',visible:true,scale:1,alpha:1});
export const HIDDEN_POSE: SymbolPose = Object.freeze({phase:'hidden',visible:false,scale:1,alpha:1});
export const MOVING_POSE: SymbolPose = Object.freeze({phase:'moving',visible:true,scale:1,alpha:0.92});

// Neutral presentation only: identical treatment for every decorative symbol.
export function settlePose(elapsedMs:number, reducedMotion=false):SymbolPose {
  if(!Number.isFinite(elapsedMs))throw new Error('Invalid presentation time');
  if(reducedMotion||elapsedMs>=SETTLE_MS)return REST_POSE;
  const t=Math.max(0,elapsedMs)/SETTLE_MS;
  const eased=t*t*(3-2*t);
  return {phase:'settling',visible:true,scale:1,alpha:MOVING_POSE.alpha+(1-MOVING_POSE.alpha)*eased};
}
