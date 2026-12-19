import { PALETTE } from '../design/palette';
import { ARTWORK_SIZING } from '../assets/artworkSizing';
import { Container, Graphics, Sprite, Text, Texture } from 'pixi.js';
import type { SymbolId } from '../services/fixtures';
import { CELL_W, CELL_H } from './geometry';
import { HIDDEN_POSE, type SymbolPose } from './symbolPose';

const GOLD = PALETTE.champagne;
const DIM = PALETTE.gilt;

function drawIcon(g: Graphics, id: SymbolId): void {
  g.clear();
  const stroke = {color: GOLD, width: 3};
  const fine = {color: DIM, width: 2};
  switch (id) {
    case 'GOLD':
      g.poly([-35,12,-24,-13,24,-13,35,12]).fill(PALETTE.bronze).stroke(stroke);
      g.poly([-24,-13,-15,-25,15,-25,24,-13]).fill(PALETTE.gilt).stroke(fine);
      g.moveTo(-35,12).lineTo(35,12).stroke(fine); break;
    case 'VAULT':
      g.roundRect(-29,-29,58,58,5).stroke(stroke).circle(0,0,20).stroke(fine).circle(0,0,5).fill(GOLD);
      g.moveTo(-17,0).lineTo(17,0).moveTo(0,-17).lineTo(0,17).stroke(stroke); break;
    case 'KEY':
      g.circle(-15,-14,13).stroke(stroke).moveTo(-5,-4).lineTo(25,26).lineTo(32,19).moveTo(14,15).lineTo(22,7).stroke(stroke); break;
    case 'WATCH':
      g.roundRect(-11,-35,22,70,4).fill(PALETTE.bronze).stroke(fine).circle(0,0,23).fill(PALETTE.tile).stroke(stroke);
      g.moveTo(0,-13).lineTo(0,0).lineTo(11,7).stroke(stroke); break;
    case 'GEM':
      g.poly([-31,-10,-18,-25,18,-25,31,-10,0,29]).fill(PALETTE.gem).stroke(stroke);
      g.moveTo(-31,-10).lineTo(31,-10).moveTo(-18,-25).lineTo(0,29).lineTo(18,-25).stroke(fine); break;
    case 'CROWN':
      g.poly([-33,-20,-15,-4,0,-27,15,-4,33,-20,25,24,-25,24]).fill(PALETTE.bronze).stroke(stroke);
      g.moveTo(-24,14).lineTo(24,14).stroke(fine); break;
    case 'CASE':
      g.roundRect(-32,-19,64,43,5).fill(PALETTE.leather).stroke(stroke).roundRect(-12,-29,24,10,3).stroke(fine);
      g.moveTo(-32,-2).lineTo(32,-2).stroke(fine).rect(-8,-6,16,13).fill(GOLD); break;
    case 'MASK':
      g.poly([-33,-20,-20,-26,0,-15,20,-26,33,-20,29,8,14,21,0,12,-14,21,-29,8]).fill(PALETTE.mask).stroke(stroke);
      g.poly([-23,-10,-7,-5,-12,4]).fill(GOLD).poly([23,-10,7,-5,12,4]).fill(GOLD); break;
    case 'SEAL':
      g.poly([0,-32,32,0,0,32,-32,0]).stroke(stroke).circle(0,0,16).stroke(fine);
      g.moveTo(-8,0).lineTo(-2,7).lineTo(11,-9).stroke(stroke); break;
    case 'ACE':
      g.poly([0,-30,30,8,18,19,5,15,13,31,-13,31,-5,15,-18,19,-30,8]).fill(PALETTE.bronze).stroke(stroke); break;
  }
}

export type ArtworkLookup = (id:SymbolId)=>Texture|undefined;

export class SymbolTile extends Container {
  private readonly icon = new Graphics();
  private readonly art = new Container();
  private readonly emblem: Sprite;
  private emblemTexture: Texture | undefined;
  private pose: SymbolPose = HIDDEN_POSE;
  private readonly caption: Text;
  private symbol: SymbolId | null = null;
  constructor(texture?: Texture,private readonly artwork?:ArtworkLookup) {
    super();
    const plate = new Graphics().roundRect(0,0,CELL_W,CELL_H,9).fill(PALETTE.tile).stroke({color:PALETTE.edge,width:2})
      .roundRect(7,7,CELL_W-14,CELL_H-14,5).stroke({color:PALETTE.inset,width:1});
    this.art.position.set(CELL_W/2,60);
    this.emblemTexture=texture;
    this.emblem=new Sprite(texture ?? Texture.EMPTY);
    this.emblem.anchor.set(.5);
    this.emblem.width=ARTWORK_SIZING.emblem.display;this.emblem.height=ARTWORK_SIZING.emblem.display;this.emblem.visible=false;
    this.art.addChild(this.icon,this.emblem);
    this.caption = new Text({text:'',style:{fontFamily:'Arial',fontWeight:'700',fontSize:30,fill:GOLD,letterSpacing:1}});
    this.caption.anchor.set(.5); this.caption.position.set(CELL_W/2,122);
    this.addChild(plate,this.art,this.caption);
    this.applyPose(HIDDEN_POSE);
  }
  setSymbol(id: SymbolId): void {
    if (this.symbol === id) return;
    this.symbol = id;
    this.refreshArtwork();
    this.caption.text=id;
    this.caption.scale.set(1);
    const width=this.caption.width;
    if (width > CELL_W-20) this.caption.scale.set((CELL_W-20)/width);
  }
  private refreshArtwork():void {
    const original=this.symbol===null?undefined:this.artwork?.(this.symbol);
    const texture=original??(this.symbol==='SEAL'?this.emblemTexture:undefined);
    this.icon.visible=!texture;
    this.emblem.visible=!!texture;
    if(texture){
      this.emblem.texture=texture;
      const size=original?ARTWORK_SIZING.collectible.display:ARTWORK_SIZING.emblem.display;
      this.emblem.width=size;this.emblem.height=size;
    }else{
      this.emblem.texture=Texture.EMPTY;
      if(this.symbol!==null)drawIcon(this.icon,this.symbol);
    }
  }
  // The caller owns the texture lease. Never destroy shared textures here.
  setEmblemTexture(texture?:Texture):void {
    if(texture===this.emblemTexture)return;
    this.emblemTexture=texture;
    this.refreshArtwork();
  }
  applyPose(pose:SymbolPose):void {
    if(this.pose===pose&&this.visible===pose.visible)return;
    this.pose=pose;
    this.visible=pose.visible;
    this.art.scale.set(pose.scale);
    this.art.alpha=pose.alpha;
  }
}
