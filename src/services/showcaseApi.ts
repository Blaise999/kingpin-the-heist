import { assertFrame,type DisplayFrame } from './fixtures.ts';
import { chapterAt,type ShowcaseChapter } from './showcase.ts';

// Read-only local editorial content. This API has no financial or random outcome features.
export interface ShowcaseSource {
  getChapter(index:number,signal:AbortSignal):Promise<ShowcaseChapter>;
}
export type ChapterTransport=(index:number,signal:AbortSignal)=>Promise<unknown>;

function copyFrame(frame:DisplayFrame):DisplayFrame {
  return Object.freeze(frame.map(column=>Object.freeze([...column])));
}
export function decodeChapter(value:unknown):ShowcaseChapter {
  if(!value||typeof value!=='object')throw new Error('Invalid chapter payload');
  const record=value as Record<string,unknown>;
  if(typeof record.id!=='string'||!/^[a-z][a-z0-9-]{0,63}$/.test(record.id)||
     typeof record.title!=='string'||!record.title.trim()||record.title.length>120)
    throw new Error('Invalid chapter metadata');
  const frame=record.frame,interlude=record.interlude;
  assertFrame(frame);assertFrame(interlude);
  return Object.freeze({id:record.id,title:record.title,frame:copyFrame(frame),interlude:copyFrame(interlude)});
}
const localTransport:ChapterTransport=async(index,signal)=>{
  signal.throwIfAborted();
  return chapterAt(index);
};
export function createShowcaseApi(transport:ChapterTransport=localTransport):ShowcaseSource {
  return {
    async getChapter(index,signal){
      if(!Number.isSafeInteger(index)||index<0)throw new Error('Invalid chapter index');
      signal.throwIfAborted();
      const payload=await transport(index,signal);
      signal.throwIfAborted();
      return decodeChapter(payload);
    },
  };
}
