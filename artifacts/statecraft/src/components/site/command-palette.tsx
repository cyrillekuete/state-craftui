import { useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { CornerDownLeft, FileText, Megaphone, Search, SunMoon } from "lucide-react";
import { useLocation } from "wouter";
import { useTheme } from "@/hooks/use-theme";
import { asset } from "@/lib/site";
import { categories, patterns } from "@/registry/meta";

const itemClass =
  "group/item flex cursor-pointer items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm text-muted-foreground data-[selected=true]:bg-well data-[selected=true]:text-foreground";
const groupClass =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-4 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-faint";

export function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [, navigate] = useLocation();
  const { toggle } = useTheme();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      onOpenChange(!open);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const run = (action: () => void) => {
    onOpenChange(false);
    action();
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#09090b]/30 duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 dark:bg-[#09090b]/70" />
        <Dialog.Content
          aria-describedby={undefined}
          className="surface fixed inset-x-4 top-[12dvh] z-50 mx-auto max-w-[580px] overflow-hidden text-foreground shadow-2xl duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-2"
        >
          <Dialog.Title className="sr-only">Search patterns</Dialog.Title>
          <Command loop>
            <div className="flex items-center gap-3 border-b px-5">
              <Search aria-hidden="true" className="size-4 text-faint" />
              <Command.Input
                placeholder={`Search ${patterns.length} patterns`}
                data-testid="input-command-search"
                className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-faint"
              />
              <kbd className="rounded-md border px-1.5 py-0.5 font-mono text-[11px] text-faint">esc</kbd>
            </div>
            <Command.List className="max-h-[min(440px,58dvh)] overflow-y-auto overscroll-contain px-2 pb-2">
              <Command.Empty className="px-3 py-12 text-center text-sm text-muted-foreground">
                No pattern matches that. Try "tool", "approval" or "stream".
              </Command.Empty>
              {categories.map((category) => (
                <Command.Group key={category.slug} heading={category.name} className={groupClass}>
                  {patterns.filter((pattern) => pattern.category === category.slug).map((pattern) => (
                    <Command.Item
                      key={pattern.slug}
                      value={pattern.name}
                      keywords={[pattern.slug, category.name, pattern.description]}
                      onSelect={() => run(() => navigate(`/patterns/${pattern.slug}`))}
                      className={itemClass}
                      data-testid={`command-pattern-${pattern.slug}`}
                    >
                      <span className="flex-1 truncate">{pattern.name}</span>
                      <CornerDownLeft aria-hidden="true" className="size-3.5 opacity-0 group-data-[selected=true]/item:opacity-60" />
                    </Command.Item>
                  ))}
                </Command.Group>
              ))}
              <Command.Group heading="Statecraft" className={groupClass}>
                <Command.Item className={itemClass} onSelect={() => run(toggle)} data-testid="command-toggle-theme"><SunMoon className="size-4" />Switch light or dark</Command.Item>
                <Command.Item className={itemClass} onSelect={() => run(() => navigate("/sponsor"))} data-testid="command-sponsor"><Megaphone className="size-4" />Sponsor a spot</Command.Item>
                <Command.Item className={itemClass} onSelect={() => run(() => window.location.assign(asset("llms.txt")))} data-testid="command-llms"><FileText className="size-4" />Open llms.txt</Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
