import { SYMBOLS } from '../services/fixtures';
export type TextureSpec = Readonly<{ id: string; url: string; required: boolean }>;
const base=import.meta.env.BASE_URL;
export const BUNDLES = {
  vault: [
    { id: 'emblem', url: base + 'assets/brand/seal.svg', required: false },
    ...SYMBOLS.map(id=>({id:'symbol:'+id,url:base+'assets/symbols/'+id.toLowerCase()+'.svg',required:false})),
  ],
} as const satisfies Record<string, readonly TextureSpec[]>;
export type BundleName = keyof typeof BUNDLES;
