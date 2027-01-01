# Campaign Opens Card

> Email open rate over the first hours against your usual send, with a scrubbable tooltip, range tabs and series toggles.

- **Slug:** `campaign-opens-card`
- **Category:** Monitoring & Dashboards (`monitoring-dashboards`)
- **Docs:** https://statecraft.dev/patterns/campaign-opens-card
- **Markdown:** https://statecraft.dev/patterns/campaign-opens-card.md
- **Registry JSON:** https://statecraft.dev/r/campaign-opens-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/campaign-opens-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Campaign Opens Card?

Campaign Opens Card is a free Statecraft pattern in Monitoring & Dashboards. Email open rate over the first hours against your usual send, with a scrubbable tooltip, range tabs and series toggles.

## When to use it

Use Campaign Opens Card when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Campaign Opens Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/campaign-opens-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/campaign-opens-card.md or call https://statecraft.dev/api/patterns/campaign-opens-card.

## States

- `idle`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/campaign-opens-card`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
// @ts-nocheck
"use client";

import { useEffect, useRef } from "react";

const css = ".sc-campaign-opens-card{--sf:hsl(var(--card));--ink:hsl(var(--foreground));--mute:hsl(var(--muted-foreground));--ln:hsl(var(--border));--well:hsl(var(--secondary));--red:hsl(var(--primary));--soft:color-mix(in srgb,hsl(var(--primary)) 45%,hsl(var(--card)));--tip:hsl(var(--foreground));--tipink:hsl(var(--card));--spring:linear(0,.19,.55,.87,1.05,1.09,1.06,1.02,.99,.99,1)}\n:where(.sc-campaign-opens-card) *{box-sizing:border-box;margin:0}\n.sc-campaign-opens-card{width:100%;min-height:440px;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;align-content:center;padding:14px;color:var(--ink);font:400 14px/1.35 var(--app-font-sans),system-ui,sans-serif;font-variant-numeric:tabular-nums}\n.sc-campaign-opens-card article{width:100%;max-width:500px;background:var(--sf);border:1px solid var(--ln);border-radius:18px;padding:22px 22px 14px;box-shadow:0 2px 5px rgba(0,0,0,.08);text-align:left}\n.sc-campaign-opens-card h2{font-size:17px;font-weight:600;letter-spacing:-.01em}\n.sc-campaign-opens-card .row{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px}\n:where(.sc-campaign-opens-card) button{font:inherit;color:var(--mute);border:0;background:none;cursor:pointer;transition:scale .35s var(--spring),opacity .25s,color .25s}\n:where(.sc-campaign-opens-card) button:active{scale:.94}\n:where(.sc-campaign-opens-card) button:focus-visible,.sc-campaign-opens-card .plot:focus-visible{outline:2px solid var(--red);outline-offset:2px;border-radius:8px}\n.sc-campaign-opens-card .leg{display:flex;gap:14px}\n.sc-campaign-opens-card .leg button{display:flex;align-items:center;gap:6px;padding:2px 0;font-size:13px}\n.sc-campaign-opens-card .leg i{width:11px;height:11px;border-radius:4px;background:var(--red)}\n.sc-campaign-opens-card .leg button+button i{background:var(--soft)}\n.sc-campaign-opens-card .leg button[aria-pressed=false]{opacity:.35}\n.sc-campaign-opens-card .seg{display:flex;position:relative;background:var(--well);border-radius:99px;padding:2px}\n.sc-campaign-opens-card .seg button{position:relative;width:42px;height:24px;font-size:12px}\n.sc-campaign-opens-card .seg button[aria-pressed=true]{color:var(--ink)}\n.sc-campaign-opens-card .seg i{position:absolute;left:2px;top:2px;bottom:2px;width:42px;border-radius:99px;background:var(--sf);box-shadow:0 1px 3px #0002;transition:translate .45s var(--spring)}\n.sc-campaign-opens-card .plot{position:relative;margin-top:14px;touch-action:pan-y}\n.sc-campaign-opens-card svg{display:block;width:100%;height:auto;overflow:visible;font-size:12px;fill:var(--mute)}\n.sc-campaign-opens-card path,.sc-campaign-opens-card circle,.sc-campaign-opens-card rect,.sc-campaign-opens-card line,.sc-campaign-opens-card g{transition:d .7s var(--spring),cx .35s var(--spring),cy .35s var(--spring),x .35s var(--spring),y .35s var(--spring),height .35s var(--spring),transform .35s var(--spring),opacity .3s}\n.sc-campaign-opens-card .line{fill:none;stroke-width:1.8;stroke-linejoin:round}\n.sc-campaign-opens-card .reveal{animation:campaign-opens-card-in 1.1s cubic-bezier(.3,.7,.2,1) both}\n@keyframes campaign-opens-card-in{from{clip-path:inset(-10px 100% -10px -10px)}to{clip-path:inset(-10px -10px -10px -10px)}}\n.sc-campaign-opens-card .tip{position:absolute;pointer-events:none;white-space:nowrap;background:var(--tip);color:var(--tipink);border-radius:10px;padding:7px 11px;font-size:12.5px;font-weight:500;translate:-50% -100%;transition:left .35s var(--spring),top .35s var(--spring)}\n.sc-campaign-opens-card .tip::after{content:\"\";position:absolute;left:var(--a,50%);bottom:-4px;width:8px;height:8px;background:inherit;rotate:45deg;translate:-50%}\n.sc-campaign-opens-card .odo{display:inline-flex;height:1.25em;line-height:1.25em;overflow:hidden;vertical-align:top}\n.sc-campaign-opens-card .odo i{font-style:normal;display:block;width:1ch;overflow:hidden;text-align:center;transition:width .3s}\n.sc-campaign-opens-card .odo i.s{width:.45ch}\n.sc-campaign-opens-card .odo i.w{width:auto}\n.sc-campaign-opens-card .odo i span{display:block;white-space:pre;transition:translate .6s var(--spring)}\n.sc-campaign-opens-card .foot{font-size:12.5px;color:var(--mute);border-top:1px solid var(--ln);padding-top:10px;margin-top:8px}\n.sc-campaign-opens-card .foot b{color:var(--red);font-weight:600}\n@media(prefers-reduced-motion:reduce){:where(.sc-campaign-opens-card) *{transition:none!important;animation:none!important}\n}\n.sc-campaign-opens-card .seg button[aria-pressed=true]{color:var(--red)}\n:where(.sc-campaign-opens-card) *{corner-shape:squircle}\n.sc-campaign-opens-card .seg,.sc-campaign-opens-card .seg i,.sc-campaign-opens-card .seg button{border-radius:999px;corner-shape:round}\n.sc-campaign-opens-card .tip{border-radius:12px}\n";
const markup = "<article>\n<h2>Who opened, <span class=\"odo\" data-span></span> hours in</h2>\n<div class=\"row\"><div class=\"leg\"><button aria-pressed=\"true\"><i></i>This send</button><button aria-pressed=\"true\"><i></i>Your usual</button></div><div class=\"seg\"><i></i><button>12h</button><button>24h</button><button>48h</button></div></div>\n<div class=\"plot\" tabindex=\"0\" aria-label=\"Share of people who opened, hour by hour. Use arrow keys to inspect.\">\n <svg viewBox=\"0 0 440 180\" aria-hidden=\"true\">\n  <defs><linearGradient id=\"fill-UID\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop style=\"stop-color:var(--red);stop-opacity:.16\"/><stop offset=\"1\" style=\"stop-color:var(--red);stop-opacity:0\"/></linearGradient>\n  <pattern id=\"dots-UID\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\"><circle cx=\"2\" cy=\"2\" r=\"1.1\" fill=\"var(--red)\" opacity=\".55\"/></pattern></defs>\n  <g data-grid></g><rect data-band x=\"0\" y=\"80\" width=\"12\" height=\"80\" fill=\"url(#dots-UID)\"/><rect data-tick y=\"158.5\" width=\"12\" height=\"2.5\" rx=\"1\" fill=\"var(--red)\"/>\n  <g class=\"reveal\"><path data-a2 fill=\"url(#fill-UID)\"/><path data-a1 fill=\"url(#fill-UID)\"/><path class=\"line\" data-l2 stroke=\"var(--soft)\"/><path class=\"line\" data-l1 stroke=\"var(--red)\"/></g>\n  <g data-ends><circle r=\"8\" fill=\"var(--red)\" opacity=\".2\"/><circle r=\"4\" fill=\"var(--sf)\" stroke=\"var(--red)\" stroke-width=\"2\"/></g>\n  <circle data-h2 r=\"4\" fill=\"var(--sf)\" stroke=\"var(--soft)\" stroke-width=\"2\"/><circle data-halo r=\"9\" fill=\"var(--red)\" opacity=\".2\"/><circle data-h1d r=\"4.5\" fill=\"var(--sf)\" stroke=\"var(--red)\" stroke-width=\"2.2\"/>\n </svg>\n <div class=\"tip\" aria-live=\"polite\"><span class=\"odo\" data-th></span> \u00b7 <span class=\"odo\" data-tv></span> <span data-tw>opened it</span></div>\n</div>\n<div class=\"foot\" aria-live=\"polite\"><b><span class=\"odo\" data-diff></span> pts</b> <span data-dir>ahead of</span> your usual send by now</div>\n</article>";

function mount(root) {
const uid = Math.random().toString(36).slice(2, 8);
root.innerHTML = markup.replaceAll("UID", uid);
let alive = true;
const $=s=>root.querySelector(s.replace(/#(\w+)/g,'[data-$1]')),buzz=n=>navigator.vibrate&&navigator.vibrate(n);
function roll(e,s){while(e.children.length<s.length){const i=document.createElement('i');i.innerHTML='<span></span>';e.prepend(i)}
const pad=e.children.length-s.length;[...e.children].forEach((i,n)=>{const c=s[n-pad],sp=i.firstChild;if(c===undefined){i.style.width='0';return}i.style.width='';i.className=c==='.'?'s':/\d/.test(c)?'':'w';
if(/\d/.test(c)){if(!sp.dataset.d){sp.textContent='0\n1\n2\n3\n4\n5\n6\n7\n8\n9';sp.dataset.d=1}sp.style.translate=`0 ${-c*1.25}em`}else{sp.textContent=c;delete sp.dataset.d;sp.style.translate='0 0'}});e.setAttribute('aria-label',s)}
const A=[[0,0],[1,14],[2,22],[4,31],[6,36],[8,39],[12,44],[15,47],[18,47.6],[22,48.2],[24,49.8],[28,52],[32,53.6],[36,55],[42,55.6],[48,56.2]];
const B=[[0,0],[1,8],[2,13],[4,20],[6,25],[8,28],[12,34],[15,36.6],[18,37],[22,37.6],[24,38.6],[28,40.5],[32,41.8],[36,43],[42,43.8],[48,44.5]];
// monotone cubic, so the curve is smooth and never overshoots the data
const at=(P,h)=>{let i=1;while(i<P.length-1&&P[i][0]<h)i++;const[x0,y0]=P[i-1],[x1,y1]=P[i],w=x1-x0,m=(y1-y0)/w;
const slope=k=>{if(k===0||k===P.length-1){const j=k||1;return(P[j][1]-P[j-1][1])/(P[j][0]-P[j-1][0])}const p=(P[k][1]-P[k-1][1])/(P[k][0]-P[k-1][0]),n=(P[k+1][1]-P[k][1])/(P[k+1][0]-P[k][0]);return p*n<=0?0:2*p*n/(p+n)};
const t=Math.max(0,Math.min(1,(h-x0)/w)),t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*y0+(t3-2*t2+t)*w*slope(i-1)+(3*t2-2*t3)*y1+(t3-t2)*w*slope(i)};
const R=[12,24,48];let r=2,h=24,show=[true,true];
const X=v=>36+v/R[r]*392,Y=v=>160-v*1.85;
const NS='http://www.w3.org/2000/svg',add=(t,a,txt)=>{const e=$('#grid').appendChild(document.createElementNS(NS,t));for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;return e};
[0,20,40,60,80].forEach(v=>{add('path',{d:`M36 ${Y(v)}H436`,stroke:'var(--ln)','stroke-dasharray':v?'3 4':''});add('text',{x:26,y:Y(v)+4,'text-anchor':'end'},v?v+'%':'0')});
const xs=[0,1,2,3,4].map(i=>{add('path',{d:`M${36+i*98} 12V160`,stroke:'var(--ln)','stroke-dasharray':'3 4'});return add('text',{x:36+i*98,y:177,'text-anchor':'middle'})});
const d=(e,v)=>{e.setAttribute('d',v);e.style.d=`path('${v}')`},pos=(e,a)=>{for(const k in a){e.setAttribute(k,a[k]);e.style[k]=a[k]+'px'}};
function lines(){[[A,'#l1','#a1'],[B,'#l2','#a2']].forEach(([P,l,a],i)=>{const p=Array.from({length:97},(_,k)=>{const t=R[r]*k/96;return`${k?'L':'M'}${X(t).toFixed(1)} ${Y(at(P,t)).toFixed(1)}`}).join('');d($(l),p);d($(a),p+'L428 160L36 160Z');$(l).style.opacity=show[i]?1:0;$(a).style.opacity=show[i]?1:0});
xs.forEach((t,i)=>t.textContent=R[r]*i/4+'h');$('#ends').style.transform=`translate(428px,${Y(at(A,R[r]))}px)`;$('#ends').style.opacity=show[0]?1:0;roll($('#span'),String(R[r]));point()}
function point(){const x=X(h),a=at(A,h),b=at(B,h),main=show[0]?a:b,y=Y(main);
pos($('#band'),{x:x-6,y,height:160-y});pos($('#tick'),{x:x-6});pos($('#h1d'),{cx:x,cy:Y(a)});pos($('#halo'),{cx:x,cy:y});pos($('#h2'),{cx:x,cy:Y(b)});
$('#h1d').style.opacity=show[0]?1:0;$('#h2').style.opacity=show[1]?1:0;
roll($('#th'),h+'h');roll($('#tv'),main.toFixed(1)+'%');$('#tw').textContent=show[0]?'opened it':'usually';roll($('#diff'),Math.abs(a-b).toFixed(1));$('#dir').textContent=a>=b?'ahead of':'behind';
const w=$('.plot').offsetWidth,k=w/440,left=Math.max(72,Math.min(w-72,x*k));const t=$('.tip');t.style.left=left+'px';t.style.top=y*k-14+'px';t.style.setProperty('--a',`calc(50% + ${x*k-left}px)`)}
const go=v=>{v=Math.max(0,Math.min(R[r],Math.round(v)));if(v!==h){h=v;buzz(3);point()}};
const plot=$('.plot');plot.onpointermove=plot.onpointerdown=e=>{const b=plot.getBoundingClientRect();go(((e.clientX-b.x)/b.width*440-36)/392*R[r])};
plot.onpointerleave=()=>go(R[r]/2);plot.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();go(h+k)}};
root.querySelectorAll('.seg button').forEach((b,i,all)=>{b.setAttribute('aria-pressed',i===r);b.onclick=()=>{r=i;h=R[i]/2;buzz(8);all.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));$('.seg i').style.translate=i*42+'px';lines()}});
$('.seg i').style.translate='84px';
root.querySelectorAll('.leg button').forEach((b,i)=>b.onclick=()=>{if(show[i]&&!show[1-i])return;show[i]=!show[i];b.setAttribute('aria-pressed',show[i]);buzz(6);lines()});
window.addEventListener('resize',point);lines();document.fonts.ready.then(()=>{if(alive)point()});
return () => {
  alive = false;
  window.removeEventListener("resize", point);
  root.innerHTML = "";
};
}

export default function CampaignOpensCard() {
  const ref = useRef(null);
  useEffect(() => mount(ref.current), []);
  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="sc-campaign-opens-card" />
    </>
  );
}
```
