import {PreferenceStore,effectiveReducedMotion} from '../core/preferences';

export function bindSettings(preferences:PreferenceStore,onMotionChange:()=>void):()=>void{
 const reduce=document.querySelector<HTMLInputElement>('#reduce-motion');
 const mute=document.querySelector<HTMLInputElement>('#mute-audio');
 const reset=document.querySelector<HTMLButtonElement>('#reset-settings');
 const note=document.querySelector<HTMLElement>('#motion-note');
 const notice=document.querySelector<HTMLElement>('#control-notice');
 const fullscreen=document.querySelector<HTMLButtonElement>('#fullscreen');
 const target=document.querySelector<HTMLElement>('#presentation');
 if(!reduce||!mute||!reset||!note||!notice||!fullscreen||!target)throw new Error('Missing settings controls');
 const system=window.matchMedia('(prefers-reduced-motion: reduce)');
 const syncMotion=()=>{
  const p=preferences.snapshot;
  reduce.checked=effectiveReducedMotion(p,system.matches);
  reduce.disabled=system.matches;
  note.textContent=system.matches?'Reduced motion is enabled by your device.':'Reduce motion to skip reel scrolling and entrance animations.';
  onMotionChange();
 };
 const off=preferences.subscribe(p=>{mute.checked=p.muted;syncMotion();});
 const report=(saved:boolean)=>{notice.textContent=saved?'Preferences saved on this device.':'Preferences applied for this session only.';};
 const changeMotion=()=>report(preferences.update({reduceMotion:reduce.checked}));
 const changeMute=()=>report(preferences.update({muted:mute.checked}));
 const resetAll=()=>report(preferences.reset());
 const syncFullscreen=()=>{
  fullscreen.hidden=!(document.fullscreenEnabled&&typeof target.requestFullscreen==='function');
  fullscreen.textContent=document.fullscreenElement===target?'Exit fullscreen':'Fullscreen';
 };
 const toggleFullscreen=async()=>{
  try{
   if(document.fullscreenElement===target)await document.exitFullscreen();
   else if(!document.fullscreenElement)await target.requestFullscreen();
   else notice.textContent='Exit the other fullscreen view first.';
  }catch{notice.textContent='Fullscreen is unavailable on this device or browser.';}
 };
 reduce.addEventListener('change',changeMotion);mute.addEventListener('change',changeMute);
 reset.addEventListener('click',resetAll);system.addEventListener('change',syncMotion);
 fullscreen.addEventListener('click',toggleFullscreen);document.addEventListener('fullscreenchange',syncFullscreen);
 syncFullscreen();
 return()=>{
  off();reduce.removeEventListener('change',changeMotion);mute.removeEventListener('change',changeMute);
  reset.removeEventListener('click',resetAll);system.removeEventListener('change',syncMotion);
  fullscreen.removeEventListener('click',toggleFullscreen);document.removeEventListener('fullscreenchange',syncFullscreen);
 };
}
