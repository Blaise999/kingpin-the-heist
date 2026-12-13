import { Container, Graphics, type Texture } from 'pixi.js';
import { ROWS, assertColumn, isSymbol, type SymbolId } from '../services/fixtures';
import { CELL_W, CELL_H, GAP, gridExtent } from './geometry';
import { SymbolTile,type ArtworkLookup } from './SymbolTile';
import type { StripSample } from './stripMotion';
import { HIDDEN_POSE, REST_POSE, MOVING_POSE, type SymbolPose } from './symbolPose';

export class ReelView extends Container {
  private readonly tiles: SymbolTile[]=[];
  private readonly strip=new Container();
  constructor(texture?: Texture,artwork?:ArtworkLookup) {
    super();
    const clip=new Graphics().rect(0,0,CELL_W,gridExtent(ROWS,CELL_H)).fill(0xffffff);
    this.addChild(clip,this.strip);this.strip.mask=clip;
    for(let row=0;row<=ROWS;row++){
      const tile=new SymbolTile(texture,artwork);tile.y=row*(CELL_H+GAP);
      this.tiles.push(tile);this.strip.addChild(tile);
    }
  }
  setSymbols(symbols: readonly SymbolId[]):void {
    assertColumn(symbols);this.apply(symbols,0,REST_POSE);
  }
  showSample(sample:StripSample,pose:SymbolPose=sample.complete?REST_POSE:MOVING_POSE):void {
    if(sample.symbols.length!==(sample.complete?ROWS:ROWS+1)||!Array.from(sample.symbols).every(isSymbol)||
       !Number.isFinite(sample.fraction)||sample.fraction<0||sample.fraction>=1||
       (sample.complete&&sample.fraction!==0))throw new Error('Invalid strip sample');
    this.apply(sample.symbols,sample.fraction,pose);
  }
  private apply(symbols:readonly SymbolId[],fraction:number,pose:SymbolPose):void {
    this.tiles.forEach((tile,row)=>{
      const symbol=symbols[row];
      if(symbol!==undefined)tile.setSymbol(symbol);
      tile.applyPose(symbol===undefined?HIDDEN_POSE:pose);
    });
    this.strip.y=-fraction*(CELL_H+GAP);
  }
}
