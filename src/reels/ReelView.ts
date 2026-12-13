import { Container, Graphics, type Texture } from 'pixi.js';
import { ROWS, assertColumn, type SymbolId } from '../services/fixtures';
import { CELL_W, CELL_H, GAP, gridExtent } from './geometry';
import { SymbolTile } from './SymbolTile';

export class ReelView extends Container {
  private readonly tiles: SymbolTile[] = [];
  private readonly strip = new Container();
  constructor(texture?: Texture) {
    super();
    const clip = new Graphics().rect(0,0,CELL_W,gridExtent(ROWS,CELL_H)).fill(0xffffff);
    this.addChild(clip,this.strip);
    this.strip.mask=clip;
    for(let row=0;row<ROWS;row++){
      const tile=new SymbolTile(texture);
      tile.y=row*(CELL_H+GAP);
      this.tiles.push(tile);
      this.strip.addChild(tile);
    }
  }
  setSymbols(symbols: readonly SymbolId[]): void {
    assertColumn(symbols);
    this.tiles.forEach((tile,row)=>tile.setSymbol(symbols[row]!));
  }
  setOffset(offset: number): void {
    if (!Number.isFinite(offset)) throw new Error('Invalid visual offset');
    this.strip.y=offset;
  }
}
