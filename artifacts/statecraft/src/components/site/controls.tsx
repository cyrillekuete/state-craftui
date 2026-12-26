import { useId, type ReactNode } from "react";
import { Check, Copy, Moon, RotateCcw, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useCopy } from "@/hooks/use-copy";
import type { Theme } from "@/hooks/use-theme";
import { btn } from "@/lib/site";
import { cn } from "@/lib/utils";

const spring = { type: "spring", duration: 0.26, bounce: 0.1 } as const;

function CopyGlyph({ copied }: { copied: boolean }) {
  return (
    <span className="relative size-4" aria-hidden="true">
      <Copy className={cn("absolute inset-0 size-4 transition-[transform,opacity] duration-200", copied && "scale-50 opacity-0")} />
      <Check className={cn("absolute inset-0 size-4 transition-[transform,opacity] duration-200", !copied && "scale-50 opacity-0")} />
    </span>
  );
}

export function CopyButton({ text, label, iconOnly = false, onCopy, testId, className }: {
  text: string;
  label: string;
  iconOnly?: boolean;
  onCopy?: () => void;
  testId: string;
  className?: string;
}) {
  const { copied, copy } = useCopy();
  return (
    <button
      type="button"
      data-testid={testId}
      aria-label={copied ? "Copied" : label}
      title={label}
      onClick={() => {
        void copy(text);
        onCopy?.();
      }}
      className={cn(btn({ variant: iconOnly ? "quiet" : "outline", size: iconOnly ? "icon" : "sm" }), "relative", className)}
    >
      <CopyGlyph copied={copied} />
      {iconOnly ? (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute right-full mr-1 rounded-md bg-foreground px-2 py-1 text-xs text-background transition-[transform,opacity] duration-200",
            copied ? "translate-x-0 opacity-100" : "translate-x-1 opacity-0",
          )}
        >
          Copied
        </span>
      ) : (
        <span className="grid text-left">
          <span className={cn("col-start-1 row-start-1", copied && "invisible")}>{label}</span>
          <span className={cn("col-start-1 row-start-1", !copied && "invisible")}>Copied</span>
        </span>
      )}
      <span className="sr-only" role="status">{copied ? "Copied to clipboard" : ""}</span>
    </button>
  );
}

export function CommandLine({ command, onCopy, testId }: { command: string; onCopy?: () => void; testId: string }) {
  return (
    <div className="flex items-center gap-2 rounded-[12px] border bg-well py-1.5 pl-4 pr-1.5">
      <code className="scrollbar-none min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-2 font-mono text-[13px]" tabIndex={0}>
        <span aria-hidden="true" className="mr-2 select-none text-faint">$</span>
        {command}
      </code>
      <CopyButton text={command} label="Copy" onCopy={onCopy} testId={testId} />
    </div>
  );
}

export function ReplayButton({ onClick, testId, className }: { onClick: () => void; testId: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testId}
      className={cn(
        "group/replay inline-flex h-7 items-center gap-1.5 rounded-[10px] border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-[color,transform] duration-200 hover:text-foreground active:scale-95",
        className,
      )}
    >
      <RotateCcw aria-hidden="true" className="size-3 transition-transform duration-300 group-hover/replay:-rotate-90 group-active/replay:-rotate-180" />
      Replay
    </button>
  );
}

/** Quiet single-choice control with a sliding selection. */
export function Segmented<T extends string>({ label, value, options, onChange, testId }: {
  label: string;
  value: T;
  options: { value: T; label: ReactNode; title?: string }[];
  onChange: (value: T) => void;
  testId: string;
}) {
  const id = useId();
  return (
    <div role="group" aria-label={label} className="inline-flex max-w-full overflow-x-auto rounded-[12px] border bg-card p-1 scrollbar-none">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          aria-label={option.title}
          title={option.title}
          data-testid={`${testId}-${option.value}`}
          onClick={() => onChange(option.value)}
          className="relative h-7 shrink-0 rounded-[8px] px-3 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground aria-pressed:text-foreground"
        >
          {value === option.value && (
            <motion.span layoutId={id} transition={spring} className="absolute inset-0 rounded-[8px] bg-well ring-1 ring-inset ring-border" />
          )}
          <span className="relative flex h-full items-center">{option.label}</span>
        </button>
      ))}
    </div>
  );
}

export function ThemeSegment({ value, onChange, testId }: { value: Theme; onChange: (theme: Theme) => void; testId: string }) {
  return (
    <Segmented
      label="Preview theme"
      value={value}
      onChange={onChange}
      testId={testId}
      options={[
        { value: "light", label: <Sun className="size-3.5" />, title: "Light preview" },
        { value: "dark", label: <Moon className="size-3.5" />, title: "Dark preview" },
      ]}
    />
  );
}
