import { PALETTE } from '../design/palette';
import { Container, Graphics, type Texture } from 'pixi.js';
import { COLS, ROWS, assertFrame, type DisplayFrame } from '../services/fixtures';
import { CELL_W, CELL_H, GAP, gridExtent } from './geometry';
import type { ArtworkLookup } from './SymbolTile';
import { ReelView } from './ReelView';
import type { StripSample } from './stripMotion';
import type { SymbolPose } from './symbolPose';

export class ReelGrid extends Container {
  readonly gridWidth=gridExtent(COLS,CELL_W);
  readonly gridHeight=gridExtent(ROWS,CELL_H);
  private readonly columns: ReelView[]=[];
  constructor(texture?: Texture,artwork?:ArtworkLookup) {
    super();
    this.addChild(new Graphics().roundRect(-14,-14,this.gridWidth+28,this.gridHeight+28,18)
      .fill(PALETTE.frame).stroke({color:PALETTE.gilt,width:2}));
    for(let col=0;col<COLS;col++){
      const well=new Graphics().roundRect(0,0,CELL_W,this.gridHeight,7).fill(PALETTE.obsidian);
      const view=new ReelView(texture,artwork);
      well.x=view.x=col*(CELL_W+GAP);
      this.addChild(well,view);
      this.columns.push(view);
    }
  }
  setFrame(frame: DisplayFrame): void {
    assertFrame(frame);
    this.columns.forEach((view,index)=>{view.setSymbols(frame[index]!);});
  }
  showColumn(index:number,sample:StripSample,pose?:SymbolPose):void {
    const view=this.columns[index];
    if(!Number.isInteger(index)||!view)throw new Error('Invalid visual column index');
    view.showSample(sample,pose);
  }
}
