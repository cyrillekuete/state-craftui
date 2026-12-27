import { cva } from "class-variance-authority";

/** Static files served next to the app (registry JSON, llms.txt). */
export const asset = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path}`;

export const btn = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,border-color,color,transform,opacity] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-[#dc1732] dark:bg-primary dark:text-primary-foreground dark:hover:bg-[#dc1732]",
        outline: "border bg-card text-foreground hover:bg-well",
        quiet: "text-muted-foreground hover:bg-well hover:text-foreground",
      },
      size: {
        sm: "h-9 rounded-[10px] px-3 text-[13px]",
        md: "h-11 rounded-[12px] px-5 text-sm",
        icon: "size-9 rounded-[10px]",
      },
    },
    defaultVariants: { variant: "outline", size: "md" },
  },
);

export function scrollToId(id: string, smooth = true) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: smooth && !reduce ? "smooth" : "auto", block: "start" });
}

/** Only ever link out to http(s) addresses. */
export function safeUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

export function errorMessage(error: unknown, fallback: string): string {
  const data = (error as { data?: { error?: unknown } | null } | null)?.data;
  return typeof data?.error === "string" ? data.error : fallback;
}
