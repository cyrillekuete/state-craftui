# Payments Funnel Card

> Payments funnel with hatched bars, stage selection showing conversion and drop-off, period switching and a follow-up question panel.

- **Slug:** `payments-funnel-card`
- **Category:** Monitoring & Dashboards (`monitoring-dashboards`)
- **Docs:** https://statecraft.dev/patterns/payments-funnel-card
- **Markdown:** https://statecraft.dev/patterns/payments-funnel-card.md
- **Registry JSON:** https://statecraft.dev/r/payments-funnel-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/payments-funnel-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Payments Funnel Card?

Payments Funnel Card is a free Statecraft pattern in Monitoring & Dashboards. Payments funnel with hatched bars, stage selection showing conversion and drop-off, period switching and a follow-up question panel.

## When to use it

Use Payments Funnel Card when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Payments Funnel Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/payments-funnel-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/payments-funnel-card.md or call https://statecraft.dev/api/patterns/payments-funnel-card.

## States

- `idle`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/payments-funnel-card`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
// @ts-nocheck
"use client";

import { useEffect, useRef } from "react";

const css = ".sc-payments-funnel-card{--sf:hsl(var(--card));--ink:hsl(var(--foreground));--mute:hsl(var(--muted-foreground));--ln:hsl(var(--border));--well:hsl(var(--secondary));--field:hsl(var(--card));--acc:hsl(var(--primary));--deep:color-mix(in srgb,hsl(var(--primary)) 78%,#000);--hl:color-mix(in srgb,hsl(var(--primary)) 7%,transparent);--spring:linear(0,.19,.55,.87,1.05,1.09,1.06,1.02,.99,.99,1)}\n:where(.sc-payments-funnel-card) *{box-sizing:border-box;margin:0}\n.sc-payments-funnel-card{width:100%;min-height:0;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;align-content:center;padding:8px;color:var(--ink);font:400 14px/1.35 var(--app-font-sans),system-ui,sans-serif;font-variant-numeric:tabular-nums}\n:where(.sc-payments-funnel-card) button,:where(.sc-payments-funnel-card) input{font:inherit;color:inherit;border:0;background:none}\n:where(.sc-payments-funnel-card) button{cursor:pointer;transition:scale .35s var(--spring),color .25s,background .25s}\n:where(.sc-payments-funnel-card) button:active{scale:.96}\n:where(.sc-payments-funnel-card) button:focus-visible,:where(.sc-payments-funnel-card) input:focus-visible{outline:2px solid var(--acc);outline-offset:2px}\n.sc-payments-funnel-card article{width:100%;max-width:920px;background:var(--sf);border:1px solid var(--ln);border-radius:19px;box-shadow:0 2px 5px rgba(0,0,0,.08);overflow:hidden;text-align:left}\n.sc-payments-funnel-card .row{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.sc-payments-funnel-card header{padding:14px 16px 4px}\n.sc-payments-funnel-card h2{font-size:17px;font-weight:500}\n.sc-payments-funnel-card [data-more]{width:36px;height:36px;border:1px solid var(--ln);border-radius:50%}\n.sc-payments-funnel-card .fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s var(--spring),opacity .25s;opacity:0;visibility:hidden}\n.sc-payments-funnel-card .fold>div{overflow:hidden}\n.sc-payments-funnel-card .fold.o{grid-template-rows:1fr;opacity:1;visibility:visible}\n.sc-payments-funnel-card [data-seg]{display:flex;position:relative;width:max-content;margin:4px 16px 6px auto;background:var(--ln);border-radius:103px;padding:3px}\n.sc-payments-funnel-card [data-seg] button{position:relative;width:84px;height:26px;font-size:12px}\n.sc-payments-funnel-card [data-seg] i{position:absolute;left:3px;top:3px;bottom:3px;width:84px;border-radius:103px;background:var(--field);transition:translate .45s var(--spring)}\n.sc-payments-funnel-card .scroll{width:100%;min-width:0;overflow:hidden}\n.sc-payments-funnel-card .plot{position:relative;width:100%;min-width:0;container-type:inline-size;aspect-ratio:1000/420}\n.sc-payments-funnel-card svg{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;pointer-events:none}\n.sc-payments-funnel-card rect,.sc-payments-funnel-card path{transition:y .7s var(--spring),height .7s var(--spring),x .45s var(--spring),d .7s var(--spring),opacity .3s,fill .25s}\n.sc-payments-funnel-card .col{position:absolute;top:0;bottom:0;width:18.2%;text-align:left;padding:10px 0 0 2.3%;display:flex;flex-direction:column;align-items:flex-start;color:var(--mute);border-left:1px solid var(--ln)}\n.sc-payments-funnel-card .col:active{scale:1}\n.sc-payments-funnel-card .col[aria-pressed=true]{color:var(--ink)}\n.sc-payments-funnel-card .col small{max-width:96%;min-height:2.2em;font-size:clamp(8px,1.2cqw,12px);line-height:1.1;white-space:normal;overflow-wrap:anywhere}\n.sc-payments-funnel-card .col .v{font-size:clamp(17px,2.7cqw,27px);font-weight:300;margin-top:4px}\n.sc-payments-funnel-card .col[aria-pressed=true] .v{font-weight:400}\n.sc-payments-funnel-card .odo{display:inline-flex;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:top}\n.sc-payments-funnel-card .odo i{font-style:normal;display:block;width:1ch;overflow:hidden;text-align:center;transition:width .3s}\n.sc-payments-funnel-card .odo i.s{width:.45ch}\n.sc-payments-funnel-card .odo i.w{width:auto}\n.sc-payments-funnel-card .odo i span{display:block;white-space:pre;transition:translate .7s var(--spring)}\n.sc-payments-funnel-card [data-tip]{position:absolute;max-width:calc(100% - 16px);pointer-events:none;white-space:normal;background:color-mix(in srgb,var(--field) 88%,var(--acc));border:1px solid var(--field);border-radius:18px;box-shadow:0 8px 22px #0002;padding:6px 10px;font-size:clamp(10px,1.15cqw,12px);color:var(--mute);translate:-50% -100%;transition:left .45s var(--spring),top .45s var(--spring)}\n.sc-payments-funnel-card [data-tip] b{font-weight:500;color:var(--ink)}\n.sc-payments-funnel-card [data-tip].low [data-drop]{color:hsl(var(--chart-3))}\n.sc-payments-funnel-card [data-tip].shake{animation:payments-funnel-card-shake .5s}\n@keyframes payments-funnel-card-shake{25%{margin-left:-7px}50%{margin-left:6px}75%{margin-left:-3px}}\n.sc-payments-funnel-card [data-panel]{background:var(--well);border-top:1px solid var(--ln);padding:8px 16px 10px}\n.sc-payments-funnel-card [data-toggle]{width:30px;height:30px;transition:rotate .45s var(--spring)}\n.sc-payments-funnel-card [data-toggle][aria-expanded=false]{rotate:180deg}\n.sc-payments-funnel-card .ask{display:flex;flex-wrap:wrap;align-items:center;gap:6px;background:var(--field);border-radius:18px;box-shadow:0 4px 12px #0001;padding:8px 10px;margin-top:6px}\n.sc-payments-funnel-card .tag{background:color-mix(in srgb,var(--acc) 10%,transparent);color:var(--acc);border:1px solid color-mix(in srgb,var(--acc) 35%,transparent);border-radius:12px;padding:2px 8px;white-space:nowrap}\n.sc-payments-funnel-card .ask input{flex:1 1 60px;min-width:60px;outline-offset:0}\n.sc-payments-funnel-card .send{width:30px;height:30px;border-radius:14px;background:var(--acc);color:#fff}\n.sc-payments-funnel-card [data-answer] p{padding:12px 4px 2px}\n@media(prefers-reduced-motion:reduce){:where(.sc-payments-funnel-card) *{transition:none!important;animation:none!important}\n}\n.sc-payments-funnel-card [data-seg] button[aria-pressed=true]{color:var(--acc)}\n:where(.sc-payments-funnel-card) *{corner-shape:squircle}\n.sc-payments-funnel-card [data-more],.sc-payments-funnel-card [data-seg],.sc-payments-funnel-card [data-seg] i,.sc-payments-funnel-card [data-seg] button{border-radius:1003px;corner-shape:round}\n";
const markup = "<article>\n<header class=\"row\"><h2>Payments</h2><button data-more aria-label=\"Change period\" aria-expanded=\"false\">\u2022\u2022\u2022</button></header>\n<div class=\"fold\" data-periods><div><div data-seg><i></i><button>This month</button><button>Last month</button><button>7 days</button></div></div></div>\n<div class=\"scroll\"><div class=\"plot\" data-plot>\n <svg viewBox=\"0 0 1000 500\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n  <defs>\n   <linearGradient id=\"fade-UID\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop style=\"stop-color:var(--deep)\"/><stop offset=\".5\" style=\"stop-color:var(--acc)\"/><stop offset=\"1\" style=\"stop-color:var(--acc);stop-opacity:.12\"/></linearGradient>\n   <radialGradient id=\"solid-UID\" cx=\"1\" cy=\"0\" r=\"1.2\"><stop style=\"stop-color:var(--deep)\"/><stop offset=\".75\" style=\"stop-color:var(--acc)\"/></radialGradient>\n   <linearGradient id=\"slope-UID\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop style=\"stop-color:var(--acc);stop-opacity:.35\"/><stop offset=\"1\" style=\"stop-color:var(--acc);stop-opacity:.04\"/></linearGradient>\n   \n   <pattern id=\"hatch-UID\" width=\"15\" height=\"15\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"2.5\" height=\"15\" fill=\"#fff\" opacity=\".85\"/></pattern>\n  </defs>\n  <rect data-beamr y=\"0\" width=\"182\" height=\"500\" style=\"fill:var(--hl)\"/>\n  <g data-bars></g>\n </svg>\n <div data-cols></div>\n <div data-tip><b><span class=\"odo\" data-tn></span></b> transactions | Conversion: <b><span class=\"odo\" data-tc></span></b> | Drop-off: <b data-drop><span class=\"odo\" data-td></span></b></div>\n</div></div>\n<div data-panel>\n <div class=\"row\"><strong style=\"font-weight:500;opacity:.65\">\u2726 What would you like to explore next?</strong><button data-toggle aria-label=\"Show or hide the question box\" aria-expanded=\"true\">\u2303</button></div>\n <div class=\"fold o\" data-box><div>\n  <form class=\"ask\" data-form><span data-lead></span><span class=\"tag\" data-tag></span><input data-extra aria-label=\"Add to your question\"><button class=\"send\" aria-label=\"Ask\">\u2191</button></form>\n  <div class=\"fold\" data-answer><div><p aria-live=\"polite\"></p></div></div>\n </div></div>\n</div>\n</article>";

function mount(root) {
const uid = Math.random().toString(36).slice(2, 8);
root.innerHTML = markup.replaceAll("UID", uid);
let alive = true;
const timers = [];
const setTimeout = (f, ms) => timers.push(window.setTimeout(f, ms));
const requestAnimationFrame = (f) => window.requestAnimationFrame(() => alive && f());
const $=s=>root.querySelector(s.replace(/#(\w+)/g,'[data-$1]')),still=matchMedia('(prefers-reduced-motion: reduce)').matches,buzz=n=>navigator.vibrate&&navigator.vibrate(n);
const N=['Initiated Payments','Authorized Payments','Successful Payments','Payouts to Merchants','Completed Transactions'];
const D=[[65.2,54.8,48.6,38.3,32.9],[61.4,53.9,49.8,42.1,36.5],[44.6,39.2,36.1,31.8,30.4]];
const WHY=['This is the start of the funnel, so there is no earlier drop-off.','Check issuer declines and failed 3-D Secure steps first.','Look at capture failures, such as insufficient funds or expired authorizations.','Check payout holds, unverified merchant accounts and settlement timing.','Look for bank returns and payouts still in transit.'];
let per=0,sel=2;
for(let v=70;v>=30;v-=10){const t=root.querySelector('svg').appendChild(document.createElementNS("http://www.w3.org/2000/svg","text"));t.setAttribute("x",18);t.setAttribute("y",464-(v-30)*8.25);t.setAttribute("style","fill:var(--mute);font-size:13px");t.textContent=v+"k"}
const X=i=>80+i*182,Y=v=>460-(v-30)*8.25;
function roll(e,s){while(e.children.length<s.length){const i=document.createElement('i');i.innerHTML='<span></span>';e.prepend(i)}
const pad=e.children.length-s.length;[...e.children].forEach((i,n)=>{const c=s[n-pad],sp=i.firstChild;if(c===undefined){i.style.width='0';return}i.style.width='';i.className=c==='.'?'s':/[k%-]/.test(c)?'w':'';
if(/\d/.test(c)){if(!sp.dataset.d){sp.textContent='0\n1\n2\n3\n4\n5\n6\n7\n8\n9';sp.dataset.d=1}sp.style.translate=`0 ${-c*1.2}em`;sp.style.transitionDelay=(n-pad)*35+'ms'}else{sp.textContent=c;delete sp.dataset.d;sp.style.translate='0 0'}});e.setAttribute('aria-label',s)}
const S=(t,a)=>{const e=$('#bars').appendChild(document.createElementNS('http://www.w3.org/2000/svg',t));for(const k in a)e.setAttribute(k,a[k]);return e};
const bars=N.map((n,i)=>({slope:S('path',{fill:`url(#slope-${uid})`}),base:S('rect',{x:X(i),width:i<4?156:182,y:500,height:0}),hatch:S('rect',{x:X(i),width:i<4?156:182,y:500,height:0,fill:`url(#hatch-${uid})`}),pill:S('rect',{x:X(i)+66,width:30,height:7,rx:3.5,y:500,fill:'#FA243E'})}));
const cols=N.map((n,i)=>{const b=$('#cols').appendChild(document.createElement('button'));b.className='col';b.style.left=X(i)/10+'%';b.innerHTML=`<small>${n}</small><span class="v"><span class="odo"></span></span>`;
b.onclick=()=>pick(i);b.onpointerenter=e=>{if(e.pointerType==='mouse')pick(i)};b.onfocus=()=>pick(i);
b.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();cols[(i+k+5)%5].focus()}};return b});
function pick(i){if(i===sel)return;sel=i;buzz(5);$('#answer').classList.remove('o');draw();$('#tag').animate(still?[]:[{scale:.7},{scale:1.12},{scale:1}],350)}
function draw(){const v=D[per],y=v.map(Y),plot=$('#plot');
bars.forEach((b,i)=>{const on=i===sel,h=500-y[i];[b.base,b.hatch].forEach(r=>{r.style.y=y[i]+'px';r.style.height=h+'px';r.style.transitionDelay=i*60+'ms'});b.base.setAttribute('fill',on?`url(#solid-${uid})`:`url(#fade-${uid})`);b.hatch.style.opacity=on?0:1;b.pill.style.y=y[i]-22+'px';b.pill.style.opacity=on?0:1;
const d=i<4?`M${X(i)+156} ${y[i]}L${X(i+1)} ${y[i+1]}V500H${X(i)+156}Z`:'M0 0';b.slope.setAttribute('d',d);b.slope.style.d=`path('${d}')`;
cols[i].setAttribute('aria-pressed',on);roll(cols[i].querySelector('.odo'),v[i].toFixed(1)+'k')});
$('#beamr').style.x=X(sel)+'px';
const conv=sel?Math.round(v[sel]/v[sel-1]*100):100,low=conv<80,t=$('#tip');roll($('#tn'),v[sel].toFixed(1)+'k');roll($('#tc'),conv+'%');roll($('#td'),(conv<100?'-':'')+(100-conv)+'%');
const half=t.offsetWidth/plot.clientWidth*50;t.style.left=Math.max(half+1,Math.min(99-half,(X(sel)+91)/10))+'%';t.style.top=Math.max(16,Math.min(84,(y[sel]-30)/5))+'%';if(low&&!t.classList.contains('low')){t.classList.remove('shake');void t.offsetWidth;t.classList.add('shake');buzz([30,40,30])}else if(!low)t.classList.remove('shake');t.classList.toggle('low',low);
$('#lead').textContent=sel?`I want to know what caused the drop-off from ${N[sel-1].split(' ')[0].toLowerCase()} to`:'I want to know what drives the volume of';$('#tag').textContent='/'+N[sel].toLowerCase()}
$('#more').onclick=()=>$('#more').setAttribute('aria-expanded',$('#periods').classList.toggle('o'));
root.querySelectorAll('[data-seg] button').forEach((b,i,all)=>{b.setAttribute('aria-pressed',i===0);b.onclick=()=>{per=i;buzz(8);$('#seg i').style.translate=i*84+'px';all.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));$('#answer').classList.remove('o');draw()}});
$('#toggle').onclick=()=>$('#toggle').setAttribute('aria-expanded',$('#box').classList.toggle('o'));
$('#form').onsubmit=e=>{e.preventDefault();buzz(15);const a=$('.send').getBoundingClientRect(),c=cols[sel].getBoundingClientRect();
if(!still)for(let i=0;i<9;i++){const q=document.body.appendChild(document.createElement('i'));q.style.cssText='position:fixed;z-index:50;width:7px;height:7px;border-radius:3px;background:#FA243E;pointer-events:none';q.animate([{left:a.x+12+'px',top:a.y+12+'px'},{left:(a.x+c.x)/2+(i%3-1)*50+'px',top:(a.y+c.y)/2-50+'px'},{left:c.x+40+'px',top:c.y+55+'px',scale:.4}],{duration:560,delay:i*30,fill:'both',easing:'ease-in-out'}).onfinish=()=>q.remove()}
setTimeout(()=>{const v=D[per];$('#answer p').textContent=(sel?`${(v[sel-1]-v[sel]).toFixed(1)}k payments dropped at this step. `:'')+WHY[sel];$('#answer').classList.add('o')},still?0:650)};
requestAnimationFrame(()=>requestAnimationFrame(draw));
return () => {
  alive = false;
  timers.forEach((id) => window.clearTimeout(id));
  root.innerHTML = "";
};
}

export default function PaymentsFunnelCard() {
  const ref = useRef(null);
  useEffect(() => mount(ref.current), []);
  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="sc-payments-funnel-card" />
    </>
  );
}
```
