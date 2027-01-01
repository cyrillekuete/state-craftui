# Value Locked Card

> Total value locked chart with a scrubbable tooltip, flow figures, period tabs and a transactions meter.

- **Slug:** `value-locked-card`
- **Category:** Monitoring & Dashboards (`monitoring-dashboards`)
- **Docs:** https://statecraft.dev/patterns/value-locked-card
- **Markdown:** https://statecraft.dev/patterns/value-locked-card.md
- **Registry JSON:** https://statecraft.dev/r/value-locked-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/value-locked-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Value Locked Card?

Value Locked Card is a free Statecraft pattern in Monitoring & Dashboards. Total value locked chart with a scrubbable tooltip, flow figures, period tabs and a transactions meter.

## When to use it

Use Value Locked Card when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Value Locked Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/value-locked-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/value-locked-card.md or call https://statecraft.dev/api/patterns/value-locked-card.

## States

- `idle`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/value-locked-card`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
// @ts-nocheck
"use client";

import { useEffect, useRef } from "react";

const css = ".sc-value-locked-card{--sf:hsl(var(--card));--ink:hsl(var(--foreground));--mute:hsl(var(--muted-foreground));--ln:hsl(var(--border));--well:hsl(var(--secondary));--good:hsl(var(--chart-2));--warn:hsl(var(--chart-3));--sel:hsl(var(--primary));--font:var(--app-font-sans),system-ui,sans-serif;--mono:var(--app-font-mono),monospace}\n\n.sc-value-locked-card{width:100%;min-height:440px;display:grid;grid-template-columns:minmax(0,1fr);place-content:center;justify-items:center;gap:14px;padding:14px;color:var(--ink);font:400 14px/1.35 var(--font);font-variant-numeric:tabular-nums;box-sizing:border-box}\n.sc-value-locked-card *{box-sizing:border-box;margin:0}\n.sc-value-locked-card article{position:relative;width:100%;max-width:402px;background:var(--sf);padding:26px 25px 24px;border:1px solid var(--ln)}\n\n\n.sc-value-locked-card small{display:block;font:400 11px var(--mono);letter-spacing:.04em;color:var(--mute);text-transform:uppercase}\n.sc-value-locked-card .big{font-size:46px;font-weight:500;letter-spacing:-.02em}\n.sc-value-locked-card .pct{display:inline-block;margin-left:10px;font:500 13px var(--mono);color:var(--good);vertical-align:20px}\n.sc-value-locked-card .low{color:var(--warn)}\n.sc-value-locked-card .odo{display:inline-flex;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:top}\n.sc-value-locked-card .odo i{font-style:normal;display:block;width:1ch;overflow:hidden;text-align:center;transition:width .3s}.sc-value-locked-card .odo i.s{width:.5ch}.sc-value-locked-card .odo i.w{width:auto}\n.sc-value-locked-card .odo i span{display:block;white-space:pre;transition:translate .7s var(--spring)}\n.sc-value-locked-card{--spring:linear(0,.19,.55,.87,1.05,1.09,1.06,1.02,.99,.99,1)}\n.sc-value-locked-card .chart{position:relative;margin-top:8px;touch-action:pan-y}\n.sc-value-locked-card svg{display:block;width:100%;height:auto;overflow:visible}\n.sc-value-locked-card .line{fill:none;stroke:var(--ink);stroke-width:1.2;transition:d .7s var(--spring)}\n.sc-value-locked-card .dots{fill:var(--mute);opacity:.35}\n.sc-value-locked-card .cur{stroke:var(--mute);opacity:.5;transition:x1 .35s var(--spring),x2 .35s var(--spring)}\n.sc-value-locked-card .mk{fill:var(--sf);stroke:var(--ink);transition:x .35s var(--spring),y .35s var(--spring)}\n.sc-value-locked-card .tip{position:absolute;top:6%;width:178px;background:color-mix(in srgb,var(--well) 92%,transparent);border:1px solid var(--ln);padding:12px;pointer-events:none;transition:left .45s var(--spring),scale .3s var(--spring)}\n.sc-value-locked-card .tip time{font:400 11px var(--mono);text-transform:uppercase}\n.sc-value-locked-card .two{display:flex;justify-content:space-between;margin-top:10px}.sc-value-locked-card .two small{font-size:9.5px}.sc-value-locked-card .two span{font-size:15px}\n.sc-value-locked-card .flows{display:grid;grid-template-columns:repeat(3,1fr);margin-top:12px}\n.sc-value-locked-card .flows>div+div{border-left:1px solid var(--ln);padding-left:clamp(8px,4vw,20px)}\n.sc-value-locked-card .val{font-size:clamp(15px,5vw,20px);margin-top:5px;white-space:nowrap}\n.sc-value-locked-card .net{color:var(--good)}.sc-value-locked-card .net.low{color:var(--warn)}\n.sc-value-locked-card .tabs{display:flex;position:relative;background:var(--well);padding:2px;margin-top:22px}\n.sc-value-locked-card .tabs button{position:relative;flex:1;height:35px;border:0;background:none;cursor:pointer;color:var(--mute);font:400 11px var(--mono);transition:color .25s,scale .35s var(--spring)}\n.sc-value-locked-card button:active{scale:.94}.sc-value-locked-card button:focus-visible,.sc-value-locked-card .chart:focus-visible,.sc-value-locked-card .bars:focus-visible{outline:2px solid var(--sel);outline-offset:2px}\n.sc-value-locked-card .tabs button[aria-pressed=true]{color:var(--sel)}\n.sc-value-locked-card .th{position:absolute;top:2px;bottom:2px;left:2px;width:calc(25% - 1px);border:1px solid var(--mute);transition:translate .45s var(--spring)}\n.sc-value-locked-card .tx{display:flex;justify-content:space-between;align-items:flex-end;gap:12px}\n.sc-value-locked-card .tx .val{font-size:27px}.sc-value-locked-card .tx .pct{vertical-align:6px;font-size:12px}\n.sc-value-locked-card .bars{display:flex;gap:5px;height:42px;align-items:flex-end}\n.sc-value-locked-card .bars div{display:flex;flex-direction:column-reverse;gap:3px;width:13.5px}\n.sc-value-locked-card .bars i{height:1.5px;background:var(--ink);transition:opacity .35s,scale .4s var(--spring)}\n.sc-value-locked-card .shake{animation:tvl-shake .5s}@keyframes tvl-shake{25%{translate:-5px}50%{translate:4px}75%{translate:-2px}}\n@media(prefers-reduced-motion:reduce){.sc-value-locked-card *{transition:none!important;animation:none!important}}\n\n.sc-value-locked-card *{corner-shape:squircle}\n.sc-value-locked-card article{border-radius:18px;box-shadow:0 2px 5px rgba(0,0,0,.08);text-align:left}\n.sc-value-locked-card .tip,.sc-value-locked-card .tabs{border-radius:14px}\n.sc-value-locked-card .tip{background:hsl(var(--card));box-shadow:0 8px 22px rgba(0,0,0,.12)}\n.sc-value-locked-card .th{border-radius:12px;border-color:hsl(var(--border));background:hsl(var(--card))}\n.sc-value-locked-card .tabs button{border-radius:12px}\n.sc-value-locked-card .line{stroke:var(--sel);stroke-width:1.6}\n.sc-value-locked-card .dots{fill:var(--sel);opacity:.28}\n.sc-value-locked-card .mk{stroke:var(--sel);stroke-width:1.5}\n";
const markup = "<article>\n <small>Total value locked</small>\n <div><span class=\"odo big\" data-total></span><span class=\"pct\" data-pct></span></div>\n <div class=\"chart\" tabindex=\"0\" aria-label=\"Value locked over time. Use arrow keys to inspect.\">\n  <svg viewBox=\"0 0 352 128\" aria-hidden=\"true\"><path class=\"dots\"/><line class=\"cur\" y1=\"0\" y2=\"128\"/><path class=\"line\"/><rect class=\"mk\" width=\"5\" height=\"5\"/></svg>\n  <div class=\"tip\" aria-live=\"polite\"><time></time><div class=\"two\"><div><small>Total TVL</small><span class=\"odo\" data-tv></span></div><div><small>Transactions</small><span class=\"odo\" data-tt></span></div></div></div>\n </div>\n <div class=\"flows\"><div><small>Inflow</small><div class=\"val\"><span class=\"odo\" data-in></span></div></div><div><small>Outflow</small><div class=\"val\"><span class=\"odo\" data-out></span></div></div><div><small>Net flow</small><div class=\"val net\"><span class=\"odo\" data-net></span></div></div></div>\n <div class=\"tabs\"><i class=\"th\"></i><button>7D</button><button>30D</button><button>90D</button><button>ALL TIME</button></div>\n</article>\n<article>\n <div class=\"tx\"><div><small data-txl>Transactions</small><div class=\"val\"><span class=\"odo\" data-tx></span><span class=\"pct\" data-txp></span></div></div><div class=\"bars\" tabindex=\"0\" aria-label=\"Transactions by interval\"></div></div>\n</article>";

function mount(root){
let alive=true;
const $=s=>root.querySelector(s),buzz=n=>navigator.vibrate&&navigator.vibrate(n);
function roll(e,s){while(e.children.length<s.length){const i=document.createElement('i');i.innerHTML='<span></span>';e.prepend(i)}
const pad=e.children.length-s.length;Array.from(e.children).forEach((i,n)=>{const c=s[n-pad],sp=i.firstChild;if(c===undefined){i.style.width='0';return}i.style.width='';i.className=/[.,:]/.test(c)?'s':/\d/.test(c)?'':'w';
if(/\d/.test(c)){if(!sp.dataset.d){sp.textContent='0\n1\n2\n3\n4\n5\n6\n7\n8\n9';sp.dataset.d='1'}sp.style.translate=`0 ${-Number(c)*1.2}em`;sp.style.transitionDelay=Math.max(0,n-pad)*30+'ms'}else{sp.textContent=c;delete sp.dataset.d;sp.style.translate='0 0'}});e.setAttribute('aria-label',s)}
// label, tvl series, change %, inflow and outflow in $M, transactions, change %, days, meter heights
const P=[
['7D',[1.48,1.41,1.47,1.47,1.55,1.53,1.61,1.60,1.61,1.64,1.66,1.72],8.0,392.8,265.4,'+24.6M',5.2,7,[6,7,8,7,6,8,9]],
['30D',[1.38,1.42,1.40,1.47,1.45,1.52,1.50,1.58,1.63,1.60,1.68,1.72],14.6,1420.5,1183.2,'+96.3M',11.8,30,[4,6,5,7,8,7,9]],
['90D',[1.78,1.84,1.81,1.76,1.79,1.70,1.66,1.63,1.68,1.65,1.69,1.72],-3.2,3904.0,4218.6,'+271.9M',-2.4,90,[9,8,8,6,5,6,5]],
['ALL',[.21,.34,.52,.48,.77,.95,.91,1.18,1.34,1.29,1.55,1.72],312.0,9812.4,8092.4,'+1.4B',41.0,720,[2,3,4,5,6,8,9]]];
const END=new Date(2025,7,24,23,14).getTime();
let per=0,at=6;
const money=m=>m>=1000?'$'+(m/1000).toFixed(2)+'B':'$'+m.toFixed(1)+'M',signed=n=>(n>=0?'↑ ':'↓ ')+Math.abs(n).toFixed(1)+'%';
const bars=$('.bars'),cols=Array.from({length:7},()=>{const c=bars.appendChild(document.createElement('div'));for(let i=0;i<9;i++)c.appendChild(document.createElement('i'));return c});
const tabs=Array.from(root.querySelectorAll('.tabs button'));
const geo=()=>{const s=P[per][1],lo=Math.min(...s),hi=Math.max(...s);return s.map((v,i)=>[i*32,116-(v-lo)/(hi-lo)*114])};
function point(){const [,s,,,,,,days]=P[per],p=geo()[at],t=new Date(END-(6-at)*days/11*864e5);
const c=$('.cur');c.style.x1=p[0]+'px';c.style.x2=p[0]+'px';c.setAttribute('x1',p[0]);c.setAttribute('x2',p[0]);const m=$('.mk');m.setAttribute('x',p[0]-2.5);m.setAttribute('y',p[1]-2.5);m.style.x=p[0]-2.5+'px';m.style.y=p[1]-2.5+'px';
$('time').textContent=t.toLocaleString('en-US',days>90?{month:'short',day:'numeric',year:'numeric'}:{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
roll($('[data-tv]'),'$'+s[at].toFixed(2)+'B');roll($('[data-tt]'),(220+s[at]*84.7+(at%3)*2.1-(at===6?0:3)).toFixed(1)+'K');
const w=$('.chart').offsetWidth||352,x=p[0]/352*w,left=x+188<=w+30?x+10:x-188;$('.tip').style.left=Math.max(0,left)+'px'}
function draw(){const [,s,pct,inn,out,tx,txp,,h]=P[per],g=geo(),net=inn-out;
const d=g.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1].toFixed(1)).join('');const l=$('.line');l.setAttribute('d',d);l.style.d=`path('${d}')`;
let dots='';for(let x=2;x<352;x+=7){const i=Math.min(10,Math.floor(x/32)),y=g[i][1]+(g[i+1][1]-g[i][1])*(x/32-i);for(let q=126;q>y+5;q-=7)dots+=`M${x} ${q}h1v1h-1z`}$('.dots').setAttribute('d',dots);
roll($('[data-total]'),'$'+s[11].toFixed(2)+'B');$('[data-pct]').textContent=signed(pct);$('[data-pct]').classList.toggle('low',pct<0);
roll($('[data-in]'),money(inn));roll($('[data-out]'),money(out));roll($('[data-net]'),(net>=0?'+':'-')+money(Math.abs(net)));
const n=$('.net');n.classList.toggle('low',net<0);n.classList.remove('shake');if(net<0){void n.offsetWidth;n.classList.add('shake');buzz([30,40,30])}
roll($('[data-tx]'),tx);$('[data-txp]').textContent=signed(txp);$('[data-txp]').classList.toggle('low',txp<0);
cols.forEach((c,k)=>Array.from(c.children).forEach((b,i)=>{b.style.transitionDelay=k*40+i*18+'ms';b.style.opacity=i<h[k]?String(.18+.82*(i+1)/h[k]):'0';b.style.scale=i<h[k]?'1 1':'.3 1'}));
tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===per)));$('.th').style.translate=per*100+'% 0';point()}
tabs.forEach((b,i)=>b.onclick=()=>{if(per===i)return;per=i;buzz(8);draw()});
const go=i=>{i=Math.max(0,Math.min(11,i));if(i!==at){at=i;buzz(3);point()}};
const chart=$('.chart');chart.onpointermove=chart.onpointerdown=e=>{const r=chart.getBoundingClientRect();go(Math.round((e.clientX-r.x)/r.width*11))};
chart.onpointerleave=()=>go(6);chart.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();go(at+k)}};
cols.forEach((c,k)=>c.onpointerenter=()=>{cols.forEach((o,j)=>o.style.opacity=j===k?'1':'.35');$('[data-txl]').textContent=`Interval ${k+1} of 7`});
bars.onpointerleave=()=>{cols.forEach(o=>o.style.opacity='1');$('[data-txl]').textContent='Transactions'};
requestAnimationFrame(()=>requestAnimationFrame(()=>{if(alive)draw()}));
const ro=new ResizeObserver(()=>{if(alive)point()});ro.observe(chart);
return()=>{alive=false;ro.disconnect()};
}

export default function ValueLockedCard() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    root.innerHTML = markup;
    const stop = mount(root);
    return () => { stop(); root.innerHTML = ""; };
  }, []);
  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="sc-value-locked-card" />
    </>
  );
}
```
