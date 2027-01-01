# Age Group Card

> 3D bar chart of users by age band with birth years, rolling percentages and a year comparison.

- **Slug:** `age-group-card`
- **Category:** Monitoring & Dashboards (`monitoring-dashboards`)
- **Docs:** https://statecraft.dev/patterns/age-group-card
- **Markdown:** https://statecraft.dev/patterns/age-group-card.md
- **Registry JSON:** https://statecraft.dev/r/age-group-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/age-group-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Age Group Card?

Age Group Card is a free Statecraft pattern in Monitoring & Dashboards. 3D bar chart of users by age band with birth years, rolling percentages and a year comparison.

## When to use it

Use Age Group Card when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Age Group Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/age-group-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/age-group-card.md or call https://statecraft.dev/api/patterns/age-group-card.

## States

- `idle`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/age-group-card`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
// @ts-nocheck
"use client";

import { useEffect, useRef } from "react";

const css = ".sc-age-group-card{--sf:hsl(var(--card));--ink:hsl(var(--foreground));--mute:hsl(var(--muted-foreground));--ln:hsl(var(--border));--top:color-mix(in srgb,hsl(var(--foreground)) 3%,hsl(var(--card)));--l:color-mix(in srgb,hsl(var(--foreground)) 10%,hsl(var(--card)));--r:color-mix(in srgb,hsl(var(--foreground)) 6%,hsl(var(--card)));--on:hsl(var(--primary));--pill:hsl(var(--foreground));--pillink:hsl(var(--card));--spring:linear(0,.19,.55,.87,1.05,1.09,1.06,1.02,.99,.99,1)}\n:where(.sc-age-group-card) *{box-sizing:border-box;margin:0}\n.sc-age-group-card{width:100%;min-height:440px;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;align-content:center;padding:14px;color:var(--ink);font:400 14px/1.3 var(--app-font-sans),system-ui,sans-serif;font-variant-numeric:tabular-nums}\n.sc-age-group-card article{width:100%;max-width:520px;background:var(--sf);border:1px solid var(--ln);border-radius:26px;corner-shape:superellipse(1.5);padding:22px 22px 16px;box-shadow:0 2px 5px rgba(0,0,0,.08);text-align:left}\n:where(.sc-age-group-card) button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;transition:scale .35s var(--spring),color .25s}\n:where(.sc-age-group-card) button:active{scale:.93}\n:where(.sc-age-group-card) button:focus-visible{outline:2px solid var(--on);outline-offset:2px;border-radius:12px}\n.sc-age-group-card header{display:flex;align-items:center;gap:14px}\n.sc-age-group-card h2{font-size:17px;font-weight:600;letter-spacing:-.02em}\n.sc-age-group-card .m{color:var(--mute)}\n.sc-age-group-card [data-icon]{flex:none;width:48px;height:48px;border-radius:14px;background:var(--on);display:grid;place-items:center}\n.sc-age-group-card [data-more]{flex:none;margin-left:auto;width:46px;height:46px;border:1px solid var(--ln);border-radius:50%;color:var(--mute)}\n.sc-age-group-card .fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s var(--spring),opacity .25s;opacity:0;visibility:hidden}\n.sc-age-group-card .fold>div{overflow:hidden}\n.sc-age-group-card .fold.o{grid-template-rows:1fr;opacity:1;visibility:visible}\n.sc-age-group-card [data-seg]{display:flex;position:relative;width:max-content;margin:12px 0 0 auto;background:var(--ln);border-radius:99px;padding:3px}\n.sc-age-group-card [data-seg] button{position:relative;width:70px;height:28px;font-size:13px}\n.sc-age-group-card [data-seg] i{position:absolute;left:3px;top:3px;bottom:3px;width:70px;border-radius:99px;background:var(--sf);transition:translate .45s var(--spring)}\n.sc-age-group-card .years{font-size:32px;font-weight:700;letter-spacing:-.02em;white-space:nowrap}\n.sc-age-group-card .odo{display:inline-flex;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:top}\n.sc-age-group-card .odo i{font-style:normal;display:block;width:1ch;overflow:hidden;text-align:center;transition:width .3s}\n.sc-age-group-card .odo i.s{width:.4ch}\n.sc-age-group-card .odo i.w{width:auto;white-space:pre}\n.sc-age-group-card .odo i span{display:block;white-space:pre;transition:translate .7s var(--spring)}\n.sc-age-group-card .chart{position:relative;margin-top:14px;aspect-ratio:540/262}\n.sc-age-group-card svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;-webkit-mask:linear-gradient(#000 74%,transparent 99%);mask:linear-gradient(#000 74%,transparent 99%)}\n.sc-age-group-card path{transition:d .8s var(--spring),fill .3s,filter .2s;cursor:pointer}\n.sc-age-group-card g:hover path{filter:brightness(.96)}\n.sc-age-group-card .pct{position:absolute;width:16.66%;text-align:center;font-weight:500;font-size:clamp(12px,3.4vw,17px);color:var(--mute);translate:0 -100%;pointer-events:none;transition:top .8s var(--spring),color .3s,scale .45s var(--spring)}\n.sc-age-group-card .pct.on{color:var(--on);font-weight:700;scale:1.1}\n.sc-age-group-card .labels{display:flex;position:relative;margin-top:12px}\n.sc-age-group-card .labels button{position:relative;flex:1;height:38px;color:var(--mute);font-size:clamp(12px,3.4vw,16px);font-weight:500;white-space:nowrap}\n.sc-age-group-card .labels button[aria-pressed=true]{color:var(--pillink)}\n.sc-age-group-card .labels i{position:absolute;top:0;bottom:0;left:0;width:16.66%;transition:translate .5s var(--spring)}\n.sc-age-group-card .labels i::after{content:\"\";position:absolute;inset:0 6%;border-radius:13px;corner-shape:squircle;background:var(--pill)}\n@media(prefers-reduced-motion:reduce){:where(.sc-age-group-card) *{transition:none!important}\n}\n.sc-age-group-card [data-seg] button[aria-pressed=true]{color:var(--on)}\n:where(.sc-age-group-card) *{corner-shape:squircle}\n.sc-age-group-card [data-more],.sc-age-group-card [data-seg],.sc-age-group-card [data-seg] i,.sc-age-group-card [data-seg] button{border-radius:999px;corner-shape:round}\n.sc-age-group-card .years,.sc-age-group-card header .m{line-height:1.2em}\n.sc-age-group-card:where(.dark *):not(:where(.light *)){--top:color-mix(in srgb,hsl(var(--foreground)) 24%,hsl(var(--card)));--l:color-mix(in srgb,hsl(var(--foreground)) 14%,hsl(var(--card)));--r:color-mix(in srgb,hsl(var(--foreground)) 19%,hsl(var(--card)))}\n";
const markup = "<article>\n<header>\n <div data-icon aria-hidden=\"true\"><svg style=\"position:static;width:32px;height:32px;mask:none;-webkit-mask:none\" viewBox=\"0 0 32 32\" fill=\"#fff\"><circle cx=\"17\" cy=\"7\" r=\"3.5\"/><path d=\"M6 14c2-3 6-4 10-3.500 4 0 7 1.500 8.500 4.500l3 .8v5l-3 1c-1 1.500-2 2.500-3 3V28h-4v-2h-5v2H9v-3.500c-2-1.500-3-3-3.500-5C3 19 2.500 16 4 14.500z\"/></svg></div>\n <div><h2>Who\u2019s investing by phone?</h2><div class=\"m\">Snapshot from <span class=\"odo\" data-yr></span></div></div>\n <button data-more aria-label=\"Change year\" aria-expanded=\"false\">\u2022\u2022\u2022</button>\n</header>\n<div class=\"fold\" data-menu><div><div data-seg><i></i><button>2024</button><button>2026</button></div></div></div>\n<p class=\"m\" style=\"margin-top:22px\">This crowd was born</p>\n<div class=\"years\" aria-live=\"polite\"><span class=\"odo\" data-from></span><span data-sep></span><span class=\"odo\" data-to></span></div>\n<div class=\"chart\"><svg data-bars viewBox=\"0 0 540 262\" aria-hidden=\"true\"></svg></div>\n<div class=\"labels\"><i></i></div>\n</article>";

function mount(root) {
root.innerHTML = markup;
let alive = true;
const $=s=>root.querySelector(s.replace(/#(\w+)/g,'[data-$1]')),buzz=n=>navigator.vibrate&&navigator.vibrate(n);
const G=[['18-24',18,24],['25-34',25,34],['35-44',35,44],['45-55',45,55],['56-65',56,65],['66+',66,null]];
const D={2024:[19.8,31.2,21.5,26.1,20.4,10.3],2026:[22.6,34.6,19.0,27.7,23.7,12.2]};
let year=2026,sel=1;
function roll(e,s){while(e.children.length<s.length){const i=document.createElement('i');i.innerHTML='<span></span>';e.prepend(i)}
const pad=e.children.length-s.length;[...e.children].forEach((i,n)=>{const c=s[n-pad],sp=i.firstChild;if(c===undefined){i.style.width='0';return}i.style.width='';i.className=c==='.'?'s':/\d/.test(c)?'':'w';
if(/\d/.test(c)){if(!sp.dataset.d){sp.textContent='0\n1\n2\n3\n4\n5\n6\n7\n8\n9';sp.dataset.d=1}sp.style.translate=`0 ${-c*1.2}em`;sp.style.transitionDelay=Math.max(0,n-pad)*40+'ms'}else{sp.textContent=c;delete sp.dataset.d;sp.style.translate='0 0'}});e.setAttribute('aria-label',s)}
const d=(e,v)=>{e.setAttribute('d',v);e.style.d=`path('${v}')`};
// three faces of a block: left, right, top
const faces=(x,h)=>{const y=252-h;return[`M${x} ${y}L${x+29} ${y+9}L${x+29} 262L${x} 262Z`,`M${x+29} ${y+9}L${x+58} ${y}L${x+58} 262L${x+29} 262Z`,`M${x} ${y}L${x+29} ${y-8}L${x+58} ${y}L${x+29} ${y+9}Z`]};
const bars=G.map((g,i)=>{const n=$('#bars').appendChild(document.createElementNS('http://www.w3.org/2000/svg','g'));const f=[0,1,2].map(()=>n.appendChild(document.createElementNS('http://www.w3.org/2000/svg','path')));f.forEach((p,k)=>d(p,faces(i*90+16,0)[k]));n.onclick=()=>pick(i);return f});
const pcts=G.map((g,i)=>{const e=$('.chart').appendChild(document.createElement('div'));e.className='pct';e.style.left=i*16.66+'%';e.style.top='96%';e.innerHTML='<span class="odo"></span>';return e});
const labs=G.map((g,i)=>{const b=$('.labels').appendChild(document.createElement('button'));b.textContent=g[0];b.onclick=()=>pick(i);b.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();const j=(i+k+6)%6;pick(j);labs[j].focus()}};return b});
function pick(i){if(i===sel)return;sel=i;buzz(8);draw()}
function draw(first){const v=D[year];bars.forEach((f,i)=>{const on=i===sel,h=v[i]*6;faces(i*90+16,h).forEach((p,k)=>{d(f[k],p);f[k].style.transitionDelay=first?i*70+'ms':'0ms';f[k].style.fill=on?["color-mix(in srgb,hsl(var(--primary)) 80%,white)", "hsl(var(--primary))", "color-mix(in srgb,hsl(var(--primary)) 45%,white)"][k]:`var(--${['l','r','top'][k]})`});
pcts[i].style.top=(252-h-14)/262*100+'%';pcts[i].classList.toggle('on',on);roll(pcts[i].firstChild,v[i].toFixed(1)+'%');labs[i].setAttribute('aria-pressed',on)});
const[,lo,hi]=G[sel];roll($('#from'),String(hi?year-hi:year-lo));roll($('#to'),hi?String(year-lo):'');$('#sep').textContent=hi?' to ':' or before';roll($('#yr'),String(year));$('.labels i').style.translate=sel*100+'% 0'}
$('#more').onclick=()=>$('#more').setAttribute('aria-expanded',$('#menu').classList.toggle('o'));
root.querySelectorAll('[data-seg] button').forEach((b,i,all)=>{b.setAttribute('aria-pressed',i===1);b.onclick=()=>{year=i?2026:2024;buzz(8);$('#seg i').style.translate=i*70+'px';all.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));draw()}});
$('#seg i').style.translate='70px';
window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{if(alive)draw(true)}));
return () => {
  alive = false;
  root.innerHTML = "";
};
}

export default function AgeGroupCard() {
  const ref = useRef(null);
  useEffect(() => mount(ref.current), []);
  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="sc-age-group-card" />
    </>
  );
}
```
