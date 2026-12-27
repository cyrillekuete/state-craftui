"use client";

import { useEffect, useState } from "react";

type State = "idle" | "running" | "done" | "error";

const ROWS = [
  ["Mon", "1,204", "3.1%"],
  ["Tue", "1,188", "2.8%"],
  ["Wed", "1,340", "3.4%"],
  ["Thu", "1,512", "3.9%"],
];

export default function StreamingStructuredTable({ state }: { state?: State }) {
  const [count, setCount] = useState(state === "done" ? ROWS.length : state === "idle" ? 0 : 1);

  useEffect(() => {
    if (state === "idle") {
      setCount(0);
      return;
    }
    if (state === "done") {
      setCount(ROWS.length);
      return;
    }
    setCount(0);
    const timer = window.setInterval(() => {
      setCount((value) => {
        if (value >= ROWS.length) return state === "running" ? 0 : ROWS.length;
        return value + 1;
      });
    }, 520);
    return () => window.clearInterval(timer);
  }, [state]);

  return (
    <section className="w-full max-w-none overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Streaming table">
      <table className="w-full text-left text-xs">
        <thead className="text-zinc-500 dark:text-zinc-400">
          <tr>
            <th className="px-3 py-2 font-medium">Day</th>
            <th className="px-3 py-2 font-medium">Signups</th>
            <th className="px-3 py-2 font-medium">Conv.</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row, index) => (
            <tr key={row[0]} className="h-9 border-t border-zinc-100 dark:border-white/[0.06]">
              {index < count ? (
                row.map((cell) => (
                  <td key={cell} className="px-3 font-mono tabular-nums">{cell}</td>
                ))
              ) : (
                <>
                  <td className="px-3"><span className="block h-2.5 w-10 animate-pulse rounded bg-zinc-100 motion-reduce:animate-none dark:bg-white/8" /></td>
                  <td className="px-3"><span className="block h-2.5 w-12 animate-pulse rounded bg-zinc-100 motion-reduce:animate-none dark:bg-white/8" /></td>
                  <td className="px-3"><span className="block h-2.5 w-8 animate-pulse rounded bg-zinc-100 motion-reduce:animate-none dark:bg-white/8" /></td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
