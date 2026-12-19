import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const portrait=read('public/assets/characters/mastermind.webp');

test('Mastermind is a bounded, transparent WebP with the documented source dimensions',()=>{
 assert.equal(portrait.toString('ascii',0,4),'RIFF');
 assert.equal(portrait.readUInt32LE(4)+8,portrait.length);
 assert.equal(portrait.toString('ascii',8,16),'WEBPVP8X');
 assert.equal(portrait.readUInt32LE(16),10);
 assert.ok(portrait[20]&0x10,'alpha flag');
 assert.equal(portrait[20]&0x02,0,'static image');
 assert.equal(portrait.readUIntLE(24,3)+1,1086);
 assert.equal(portrait.readUIntLE(27,3)+1,1448);
 assert.ok(portrait.length<300000,'runtime asset budget');
});
test('portrait is local, dimensioned, accessible and outside the reel/control section',()=>{
 const html=read('index.html').toString();
 const figure=html.match(/<figure class="character-study mastermind">([\s\S]*?)<\/figure>/);
 assert.ok(figure);
 assert.ok(html.indexOf(figure[0])>html.indexOf('id="control-notice"'));
 assert.match(html,/<\/section>\s*<figure class="character-study mastermind">/);
 assert.match(figure[1],/src="%BASE_URL%assets\/characters\/mastermind\.webp"/);
 assert.match(figure[1],/width="1086" height="1448" alt="[^"]+"/);
 assert.match(figure[1],/<figcaption>The Mastermind<\/figcaption>/);
});
test('desktop artwork has an independent grid area and compact landscape preserves controls',()=>{
 const css=read('src/style.css').toString();
 const desktop=read('src/design/composition.css').toString();
 assert.match(desktop,/grid-template-areas:"title title machine" "mastermind architect machine"/);
 assert.match(desktop,/grid-template-areas:"\. title \." "mastermind machine architect"/);
 assert.match(css,/@media\(orientation:landscape\) and \(max-height:540px\)\{\.character-study\{display:none\}\}/);
 assert.doesNotMatch(css+desktop,/\.character-study\s*\{[^}]*position:\s*(?:fixed|absolute)/);
});

test('Architect is a local transparent editable vector with separate artwork groups',()=>{
 const svg=read('public/assets/characters/architect.svg').toString();
 assert.match(svg,/<svg[^>]*width="1086" height="1448" viewBox="0 0 540 720"/);
 assert.doesNotMatch(svg,/<(?:script|image|foreignObject|rect)\b|\b(?:href|onload)\s*=/i);
 for(const id of ['hair-back','body','neck','face','hair-front','accessories']) assert.match(svg,new RegExp('<g id="'+id+'"'));
 assert.ok(Buffer.byteLength(svg)<20000);
});
test('both portraits are local, dimensioned and placed after the presentation',()=>{
 const html=read('index.html').toString();
 const figures=[...html.matchAll(/<figure class="character-study (?:mastermind|architect)">([\s\S]*?)<\/figure>/g)];
 assert.equal(figures.length,2);
 assert.ok(figures.every(figure=>figure.index>html.indexOf('id="control-notice"')));
 assert.match(figures[1][1],/src="%BASE_URL%assets\/characters\/architect\.svg" width="1086" height="1448" alt="[^"]+"/);
 assert.match(figures[1][1],/<figcaption>The Architect<\/figcaption>/);
});
test('base character row uses bounded columns and is hidden in compact landscape',()=>{
 const css=read('src/style.css').toString();
 assert.match(css,/\.experience\{[^}]*grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
 assert.match(css,/grid-template-areas:"title title" "machine machine" "mastermind architect"/);
 assert.match(css,/@media\(orientation:landscape\) and \(max-height:540px\)\{\.character-study\{display:none\}\}/);
});
