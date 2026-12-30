# Credit Pulse Card

> AI usage meter with rolling digits, springy period tabs, category filters, a daily scrubber with forecast, spark top ups, sound, and a circular dark mode reveal.

- **Slug:** `credit-pulse-card`
- **Category:** Usage & Billing (`usage-billing`)
- **Docs:** https://statecraft.dev/patterns/credit-pulse-card
- **Markdown:** https://statecraft.dev/patterns/credit-pulse-card.md
- **Registry JSON:** https://statecraft.dev/r/credit-pulse-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/credit-pulse-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Credit Pulse Card?

Credit Pulse Card is a free Statecraft pattern in Usage & Billing. AI usage meter with rolling digits, springy period tabs, category filters, a daily scrubber with forecast, spark top ups, sound, and a circular dark mode reveal.

## When to use it

Use Credit Pulse Card when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Credit Pulse Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/credit-pulse-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/credit-pulse-card.md or call https://statecraft.dev/api/patterns/credit-pulse-card.

## States

- `idle`
- `done`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/credit-pulse-card`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useRef } from "react";

const css = `.cpc{--page:#f4f4f2;--shell:#e9e9e7;--card:#fff;--ink:#17171a;--mute:#85858d;--line:#ececee;--c0:#2f5bea;--c1:#6f95f5;--c2:#adc2fa;--c3:#a3a3a8;--warn:#e8920c;color-scheme:light;
--spring:linear(0,.19,.55,.87,1.05,1.09,1.06,1.02,.99,.99,1)}
.cpc[data-theme=dark]{--page:#161618;--shell:#0f0f11;--card:#1d1d20;--ink:#f1f1f3;--mute:#8d8d96;--line:#2b2b30;--c0:#6282ff;--c1:#4562cf;--c2:#35478c;--c3:#66666c;color-scheme:dark}
:where(.cpc) *{box-sizing:border-box;margin:0}
.cpc{background:var(--page);color:var(--ink);font:14px/1.3 Inter,system-ui,sans-serif;position:relative;width:100%;min-height:440px;padding:16px;font-variant-numeric:tabular-nums}
:where(.cpc) button{font:inherit;color:inherit;border:0;background:none;cursor:pointer}
.cpc button:focus-visible,.cpc [data-chart]:focus-visible{outline:2px solid var(--c0);outline-offset:-2px}
.cpc .press{transition:scale .35s var(--spring)}
.cpc .press:active{scale:.94}
.cpc [data-shell]{width:100%;max-width:420px;background:var(--shell);padding:4px}
.cpc [data-card]{background:var(--card);padding:18px}
.cpc .row{display:flex;justify-content:space-between;align-items:center;gap:8px}
.cpc small,.cpc .m{color:var(--mute);font-size:12.5px}
.cpc [data-tabs]{display:flex;position:relative;background:var(--shell);padding:3px}
.cpc [data-tabs] button{padding:5px 8px;font-size:12px;position:relative;color:var(--mute);white-space:nowrap}
.cpc [data-tabs] button[aria-pressed=true]{color:var(--ink)}
.cpc [data-thumb]{position:absolute;top:3px;bottom:3px;background:var(--card);transition:left .45s var(--spring),width .45s var(--spring)}
.cpc .odo{display:inline-flex;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:bottom}
.cpc .odo i{font-style:normal;display:block;width:1ch;overflow:hidden;transition:width .3s}
.cpc .odo i span{display:block;white-space:pre;text-align:center;transition:translate .7s var(--spring)}
.cpc .odo i.s{width:.45ch}
.cpc [data-big]{font-size:34px;font-weight:650;letter-spacing:-.02em}
.cpc [data-bar]{display:flex;height:12px;background:var(--line);margin:10px 0;gap:2px}
.cpc [data-bar] b{width:0;transition:width .7s var(--spring),opacity .25s,background .3s;cursor:pointer}
.cpc .cat{display:flex;width:calc(100% + 16px);margin:0 -8px;padding:0 8px;height:30px;align-items:center;gap:10px;border-radius:9px;overflow:hidden;transition:height .45s var(--spring),opacity .25s,background .25s}
.cpc .cat.off{height:0;opacity:0;visibility:hidden}
.cpc .cat em{width:8px;height:8px;border-radius:3px}
.cpc .cat>span:nth-child(2){margin-right:auto}
.cpc .cat>span:last-child{width:4ch;text-align:right}
.cpc .dim{opacity:.3}
.cpc .cat.on{background:var(--line)}
.cpc [data-chart]{position:relative;height:64px;margin:8px 0 12px;touch-action:none;border-bottom:1px solid var(--line)}
.cpc [data-chart] div{position:absolute;bottom:0;background:var(--line);border-radius:3px 3px 0 0;overflow:hidden;transition:left .6s var(--spring),width .6s var(--spring),height .6s var(--spring),opacity .3s,filter .2s}
.cpc [data-chart] div u{position:absolute;inset:auto 0 0;height:0;background:var(--c0);transition:height .5s var(--spring)}
.cpc [data-chart] div.f{background:repeating-linear-gradient(135deg,var(--line) 0 3px,transparent 3px 6px)}
.cpc [data-chart] div.h{filter:brightness(.82);scale:1 1.08;transform-origin:bottom}
.cpc [data-note]{font-size:12.5px;padding:8px 10px;background:var(--page);border-radius:10px;margin-bottom:14px;min-height:49px;display:flex;align-items:center}
.cpc .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.cpc .meter{height:4px;border-radius:4px;background:var(--line);margin-top:6px;overflow:hidden}
.cpc .meter b{display:block;height:100%;background:var(--ink);opacity:.75;transition:width .7s var(--spring)}
.cpc [data-foot]{padding:8px 8px 6px 12px}
.cpc [data-cta]{padding:9px 16px;font-weight:550;background:var(--card);transition:background .3s,color .3s,scale .35s var(--spring)}
.cpc .lim [data-cta]{background:var(--ink);color:var(--card)}
.cpc .lim [data-pct],.cpc .lim [data-left]{color:var(--warn)}
.cpc .lim [data-bar]{animation:shake .5s .45s}
@keyframes shake{25%{translate:-5px}50%{translate:4px}75%{translate:-2px}}
.cpc [data-tip]{position:absolute;pointer-events:none;background:var(--ink);color:var(--card);padding:7px 11px;border-radius:10px;font-size:12.5px;white-space:nowrap;opacity:0;scale:.9;translate:-50% 0;transition:opacity .2s,scale .3s var(--spring),left .35s var(--spring),top .35s var(--spring)}
.cpc [data-tip].v{opacity:1;scale:1}
.cpc .tools{display:flex;justify-content:center;gap:8px}
.cpc .tools button{background:var(--shell);padding:7px 14px;border-radius:99px;font-size:12.5px}
.cpc .bit{position:absolute;width:7px;height:7px;border-radius:3px;background:var(--c0);pointer-events:none}
.cpc [data-shell],.cpc .tools{margin:0 auto}
.cpc .tools{margin-top:14px}
.cpc [data-card]>.row:first-child{flex-wrap:wrap}
.cpc-vt::view-transition-old(root),.cpc-vt::view-transition-new(root){animation:none;mix-blend-mode:normal}
@media(prefers-reduced-motion:reduce){.cpc *{transition:none!important;animation:none!important}}`;

const markup = `<div data-shell>
 <section data-card>
  <div class="row"><div><strong>Lumen Labs</strong><br><small data-sub></small></div><div data-tabs><i data-thumb></i></div></div>
  <div class="row" style="margin-top:14px;align-items:baseline"><div><span data-big class="odo"></span> <span class="m">of <span data-cap class="odo"></span> sparks</span></div><strong><span data-pct class="odo"></span></strong></div>
  <div data-bar></div><div data-cats></div>
  <div class="row m" style="margin-top:12px"><span data-dayL>Daily burn</span><span>Usually <span data-avg class="odo" style="color:var(--ink)"></span> a day</span></div>
  <div data-chart tabindex="0" aria-label="Daily usage. Use arrow keys to inspect days."></div>
  <div data-note aria-live="polite"></div>
  <div class="stats" data-stats></div>
 </section>
 <div class="row" data-foot><span class="m" data-left></span><button data-cta class="press"></button></div>
</div>
<div class="tools"><button data-theme class="press">Dark mode</button><button data-snd class="press">Sound on</button></div>
<div data-tip></div>`;

function mount(root: HTMLElement) {
root.innerHTML = markup;
let alive = true, later: ReturnType<typeof setTimeout> | undefined;
const observers: ResizeObserver[] = [];
const $=(s:string):any=>root.querySelector(s.replace(/#(\w+)/,'[data-$1]')),el=(p:any,t:string,c?:string):any=>p.appendChild(Object.assign(document.createElement(t),{className:c||''}));
const N=['Assistant','Research','Visuals','Automations'],fmt=(n:number)=>Math.round(n).toLocaleString('en-US'),sum=(a:number[])=>a.reduce((x,y)=>x+y,0);
const D=[{n:'Now',sub:'Refills in 9 days',v:[3980,1640,1120,680],days:22,len:30,seats:8,gb:3.2,pr:12},
{n:'Before',sub:'Last cycle, wrapped',v:[5210,2140,1690,960],days:30,len:30,seats:10,gb:2.9,pr:11},
{n:'Week',sub:'Refills in 9 days',v:[1260,540,0,340],days:7,len:7,seats:8,gb:3.2,pr:12}];
let p=0,focus=-1,extra=0,day=-1,mute=false,ac:AudioContext|undefined,series:number[]=[];
function tone(f:number,d=.07,g=.06,when=0){if(mute)return;ac=ac||new AudioContext();const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+when;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.7,t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d)}
const buzz=(n:number|number[])=>navigator.vibrate?.(n);
// squircle clipping
function sq(e:HTMLElement,r:number){const ro=new ResizeObserver(()=>{const w=e.offsetWidth,h=e.offsetHeight,q=Math.min(r*1.5,w/2,h/2),k=q*.22;e.style.clipPath=`path('M${q} 0H${w-q}C${w-k} 0 ${w} ${k} ${w} ${q}V${h-q}C${w} ${h-k} ${w-k} ${h} ${w-q} ${h}H${q}C${k} ${h} 0 ${h-k} 0 ${h-q}V${q}C0 ${k} ${k} 0 ${q} 0Z')`});ro.observe(e,{box:'border-box'});observers.push(ro)}
// rolling digits, aligned from the right
function roll(e:any,v:string|number){const s=String(v);while(e.children.length<s.length){const i=document.createElement('i');i.innerHTML='<span></span>';e.prepend(i)}
const pad=e.children.length-s.length;Array.from(e.children as HTMLCollectionOf<HTMLElement>).forEach((i,n)=>{const c=s[n-pad],sp=i.firstChild as HTMLElement;if(c===undefined){i.style.width='0';return}i.style.width='';
const dig=/\d/.test(c);i.className=c===','||c==='.'?'s':'';if(dig){if(sp.dataset.d!=='1'){sp.textContent='0\n1\n2\n3\n4\n5\n6\n7\n8\n9';sp.dataset.d='1'}sp.style.translate=`0 ${-Number(c)*1.2}em`;sp.style.transitionDelay=(s.length-n+pad)*25+'ms'}else{sp.textContent=c;sp.dataset.d='';sp.style.translate='0 0'}});e.setAttribute('aria-label',s)}
const tabs=D.map((d,i)=>{const b=el($('#tabs'),'button','press');b.textContent=d.n;b.onclick=()=>{if(p===i)return;p=i;focus=day=-1;tone(420+i*90);buzz(8);draw()};return b});
const segs=N.map((n,i)=>{const b=el($('#bar'),'b');b.style.background=`var(--c${i})`;b.onclick=()=>pick(i);b.onpointerenter=()=>tip(b,i);b.onpointerleave=()=>($('#tip').className='');return b});
const cats=N.map((n,i)=>{const b=el($('#cats'),'button','cat');b.innerHTML=`<em style="background:var(--c${i})"></em><span>${n}</span><span class="odo"></span><span class="m"></span>`;b.onclick=()=>pick(i);return b});
const bars=Array.from({length:30},()=>{const d=el($('#chart'),'div');el(d,'u');return d});
const stats=['Teammates','Library','Workspaces'].map(n=>{const d=el($('#stats'),'div');d.innerHTML=`<small>${n}</small><div><strong class="odo"></strong> <span class="m"></span></div><div class="meter"><b></b></div>`;return d});
function pick(i:number){focus=focus===i?-1:i;tone(focus<0?330:620+i*60,.05);buzz(6);draw()}
function tip(b:HTMLElement,i:number){const t=$('#tip'),r=b.getBoundingClientRect(),o=root.getBoundingClientRect(),v=D[p].v;t.textContent=`${N[i]}: ${fmt(v[i])} sparks, ${Math.round(v[i]/sum(v)*100)}%`;t.style.left=Math.max(100,Math.min(o.width-100,r.x-o.x+r.width/2))+'px';t.style.top=r.bottom-o.y+8+'px';t.className='v'}
function make(d:(typeof D)[number]){const w=Array.from({length:d.days},(_,i)=>.55+.3*Math.abs(Math.sin(i*1.7))+((i%7)>4?-.2:.15)+i/d.days*.2),s=sum(w);return w.map(x=>x/s*sum(d.v))}
function draw(){const d=D[p],used=sum(d.v),cap=10000+(p===0?extra:0),lim=used>=cap,left=cap-used,avg=used/d.days;series=make(d);
 $('#sub').textContent='Studio plan · '+d.sub;roll($('#big'),fmt(used));roll($('#cap'),fmt(cap));roll($('#pct'),Math.round(used/cap*100)+'%');roll($('#avg'),fmt(avg));
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===p));const b=tabs[p],th=$('#thumb');th.style.left=b.offsetLeft+'px';th.style.width=b.offsetWidth+'px';
 segs.forEach((s,i)=>{s.style.width=d.v[i]/cap*100+'%';s.className=focus>=0&&focus!==i?'dim':''});
 cats.forEach((c,i)=>{c.className='cat'+(d.v[i]?'':' off')+(focus===i?' on':focus>=0?' dim':'');c.setAttribute('aria-pressed',focus===i);roll(c.children[2],fmt(d.v[i]));c.children[3].textContent=Math.round(d.v[i]/used*100)+'%'});
 const max=Math.max(...series)*1.1,g=d.len>7?1:2.5;
 bars.forEach((e,i)=>{const on=i<d.len,fut=i>=d.days,val=fut?avg:series[i];e.style.left=(on?i/d.len*100:100)+'%';e.style.width=on?`calc(${100/d.len}% - ${g}px)`:'0';e.style.height=on?val/max*100+'%':'0';e.style.transitionDelay=i*9+'ms';e.className=fut?'f':i===day?'h':'';e.firstChild.style.height=focus>=0&&!fut?d.v[focus]/used*100+'%':'0';e.firstChild.style.background=`var(--c${Math.max(focus,0)})`});
 $('#dayL').textContent=day<0?(focus<0?'Daily burn':N[focus]+', daily'):(day>=d.days?'Likely, day ':'Day ')+(day+1)+': '+fmt((day>=d.days?avg:series[day])*(focus<0?1:d.v[focus]/used))+' sparks';
 const short=9-left/avg;
 $('#note').textContent=p===1?'Last cycle, the team used every single spark.':p===2?`Your assistant did the heavy lifting: ${Math.round(d.v[0]/used*100)}% of this week. Visuals took the week off.`:short>0?`Heads up: at this speed, the sparks run dry ${Math.ceil(short)} day${Math.ceil(short)>1?'s':''} early.`:`Plenty in the tank. About ${fmt(left-avg*9)} sparks should be left at refill.`;
 [[d.seats,'of 10',d.seats*10],[d.gb,'of 5 GB',d.gb*20],[d.pr,'no cap',100]].forEach((x,i)=>{const c=stats[i];roll(c.querySelector('strong'),x[0]);c.querySelector('.m').textContent=x[1];const m=c.querySelector('.meter b');m.style.width=x[2]+'%';m.style.background=i===0&&d.seats>=8?'var(--warn)':i===2?'repeating-linear-gradient(135deg,var(--mute) 0 2px,transparent 2px 5px)':''});
 $('#left').textContent=lim?'● Out of sparks':fmt(left)+' sparks to play with';$('#cta').textContent=lim?'Refill now':'Top up';
 const was=$('#shell').classList.contains('lim');$('#shell').classList.toggle('lim',lim);if(lim&&!was){tone(160,.25,.1);buzz([30,40,30])}}
$('#cta').onclick=()=>{const from=$('#cta').getBoundingClientRect();p=0;focus=-1;
 for(let i=0;i<12;i++){if(still)break;const b=el(root,'i','bit'),o=root.getBoundingClientRect(),r=$('#bar').getBoundingClientRect(),x=from.x-o.x+from.width/2,y=from.y-o.y,to={right:r.right-o.x,y:r.y-o.y};
 b.animate([{left:x+'px',top:y+'px'},{left:(x+to.right)/2+(i%3-1)*50+'px',top:(y+to.y)/2-40+'px'},{left:to.right-20+'px',top:to.y+'px',scale:.3}],{duration:550,delay:i*35,easing:'ease-in-out',fill:'both'}).onfinish=()=>b.remove();tone(500+i*55,.05,.04,i*.035+.4)}
 later=setTimeout(()=>{extra=extra>=10000?0:extra+5000;buzz(25);draw()},650)};
const ch=$('#chart'),scrub=(i:number)=>{i=Math.max(-1,Math.min(D[p].len-1,i));if(i!==day){day=i;if(i>=0){tone(700+i*15,.025,.025);buzz(3)}draw()}};
ch.onpointermove=ch.onpointerdown=(e:PointerEvent)=>{const r=ch.getBoundingClientRect();scrub(Math.floor((e.clientX-r.x)/r.width*D[p].len))};
ch.onpointerleave=()=>scrub(-1);ch.onblur=()=>scrub(-1);
ch.onkeydown=(e:KeyboardEvent)=>{const k=({ArrowRight:1,ArrowLeft:-1} as Record<string,number>)[e.key];if(k){e.preventDefault();scrub(Math.max(0,day+k))}};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const setTheme=(dark:boolean)=>{root.dataset.theme=dark?'dark':'light';$('#theme').textContent=dark?'Light mode':'Dark mode'};
$('#theme').onclick=(e:any)=>{const dark=root.dataset.theme!=='dark',go=()=>setTheme(dark);tone(dark?240:520,.12);
 const doc=document as any,H=document.documentElement;if(still||!doc.startViewTransition)return go();const x=e.clientX,y=e.clientY;H.classList.add('cpc-vt');const vt=doc.startViewTransition(go);
 vt.ready.then(()=>H.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(150% at ${x}px ${y}px)`]},{duration:600,easing:'ease-in-out',pseudoElement:'::view-transition-new(root)'}));vt.finished.finally(()=>H.classList.remove('cpc-vt'))};
$('#snd').onclick=()=>{mute=!mute;$('#snd').textContent=mute?'Sound off':'Sound on';tone(500)};
setTheme(document.documentElement.classList.contains('dark'));
sq($('#shell'),22);sq($('#card'),19);sq($('#tabs'),10);sq($('#thumb'),8);sq($('#bar'),4);sq($('#cta'),11);
document.fonts.ready.then(()=>{if(alive)draw()});addEventListener('resize',draw);
return () => {
  alive = false;
  clearTimeout(later);
  removeEventListener("resize", draw);
  observers.forEach((o) => o.disconnect());
  void ac?.close();
  root.innerHTML = "";
};
}

export default function CreditPulseCard() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => mount(ref.current!), []);
  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="cpc" />
    </>
  );
}
```
