export type TextureSpec = Readonly<{ id: string; url: string; required: boolean }>;
export const BUNDLES = {
  vault: [
    { id: 'emblem', url: import.meta.env.BASE_URL + 'assets/placeholders/emblem.svg', required: false },
  ],
} as const satisfies Record<string, readonly TextureSpec[]>;
export type BundleName = keyof typeof BUNDLES;
