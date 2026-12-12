import type { VaultScene } from '../scenes/VaultScene';
export function bindControls(scene:VaultScene){
  const button=document.querySelector<HTMLButtonElement>('#preview'),status=document.querySelector<HTMLElement>('#status');
  if(!button||!status)throw new Error('Missing controls');
  button.disabled=false;status.textContent='READY';
  button.addEventListener('click',async()=>{
    button.disabled=true;status.textContent='PREVIEWING';
    try{await scene.preview();status.textContent='READY';}catch(error){console.error(error);status.textContent='PREVIEW ERROR';}finally{button.disabled=false;}
  });
}
