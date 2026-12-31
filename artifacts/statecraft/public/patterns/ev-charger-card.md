# EV Charger Card

> Overnight charging plan with a draggable charge window, price comparison and charge target.

- **Slug:** `ev-charger-card`
- **Category:** Monitoring & Dashboards (`monitoring-dashboards`)
- **Docs:** https://statecraft.dev/patterns/ev-charger-card
- **Markdown:** https://statecraft.dev/patterns/ev-charger-card.md
- **Registry JSON:** https://statecraft.dev/r/ev-charger-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/ev-charger-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is EV Charger Card?

EV Charger Card is a free Statecraft pattern in Monitoring & Dashboards. Overnight charging plan with a draggable charge window, price comparison and charge target.

## When to use it

Use EV Charger Card when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install EV Charger Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/ev-charger-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/ev-charger-card.md or call https://statecraft.dev/api/patterns/ev-charger-card.

## States

- `idle`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/ev-charger-card`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
// @ts-nocheck
"use client";

import { useEffect, useRef } from "react";

const css = ".sc-ev-charger-card{--sf:hsl(var(--card));--ink:hsl(var(--foreground));--inv:hsl(var(--card));--mute:hsl(var(--muted-foreground));--bd:hsl(var(--border));--line:hsl(var(--border));--well:hsl(var(--secondary));--thumb:color-mix(in srgb,hsl(var(--foreground)) 9%,hsl(var(--card)));--g2:hsl(var(--faint));--hi:color-mix(in srgb,hsl(var(--foreground)) 75%,hsl(var(--card)));--good:hsl(var(--chart-2));--bad:hsl(var(--chart-3));--pink:hsl(var(--primary));--orange:hsl(var(--primary));--solar:hsl(var(--primary));--lime:hsl(var(--primary));--green:hsl(var(--primary));--violet:hsl(var(--primary));--yel:hsl(var(--primary));--sys:hsl(var(--primary));--or:hsl(var(--primary));--shell:#e9e9e7}\n.sc-ev-charger-card{--spring:linear(0,.19,.55,.87,1.05,1.09,1.06,1.02,.99,.99,1)}\n:where(.sc-ev-charger-card) *{box-sizing:border-box;margin:0}\n.sc-ev-charger-card [data-shell]{width:min(490px,100%);padding:4px;background:var(--shell);border-radius:22px;corner-shape:squircle}\n.sc-ev-charger-card:where(.dark *):not(:where(.light *)){--shell:#0f0f11}\n.sc-ev-charger-card{width:100%;min-height:440px;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;align-content:center;padding:14px;position:relative;color:var(--ink);font:400 13px/1.35 var(--app-font-sans),system-ui,sans-serif;font-variant-numeric:tabular-nums}\n:where(.sc-ev-charger-card) button{font:inherit;color:inherit;border:0;background:none;cursor:pointer}\n:where(.sc-ev-charger-card) button:focus-visible,.sc-ev-charger-card svg:focus-visible{outline:2px solid #FA243E;outline-offset:2px;border-radius:10px}\n.sc-ev-charger-card article{position:relative;width:min(490px,100%);background:var(--sf);border-radius:19px;padding:20px 22px 17px;transition:scale .4s var(--spring)}\n.sc-ev-charger-card .row{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.sc-ev-charger-card h2{font:400 13.5px var(--app-font-sans),system-ui,sans-serif;color:var(--mute);display:flex;gap:8px;align-items:center}\n.sc-ev-charger-card h2 svg{width:17px;height:17px;fill:none;stroke:var(--c);stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}\n.sc-ev-charger-card .more{color:var(--mute);display:flex;gap:12px}\n.sc-ev-charger-card .more b{font-weight:400;display:inline-block;transition:rotate .45s var(--spring)}\n.sc-ev-charger-card .more[aria-expanded=true] b{rotate:90deg}\n.sc-ev-charger-card .body{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-top:12px;flex-wrap:wrap}\n.sc-ev-charger-card .left{flex:1 1 200px}\n.sc-ev-charger-card .big{font-size:36px;letter-spacing:-.02em}\n.sc-ev-charger-card .unit{font-size:14px;margin-left:4px;color:var(--mute)}\n.sc-ev-charger-card .badge{font-size:12px;padding:3px 8px;border-radius:11px;margin-left:10px;vertical-align:8px;display:inline-block;transition:background .3s,color .3s}\n.sc-ev-charger-card .up{background:color-mix(in srgb,var(--bad) 14%,transparent);color:var(--bad)}\n.sc-ev-charger-card .good{background:color-mix(in srgb,var(--good) 14%,transparent);color:var(--good)}\n.sc-ev-charger-card .sub{color:var(--mute);margin-top:4px;min-height:35px}\n.sc-ev-charger-card .chart{width:200px;height:92px;overflow:visible;touch-action:pan-y;fill:var(--mute);font-size:9.5px;flex:none;margin:0 auto;animation:ev-charger-card-draw .9s .15s both ease-out}\n@keyframes ev-charger-card-draw{from{clip-path:inset(-20px 100% -20px -20px)}to{clip-path:inset(-20px -20px -20px -20px)}}\n.sc-ev-charger-card path,.sc-ev-charger-card rect,.sc-ev-charger-card circle,.sc-ev-charger-card line,.sc-ev-charger-card text{transition:d .5s var(--spring),x .45s var(--spring),y .5s var(--spring),height .5s var(--spring),cx .35s var(--spring),cy .35s var(--spring),transform .35s var(--spring),fill .25s,opacity .25s}\n.sc-ev-charger-card .odo{display:inline-flex;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:bottom}\n.sc-ev-charger-card .odo i{font-style:normal;display:block;width:1ch;overflow:hidden;text-align:center;transition:width .3s}\n.sc-ev-charger-card .odo i.s{width:.45ch}\n.sc-ev-charger-card .odo i span{display:block;white-space:pre;transition:translate .7s var(--spring)}\n.sc-ev-charger-card .detail{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s var(--spring)}\n.sc-ev-charger-card .detail>div{overflow:hidden}\n.sc-ev-charger-card .detail .in{padding-top:12px;margin-top:10px;border-top:1px solid var(--bd);color:var(--mute);min-height:45px}\n.sc-ev-charger-card .open .detail{grid-template-rows:1fr}\n.sc-ev-charger-card .seg{display:flex;position:relative;background:var(--well);border-radius:14px;padding:3px}\n.sc-ev-charger-card .seg button{position:relative;padding:4px 12px;width:64px}\n.sc-ev-charger-card .seg i{position:absolute;top:3px;left:3px;width:64px;bottom:3px;border-radius:12px;background:var(--well);transition:translate .45s var(--spring)}\n.sc-ev-charger-card .tip{position:absolute;pointer-events:none;white-space:nowrap;background:var(--ink);color:var(--inv);border-radius:13px;padding:5px 9px;font-size:12px;translate:-50% -100%;opacity:0;scale:.9;transition:left .35s var(--spring),top .35s var(--spring),opacity .2s,scale .3s var(--spring)}\n.sc-ev-charger-card .tip.v{opacity:1;scale:1}\n.sc-ev-charger-card .warn{animation:ev-charger-card-shake .5s}\n@keyframes ev-charger-card-shake{25%{translate:-5px}50%{translate:4px}75%{translate:-2px}}\n.sc-ev-charger-card .bit{position:absolute;width:6px;height:6px;border-radius:6px;background:var(--c);pointer-events:none}\n@media(prefers-reduced-motion:reduce){:where(.sc-ev-charger-card) *{transition:none!important;animation:none!important}\n}\n.sc-ev-charger-card [data-tabs] button[aria-pressed=true],.sc-ev-charger-card [data-durs] button[aria-pressed=true]{color:#FA243E}\n.sc-ev-charger-card article{border:1px solid var(--bd);border-radius:19px;color:var(--ink);text-align:left}\n.sc-ev-charger-card .more[aria-expanded=true]{color:#FA243E}\n.sc-ev-charger-card .seg button[aria-pressed=true]{color:#FA243E}\n.sc-ev-charger-card .seg i{background:var(--thumb)}\n.sc-ev-charger-card *{corner-shape:squircle}\n.sc-ev-charger-card article{border:1px solid hsl(var(--border));border-radius:19px;background:hsl(var(--card));box-shadow:0 2px 5px rgba(0,0,0,.08)}\n.sc-ev-charger-card .badge,.sc-ev-charger-card .tip{border-radius:16px}\n.sc-ev-charger-card .seg{border-radius:1003px;corner-shape:round}\n.sc-ev-charger-card .seg i,.sc-ev-charger-card .seg button{border-radius:1003px;corner-shape:round}\n.sc-ev-charger-card .seg i{background:hsl(var(--card));border:1px solid hsl(var(--border))}\n";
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

// EV charger
{const c=card('var(--pink)','<path d="M5 17v2m14-2v2M4 17h16v-5l-2-6H6l-2 6zM4 12h16"/><path d="m13 8-3 4h4l-3 4"/>','EV charger','Tonight · plan over price','%','Charging plan. Drag the pink window, or use arrow keys.'),g=c.svg;
const P=[.33,.36,.31,.25,.20,.16,.11,.11,.11,.13,.15,.17,.24],X=i=>6+i*13,Y=v=>60-v*.5,PY=v=>68-v*80;let start=6,target=100,at=null,late=false,grab=0;
[[100,'100'],[62,'62'],[0,'0']].forEach(([v,t])=>{S(g,'path',{d:`M0 ${Y(v)}H175`,stroke:'var(--bd)','stroke-dasharray':v?'2 3':''});S(g,'text',{x:180,y:Y(v)+3},t)});
const band=S(g,'rect',{y:10,height:50,fill:'var(--pink)',opacity:.14}),lab=S(g,'text',{y:47,'text-anchor':'middle',style:'fill:var(--pink)'});
S(g,'path',{d:P.map((p,i)=>`${i?'L':'M'}${X(i)} ${PY(p)}H${X(i+1)}`).join(''),fill:'none',stroke:'var(--g2)'});
const line=S(g,'path',{fill:'none',stroke:'var(--pink)','stroke-width':1.5,'stroke-dasharray':'3 3'}),cur=S(g,'path',{stroke:'var(--g2)',d:'M0 0'}),dot=S(g,'circle',{r:3.5,fill:'var(--ink)'}),end=S(g,'circle',{r:3,cx:X(13),fill:'var(--sf)',stroke:'var(--pink)','stroke-width':1.5});
[[0,'18'],[6,'00'],[12,'06'],[13,'07']].forEach(([i,t])=>S(g,'text',{x:X(i)+(i>12?5:0),y:80,'text-anchor':'middle',style:i>12?'fill:var(--ink)':''},t));
c.info.innerHTML='<span></span><div class="seg"><i></i><button>80%</button><button aria-pressed="true">100%</button></div>';
const hours=()=>Math.ceil((target-62)/(38/3)-.01),level=i=>62+(target-62)*Math.max(0,Math.min(1,(i-start)/hours()));
function draw(){const n=hours(),i=at??0,v=Math.round(level(i)),e=start+n,sum=s=>P.slice(s,s+n).reduce((a,b)=>a+b,0),best=Math.min(...P.slice(0,14-n).map((_,s)=>sum(s))),extra=Math.round((sum(start)/best-1)*100);
roll(c.big,v);set(band,{x:X(start),width:n*13});set(lab,{x:X(start)+n*6.5});lab.textContent=hh(18+start).slice(0,2)+'-'+hh(18+e).slice(0,2);
d(line,`M${X(0)} ${Y(62)}L${X(start)} ${Y(62)}L${X(e)} ${Y(target)}L${X(13)} ${Y(target)}`);set(end,{cy:Y(e>13?level(13):target)});set(dot,{cx:X(i),cy:Y(level(i))});d(cur,`M${X(i)} 8V68`);
c.sub.textContent=at!=null?`At ${hh(18+at)} · ${at>=start&&at<e?'charging':at<start?'waiting':'done'}`:`Charging ${hh(18+start)}-${hh(18+e)} · ${e>13?'not ready by 07:00':'ready 07:00'}`;
c.badge.textContent=e>13?'Late':extra>0?`+${extra}% cost`:'Cheapest';c.badge.className='badge '+(e>13||extra?'up':'good');c.info.firstChild.textContent='Charge up to';
if(e>13&&!late)c.shake();late=e>13}
const hour=p=>Math.max(0,Math.min(13,Math.round((p.x-6)/13)));
const move=s=>{s=Math.max(1,Math.min(13-1,s));if(s!==start){start=s;buzz(4)}at=null;draw()};
wire(c,{move:p=>{at=hour(p);c.tip(X(at),Y(level(at)),`${hh(18+at)}: ${Math.round(level(at))}%`);draw()},
drag:(p,first)=>{const h=(p.x-6)/13;if(first)grab=h>=start&&h<=start+hours()?h-start:hours()/2;move(Math.round(h-grab));c.tip(X(start+hours()/2),12,`Start ${hh(18+start)}`)},
leave:()=>{at=null;c.tip();draw()},key:k=>{if(k)move(start+k)}});
c.info.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{const t=k?100:80;if(t===target)return;target=t;buzz(8);c.info.querySelector('i').style.translate=k*64+'px';c.info.querySelectorAll('button').forEach((x,j)=>x.setAttribute('aria-pressed',j===k));
if(k&&!still){const A=box(c.a),f=box(b),to=box(c.big);for(let i=0;i<9;i++){const q=c.a.appendChild(document.createElement('i'));q.className='bit';q.animate([{left:f.x-A.x+30+'px',top:f.y-A.y+'px'},{left:(f.x+to.x)/2-A.x+(i%3-1)*40+'px',top:(f.y+to.y)/2-A.y-30+'px'},{left:to.right-A.x+'px',top:to.y-A.y+20+'px',scale:.4}],{duration:520,delay:i*28,fill:'both',easing:'ease-in-out'}).onfinish=()=>q.remove()}}draw()});
c.info.querySelector('button').setAttribute('aria-pressed',false);draw()}


return () => {
  alive = false;
  timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
  listeners.forEach(([type, f]) => window.removeEventListener(type, f));
  root.innerHTML = "";
};
}

export default function EVChargerCard() {
  const ref = useRef(null);
  useEffect(() => mount(ref.current), []);
  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="sc-ev-charger-card" />
    </>
  );
}
```
