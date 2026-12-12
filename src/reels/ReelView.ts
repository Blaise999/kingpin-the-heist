import { Container, Graphics, Text, Sprite, type Texture } from 'pixi.js';
import { ROWS, type SymbolId } from '../services/fixtures';
export const CELL_W=176, CELL_H=164, GAP=12;
export class ReelView extends Container {
  private readonly labels: Text[]=[];
  private readonly tiles: Container[]=[];
  constructor(texture?: Texture){
    super();
    const mask=new Graphics().rect(0,0,CELL_W,ROWS*(CELL_H+GAP)-GAP).fill(0xffffff);
    const strip=new Container();
    this.addChild(mask,strip); strip.mask=mask;
    for(let row=0;row<ROWS;row++){
      const tile=new Container(); tile.y=row*(CELL_H+GAP);
      const plate=new Graphics().roundRect(0,0,CELL_W,CELL_H,10).fill(0x221a1d).stroke({color:0x69533c,width:1});
      const fallback=new Graphics().poly([88,23,121,57,88,91,55,57]).stroke({color:0xb8965c,width:2}).circle(88,57,12).stroke({color:0xe2c694,width:1});
      const emblem = texture ? new Sprite(texture) : fallback;
      if (texture && emblem instanceof Sprite) {
        emblem.anchor.set(0.5);
        emblem.position.set(CELL_W/2,57);
        emblem.width=72; emblem.height=72;
        fallback.destroy();
      }
      const label=new Text({text:'',style:{fontFamily:'Georgia',fontSize:22,fill:0xe2c694,letterSpacing:2}});
      label.anchor.set(.5);label.position.set(CELL_W/2,121);
      tile.addChild(plate,emblem,label);strip.addChild(tile);
      this.labels.push(label);this.tiles.push(tile);
    }
  }
  setSymbols(symbols:readonly SymbolId[]){this.labels.forEach((label,i)=>{label.text=symbols[i]??'';});}
  setOffset(offset:number){this.tiles.forEach((tile,i)=>{tile.y=i*(CELL_H+GAP)+offset;});}
}
