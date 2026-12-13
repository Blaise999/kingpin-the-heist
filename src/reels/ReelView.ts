import { Container, Graphics, type Texture } from 'pixi.js';
import { ROWS, assertColumn, isSymbol, type SymbolId } from '../services/fixtures';
import { CELL_W, CELL_H, GAP, gridExtent } from './geometry';
import { SymbolTile } from './SymbolTile';
import type { StripSample } from './stripMotion';

export class ReelView extends Container {
  private readonly tiles: SymbolTile[]=[];
  private readonly strip=new Container();
  constructor(texture?: Texture) {
    super();
    const clip=new Graphics().rect(0,0,CELL_W,gridExtent(ROWS,CELL_H)).fill(0xffffff);
    this.addChild(clip,this.strip);this.strip.mask=clip;
    for(let row=0;row<=ROWS;row++){
      const tile=new SymbolTile(texture);tile.y=row*(CELL_H+GAP);
      this.tiles.push(tile);this.strip.addChild(tile);
    }
  }
  setSymbols(symbols: readonly SymbolId[]):void {
    assertColumn(symbols);this.apply(symbols,0);
  }
  showSample(sample:StripSample):void {
    if(sample.symbols.length!==(sample.complete?ROWS:ROWS+1)||!Array.from(sample.symbols).every(isSymbol)||
       !Number.isFinite(sample.fraction)||sample.fraction<0||sample.fraction>=1||
       (sample.complete&&sample.fraction!==0))throw new Error('Invalid strip sample');
    this.apply(sample.symbols,sample.fraction);
  }
  private apply(symbols:readonly SymbolId[],fraction:number):void {
    this.tiles.forEach((tile,row)=>{
      const symbol=symbols[row];tile.visible=symbol!==undefined;
      if(symbol!==undefined)tile.setSymbol(symbol);
    });
    this.strip.y=-fraction*(CELL_H+GAP);
  }
}
