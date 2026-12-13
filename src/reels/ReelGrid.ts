import { Container, Graphics, type Texture } from 'pixi.js';
import { COLS, ROWS, assertColumn, assertFrame, type DisplayFrame, type SymbolId } from '../services/fixtures';
import { CELL_W, CELL_H, GAP, gridExtent } from './geometry';
import { ReelView } from './ReelView';

export class ReelGrid extends Container {
  readonly gridWidth=gridExtent(COLS,CELL_W);
  readonly gridHeight=gridExtent(ROWS,CELL_H);
  private readonly columns: ReelView[]=[];
  constructor(texture?: Texture) {
    super();
    this.addChild(new Graphics().roundRect(-14,-14,this.gridWidth+28,this.gridHeight+28,18)
      .fill(0x181215).stroke({color:0xb8965c,width:2}));
    for(let col=0;col<COLS;col++){
      const well=new Graphics().roundRect(0,0,CELL_W,this.gridHeight,7).fill(0x100d0e);
      const view=new ReelView(texture);
      well.x=view.x=col*(CELL_W+GAP);
      this.addChild(well,view);
      this.columns.push(view);
    }
  }
  setFrame(frame: DisplayFrame): void {
    assertFrame(frame);
    this.columns.forEach((view,index)=>{view.setOffset(0);view.setSymbols(frame[index]!);});
  }
  setColumn(index:number, symbols: readonly SymbolId[], offset=0): void {
    const view=this.columns[index];
    if(!Number.isInteger(index)||!view) throw new Error('Invalid visual column index');
    assertColumn(symbols);
    if(!Number.isFinite(offset)) throw new Error('Invalid visual offset');
    view.setSymbols(symbols);
    view.setOffset(offset);
  }
}
