# Heat Pump Card

> Heat pump efficiency chart with defrost markers and a draggable target band.

- **Slug:** `heat-pump-card`
- **Category:** Monitoring & Dashboards (`monitoring-dashboards`)
- **Docs:** https://statecraft.dev/patterns/heat-pump-card
- **Markdown:** https://statecraft.dev/patterns/heat-pump-card.md
- **Registry JSON:** https://statecraft.dev/r/heat-pump-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/heat-pump-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Heat Pump Card?

Heat Pump Card is a free Statecraft pattern in Monitoring & Dashboards. Heat pump efficiency chart with defrost markers and a draggable target band.

## When to use it

Use Heat Pump Card when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Heat Pump Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/heat-pump-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/heat-pump-card.md or call https://statecraft.dev/api/patterns/heat-pump-card.

## States

- `idle`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/heat-pump-card`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
// @ts-nocheck
"use client";

import { useEffect, useRef } from "react";

const css = ".sc-heat-pump-card{--sf:hsl(var(--card));--ink:hsl(var(--foreground));--inv:hsl(var(--card));--mute:hsl(var(--muted-foreground));--bd:hsl(var(--border));--line:hsl(var(--border));--well:hsl(var(--secondary));--thumb:color-mix(in srgb,hsl(var(--foreground)) 9%,hsl(var(--card)));--g2:hsl(var(--faint));--hi:color-mix(in srgb,hsl(var(--foreground)) 75%,hsl(var(--card)));--good:hsl(var(--chart-2));--bad:hsl(var(--chart-3));--pink:hsl(var(--primary));--orange:hsl(var(--primary));--solar:hsl(var(--primary));--lime:hsl(var(--primary));--green:hsl(var(--primary));--violet:hsl(var(--primary));--yel:hsl(var(--primary));--sys:hsl(var(--primary));--or:hsl(var(--primary));--shell:#e9e9e7}\n.sc-heat-pump-card{--spring:linear(0,.19,.55,.87,1.05,1.09,1.06,1.02,.99,.99,1)}\n:where(.sc-heat-pump-card) *{box-sizing:border-box;margin:0}\n.sc-heat-pump-card:where(.dark *):not(:where(.light *)){--shell:#0f0f11}\n.sc-heat-pump-card [data-shell]{width:min(490px,100%);padding:4px;background:var(--shell);border-radius:22px;corner-shape:squircle}\n.sc-heat-pump-card{width:100%;min-height:440px;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;align-content:center;padding:14px;position:relative;color:var(--ink);font:400 13px/1.35 var(--app-font-sans),system-ui,sans-serif;font-variant-numeric:tabular-nums}\n:where(.sc-heat-pump-card) button{font:inherit;color:inherit;border:0;background:none;cursor:pointer}\n:where(.sc-heat-pump-card) button:focus-visible,.sc-heat-pump-card svg:focus-visible{outline:2px solid #FA243E;outline-offset:2px;border-radius:10px}\n.sc-heat-pump-card article{position:relative;width:min(490px,100%);background:var(--sf);border-radius:19px;padding:20px 22px 17px;transition:scale .4s var(--spring)}\n.sc-heat-pump-card .row{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.sc-heat-pump-card h2{font:400 13.5px var(--app-font-sans),system-ui,sans-serif;color:var(--mute);display:flex;gap:8px;align-items:center}\n.sc-heat-pump-card h2 svg{width:17px;height:17px;fill:none;stroke:var(--c);stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}\n.sc-heat-pump-card .more{color:var(--mute);display:flex;gap:12px}\n.sc-heat-pump-card .more b{font-weight:400;display:inline-block;transition:rotate .45s var(--spring)}\n.sc-heat-pump-card .more[aria-expanded=true] b{rotate:90deg}\n.sc-heat-pump-card .body{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:12px;flex-wrap:nowrap}\n.sc-heat-pump-card .left{flex:1 1 0;min-width:0}\n.sc-heat-pump-card .big{font-size:36px;letter-spacing:-.02em}\n.sc-heat-pump-card .unit{font-size:14px;margin-left:4px;color:var(--mute)}\n.sc-heat-pump-card .badge{font-size:12px;padding:3px 8px;border-radius:11px;margin-left:10px;vertical-align:8px;display:inline-block;transition:background .3s,color .3s}\n.sc-heat-pump-card .up{background:color-mix(in srgb,var(--bad) 14%,transparent);color:var(--bad)}\n.sc-heat-pump-card .good{background:color-mix(in srgb,var(--good) 14%,transparent);color:var(--good)}\n.sc-heat-pump-card .sub{color:var(--mute);margin-top:4px;min-height:35px}\n.sc-heat-pump-card .chart{width:min(200px,50%);height:auto;aspect-ratio:200/92;overflow:visible;touch-action:pan-y;fill:var(--mute);font-size:9.5px;flex:0 1 50%;margin:0;animation:heat-pump-card-draw .9s .15s both ease-out}\n@keyframes heat-pump-card-draw{from{clip-path:inset(-20px 100% -20px -20px)}to{clip-path:inset(-20px -20px -20px -20px)}}\n.sc-heat-pump-card path,.sc-heat-pump-card rect,.sc-heat-pump-card circle,.sc-heat-pump-card line,.sc-heat-pump-card text{transition:d .5s var(--spring),x .45s var(--spring),y .5s var(--spring),height .5s var(--spring),cx .35s var(--spring),cy .35s var(--spring),transform .35s var(--spring),fill .25s,opacity .25s}\n.sc-heat-pump-card .odo{display:inline-flex;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:bottom}\n.sc-heat-pump-card .odo i{font-style:normal;display:block;width:1ch;overflow:hidden;text-align:center;transition:width .3s}\n.sc-heat-pump-card .odo i.s{width:.45ch}\n.sc-heat-pump-card .odo i span{display:block;white-space:pre;transition:translate .7s var(--spring)}\n.sc-heat-pump-card .detail{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s var(--spring)}\n.sc-heat-pump-card .detail>div{overflow:hidden}\n.sc-heat-pump-card .detail .in{padding-top:12px;margin-top:10px;border-top:1px solid var(--bd);color:var(--mute);min-height:45px}\n.sc-heat-pump-card .open .detail{grid-template-rows:1fr}\n.sc-heat-pump-card .seg{display:flex;position:relative;background:var(--well);border-radius:14px;padding:3px}\n.sc-heat-pump-card .seg button{position:relative;padding:4px 12px;width:64px}\n.sc-heat-pump-card .seg i{position:absolute;top:3px;left:3px;width:64px;bottom:3px;border-radius:12px;background:var(--well);transition:translate .45s var(--spring)}\n.sc-heat-pump-card .tip{position:absolute;pointer-events:none;white-space:nowrap;background:var(--ink);color:var(--inv);border-radius:13px;padding:5px 9px;font-size:12px;translate:-50% -100%;opacity:0;scale:.9;transition:left .35s var(--spring),top .35s var(--spring),opacity .2s,scale .3s var(--spring)}\n.sc-heat-pump-card .tip.v{opacity:1;scale:1}\n.sc-heat-pump-card .warn{animation:heat-pump-card-shake .5s}\n@keyframes heat-pump-card-shake{25%{translate:-5px}50%{translate:4px}75%{translate:-2px}}\n.sc-heat-pump-card .bit{position:absolute;width:6px;height:6px;border-radius:6px;background:var(--c);pointer-events:none}\n@media(prefers-reduced-motion:reduce){:where(.sc-heat-pump-card) *{transition:none!important;animation:none!important}\n}\n.sc-heat-pump-card [data-tabs] button[aria-pressed=true],.sc-heat-pump-card [data-durs] button[aria-pressed=true]{color:#FA243E}\n.sc-heat-pump-card article{border:1px solid var(--bd);border-radius:19px;color:var(--ink);text-align:left}\n.sc-heat-pump-card .more[aria-expanded=true]{color:#FA243E}\n.sc-heat-pump-card .seg button[aria-pressed=true]{color:#FA243E}\n.sc-heat-pump-card .seg i{background:var(--thumb)}\n.sc-heat-pump-card *{corner-shape:squircle}\n.sc-heat-pump-card article{border:1px solid hsl(var(--border));border-radius:19px;background:hsl(var(--card));box-shadow:0 2px 5px rgba(0,0,0,.08)}\n.sc-heat-pump-card .badge,.sc-heat-pump-card .tip{border-radius:16px}\n.sc-heat-pump-card .seg{border-radius:1003px;corner-shape:round}\n.sc-heat-pump-card .seg i,.sc-heat-pump-card .seg button{border-radius:1003px;corner-shape:round}\n.sc-heat-pump-card .seg i{background:hsl(var(--card));border:1px solid hsl(var(--border))}\n";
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

const now=(g)=>({cur:S(g,'path',{stroke:'var(--g2)',d:'M0 0'}),halo:S(g,'circle',{r:8,fill:'none',stroke:'var(--g2)'}),dot:S(g,'circle',{r:3.5,fill:'var(--ink)'})});
const place=(m,x,y)=>{d(m.cur,`M${x} 6V74`);set(m.dot,{cx:x,cy:y});set(m.halo,{cx:x,cy:y})};
const grid=(g,y,t,dash='2 3',col='var(--bd)')=>{S(g,'path',{d:`M0 ${y}H172`,stroke:col,'stroke-dasharray':dash});if(t!=='')S(g,'text',{x:178,y:y+3},t)};
const axis=(g,X,hs)=>hs.forEach(h=>S(g,'text',{x:X(h),y:86,'text-anchor':'middle'},String(h).padStart(2,'0')));
const clock=t=>{const m=Math.round(t*60);return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const lerp=(P,t)=>{let i=1;while(i<P.length-1&&P[i][0]<t)i++;const[a,b]=[P[i-1],P[i]];return a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0])))};
function burst(c,from){if(still)return;const A=box(c.a),f=box(from),t=box(c.big);for(let i=0;i<9;i++){const q=c.a.appendChild(document.createElement('i'));q.className='bit';
q.animate([{left:f.x-A.x+30+'px',top:f.y-A.y+'px'},{left:(f.x+t.x)/2-A.x+(i%3-1)*40+'px',top:(f.y+t.y)/2-A.y-30+'px'},{left:t.right-A.x+'px',top:t.y-A.y+20+'px',scale:.4}],{duration:520,delay:i*28,fill:'both',easing:'ease-in-out'}).onfinish=()=>q.remove()}}

// Heat pump
{const c=card('var(--lime)','<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-4 2.500-5 .5 2 1.500 3 2.500 3 1-3 0-6 1-9z"/>','Heat pump','Today · COP · ▲ defrost','COP','Efficiency today. Drag the target band, or use arrow keys.'),g=c.svg;
const P=[[0,3.8],[2,3.92],[4,3.98],[4.6,3.72],[5.2,3.98],[7,3.96],[8.6,3.9],[9.2,3.6],[9.8,3.82],[12,3.72],[14,3.65],[15.3,3.62],[15.8,3.36],[16.4,3.66],[18,3.8]],X=h=>h*7.1,Y=v=>72-(v-3)*40,F=[4.6,9.2,15.8];let at=18,target=3.75,grab=false;
const band=S(g,'rect',{x:0,width:172,height:20,fill:'var(--lime)',opacity:.11}),tl=S(g,'text',{x:7,style:'fill:var(--lime);font-size:8.5px'},'target');
grid(g,Y(4.5),'4.5');grid(g,Y(3),'3','');
S(g,'path',{d:P.map(([h,v],i)=>`${i?'L':'M'}${X(h)} ${Y(v)}`).join(''),fill:'none',stroke:'var(--lime)','stroke-width':1.8,'stroke-linejoin':'round'});
const marks=F.map(h=>S(g,'path',{d:`M${X(h)} 64l4 7h-8z`,fill:'var(--lime)'})),m=now(g);axis(g,X,[0,6,12,18,24]);
const share=()=>Math.round(Array.from({length:73},(_,i)=>lerp(P,i/4)).filter(v=>v>=target).length/73*100);
function draw(){const v=lerp(P,at),diff=v-3.6,hit=F.findIndex(h=>Math.abs(h-at)<.4);roll(c.big,v.toFixed(1));place(m,X(at),Y(v));set(band,{y:Y(target)-10});set(tl,{y:Y(target)+3});
c.badge.textContent=(diff>=0?'↑ ':'↓ ')+Math.abs(diff).toFixed(1);c.badge.className='badge '+(diff>=0?'good':'up');marks.forEach((t,i)=>t.style.opacity=hit<0||hit===i?1:.3);
c.sub.textContent=at===18?'1.4 kW · 3 defrosts today':hit<0?`${clock(at)} · ${v>=target?'on':'under'} target`:`${clock(F[hit])} · defrosting`;c.info.innerHTML=`<span>Target ${target.toFixed(2)} · drag the band</span><span>Met ${share()}% of today</span>`}
const go=h=>{h=Math.max(0,Math.min(18,h));const snap=F.find(f=>Math.abs(f-h)<.4)??Math.round(h*4)/4;if(snap!==at){at=snap;if(F.includes(at))c.shake();draw()}};
const aim=v=>{target=Math.max(3.25,Math.min(4.25,Math.round(v*20)/20));draw()};
wire(c,{move:p=>{go(p.x/7.1);c.tip(X(at),Y(lerp(P,at)),`${clock(at)}: COP ${lerp(P,at).toFixed(1)}`)},
drag:(p,first)=>{if(first)grab=Math.abs(p.y-Y(target))<10;if(grab){aim(3+(72-p.y)/40);c.tip(120,Y(target),`Target ${target.toFixed(2)}`)}else go(p.x/7.1)},
leave:()=>{c.tip();at=18;draw()},key:(k,u)=>u?aim(target+u*.05):go(at+k)});draw()}


return () => {
  alive = false;
  timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
  listeners.forEach(([type, f]) => window.removeEventListener(type, f));
  root.innerHTML = "";
};
}

export default function HeatPumpCard() {
  const ref = useRef(null);
  useEffect(() => mount(ref.current), []);
  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="sc-heat-pump-card" />
    </>
  );
}
```
