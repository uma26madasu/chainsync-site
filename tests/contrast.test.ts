import {test} from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
function luminance(hex:string){const c=hex.match(/[a-f\d]{2}/gi)!.map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722}
test("hero, schematic and CTA palette pairs meet AA normal text contrast",()=>{for(const [fg,bg] of [['102a43','e8f4f8'],['475569','e8f4f8'],['176f76','e8f4f8'],['f8fafc','102d3b'],['b9d4dc','1c424d'],['c2d3df','0b2330'],['ffffff','0f5a8f']]){const a=luminance(fg),b=luminance(bg);assert.ok((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.5,`${fg} on ${bg}`)}});
test("hero foreground uses explicit surface tokens and dark diagram sets its foreground",async()=>{const css=await readFile('client/src/marketing-design.css','utf8');assert.match(css,/color: var\(--cs-hero-heading\)/);assert.match(css,/\.cs-schematic\s*\{\s*color: #f8fafc/);assert.match(css,/prefers-reduced-motion: reduce/)});
