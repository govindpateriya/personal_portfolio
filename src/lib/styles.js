// Shared Tailwind class strings for buttons, so every button looks and behaves the same.

const base =
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full text-[15px] font-medium transition-[background-color,border-color,color,opacity,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none';

export const btnPrimary = `${base} h-12 px-6 bg-foreground text-background hover:opacity-90`;

export const btnSecondary = `${base} h-12 px-6 border border-line-strong bg-card text-foreground hover:border-subtle`;

export const btnAccent = `${base} h-12 px-6 bg-accent text-[#1a0f08] hover:brightness-110`;

export const btnSmall = `${base} h-9 px-3.5 text-sm border border-line bg-background text-foreground hover:bg-card hover:border-line-strong`;

export const iconBtn =
  'inline-grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-background text-muted transition-colors hover:text-foreground hover:border-line-strong active:scale-95';

export const kbd =
  'rounded-md border border-line bg-background px-1.5 py-0.5 font-mono text-[10px] leading-none text-subtle';

export const chip =
  'inline-flex items-center rounded-full border border-line bg-elevated px-3 py-1.5 font-mono text-xs text-muted';

export const card = 'rounded-3xl border border-line bg-card';
