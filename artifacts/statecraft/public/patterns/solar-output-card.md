# Solar Output Card

> Solar production curve you can scrub, with clear and cloudy sky modes.

- **Slug:** `solar-output-card`
- **Category:** Monitoring & Dashboards (`monitoring-dashboards`)
- **Docs:** https://statecraft.dev/patterns/solar-output-card
- **Markdown:** https://statecraft.dev/patterns/solar-output-card.md
- **Registry JSON:** https://statecraft.dev/r/solar-output-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/solar-output-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Solar Output Card?

Solar Output Card is a free Statecraft pattern in Monitoring & Dashboards. Solar production curve you can scrub, with clear and cloudy sky modes.

## When to use it

Use Solar Output Card when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Solar Output Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/solar-output-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/solar-output-card.md or call https://statecraft.dev/api/patterns/solar-output-card.

## States

- `idle`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/solar-output-card`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
// @ts-nocheck
"use client";

import { useEffect, useRef } from "react";

const css = ".sc-solar-output-card{--sf:hsl(var(--card));--ink:hsl(var(--foreground));--inv:hsl(var(--card));--mute:hsl(var(--muted-foreground));--bd:hsl(var(--border));--line:hsl(var(--border));--well:hsl(var(--secondary));--thumb:color-mix(in srgb,hsl(var(--foreground)) 9%,hsl(var(--card)));--g2:hsl(var(--faint));--hi:color-mix(in srgb,hsl(var(--foreground)) 75%,hsl(var(--card)));--good:hsl(var(--chart-2));--bad:hsl(var(--chart-3));--pink:hsl(var(--primary));--orange:hsl(var(--primary));--solar:hsl(var(--primary));--lime:hsl(var(--primary));--green:hsl(var(--primary));--violet:hsl(var(--primary));--yel:hsl(var(--primary));--sys:hsl(var(--primary));--or:hsl(var(--primary));--shell:#e9e9e7}\n.sc-solar-output-card{--spring:linear(0,.19,.55,.87,1.05,1.09,1.06,1.02,.99,.99,1)}\n:where(.sc-solar-output-card) *{box-sizing:border-box;margin:0}\n.sc-solar-output-card:where(.dark *):not(:where(.light *)){--shell:#0f0f11}\n.sc-solar-output-card [data-shell]{width:min(490px,100%);padding:4px;background:var(--shell);border-radius:22px;corner-shape:squircle}\n.sc-solar-output-card{width:100%;min-height:440px;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;align-content:center;padding:14px;position:relative;color:var(--ink);font:400 13px/1.35 var(--app-font-sans),system-ui,sans-serif;font-variant-numeric:tabular-nums}\n:where(.sc-solar-output-card) button{font:inherit;color:inherit;border:0;background:none;cursor:pointer}\n:where(.sc-solar-output-card) button:focus-visible,.sc-solar-output-card svg:focus-visible{outline:2px solid #FA243E;outline-offset:2px;border-radius:10px}\n.sc-solar-output-card article{position:relative;width:min(490px,100%);background:var(--sf);border-radius:19px;padding:20px 22px 17px;transition:scale .4s var(--spring)}\n.sc-solar-output-card .row{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.sc-solar-output-card h2{font:400 13.5px var(--app-font-sans),system-ui,sans-serif;color:var(--mute);display:flex;gap:8px;align-items:center}\n.sc-solar-output-card h2 svg{width:17px;height:17px;fill:none;stroke:var(--c);stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}\n.sc-solar-output-card .more{color:var(--mute);display:flex;gap:12px}\n.sc-solar-output-card .more b{font-weight:400;display:inline-block;transition:rotate .45s var(--spring)}\n.sc-solar-output-card .more[aria-expanded=true] b{rotate:90deg}\n.sc-solar-output-card .body{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:12px;flex-wrap:nowrap}\n.sc-solar-output-card .left{flex:1 1 0;min-width:0}\n.sc-solar-output-card .big{font-size:36px;letter-spacing:-.02em}\n.sc-solar-output-card .unit{font-size:14px;margin-left:4px;color:var(--mute)}\n.sc-solar-output-card .badge{font-size:12px;padding:3px 8px;border-radius:11px;margin-left:10px;vertical-align:8px;display:inline-block;transition:background .3s,color .3s}\n.sc-solar-output-card .up{background:color-mix(in srgb,var(--bad) 14%,transparent);color:var(--bad)}\n.sc-solar-output-card .good{background:color-mix(in srgb,var(--good) 14%,transparent);color:var(--good)}\n.sc-solar-output-card .sub{color:var(--mute);margin-top:4px;min-height:35px}\n.sc-solar-output-card .chart{width:min(200px,50%);height:auto;aspect-ratio:200/92;overflow:visible;touch-action:pan-y;fill:var(--mute);font-size:9.5px;flex:0 1 50%;margin:0;animation:solar-output-card-draw .9s .15s both ease-out}\n@keyframes solar-output-card-draw{from{clip-path:inset(-20px 100% -20px -20px)}to{clip-path:inset(-20px -20px -20px -20px)}}\n.sc-solar-output-card path,.sc-solar-output-card rect,.sc-solar-output-card circle,.sc-solar-output-card line,.sc-solar-output-card text{transition:d .5s var(--spring),x .45s var(--spring),y .5s var(--spring),height .5s var(--spring),cx .35s var(--spring),cy .35s var(--spring),transform .35s var(--spring),fill .25s,opacity .25s}\n.sc-solar-output-card .odo{display:inline-flex;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:bottom}\n.sc-solar-output-card .odo i{font-style:normal;display:block;width:1ch;overflow:hidden;text-align:center;transition:width .3s}\n.sc-solar-output-card .odo i.s{width:.45ch}\n.sc-solar-output-card .odo i span{display:block;white-space:pre;transition:translate .7s var(--spring)}\n.sc-solar-output-card .detail{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s var(--spring)}\n.sc-solar-output-card .detail>div{overflow:hidden}\n.sc-solar-output-card .detail .in{padding-top:12px;margin-top:10px;border-top:1px solid var(--bd);color:var(--mute);min-height:45px}\n.sc-solar-output-card .open .detail{grid-template-rows:1fr}\n.sc-solar-output-card .seg{display:flex;position:relative;background:var(--well);border-radius:14px;padding:3px}\n.sc-solar-output-card .seg button{position:relative;padding:4px 12px;width:64px}\n.sc-solar-output-card .seg i{position:absolute;top:3px;left:3px;width:64px;bottom:3px;border-radius:12px;background:var(--well);transition:translate .45s var(--spring)}\n.sc-solar-output-card .tip{position:absolute;pointer-events:none;white-space:nowrap;background:var(--ink);color:var(--inv);border-radius:13px;padding:5px 9px;font-size:12px;translate:-50% -100%;opacity:0;scale:.9;transition:left .35s var(--spring),top .35s var(--spring),opacity .2s,scale .3s var(--spring)}\n.sc-solar-output-card .tip.v{opacity:1;scale:1}\n.sc-solar-output-card .warn{animation:solar-output-card-shake .5s}\n@keyframes solar-output-card-shake{25%{translate:-5px}50%{translate:4px}75%{translate:-2px}}\n.sc-solar-output-card .bit{position:absolute;width:6px;height:6px;border-radius:6px;background:var(--c);pointer-events:none}\n@media(prefers-reduced-motion:reduce){:where(.sc-solar-output-card) *{transition:none!important;animation:none!important}\n}\n.sc-solar-output-card [data-tabs] button[aria-pressed=true],.sc-solar-output-card [data-durs] button[aria-pressed=true]{color:#FA243E}\n.sc-solar-output-card article{border:1px solid var(--bd);border-radius:19px;color:var(--ink);text-align:left}\n.sc-solar-output-card .more[aria-expanded=true]{color:#FA243E}\n.sc-solar-output-card .seg button[aria-pressed=true]{color:#FA243E}\n.sc-solar-output-card .seg i{background:var(--thumb)}\n.sc-solar-output-card *{corner-shape:squircle}\n.sc-solar-output-card article{border:1px solid hsl(var(--border));border-radius:19px;background:hsl(var(--card));box-shadow:0 2px 5px rgba(0,0,0,.08)}\n.sc-solar-output-card .badge,.sc-solar-output-card .tip{border-radius:16px}\n.sc-solar-output-card .seg{border-radius:1003px;corner-shape:round}\n.sc-solar-output-card .seg i,.sc-solar-output-card .seg button{border-radius:1003px;corner-shape:round}\n.sc-solar-output-card .seg i{background:hsl(var(--card));border:1px solid hsl(var(--border))}\n";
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

// Solar
{const c=card('var(--solar)','<path d="M5 4h14l2 11H3zM4 9.5h16M12 4v11M12 15v5m-4 0h8"/>','Solar','Today · kW','kW','Solar output. Drag or use arrow keys to inspect the day.'),g=c.svg;
let at=18,sky=1;const X=t=>4+(t-6)*11.2,Y=v=>70-v*18,P=13+1/12;
const clear=t=>t<P?3.1*(1-Math.cos(Math.PI*(t-6)/(P-6)))/2:3.1*(1+Math.cos(Math.PI*Math.pow((t-P)/(21-P),1.8)))/2,out=t=>clear(t)*(sky<1?sky+.08*Math.sin(t*3):1);
const path=(a,b)=>Array.from({length:41},(_,i)=>{const t=a+(b-a)*i/40;return`${i?'L':'M'}${X(t).toFixed(1)} ${Y(out(t)).toFixed(1)}`}).join('');
grid(g,Y(3),'3');grid(g,Y(1.5),'');grid(g,Y(0),'0','');
const area=S(g,'path',{fill:'var(--solar)',opacity:.14}),line=S(g,'path',{fill:'none',stroke:'var(--solar)','stroke-width':1.8}),next=S(g,'path',{fill:'none',stroke:'var(--solar)','stroke-width':1.5,'stroke-dasharray':'1 3'});
const peak=S(g,'circle',{r:3,cx:X(P),fill:'var(--sf)',stroke:'var(--solar)','stroke-width':1.5}),pl=S(g,'text',{x:X(P),'text-anchor':'middle',style:'fill:var(--ink)'}),m=now(g);axis(g,X,[6,12,18,21]);
c.info.innerHTML='<span>Sky</span><div class="seg"><i></i><button aria-pressed="true">Clear</button><button aria-pressed="false">Cloudy</button></div>';
function draw(){const v=out(at),top=out(P),gain=v*.5/1.9-(1-sky)*v;roll(c.big,v.toFixed(1));d(line,path(6,18));d(area,path(6,18)+`L${X(18)} ${Y(0)}Z`);d(next,path(18,21));
set(peak,{cy:Y(top)});set(pl,{y:Y(top)-7});pl.textContent=top.toFixed(1);place(m,X(at),Y(v));c.badge.textContent=(gain>=0?'↑ ':'↓ ')+Math.abs(gain).toFixed(1)+' kW';c.badge.className='badge '+(gain>=0?'good':'up');
c.sub.textContent=at===18?`Peak ${top.toFixed(1)} kW at 13:05`:`${clock(at)} ${at>18?'forecast':'today'} · vs yesterday`}
const go=t=>{t=Math.max(6,Math.min(21,Math.round(t*4)/4));if(t!==at){at=t;buzz(2);draw()}};
wire(c,{move:p=>{go(6+(p.x-4)/11.2);c.tip(X(at),Y(out(at)),`${clock(at)}: ${out(at).toFixed(1)} kW`)},leave:()=>{c.tip();go(18)},key:k=>go(at+k/2)});
c.info.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{const s=k?.55:1;if(s===sky)return;sky=s;buzz(8);c.info.querySelector('i').style.translate=k*64+'px';c.info.querySelectorAll('button').forEach((x,j)=>x.setAttribute('aria-pressed',j===k));if(!k)burst(c,b);else c.shake();draw()});draw()}


return () => {
  alive = false;
  timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
  listeners.forEach(([type, f]) => window.removeEventListener(type, f));
  root.innerHTML = "";
};
}

export default function SolarOutputCard() {
  const ref = useRef(null);
  useEffect(() => mount(ref.current), []);
  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="sc-solar-output-card" />
    </>
  );
}
```
