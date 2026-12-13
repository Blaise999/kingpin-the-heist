export type Preferences=Readonly<{reduceMotion:boolean;muted:boolean}>;
export const KEY='kingpin.preferences.v1';
export const DEFAULTS:Preferences=Object.freeze({reduceMotion:false,muted:true});
type StoragePort=Pick<Storage,'getItem'|'setItem'>;

export function parsePreferences(raw:string|null):Preferences{
 if(raw===null)return DEFAULTS;
 try{
  const v:unknown=JSON.parse(raw);
  if(!v||typeof v!=='object')return DEFAULTS;
  const p=v as Partial<Preferences>;
  return Object.freeze({reduceMotion:typeof p.reduceMotion==='boolean'?p.reduceMotion:DEFAULTS.reduceMotion,muted:typeof p.muted==='boolean'?p.muted:DEFAULTS.muted});
 }catch{return DEFAULTS;}
}
export function effectiveReducedMotion(p:Preferences,system:boolean):boolean{return system||p.reduceMotion;}
export function readPreferences(storage?:StoragePort):Preferences{
 try{return parsePreferences(storage?.getItem(KEY)??null);}catch{return DEFAULTS;}
}
export function writePreferences(p:Preferences,storage?:StoragePort):boolean{
 try{if(!storage)return false;storage.setItem(KEY,JSON.stringify(p));return true;}catch{return false;}
}
export class PreferenceStore{
 private value:Preferences;
 private listeners=new Set<(p:Preferences)=>void>();
 private readonly storage:StoragePort|undefined;
 constructor(storage?:StoragePort){this.storage=storage;this.value=readPreferences(storage);}
 get snapshot():Preferences{return this.value;}
 update(patch:Partial<Preferences>):boolean{
  this.value=Object.freeze({reduceMotion:typeof patch.reduceMotion==='boolean'?patch.reduceMotion:this.value.reduceMotion,muted:typeof patch.muted==='boolean'?patch.muted:this.value.muted});
  const saved=writePreferences(this.value,this.storage);
  for(const listener of [...this.listeners])listener(this.value);
  return saved;
 }
 reset():boolean{return this.update(DEFAULTS);}
 subscribe(listener:(p:Preferences)=>void):()=>void{
  this.listeners.add(listener);listener(this.value);return()=>{this.listeners.delete(listener);};
 }
}
