import { Application, Container, Graphics } from 'pixi.js';
import { ReelView, CELL_W, CELL_H, GAP } from '../reels/ReelView';
import { COLS, ROWS, previewFrame } from '../services/fixtures';
export class VaultScene {
  private readonly reels:ReelView[]=[];
  private readonly root=new Container();
  private running=false;
  private sequence=0;
  constructor(private readonly app:Application){
    const width=COLS*(CELL_W+GAP)-GAP,height=ROWS*(CELL_H+GAP)-GAP;
    this.root.position.set((1000-width)/2,(760-height)/2);
    this.root.addChild(new Graphics().roundRect(-14,-14,width+28,height+28,18).fill(0x181215).stroke({color:0xb8965c,width:2}));
    for(let col=0;col<COLS;col++){const reel=new ReelView();reel.x=col*(CELL_W+GAP);this.root.addChild(reel);this.reels.push(reel);}
    this.app.stage.addChild(this.root);this.showFrame(0);
  }
  private showFrame(frame:number){const symbols=previewFrame(frame);this.reels.forEach((reel,col)=>reel.setSymbols(symbols[col]!));}
  async preview():Promise<void>{
    if(this.running)return;this.running=true;
    const target=++this.sequence;
    try{
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){this.showFrame(target);return;}
      await new Promise<void>(resolve=>{
        const start=performance.now();
        const tick=()=>{
          const elapsed=performance.now()-start;let finished=true;
          this.reels.forEach((reel,col)=>{
            const t=Math.min(elapsed/(600+col*130),1);
            if(t<1){finished=false;reel.setSymbols(previewFrame(target+Math.floor(elapsed/95))[col]!);reel.setOffset(Math.sin(t*Math.PI)*Math.sin(elapsed/34)*14);}
            else{reel.setOffset(0);reel.setSymbols(previewFrame(target)[col]!);}
          });
          if(finished){this.app.ticker.remove(tick);resolve();}
        };
        this.app.ticker.add(tick);
      });
    }finally{this.running=false;}
  }
}
