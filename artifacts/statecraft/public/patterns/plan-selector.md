# Plan Selector

> Selectable pricing tiers with monthly or yearly billing, expanded benefits for the popular plan, and a continue confirmation.

- **Slug:** `plan-selector`
- **Category:** Approvals & Control (`approvals-control`)
- **Docs:** https://statecraft.dev/patterns/plan-selector
- **Markdown:** https://statecraft.dev/patterns/plan-selector.md
- **Registry JSON:** https://statecraft.dev/r/plan-selector.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/plan-selector.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Plan Selector?

Plan Selector is a free Statecraft pattern in Approvals & Control. Selectable pricing tiers with monthly or yearly billing, expanded benefits for the popular plan, and a continue confirmation.

## When to use it

Use Plan Selector when a person must approve, reject, or roll back an agent action.

## How to install it with shadcn/CLI

Install Plan Selector with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/plan-selector.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/plan-selector.md or call https://statecraft.dev/api/patterns/plan-selector.

## States

- `idle`
- `done`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/plan-selector`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useLayoutEffect, useRef, useState } from "react";

const spring = "linear(0,.19,.55,.87,1.05,1.09,1.06,1.02,.99,.99,1)";

function RollingPrice({ value }: { value: number }) {
  const formatted = value.toFixed(2);
  return <span className="inline-flex tabular-nums" aria-live="polite">
    <span aria-hidden="true" className="inline-flex">${formatted.split("").map((character, index) => /\d/.test(character)
      ? <span key={index} className="inline-block h-[1em] w-[.62em] overflow-hidden align-bottom"><span className="block transition-transform duration-700 motion-reduce:transition-none" style={{ transform: `translateY(-${Number(character)}em)`, transitionTimingFunction: spring }}>{"0123456789".split("").map(digit => <span key={digit} className="block h-[1em] leading-none">{digit}</span>)}</span></span>
      : <span key={index} className="inline-block">{character}</span>)}</span>
    <span className="sr-only">${formatted}</span>
  </span>;
}

const plans = [
  { id: "pro", name: "Pro", detail: "Best for individuals & small teams", price: 4.99, features: ["Unlimited projects and tasks", "Shared team workspaces", "Workflow templates", "Basic activity reports", "Email support"] },
  { id: "business", name: "Business", detail: "Best for mid-sized teams", price: 9.99, popular: true, features: ["Custom workflows & task statuses", "Role-based permissions", "Automations", "Advanced dashboards", "Integrations", "Priority support"] },
  { id: "enterprise", name: "Enterprise", detail: "Best for large organizations & regulated industries", price: 39.99, features: ["Everything in Business", "Single sign-on (SSO)", "Advanced security controls", "Audit logs and data exports", "Dedicated success manager", "Custom onboarding and support"] },
];

export default function PlanSelector() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [selected, setSelected] = useState("business");
  const [continued, setContinued] = useState(false);
  const billingRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState({ left: 0, width: 0 });
  useLayoutEffect(() => {
    const group = billingRef.current;
    if (!group) return;
    const update = () => {
      const active = group.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
      if (active) setThumb({ left: active.offsetLeft, width: active.offsetWidth });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(group);
    return () => observer.disconnect();
  }, [billing]);
  return <section aria-label="Choose a plan" className="mx-auto w-full max-w-[560px] rounded-[19px] border border-zinc-200 bg-zinc-50 p-3 text-zinc-950 shadow-sm dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle]">
    <header className="flex items-center justify-between px-2 py-2"><h2 className="text-[15px] font-semibold">Select a plan</h2><div ref={billingRef} role="group" aria-label="Billing period" className="relative flex rounded-full bg-zinc-200/70 p-1 dark:bg-white/[0.08]"><span data-thumb aria-hidden="true" className="pointer-events-none absolute bottom-1 top-1 rounded-full bg-white shadow-sm dark:bg-zinc-800 motion-reduce:!transition-none" style={{ left: thumb.left, width: thumb.width, transition: `left .45s ${spring}, width .45s ${spring}` }} />{(["monthly", "yearly"] as const).map(period=><button key={period} onClick={()=>setBilling(period)} aria-pressed={billing===period} className={`relative z-10 rounded-full px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA243E] ${billing===period?"text-zinc-900 dark:text-white":"text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"}`}>{period}</button>)}</div></header>
    <div className="space-y-1.5">
      {plans.map(plan=>{const active=selected===plan.id; const price=billing==="yearly"?plan.price*0.8:plan.price; return <button key={plan.id} onClick={()=>{setSelected(plan.id);setContinued(false)}} aria-pressed={active} className={`group block w-full rounded-[19px] border bg-white p-4 text-left transition-[border-color,box-shadow,background-color] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-px active:translate-y-0 active:scale-[.995] motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA243E] dark:bg-[#18181b] ${active?"border-[#FA243E]/60 shadow-[0_0_0_1px_rgba(250,36,62,.14),0_8px_24px_-16px_rgba(250,36,62,.35)]":"border-zinc-200 hover:border-zinc-300 dark:border-white/[0.08] dark:hover:border-white/20"}`}>
        <div className="flex items-center gap-3"><span aria-hidden="true" className={`grid size-5 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,transform] duration-300 ease-out motion-reduce:transition-none ${active?"scale-100 border-[#FA243E] bg-[#FA243E] text-white":"scale-95 border-zinc-300 text-transparent dark:border-zinc-600"}`}>{active&&<span className="animate-in zoom-in-50 duration-200 motion-reduce:animate-none text-xs">✓</span>}</span><span className="min-w-0 flex-1"><span className="flex items-center gap-2 text-[15px] font-semibold">{plan.name}{plan.popular&&<span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400">Popular</span>}</span><span className="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">{plan.detail}</span></span><span className="shrink-0 text-right"><span className="block text-[16px] font-semibold"><RollingPrice value={price} /></span><span className="font-mono text-[9px] font-semibold uppercase tracking-[.13em] text-zinc-400">per user/month</span></span></div>
        <div className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none ${active?"mt-3.5 grid-rows-[1fr] opacity-100":"mt-0 grid-rows-[0fr] opacity-0"}`}><div className="overflow-hidden"><div className="border-t border-dashed border-zinc-200 pt-3 dark:border-white/[0.1]"><p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[.15em] text-zinc-400">{plan.id==="pro"?"Everything you need to get started:":plan.id==="business"?"Everything in Pro, plus:":"Everything in Business, plus:"}</p><ul className="space-y-1.5">{plan.features.map((feature,index)=><li key={feature} style={{transitionDelay:active?`${index*25}ms`:"0ms"}} className={`flex items-center gap-2.5 text-xs text-zinc-600 transition-[opacity,transform] duration-200 dark:text-zinc-300 motion-reduce:transition-none ${active?"translate-y-0 opacity-100":"translate-y-1 opacity-0"}`}><span className="text-emerald-500">✓</span>{feature}</li>)}</ul></div></div></div>
      </button>})}
    </div>
    <footer className="flex items-center justify-between gap-3 px-2 pb-1 pt-3"><p className="font-mono text-[9px] font-semibold uppercase tracking-[.12em] text-zinc-400">{continued?"Plan selected. You're all set.":"Cancel anytime. No long-term contract."}</p><button onClick={()=>setContinued(true)} className="rounded-full bg-[#FA243E] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#e31f37] active:scale-[.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA243E] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111113]">{continued?"Selected":"Continue"}</button></footer>
  </section>;
}
```
