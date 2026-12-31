# Grid Price Card

> Hourly electricity price chart you can scrub, with rolling price and difference from average.

- **Slug:** `grid-price-card`
- **Category:** Monitoring & Dashboards (`monitoring-dashboards`)
- **Docs:** https://statecraft.dev/patterns/grid-price-card
- **Markdown:** https://statecraft.dev/patterns/grid-price-card.md
- **Registry JSON:** https://statecraft.dev/r/grid-price-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/grid-price-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Grid Price Card?

Grid Price Card is a free Statecraft pattern in Monitoring & Dashboards. Hourly electricity price chart you can scrub, with rolling price and difference from average.

## When to use it

Use Grid Price Card when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Grid Price Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/grid-price-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/grid-price-card.md or call https://statecraft.dev/api/patterns/grid-price-card.

## States

- `idle`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/grid-price-card`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
// @ts-nocheck
"use client";

import { useEffect, useRef } from "react";

const css = ".sc-grid-price-card{--sf:hsl(var(--card));--ink:hsl(var(--foreground));--inv:hsl(var(--card));--mute:hsl(var(--muted-foreground));--bd:hsl(var(--border));--line:hsl(var(--border));--well:hsl(var(--secondary));--thumb:color-mix(in srgb,hsl(var(--foreground)) 9%,hsl(var(--card)));--g2:hsl(var(--faint));--hi:color-mix(in srgb,hsl(var(--foreground)) 75%,hsl(var(--card)));--good:hsl(var(--chart-2));--bad:hsl(var(--chart-3));--pink:hsl(var(--primary));--orange:hsl(var(--primary));--solar:hsl(var(--primary));--lime:hsl(var(--primary));--green:hsl(var(--primary));--violet:hsl(var(--primary));--yel:hsl(var(--primary));--sys:hsl(var(--primary));--or:hsl(var(--primary));--shell:#e9e9e7}\n.sc-grid-price-card{--spring:linear(0,.19,.55,.87,1.05,1.09,1.06,1.02,.99,.99,1)}\n:where(.sc-grid-price-card) *{box-sizing:border-box;margin:0}\n.sc-grid-price-card:where(.dark *):not(:where(.light *)){--shell:#0f0f11}\n.sc-grid-price-card [data-shell]{width:min(490px,100%);padding:4px;background:var(--shell);border-radius:22px;corner-shape:squircle}\n.sc-grid-price-card{width:100%;min-height:440px;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;align-content:center;padding:14px;position:relative;color:var(--ink);font:400 13px/1.35 var(--app-font-sans),system-ui,sans-serif;font-variant-numeric:tabular-nums}\n:where(.sc-grid-price-card) button{font:inherit;color:inherit;border:0;background:none;cursor:pointer}\n:where(.sc-grid-price-card) button:focus-visible,.sc-grid-price-card svg:focus-visible{outline:2px solid #FA243E;outline-offset:2px;border-radius:10px}\n.sc-grid-price-card article{position:relative;width:min(490px,100%);background:var(--sf);border-radius:19px;padding:20px 22px 17px;transition:scale .4s var(--spring)}\n.sc-grid-price-card .row{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.sc-grid-price-card h2{font:400 13.5px var(--app-font-sans),system-ui,sans-serif;color:var(--mute);display:flex;gap:8px;align-items:center}\n.sc-grid-price-card h2 svg{width:17px;height:17px;fill:none;stroke:var(--c);stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}\n.sc-grid-price-card .more{color:var(--mute);display:flex;gap:12px}\n.sc-grid-price-card .more b{font-weight:400;display:inline-block;transition:rotate .45s var(--spring)}\n.sc-grid-price-card .more[aria-expanded=true] b{rotate:90deg}\n.sc-grid-price-card .body{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-top:12px;flex-wrap:wrap}\n.sc-grid-price-card .left{flex:1 1 200px}\n.sc-grid-price-card .big{font-size:36px;letter-spacing:-.02em}\n.sc-grid-price-card .unit{font-size:14px;margin-left:4px;color:var(--mute)}\n.sc-grid-price-card .badge{font-size:12px;padding:3px 8px;border-radius:11px;margin-left:10px;vertical-align:8px;display:inline-block;transition:background .3s,color .3s}\n.sc-grid-price-card .up{background:color-mix(in srgb,var(--bad) 14%,transparent);color:var(--bad)}\n.sc-grid-price-card .good{background:color-mix(in srgb,var(--good) 14%,transparent);color:var(--good)}\n.sc-grid-price-card .sub{color:var(--mute);margin-top:4px;min-height:35px}\n.sc-grid-price-card .chart{width:200px;height:92px;overflow:visible;touch-action:pan-y;fill:var(--mute);font-size:9.5px;flex:none;margin:0 auto;animation:grid-price-card-draw .9s .15s both ease-out}\n@keyframes grid-price-card-draw{from{clip-path:inset(-20px 100% -20px -20px)}to{clip-path:inset(-20px -20px -20px -20px)}}\n.sc-grid-price-card path,.sc-grid-price-card rect,.sc-grid-price-card circle,.sc-grid-price-card line,.sc-grid-price-card text{transition:d .5s var(--spring),x .45s var(--spring),y .5s var(--spring),height .5s var(--spring),cx .35s var(--spring),cy .35s var(--spring),transform .35s var(--spring),fill .25s,opacity .25s}\n.sc-grid-price-card .odo{display:inline-flex;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:bottom}\n.sc-grid-price-card .odo i{font-style:normal;display:block;width:1ch;overflow:hidden;text-align:center;transition:width .3s}\n.sc-grid-price-card .odo i.s{width:.45ch}\n.sc-grid-price-card .odo i span{display:block;white-space:pre;transition:translate .7s var(--spring)}\n.sc-grid-price-card .detail{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s var(--spring)}\n.sc-grid-price-card .detail>div{overflow:hidden}\n.sc-grid-price-card .detail .in{padding-top:12px;margin-top:10px;border-top:1px solid var(--bd);color:var(--mute);min-height:45px}\n.sc-grid-price-card .open .detail{grid-template-rows:1fr}\n.sc-grid-price-card .seg{display:flex;position:relative;background:var(--well);border-radius:14px;padding:3px}\n.sc-grid-price-card .seg button{position:relative;padding:4px 12px;width:64px}\n.sc-grid-price-card .seg i{position:absolute;top:3px;left:3px;width:64px;bottom:3px;border-radius:12px;background:var(--well);transition:translate .45s var(--spring)}\n.sc-grid-price-card .tip{position:absolute;pointer-events:none;white-space:nowrap;background:var(--ink);color:var(--inv);border-radius:13px;padding:5px 9px;font-size:12px;translate:-50% -100%;opacity:0;scale:.9;transition:left .35s var(--spring),top .35s var(--spring),opacity .2s,scale .3s var(--spring)}\n.sc-grid-price-card .tip.v{opacity:1;scale:1}\n.sc-grid-price-card .warn{animation:grid-price-card-shake .5s}\n@keyframes grid-price-card-shake{25%{translate:-5px}50%{translate:4px}75%{translate:-2px}}\n.sc-grid-price-card .bit{position:absolute;width:6px;height:6px;border-radius:6px;background:var(--c);pointer-events:none}\n@media(prefers-reduced-motion:reduce){:where(.sc-grid-price-card) *{transition:none!important;animation:none!important}\n}\n.sc-grid-price-card [data-tabs] button[aria-pressed=true],.sc-grid-price-card [data-durs] button[aria-pressed=true]{color:#FA243E}\n.sc-grid-price-card article{border:1px solid var(--bd);border-radius:19px;color:var(--ink);text-align:left}\n.sc-grid-price-card .more[aria-expanded=true]{color:#FA243E}\n.sc-grid-price-card .seg button[aria-pressed=true]{color:#FA243E}\n.sc-grid-price-card .seg i{background:var(--thumb)}\n.sc-grid-price-card *{corner-shape:squircle}\n.sc-grid-price-card article{border:1px solid hsl(var(--border));border-radius:19px;background:hsl(var(--card));box-shadow:0 2px 5px rgba(0,0,0,.08)}\n.sc-grid-price-card .badge,.sc-grid-price-card .tip{border-radius:16px}\n.sc-grid-price-card .seg{border-radius:1003px;corner-shape:round}\n.sc-grid-price-card .seg i,.sc-grid-price-card .seg button{border-radius:1003px;corner-shape:round}\n.sc-grid-price-card .seg i{background:hsl(var(--card));border:1px solid hsl(var(--border))}\n";
const markup = "";

function mount(root) {
root.innerHTML = markup;
let alive = true;
const timers = [], listeners = [];
const setTimeout = (f, ms) => { const id = window.setTimeout(f, ms); timers.push(id); return id; };
const setInterval = (f, ms) => { const id = window.setInterval(f, ms); timers.push(id); return id; };
const requestAnimationFrame = (f) => window.requestAnimationFrame(() => alive && f());
const addEventListener = (type, f) => { window.addEventListener(type, f); listeners.push([type, f]); };
// layout coordinates, so tooltips stay aligned inside scaled previews
const box = (e) => { const r = e.getBoundingClientRect(), k = root.offsetWidth / root.getBoundingClientRect().width || 1; return { x: r.x * k, y: r.y * k, width: r.width * k, height: r.height * k, right: r.right * k }; };
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,buzz=n=>navigator.vibrate&&navigator.vibrate(n),hh=h=>String(h%24).padStart(2,'0')+':00';
const S=(p,t,a={},txt)=>{const e=p.appendChild(document.createElementNS('http://www.w3.org/2000/svg',t));for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;return e};
const set=(e,a)=>{for(const k in a)e.setAttribute(k,a[k])},d=(e,v)=>{e.setAttribute('d',v);e.style.d=`path('${v}')`};
function roll(e,s){s=String(s);while(e.children.length<s.length){const i=document.createElement('i');i.innerHTML='<span></span>';e.prepend(i)}
const pad=e.children.length-s.length;[...e.children].forEach((i,n)=>{const c=s[n-pad],sp=i.firstChild;if(c===undefined){i.style.width='0';return}i.style.width='';i.className=c==='.'?'s':'';
if(/\d/.test(c)){if(!sp.dataset.d){sp.textContent='0\n1\n2\n3\n4\n5\n6\n7\n8\n9';sp.dataset.d=1}sp.style.translate=`0 ${-c*1.2}em`}else{sp.textContent=c;delete sp.dataset.d;sp.style.translate='0 0'}});e.setAttribute('aria-label',s)}
function card(color,icon,title,meta,unit,label){const shell=root.appendChild(document.createElement('div'));shell.dataset.shell='';const a=shell.appendChild(document.createElement('article'));a.style.setProperty('--c',color);
a.innerHTML=`<div class="row"><h2><svg viewBox="0 0 24 24">${icon}</svg>${title}</h2><button class="more" aria-expanded="false">${meta}<b>›</b></button></div><div class="body"><div class="left"><span class="odo big"></span><span class="unit">${unit}</span><span class="badge"></span><div class="sub" aria-live="polite"></div></div><svg class="chart" viewBox="0 0 200 92" tabindex="0" aria-label="${label}"></svg></div><div class="detail"><div><div class="in row"></div></div></div><div class="tip"></div>`;
const $=s=>a.querySelector(s),o={a,svg:$('.chart'),big:$('.big'),badge:$('.badge'),sub:$('.sub'),info:$('.in'),
tip(x,y,t){const e=$('.tip');if(t==null)return e.className='tip';const A=box(a),R=box(o.svg);e.textContent=t;e.style.left=Math.max(70,Math.min(A.width-70,R.x-A.x+x*R.width/200))+'px';e.style.top=R.y-A.y+y*R.height/92-10+'px';e.className='tip v'},
shake(){a.classList.remove('warn');void a.offsetWidth;a.classList.add('warn');buzz([30,40,30])}};
$('.more').onclick=e=>{const b=$('.more');b.setAttribute('aria-expanded',a.classList.toggle('open'));buzz(6)};return o}
const pos=(c,e)=>{const r=c.svg.getBoundingClientRect();return{x:(e.clientX-r.x)/r.width*200,y:(e.clientY-r.y)/r.height*92}};
// drag with the pointer, scrub on hover, step with arrow keys
function wire(c,{move,drag,leave,key}){const s=c.svg;s.onpointerdown=e=>{s.setPointerCapture(e.pointerId);(drag||move)(pos(c,e),true)};
s.onpointermove=e=>{if(e.buttons&1&&drag)drag(pos(c,e));else move(pos(c,e))};s.onpointerleave=s.onblur=leave;
s.onkeydown=e=>{const k={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(k){e.preventDefault();key(...k)}}}

// Grid price
{const c=card('var(--orange)','<path d="M13 3 5 14h6l-1 7 9-12h-6z"/>','Grid price','Today · €/kWh','€/kWh','Hourly price. Drag or use arrow keys to inspect.'),g=c.svg;
const P=[.15,.12,.11,.11,.11,.13,.20,.31,.35,.29,.20,.18,.15,.14,.16,.19,.25,.28,.33,.36,.31,.25,.20,.16],avg=P.reduce((a,b)=>a+b)/24,X=h=>h*7,Y=v=>70-(v-.1)*200;let at=18;
S(g,'rect',{x:0,y:6,width:42,height:64,fill:'var(--orange)',opacity:.13});S(g,'text',{x:4,y:18,style:'fill:var(--orange)'},'cheap');
[[.4,'.40'],[avg,'avg'],[.1,'.10']].forEach(([v,t])=>{S(g,'path',{d:`M0 ${Y(v)}H171`,stroke:t==='avg'?'var(--g2)':'var(--bd)','stroke-dasharray':t==='.10'?'':'2 3'});S(g,'text',{x:176,y:Y(v)+3},t)});
const steps=(a,b)=>P.slice(a,b).map((p,i)=>`${i?'L':'M'}${X(a+i)} ${Y(p)}H${X(a+i+1)}`).join('');
S(g,'path',{d:steps(0,18)+`V70H0Z`,fill:'var(--orange)',opacity:.14});S(g,'path',{d:steps(0,18),fill:'none',stroke:'var(--orange)','stroke-width':1.6});S(g,'path',{d:steps(18,24),fill:'none',stroke:'var(--orange)','stroke-width':1.5,'stroke-dasharray':'2 3'});
S(g,'circle',{cx:X(19)+3,cy:Y(.36),r:3,fill:'var(--sf)',stroke:'var(--orange)','stroke-width':1.5});S(g,'text',{x:X(19)+3,y:Y(.36)-6,'text-anchor':'middle',style:'fill:var(--ink)'},'.36');
const cur=S(g,'path',{stroke:'var(--g2)',d:'M0 0'}),halo=S(g,'circle',{r:8,fill:'none',stroke:'var(--g2)'}),dot=S(g,'circle',{r:3.5,fill:'var(--ink)'});
[0,6,12,18,24].forEach(h=>S(g,'text',{x:X(h),y:84,'text-anchor':'middle'},String(h).padStart(2,'0')));
function draw(){const p=P[at],pct=Math.round((p/avg-1)*100),x=X(at),y=Y(p);roll(c.big,p.toFixed(2));c.badge.textContent=(pct>=0?'↑ ':'↓ ')+Math.abs(pct)+'%';c.badge.className='badge '+(pct>0?'up':'good');
c.sub.textContent=at===18?`Above avg ${avg.toFixed(2)} · cheap from 00:00`:`${hh(at)} ${at>18?'forecast':'today'} · ${pct>0?'above':'below'} avg ${avg.toFixed(2)}`;d(cur,`M${x} 6V70`);set(dot,{cx:x,cy:y});set(halo,{cx:x,cy:y})}
const go=h=>{h=Math.max(0,Math.min(23,h));if(h!==at){at=h;buzz(3);draw()}};
wire(c,{move:p=>{go(Math.floor(p.x/7));c.tip(X(at),Y(P[at]),`${hh(at)}: €${P[at].toFixed(2)}`)},leave:()=>{c.tip();go(18)},key:k=>go(at+k)});
c.info.innerHTML='<span>Cheapest 02:00 · €0.11</span><span>Peak 19:00 · €0.36</span>';draw()}


return () => {
  alive = false;
  timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
  listeners.forEach(([type, f]) => window.removeEventListener(type, f));
  root.innerHTML = "";
};
}

export default function GridPriceCard() {
  const ref = useRef(null);
  useEffect(() => mount(ref.current), []);
  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="sc-grid-price-card" />
    </>
  );
}
```
