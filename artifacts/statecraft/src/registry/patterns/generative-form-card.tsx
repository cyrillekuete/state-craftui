"use client";

import { useState, type FormEvent } from "react";

type State = "idle" | "running" | "done" | "error";

export default function GenerativeFormCard({ state }: { state?: State }) {
  const [name, setName] = useState(state === "done" ? "Alex Chen" : "");
  const [slot, setSlot] = useState(state === "done" ? "Thu 14:00" : "");
  const [error, setError] = useState(state === "error" ? "Pick a time slot." : "");
  const [sent, setSent] = useState(state === "done");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !slot) {
      setError(!name.trim() ? "Enter a name." : "Pick a time slot.");
      setSent(false);
      return;
    }
    setError("");
    setSent(true);
  };

  if (sent) {
    return (
      <section className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50" aria-label="Booking submitted">
        <p className="text-[13px] font-semibold">Booking held</p>
        <p className="mt-2 text-[13px] leading-5">{name} · {slot}</p>
        <button type="button" onClick={() => setSent(false)} className="mt-3 h-8 rounded-lg border border-zinc-200 px-3 text-xs font-medium dark:border-white/[0.1]">Edit</button>
      </section>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50" aria-label="Generative booking form">
      <p className="text-[13px] font-semibold">Book a review</p>
      <label className="mt-3 block text-[11px] text-zinc-500">
        Name
        <input value={name} onChange={(event) => setName(event.target.value)} className="mt-1 h-8 w-full rounded-lg border border-zinc-200 bg-transparent px-2 text-xs outline-none focus-visible:outline-2 focus-visible:outline-[#2563EB] dark:border-white/[0.1]" />
      </label>
      <div className="mt-2 flex gap-2">
        {["Thu 14:00", "Fri 10:30"].map((item) => (
          <button key={item} type="button" onClick={() => setSlot(item)} aria-pressed={slot === item} className="h-8 flex-1 rounded-lg border border-zinc-200 font-mono text-[11px] tabular-nums aria-pressed:border-[#2563EB] aria-pressed:bg-blue-50 dark:border-white/[0.1] dark:aria-pressed:bg-blue-500/12">
            {item}
          </button>
        ))}
      </div>
      {error && <p className="mt-2 text-xs text-rose-600 dark:text-rose-400">{error}</p>}
      <button type="submit" className="mt-3 h-8 rounded-lg bg-[#2563EB] px-3 text-xs font-medium text-white">Confirm</button>
    </form>
  );
}
