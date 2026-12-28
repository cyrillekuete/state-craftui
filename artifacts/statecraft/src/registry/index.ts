// Maps slugs to live components and raw source. Pattern files appear in ./patterns/<slug>.tsx
import type { ComponentType } from "react";
import type { PatternState } from "./meta";

export interface PatternProps {
  /** Undefined = autoplay the full simulation. A value pins/starts that state. */
  state?: PatternState;
  /** Larger stage presentation for patterns that support it. */
  size?: "default" | "large" | "card";
}

const modules = import.meta.glob<{ default: ComponentType<PatternProps> }>("./patterns/*.tsx", { eager: true });
const sources = import.meta.glob<string>("./patterns/*.tsx", { eager: true, query: "?raw", import: "default" });

export const getPatternComponent = (slug: string) => modules[`./patterns/${slug}.tsx`]?.default;
export const getPatternSource = (slug: string) => sources[`./patterns/${slug}.tsx`] ?? "";
