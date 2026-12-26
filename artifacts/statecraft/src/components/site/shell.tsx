import { useEffect, useState, type ReactNode } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useTheme } from "@/hooks/use-theme";
import { asset, btn, scrollToId } from "@/lib/site";
import { cn } from "@/lib/utils";
import { CommandPalette } from "./command-palette";
import { Mark } from "./mark";

// Registered before the router's own listener, so back/forward keeps the browser's scroll position.
let cameFromHistory = false;
window.addEventListener("popstate", () => {
  cameFromHistory = true;
});

function useRouteScroll() {
  const [location] = useLocation();
  useEffect(() => {
    if (cameFromHistory) {
      cameFromHistory = false;
      return;
    }
    const id = window.location.hash.slice(1);
    if (id && document.getElementById(id)) scrollToId(id, false);
    else window.scrollTo(0, 0);
  }, [location]);
}

export function SectionLink({ section, children, className, onNavigate, testId }: {
  section: string;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
  testId: string;
}) {
  const [location] = useLocation();
  return (
    <Link
      href={`/#${section}`}
      className={className}
      data-testid={testId}
      onClick={(event) => {
        onNavigate?.();
        if (location !== "/") return;
        event.preventDefault();
        scrollToId(section);
      }}
    >
      {children}
    </Link>
  );
}

const isMac = /Mac|iPhone|iPad/.test(navigator.userAgent);

function Nav({ onSearch }: { onSearch: () => void }) {
  const { theme, toggle } = useTheme();
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [location]);

  const linkClass = "text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground aria-[current=page]:text-foreground";
  const links = (suffix: string) => (
    <>
      <SectionLink section="patterns" className={linkClass} testId={`link-nav-patterns${suffix}`} onNavigate={() => setMenuOpen(false)}>Patterns</SectionLink>
      <SectionLink section="cli" className={linkClass} testId={`link-nav-cli${suffix}`} onNavigate={() => setMenuOpen(false)}>CLI & MCP</SectionLink>
      <Link href="/sponsor" className={linkClass} aria-current={location === "/sponsor" ? "page" : undefined} data-testid={`link-nav-sponsor${suffix}`}>Sponsor</Link>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto grid h-16 max-w-[1320px] grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Link href="/" className="flex w-fit items-center gap-3 text-[17px] font-semibold tracking-[-0.02em]" data-testid="link-home" onClick={() => location === "/" && window.scrollTo({ top: 0 })}>
          <Mark />
          statecraft
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">{links("")}</nav>
        <div className="flex items-center justify-end gap-1.5">
          <button type="button" onClick={onSearch} aria-label="Search patterns" className={cn(btn({ size: "sm" }), "px-2.5 text-muted-foreground")} data-testid="button-search">
            <Search aria-hidden="true" className="size-4" />
            <kbd className="hidden font-mono text-xs sm:inline">{isMac ? "\u2318K" : "Ctrl K"}</kbd>
          </button>
          <button type="button" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} className={btn({ variant: "quiet", size: "icon" })} data-testid="button-theme">
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <Link href="/sponsor" className={cn(btn({ variant: "primary", size: "sm" }), "hidden sm:inline-flex")} data-testid="link-sponsor-cta">Sponsor a spot</Link>
          <button type="button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label="Menu" className={cn(btn({ variant: "quiet", size: "icon" }), "lg:hidden")} data-testid="button-menu">
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="absolute inset-x-0 top-full flex flex-col border-b bg-background px-4 pb-4 animate-in fade-in slide-in-from-top-1 duration-200 sm:px-6 lg:hidden [&>a]:border-b [&>a]:py-4 [&>a]:text-base">
          {links("-mobile")}
          <Link href="/sponsor" className={cn(btn({ variant: "primary" }), "mt-4 border-0 sm:hidden")} data-testid="link-sponsor-cta-mobile">Sponsor a spot</Link>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const linkClass = "transition-colors duration-200 hover:text-foreground";
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-4 py-10 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <span className="flex items-center gap-3 font-semibold tracking-[-0.02em] text-foreground"><Mark />statecraft</span>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3">
          <SectionLink section="patterns" className={linkClass} testId="link-footer-patterns">Patterns</SectionLink>
          <a href={asset("llms.txt")} className={linkClass} data-testid="link-footer-llms">llms.txt</a>
          <Link href="/sponsor" className={linkClass} data-testid="link-footer-sponsor">Sponsor</Link>
          <a href="https://x.com/cyrillekuete" target="_blank" rel="noopener noreferrer" className={linkClass} data-testid="link-footer-x">@cyrillekuete on X</a>
          <a href="https://www.logoman.dev" target="_blank" rel="noopener noreferrer" className={linkClass} data-testid="link-footer-more">More by Cyrille</a>
        </nav>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  useRouteScroll();
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <a href="#main" className="fixed left-4 top-3 z-50 -translate-y-20 rounded-[10px] bg-foreground px-4 py-2 text-sm text-background focus:translate-y-0">Skip to content</a>
      <Nav onSearch={() => setSearchOpen(true)} />
      <main id="main" className="flex-1">{children}</main>
      <Footer />
      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}
