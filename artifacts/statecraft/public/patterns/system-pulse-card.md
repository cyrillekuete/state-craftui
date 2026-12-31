# System Pulse Card

> System monitor popover with segmented CPU, memory and GPU meters, process list and a keep awake timer.

- **Slug:** `system-pulse-card`
- **Category:** Monitoring & Dashboards (`monitoring-dashboards`)
- **Docs:** https://statecraft.dev/patterns/system-pulse-card
- **Markdown:** https://statecraft.dev/patterns/system-pulse-card.md
- **Registry JSON:** https://statecraft.dev/r/system-pulse-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/system-pulse-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is System Pulse Card?

System Pulse Card is a free Statecraft pattern in Monitoring & Dashboards. System monitor popover with segmented CPU, memory and GPU meters, process list and a keep awake timer.

## When to use it

Use System Pulse Card when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install System Pulse Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/system-pulse-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/system-pulse-card.md or call https://statecraft.dev/api/patterns/system-pulse-card.

## States

- `idle`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/system-pulse-card`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
// @ts-nocheck
"use client";

import { useEffect, useRef } from "react";

const css = ".sc-system-pulse-card{--sf:hsl(var(--card));--ink:hsl(var(--foreground));--inv:hsl(var(--card));--mute:hsl(var(--muted-foreground));--bd:hsl(var(--border));--line:hsl(var(--border));--well:hsl(var(--secondary));--thumb:color-mix(in srgb,hsl(var(--foreground)) 9%,hsl(var(--card)));--g2:hsl(var(--faint));--hi:color-mix(in srgb,hsl(var(--foreground)) 75%,hsl(var(--card)));--good:hsl(var(--chart-2));--bad:hsl(var(--chart-3));--pink:hsl(var(--primary));--orange:hsl(var(--primary));--solar:hsl(var(--primary));--lime:hsl(var(--primary));--green:hsl(var(--primary));--violet:hsl(var(--primary));--yel:hsl(var(--primary));--sys:hsl(var(--primary));--or:hsl(var(--primary))}\n.sc-system-pulse-card{--spring:linear(0,.19,.55,.87,1.05,1.09,1.06,1.02,.99,.99,1)}\n:where(.sc-system-pulse-card) *{box-sizing:border-box;margin:0}\n.sc-system-pulse-card{width:100%;min-height:440px;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;align-content:center;padding:14px;position:relative;color:var(--ink);font:500 13px/1.35 var(--app-font-sans),system-ui,sans-serif;font-variant-numeric:tabular-nums}\n:where(.sc-system-pulse-card) button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;transition:scale .35s var(--spring),opacity .25s,background .25s,color .25s}\n:where(.sc-system-pulse-card) button:active{scale:.95}\n:where(.sc-system-pulse-card) button:focus-visible,.sc-system-pulse-card svg:focus-visible{outline:2px solid #FA243E;outline-offset:2px}\n.sc-system-pulse-card [data-card]{position:relative;width:min(416px,100%);background:var(--sf);border:1px solid var(--line);border-radius:19px;padding:22px 24px}\n.sc-system-pulse-card .row{display:flex;justify-content:space-between;align-items:center;gap:10px}\n.sc-system-pulse-card .mono,.sc-system-pulse-card small,.sc-system-pulse-card .num{font-family:var(--app-font-mono),monospace;font-weight:400}\n.sc-system-pulse-card small{font-size:12px;color:var(--mute);letter-spacing:.04em}\n.sc-system-pulse-card .m{color:var(--mute);font-weight:400}\n.sc-system-pulse-card [data-tabs]{display:flex;position:relative;background:var(--well);border-radius:15px;padding:2px}\n.sc-system-pulse-card [data-tabs] button{position:relative;width:100px;height:30px;color:var(--mute)}\n.sc-system-pulse-card [data-tabs] button[aria-pressed=true]{color:var(--ink)}\n.sc-system-pulse-card [data-thumb],.sc-system-pulse-card .th{position:absolute;top:2px;bottom:2px;left:2px;width:100px;border-radius:13px;background:var(--thumb);transition:translate .45s var(--spring)}\n.sc-system-pulse-card [data-gear]{font-size:19px;color:var(--mute);transition:rotate .5s var(--spring)}\n.sc-system-pulse-card [data-gear][aria-expanded=true]{rotate:90deg}\n.sc-system-pulse-card .fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s var(--spring),opacity .3s;opacity:0;visibility:hidden}\n.sc-system-pulse-card .fold>div{overflow:hidden}\n.sc-system-pulse-card .fold.o{grid-template-rows:1fr;opacity:1;visibility:visible}\n.sc-system-pulse-card .cpu{font-size:68px;font-weight:300;letter-spacing:-.04em;line-height:1.15}\n.sc-system-pulse-card sup{font-size:20px;color:var(--mute);margin-left:5px;vertical-align:34px}\n.sc-system-pulse-card .ticks{display:flex;justify-content:space-between;height:27px;margin:12px 0 14px}\n.sc-system-pulse-card .ticks i{width:4px;border-radius:5.5px;background:var(--well);transition:background .35s,scale .4s var(--spring),opacity .25s}\n.sc-system-pulse-card .sm{height:18px;margin:8px 0 9px}\n.sc-system-pulse-card .sm i{width:3.5px}\n.sc-system-pulse-card .leg{display:flex;flex-wrap:wrap;justify-content:space-between;font-weight:400}\n.sc-system-pulse-card .leg button{padding:2px 0}\n.sc-system-pulse-card .leg em{display:inline-block;width:7px;height:7px;border-radius:6px;margin-right:7px}\n.sc-system-pulse-card .dim{opacity:.3}\n.sc-system-pulse-card hr{border:0;border-top:1px solid var(--line);margin:24px 0 20px}\n.sc-system-pulse-card .two{display:grid;grid-template-columns:1fr 1fr;gap:28px}\n.sc-system-pulse-card .mid{font-size:30px;font-weight:300}\n.sc-system-pulse-card .two div:has(>.mid){display:flex;align-items:flex-end;gap:5px}\n.sc-system-pulse-card .two .mid+span{margin-bottom:5px}\n.sc-system-pulse-card .num{line-height:1.2}\n.sc-system-pulse-card .num .odo{vertical-align:top}\n.sc-system-pulse-card .odo{display:inline-flex;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:bottom}\n.sc-system-pulse-card .odo i{font-style:normal;display:block;width:1ch;overflow:hidden;text-align:center;transition:width .3s}\n.sc-system-pulse-card .odo i.s{width:.45ch}\n.sc-system-pulse-card .mono .odo i.s,.sc-system-pulse-card .num .odo i.s{width:1ch}\n.sc-system-pulse-card .odo i span{display:block;white-space:pre;transition:translate .7s var(--spring)}\n.sc-system-pulse-card .net{display:flex;justify-content:space-between}\n.sc-system-pulse-card .net div:last-child{text-align:right}\n.sc-system-pulse-card .num{font-size:14px;margin-top:5px;white-space:nowrap}\n.sc-system-pulse-card .btn{flex:1;height:39px;border-radius:14px;background:var(--well);border:1px solid var(--line)}\n.sc-system-pulse-card .pri{background:var(--ink);color:var(--inv)}\n.sc-system-pulse-card .proc{display:flex;justify-content:space-between;align-items:center;height:34px;overflow:hidden;transition:height .45s var(--spring),opacity .25s}\n.sc-system-pulse-card .proc.off{height:0;opacity:0;visibility:hidden}\n.sc-system-pulse-card .proc button{color:var(--or);margin-left:14px}\n.sc-system-pulse-card .seg{margin:16px auto;width:max-content}\n.sc-system-pulse-card .seg button{width:76px!important}\n.sc-system-pulse-card .seg .th{width:76px}\n.sc-system-pulse-card .big{font-size:56px;font-weight:300;text-align:center;margin-top:22px}\n.sc-system-pulse-card [data-tip]{position:absolute;pointer-events:none;white-space:nowrap;background:var(--ink);color:var(--inv);border-radius:12px;padding:5px 9px;font-size:12px;translate:-50% -100%;opacity:0;scale:.9;transition:left .35s var(--spring),top .35s var(--spring),opacity .2s,scale .3s var(--spring)}\n.sc-system-pulse-card [data-tip].v{opacity:1;scale:1}\n.sc-system-pulse-card .bit{position:absolute;width:4px;height:12px;border-radius:6px;background:var(--ink);pointer-events:none}\n.sc-system-pulse-card .shake{animation:system-pulse-card-shake .5s}\n@keyframes system-pulse-card-shake{25%{translate:-5px}50%{translate:4px}75%{translate:-2px}}\n@media(max-width:380px){.sc-system-pulse-card [data-tabs] button,.sc-system-pulse-card [data-thumb]{width:88px}\n.sc-system-pulse-card .net{font-size:12px}\n.sc-system-pulse-card .num{font-size:11.5px}\n}\n@media(prefers-reduced-motion:reduce){:where(.sc-system-pulse-card) *{transition:none!important;animation:none!important}\n}\n.sc-system-pulse-card [data-tabs] button[aria-pressed=true],.sc-system-pulse-card [data-durs] button[aria-pressed=true]{color:#FA243E}\n.sc-system-pulse-card .btn.pri{background:#FA243E;color:#fff;border-color:transparent}\n.sc-system-pulse-card *{corner-shape:squircle}\n.sc-system-pulse-card [data-card]{border:1px solid hsl(var(--border));border-radius:19px;background:hsl(var(--card));box-shadow:0 2px 5px rgba(0,0,0,.08)}\n.sc-system-pulse-card [data-tabs],.sc-system-pulse-card [data-durs]{border-radius:1003px;corner-shape:round}\n.sc-system-pulse-card [data-thumb],.sc-system-pulse-card .th,.sc-system-pulse-card [data-tabs] button,.sc-system-pulse-card [data-durs] button{border-radius:1003px;corner-shape:round}\n.sc-system-pulse-card .btn{border-radius:22px}\n.sc-system-pulse-card [data-tip]{border-radius:16px}\n.sc-system-pulse-card .btn.pri{background:#FA243E;color:hsl(var(--primary-foreground))}\n";
const markup = "<div data-card>\n<div class=\"row\"><div data-tabs><i data-thumb></i><button>\u223f Activity</button><button>\u2615 Awake</button></div><button data-gear aria-label=\"Settings\" aria-expanded=\"false\">\u2699</button></div>\n<div class=\"fold\" data-set><div><div class=\"row\" style=\"padding-top:16px\"><span class=\"m\">Live updates</span><button data-live class=\"btn\" style=\"flex:none;width:70px;height:28px\" aria-pressed=\"true\">On</button></div></div></div>\n\n<div class=\"fold o\" data-act><div>\n <div class=\"row\" style=\"margin-top:22px;align-items:flex-end\"><div><small>CPU</small><div class=\"cpu\"><span class=\"odo\" data-cpu></span><sup>%</sup></div></div>\n  <div style=\"text-align:right;padding-bottom:6px\"><svg data-spark width=\"104\" height=\"34\" viewBox=\"0 0 104 34\" tabindex=\"0\" aria-label=\"CPU history\" style=\"overflow:visible;color:var(--or)\"><path data-sa fill=\"currentColor\" opacity=\".13\"/><path data-sl fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/></svg><div data-mood style=\"color:var(--or);font-weight:400\" aria-live=\"polite\"></div></div></div>\n <div class=\"ticks\" data-tc></div><div class=\"leg\" data-leg></div><hr>\n <div class=\"two\"><div><small>MEMORY</small><div><span class=\"odo mid\" data-mem></span> <span class=\"mono m\">of 48 GB</span></div><div class=\"ticks sm\" data-tm></div><div class=\"m\" data-press></div></div>\n  <div><small>GPU</small><div><span class=\"odo mid\" data-gpu></span><span class=\"mono m\">%</span></div><div class=\"ticks sm\" data-tg></div><div class=\"m\" data-neural></div></div></div>\n <hr>\n <div class=\"net\" data-net></div>\n <div class=\"fold\" data-procs><div><div data-list style=\"padding-top:14px\"></div></div></div>\n <div class=\"row\" style=\"margin-top:22px\"><button class=\"btn\" data-free>\u25a3 Free memory</button><button class=\"btn pri\" data-open aria-expanded=\"false\">Open Pulse</button></div>\n</div></div>\n\n<div class=\"fold\" data-awake><div>\n <div class=\"big\"><span class=\"odo\" data-time></span></div><p class=\"m\" data-state style=\"text-align:center\"></p>\n <div data-durs class=\"seg\" style=\"display:flex;position:relative;background:#111113;border-radius:15px;padding:2px\"><i class=\"th\"></i></div>\n <button class=\"btn pri\" data-keep style=\"width:100%\"></button>\n</div></div>\n<div data-tip></div>\n</div>";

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
const $=s=>root.querySelector(s.replace(/#(\w+)/,'[data-$1]')),card=$('#card'),still=matchMedia('(prefers-reduced-motion: reduce)').matches,buzz=n=>navigator.vibrate&&navigator.vibrate(n),add=(p,t,c='')=>p.appendChild(Object.assign(document.createElement(t),{className:c}));
function roll(e,s){s=String(s);while(e.children.length<s.length){const i=add(e,'i');i.innerHTML='<span></span>';e.prepend(i)}
const pad=e.children.length-s.length;[...e.children].forEach((i,n)=>{const c=s[n-pad],sp=i.firstChild;if(c===undefined){i.style.width='0';return}i.style.width='';i.className=c==='.'||c===':'?'s':'';
if(/\d/.test(c)){if(!sp.dataset.d){sp.textContent='0\n1\n2\n3\n4\n5\n6\n7\n8\n9';sp.dataset.d=1}sp.style.translate=`0 ${-c*1.2}em`}else{sp.textContent=c;delete sp.dataset.d;sp.style.translate='0 0'}});e.setAttribute('aria-label',s)}
const apps=[{n:'Aside',v:61,c:'var(--sys)'},{n:'Claude',v:12,c:'var(--hi)'},{n:'Paper',v:4,c:'var(--g2)'},{n:'Other',v:5,c:'var(--g2)'}];
let focus=-1,mem=24,gpu=14,jit=0,live=true,hist=[62,64,61,68,66,72,70,76,75,80,79,82],tab=0,dur=1,left=0,hot=false;
const mk=(id,n)=>Array.from({length:n},()=>add($(id),'i')),tc=mk('#tc',48),tm=mk('#tm',24),tg=mk('#tg',24);
const total=()=>Math.min(99,Math.max(1,apps.reduce((s,a)=>s+(a.off?0:a.v),0)+jit));
function tip(el,text){const t=$('#tip');if(!el)return t.className='';const o=box(card),r=box(el);t.textContent=text;t.style.left=Math.max(70,Math.min(o.width-70,r.x-o.x+r.width/2))+'px';t.style.top=r.y-o.y-7+'px';t.className='v'}
const legs=apps.map((a,i)=>{const b=add($('#leg'),'button');b.onclick=()=>{focus=focus===i?-1:i;buzz(6);draw()};return b});
const rows=apps.map((a,i)=>{const r=add($('#list'),'div','proc');r.innerHTML=`<span>${a.n}</span><span><span class="mono m">${a.v}%</span><button>Quit</button></span>`;r.querySelector('button').onclick=()=>{a.off=true;if(focus===i)focus=-1;buzz(15);push();draw()};return r});
tc.forEach((t,k)=>{t.style.transitionDelay=k*7+'ms';t.onpointerenter=()=>{const i=+t.dataset.a;if(i>=0){tip(t,`${apps[i].n}: ${apps[i].v}%`);tc.forEach(x=>x.classList.toggle('dim',x.dataset.a!==t.dataset.a))}}});
$('#tc').onpointerleave=()=>{tip();draw()};
const fill=(ticks,n,bright)=>ticks.forEach((t,k)=>{t.style.transitionDelay=k*9+'ms';t.style.background=k<n*.6?bright:k<n?'var(--g2)':''});
function draw(){const v=total(),mood=v>=75?'Working hard':v>=40?'Steady':'Calm';roll($('#cpu'),v);$('#mood').textContent=mood;
let k=0;const scale=apps.map(a=>a.off?0:Math.round(a.v*.48));tc.forEach(t=>{t.dataset.a=-1;t.style.background='';t.classList.remove('dim')});
apps.forEach((a,i)=>{for(let j=0;j<scale[i]&&k<48;j++,k++){const t=tc[k];t.dataset.a=i;t.style.background=a.c;t.classList.toggle('dim',focus>=0&&focus!==i)}
legs[i].innerHTML=`<em style="background:${a.c}"></em>${a.n} <span class="m">${a.off?0:a.v}%</span>`;legs[i].className=a.off||focus>=0&&focus!==i?'dim':'';legs[i].setAttribute('aria-pressed',focus===i);rows[i].className='proc'+(a.off?' off':'')});
const pts=hist.map((h,i)=>`${i?'L':'M'}${(i*104/11).toFixed(1)} ${(34-h*.34).toFixed(1)}`).join('');$('#sl').style.d=`path('${pts}')`;$('#sl').setAttribute('d',pts);$('#sa').setAttribute('d',pts+'V34H0Z');
roll($('#mem'),mem);fill(tm,Math.round(mem/2),'var(--hi)');$('#press').textContent=mem>36?'High memory pressure':'Low memory pressure';
roll($('#gpu'),gpu);fill(tg,Math.round(gpu*.24),'var(--hi)');$('#neural').textContent=gpu>30?'Neural Engine busy':'Neural Engine idle';
if(v>=90&&!hot){card.classList.remove('shake');void card.offsetWidth;card.classList.add('shake');buzz([30,40,30])}hot=v>=90}
const push=()=>{hist=[...hist.slice(1),total()]};
const nets=[['Down',104,'KB/s',0],['Up',44,'KB/s',0],['Disk',5.8,'MB/s',1],['Power',8.7,'W',1]].map(([n,v,u,dp])=>{const d=add($('#net'),'div');d.innerHTML=`<div class="m">${n}</div><div class="num"><span class="odo"></span> ${u}</div>`;const o={v,dp,base:v,e:d.querySelector('.odo')};roll(o.e,v.toFixed(dp));return o});
$('#spark').onpointermove=e=>{const r=$('#spark').getBoundingClientRect(),i=Math.max(0,Math.min(11,Math.round((e.clientX-r.x)/r.width*11)));tip($('#spark'),`${(11-i)*2}s ago: ${hist[i]}%`)};$('#spark').onpointerleave=()=>tip();
$('#free').onclick=e=>{if(mem<=17)return;const b=e.currentTarget;b.textContent='Freeing…';
if(!still){const o=box(card),f=box(b),t=box($('#tm'));for(let i=0;i<10;i++){const q=add(card,'i','bit'),x=t.x-o.x+t.width*.5-i*5,y=t.y-o.y;q.animate([{left:x+'px',top:y+'px'},{left:(x+60)+(i%3-1)*30+'px',top:y+60+'px'},{left:f.x-o.x+20+'px',top:f.y-o.y+12+'px',scale:.3}],{duration:550,delay:i*30,fill:'both',easing:'ease-in'}).onfinish=()=>q.remove()}}
setTimeout(()=>{const was=mem;mem=17;buzz(25);b.textContent=`✓ Freed ${was-mem} GB`;draw();setTimeout(()=>b.textContent='▣ Free memory',1800)},600)};
$('#open').onclick=e=>{const o=$('#procs').classList.toggle('o');e.currentTarget.textContent=o?'Close Pulse':'Open Pulse';e.currentTarget.setAttribute('aria-expanded',o)};
$('#gear').onclick=()=>$('#gear').setAttribute('aria-expanded',$('#set').classList.toggle('o'));
$('#live').onclick=()=>{live=!live;$('#live').textContent=live?'On':'Off';$('#live').setAttribute('aria-pressed',live)};
const tabs=[...$('#tabs').querySelectorAll('button')];tabs.forEach((b,i)=>b.onclick=()=>{tab=i;buzz(8);view()});
function view(){tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===tab));$('#thumb').style.translate=tab*tabs[0].offsetWidth+'px';$('#act').classList.toggle('o',!tab);$('#awake').classList.toggle('o',!!tab);tip()}
const D=[15,60,120],durs=['15 min','1 hour','2 hours'].map((n,i)=>{const b=add($('#durs'),'button');b.textContent=n;b.style.cssText='position:relative;height:30px';b.onclick=()=>{dur=i;if(left)left=D[i]*60;buzz(6);timer()};return b});
function timer(){const s=left||D[dur]*60,h=Math.floor(s/3600),mm=String(Math.floor(s/60)%60).padStart(2,'0');roll($('#time'),`${h}:${mm}:${String(s%60).padStart(2,'0')}`);$('#durs .th').style.translate=dur*76+'px';durs.forEach((b,i)=>b.setAttribute('aria-pressed',i===dur));
$('#state').textContent=left?'Your computer will stay awake':'Sleep settings are normal';$('#keep').textContent=left?'Stop':'Keep awake';$('#time').style.color=left?'var(--or)':''}
$('#keep').onclick=()=>{left=left?0:D[dur]*60;buzz(15);timer()};
setInterval(()=>{if(left){left--;timer()}},1000);
setInterval(()=>{if(!live||document.hidden)return;jit=Math.round(Math.random()*8-4);gpu=12+Math.round(Math.random()*6);nets.forEach(n=>roll(n.e,(n.base*(.85+Math.random()*.3)).toFixed(n.dp)));push();draw()},2200);
tabs[0].setAttribute('aria-pressed',true);timer();draw();
return () => {
  alive = false;
  timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
  listeners.forEach(([type, f]) => window.removeEventListener(type, f));
  root.innerHTML = "";
};
}

export default function SystemPulseCard() {
  const ref = useRef(null);
  useEffect(() => mount(ref.current), []);
  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="sc-system-pulse-card" />
    </>
  );
}
```
