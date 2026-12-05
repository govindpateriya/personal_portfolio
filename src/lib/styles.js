// Shared Tailwind class strings for buttons, so every button looks and behaves the same.

const base =
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-[background-color,border-color,color,opacity,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none';

export const btnPrimary = `${base} h-11 px-5 bg-foreground text-background hover:opacity-90`;

export const btnSecondary = `${base} h-11 px-5 border border-line bg-background text-foreground hover:bg-card hover:border-line-strong`;

export const btnSmall = `${base} h-9 px-3.5 border border-line bg-background text-foreground hover:bg-card hover:border-line-strong`;

export const iconBtn =
  'inline-grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-background text-muted transition-colors hover:text-foreground hover:border-line-strong active:scale-95';

export const kbd =
  'rounded-md border border-line bg-background px-1.5 py-0.5 font-mono text-[10px] leading-none text-subtle';
