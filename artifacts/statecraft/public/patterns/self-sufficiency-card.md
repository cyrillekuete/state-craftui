# Self-Sufficiency Card

> Seven day bar chart with a draggable target line and a days on target count.

- **Slug:** `self-sufficiency-card`
- **Category:** Monitoring & Dashboards (`monitoring-dashboards`)
- **Docs:** https://statecraft.dev/patterns/self-sufficiency-card
- **Markdown:** https://statecraft.dev/patterns/self-sufficiency-card.md
- **Registry JSON:** https://statecraft.dev/r/self-sufficiency-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/self-sufficiency-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Self-Sufficiency Card?

Self-Sufficiency Card is a free Statecraft pattern in Monitoring & Dashboards. Seven day bar chart with a draggable target line and a days on target count.

## When to use it

Use Self-Sufficiency Card when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Self-Sufficiency Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/self-sufficiency-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/self-sufficiency-card.md or call https://statecraft.dev/api/patterns/self-sufficiency-card.

## States

- `idle`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/self-sufficiency-card`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
// @ts-nocheck
"use client";

import { useEffect, useRef } from "react";

const css = ".sc-self-sufficiency-card{--sf:hsl(var(--card));--ink:hsl(var(--foreground));--inv:hsl(var(--card));--mute:hsl(var(--muted-foreground));--bd:hsl(var(--border));--line:hsl(var(--border));--well:hsl(var(--secondary));--thumb:color-mix(in srgb,hsl(var(--foreground)) 9%,hsl(var(--card)));--g2:hsl(var(--faint));--hi:color-mix(in srgb,hsl(var(--foreground)) 75%,hsl(var(--card)));--good:hsl(var(--chart-2));--bad:hsl(var(--chart-3));--pink:hsl(var(--primary));--orange:hsl(var(--primary));--solar:hsl(var(--primary));--lime:hsl(var(--primary));--green:hsl(var(--primary));--violet:hsl(var(--primary));--yel:hsl(var(--primary));--sys:hsl(var(--primary));--or:hsl(var(--primary));--shell:#e9e9e7}\n.sc-self-sufficiency-card{--spring:linear(0,.19,.55,.87,1.05,1.09,1.06,1.02,.99,.99,1)}\n:where(.sc-self-sufficiency-card) *{box-sizing:border-box;margin:0}\n.sc-self-sufficiency-card:where(.dark *):not(:where(.light *)){--shell:#0f0f11}\n.sc-self-sufficiency-card [data-shell]{width:min(490px,100%);padding:4px;background:var(--shell);border-radius:22px;corner-shape:squircle}\n.sc-self-sufficiency-card{width:100%;min-height:440px;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;align-content:center;padding:14px;position:relative;color:var(--ink);font:400 13px/1.35 var(--app-font-sans),system-ui,sans-serif;font-variant-numeric:tabular-nums}\n:where(.sc-self-sufficiency-card) button{font:inherit;color:inherit;border:0;background:none;cursor:pointer}\n:where(.sc-self-sufficiency-card) button:focus-visible,.sc-self-sufficiency-card svg:focus-visible{outline:2px solid #FA243E;outline-offset:2px;border-radius:10px}\n.sc-self-sufficiency-card article{position:relative;width:min(490px,100%);background:var(--sf);border-radius:19px;padding:20px 22px 17px;transition:scale .4s var(--spring)}\n.sc-self-sufficiency-card .row{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.sc-self-sufficiency-card h2{font:400 13.5px var(--app-font-sans),system-ui,sans-serif;color:var(--mute);display:flex;gap:8px;align-items:center}\n.sc-self-sufficiency-card h2 svg{width:17px;height:17px;fill:none;stroke:var(--c);stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}\n.sc-self-sufficiency-card .more{color:var(--mute);display:flex;gap:12px}\n.sc-self-sufficiency-card .more b{font-weight:400;display:inline-block;transition:rotate .45s var(--spring)}\n.sc-self-sufficiency-card .more[aria-expanded=true] b{rotate:90deg}\n.sc-self-sufficiency-card .body{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:12px;flex-wrap:nowrap}\n.sc-self-sufficiency-card .left{flex:1 1 0;min-width:0}\n.sc-self-sufficiency-card .big{font-size:36px;letter-spacing:-.02em}\n.sc-self-sufficiency-card .unit{font-size:14px;margin-left:4px;color:var(--mute)}\n.sc-self-sufficiency-card .badge{font-size:12px;padding:3px 8px;border-radius:11px;margin-left:10px;vertical-align:8px;display:inline-block;transition:background .3s,color .3s}\n.sc-self-sufficiency-card .up{background:color-mix(in srgb,var(--bad) 14%,transparent);color:var(--bad)}\n.sc-self-sufficiency-card .good{background:color-mix(in srgb,var(--good) 14%,transparent);color:var(--good)}\n.sc-self-sufficiency-card .sub{color:var(--mute);margin-top:4px;min-height:35px}\n.sc-self-sufficiency-card .chart{width:min(200px,50%);height:auto;aspect-ratio:200/92;overflow:visible;touch-action:pan-y;fill:var(--mute);font-size:9.5px;flex:0 1 50%;margin:0;animation:self-sufficiency-card-draw .9s .15s both ease-out}\n@keyframes self-sufficiency-card-draw{from{clip-path:inset(-20px 100% -20px -20px)}to{clip-path:inset(-20px -20px -20px -20px)}}\n.sc-self-sufficiency-card path,.sc-self-sufficiency-card rect,.sc-self-sufficiency-card circle,.sc-self-sufficiency-card line,.sc-self-sufficiency-card text{transition:d .5s var(--spring),x .45s var(--spring),y .5s var(--spring),height .5s var(--spring),cx .35s var(--spring),cy .35s var(--spring),transform .35s var(--spring),fill .25s,opacity .25s}\n.sc-self-sufficiency-card .odo{display:inline-flex;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:bottom}\n.sc-self-sufficiency-card .odo i{font-style:normal;display:block;width:1ch;overflow:hidden;text-align:center;transition:width .3s}\n.sc-self-sufficiency-card .odo i.s{width:.45ch}\n.sc-self-sufficiency-card .odo i span{display:block;white-space:pre;transition:translate .7s var(--spring)}\n.sc-self-sufficiency-card .detail{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s var(--spring)}\n.sc-self-sufficiency-card .detail>div{overflow:hidden}\n.sc-self-sufficiency-card .detail .in{padding-top:12px;margin-top:10px;border-top:1px solid var(--bd);color:var(--mute);min-height:45px}\n.sc-self-sufficiency-card .open .detail{grid-template-rows:1fr}\n.sc-self-sufficiency-card .seg{display:flex;position:relative;background:var(--well);border-radius:14px;padding:3px}\n.sc-self-sufficiency-card .seg button{position:relative;padding:4px 12px;width:64px}\n.sc-self-sufficiency-card .seg i{position:absolute;top:3px;left:3px;width:64px;bottom:3px;border-radius:12px;background:var(--well);transition:translate .45s var(--spring)}\n.sc-self-sufficiency-card .tip{position:absolute;pointer-events:none;white-space:nowrap;background:var(--ink);color:var(--inv);border-radius:13px;padding:5px 9px;font-size:12px;translate:-50% -100%;opacity:0;scale:.9;transition:left .35s var(--spring),top .35s var(--spring),opacity .2s,scale .3s var(--spring)}\n.sc-self-sufficiency-card .tip.v{opacity:1;scale:1}\n.sc-self-sufficiency-card .warn{animation:self-sufficiency-card-shake .5s}\n@keyframes self-sufficiency-card-shake{25%{translate:-5px}50%{translate:4px}75%{translate:-2px}}\n.sc-self-sufficiency-card .bit{position:absolute;width:6px;height:6px;border-radius:6px;background:var(--c);pointer-events:none}\n@media(prefers-reduced-motion:reduce){:where(.sc-self-sufficiency-card) *{transition:none!important;animation:none!important}\n}\n.sc-self-sufficiency-card [data-tabs] button[aria-pressed=true],.sc-self-sufficiency-card [data-durs] button[aria-pressed=true]{color:#FA243E}\n.sc-self-sufficiency-card article{border:1px solid var(--bd);border-radius:19px;color:var(--ink);text-align:left}\n.sc-self-sufficiency-card .more[aria-expanded=true]{color:#FA243E}\n.sc-self-sufficiency-card .seg button[aria-pressed=true]{color:#FA243E}\n.sc-self-sufficiency-card .seg i{background:var(--thumb)}\n.sc-self-sufficiency-card *{corner-shape:squircle}\n.sc-self-sufficiency-card article{border:1px solid hsl(var(--border));border-radius:19px;background:hsl(var(--card));box-shadow:0 2px 5px rgba(0,0,0,.08)}\n.sc-self-sufficiency-card .badge,.sc-self-sufficiency-card .tip{border-radius:16px}\n.sc-self-sufficiency-card .seg{border-radius:1003px;corner-shape:round}\n.sc-self-sufficiency-card .seg i,.sc-self-sufficiency-card .seg button{border-radius:1003px;corner-shape:round}\n.sc-self-sufficiency-card .seg i{background:hsl(var(--card));border:1px solid hsl(var(--border))}\n";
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

// Self-sufficiency
{const c=card('var(--violet)','<path d="M4 11 12 4l8 7v9H4z"/><path d="m13 10-3 4h4l-3 4"/>','Self-sufficiency','7 days · %','%','Seven days. Drag the dashed line to set a target.'),g=c.svg;
const V=[76,82,71,88,84,79,86],N=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],Y=v=>64-(v-60)*1.4,X=i=>4+i*24;let target=80,at=null;
[100,60].forEach(v=>{S(g,'path',{d:`M0 ${Y(v)}H172`,stroke:'var(--bd)','stroke-dasharray':v>60?'2 3':''});S(g,'text',{x:178,y:Y(v)+3},v)});
const bars=V.map((v,i)=>S(g,'rect',{x:X(i),y:Y(v),width:13,height:64-Y(v),rx:1.5,fill:'var(--violet)'})),days=V.map((v,i)=>S(g,'text',{x:X(i)+6.5,y:80,'text-anchor':'middle'},N[i][0])),val=S(g,'text',{'text-anchor':'middle',style:'fill:var(--ink)'});
const tl=S(g,'path',{stroke:'var(--g2)','stroke-dasharray':'3 2',fill:'none'}),tt=S(g,'text',{x:178});
function draw(){const i=at??6,v=V[i],hit=V.filter(x=>x>=target).length;roll(c.big,at==null?Math.round(V.reduce((a,b)=>a+b)/7):v);
const diff=v-target;c.badge.textContent=at==null?'↑ 6 pts':(diff>=0?'↑ ':'↓ ')+Math.abs(diff)+' pts';c.badge.className='badge '+(at==null||diff>=0?'good':'up');
c.sub.textContent=at==null?`${hit} of 7 days on target`:`${N[i]} · ${diff>=0?'on':'under'} the ${target}% target`;
bars.forEach((b,k)=>{b.style.opacity=(V[k]<target?.3:k===i?1:.68)});days.forEach((t,k)=>t.style.fill=k===i?'var(--ink)':'');set(val,{x:X(i)+6.5,y:Y(v)-4});val.textContent=v;
d(tl,`M0 ${Y(target)}H172`);set(tt,{y:Y(target)+3});tt.textContent=target;c.info.innerHTML=`<span>Target ${target}% · drag the line</span><span>Best Thu 88 · low Wed 71</span>`}
const aim=v=>{v=Math.max(65,Math.min(95,Math.round(v)));if(v!==target){target=v;buzz(3);draw()}};let line=false;
wire(c,{move:p=>{at=Math.max(0,Math.min(6,Math.floor(p.x/24)));c.tip(X(at)+6.5,Y(V[at]),`${N[at]}: ${V[at]}%`);draw()},
drag:(p,first)=>{if(first)line=Math.abs(p.y-Y(target))<9||p.x>172;if(line){at=null;aim(60+(64-p.y)/1.4);c.tip(150,Y(target),`Target ${target}%`)}else{at=Math.max(0,Math.min(6,Math.floor(p.x/24)));draw()}},
leave:()=>{at=null;c.tip();draw()},key:(k,u)=>{if(u)aim(target+u);else{at=Math.max(0,Math.min(6,(at??6)+k));draw()}}});draw()}
return () => {
  alive = false;
  timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
  listeners.forEach(([type, f]) => window.removeEventListener(type, f));
  root.innerHTML = "";
};
}

export default function SelfSufficiencyCard() {
  const ref = useRef(null);
  useEffect(() => mount(ref.current), []);
  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="sc-self-sufficiency-card" />
    </>
  );
}
```
