// Fixed editorial storyboard for the non-monetary graphics showcase.
// No random selection, scoring, credits, payouts or reward evaluation.
import type { DisplayFrame, SymbolId } from './fixtures';

export type ShowcaseChapter = Readonly<{
  id: string;
  title: string;
  frame: DisplayFrame;
  interlude: DisplayFrame;
}>;

function frame(columns: SymbolId[][]): DisplayFrame {
  return Object.freeze(columns.map(column=>Object.freeze([...column])));
}

export const OPENING_FRAME = frame([
 ['VAULT','KEY','WATCH','GOLD'],
 ['GEM','CASE','MASK','SEAL'],
 ['ACE','CROWN','VAULT','KEY'],
 ['WATCH','GOLD','GEM','CASE'],
 ['MASK','SEAL','ACE','CROWN'],
]);

export const SHOWCASE: readonly ShowcaseChapter[] = Object.freeze([
 Object.freeze({id:'vault',title:'Vault inventory',
  frame:frame([['VAULT','GOLD','KEY','CASE'],['WATCH','GEM','SEAL','CROWN'],['MASK','ACE','CASE','VAULT'],['KEY','WATCH','GOLD','SEAL'],['CROWN','MASK','GEM','ACE']]),
  interlude:OPENING_FRAME}),
 Object.freeze({id:'details',title:'Craft and detail',
  frame:frame([['WATCH','GEM','CROWN','KEY'],['SEAL','CASE','VAULT','MASK'],['GOLD','WATCH','ACE','GEM'],['CROWN','KEY','MASK','SEAL'],['CASE','VAULT','GOLD','ACE']]),
  interlude:frame([['KEY','WATCH','GEM','CROWN'],['CASE','MASK','SEAL','ACE'],['VAULT','GOLD','KEY','WATCH'],['GEM','CROWN','CASE','MASK'],['SEAL','ACE','VAULT','GOLD']])}),
 Object.freeze({id:'identity',title:'KINGPIN collection',
  frame:frame([['MASK','SEAL','ACE','VAULT'],['GOLD','KEY','WATCH','GEM'],['CROWN','CASE','MASK','SEAL'],['ACE','VAULT','GOLD','KEY'],['WATCH','GEM','CROWN','CASE']]),
  interlude:OPENING_FRAME}),
]);

export function chapterAt(index:number):ShowcaseChapter {
 if(!Number.isSafeInteger(index)||index<0)throw new Error('Invalid chapter index');
 return SHOWCASE[index%SHOWCASE.length]!;
}
