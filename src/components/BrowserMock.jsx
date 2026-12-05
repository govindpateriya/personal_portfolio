// Stylised, code-drawn product screens for the case-study cards. They hint at the
// shape of each app without showing private client data.

const Bar = ({ className = '' }) => <span className={`block rounded-md ${className}`} />;

const Stream = () => (
  <div className="grid h-full grid-cols-[1fr_38%] gap-3 p-3 sm:gap-4 sm:p-5">
    <div className="flex min-w-0 flex-col gap-2.5">
      <div className="relative grid flex-1 place-items-center rounded-xl bg-elevated">
        <span className="absolute left-3 top-3 rounded-full bg-accent px-2 py-0.5 font-mono text-[9px] font-medium text-[#1a0f08]">
          LIVE
        </span>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-accent sm:h-14 sm:w-14">
          <span className="ml-1 h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-[#1a0f08] sm:border-y-[9px] sm:border-l-[14px]" />
        </span>
      </div>
      <Bar className="h-2.5 w-3/5 bg-foreground/80" />
      <Bar className="h-2 w-2/5 bg-muted/50" />
      <div className="flex gap-2">
        <Bar className="h-5 w-16 rounded-full bg-accent/25" />
        <Bar className="h-5 w-16 rounded-full bg-line-strong" />
      </div>
    </div>
    <div className="flex flex-col gap-2.5">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex flex-1 items-center gap-2 rounded-lg bg-card p-2">
          <Bar className="aspect-[4/3] h-full max-h-11 bg-line-strong" />
          <div className="flex flex-1 flex-col gap-1.5">
            <Bar className="h-1.5 w-full bg-muted/60" />
            <Bar className="h-1.5 w-2/3 bg-subtle/50" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Dashboard = () => (
  <div className="grid h-full grid-cols-[22%_1fr]">
    <div className="flex flex-col gap-3 bg-card p-3 pt-5">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Bar key={i} className={`h-2 ${i === 1 ? 'w-full bg-accent' : 'w-4/5 bg-muted/40'}`} />
      ))}
    </div>
    <div className="flex flex-col gap-3 p-3 sm:p-4">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-2 rounded-xl bg-elevated p-2.5 sm:p-3">
            <Bar className="h-1.5 w-1/2 bg-subtle/60" />
            <Bar className="h-3.5 w-3/4 bg-foreground/80" />
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col justify-around rounded-xl bg-elevated px-3 py-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="h-4 w-4 shrink-0 rounded-full bg-line-strong sm:h-5 sm:w-5" />
            <Bar className="h-2 flex-1 bg-foreground/55" />
            <Bar className={`h-3 w-12 rounded-full ${i % 2 ? 'bg-leaf/30' : 'bg-accent/30'}`} />
            <Bar className="hidden h-2 w-10 bg-muted/40 sm:block" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Table = () => (
  <div className="flex h-full flex-col gap-3 p-3 sm:p-5">
    <div className="flex gap-2">
      <Bar className="h-7 flex-1 rounded-lg bg-elevated" />
      <Bar className="h-7 w-16 rounded-lg bg-elevated" />
      <Bar className="h-7 w-20 rounded-lg bg-accent" />
    </div>
    <div className="flex flex-1 flex-col overflow-hidden rounded-xl bg-card">
      <div className="flex gap-4 bg-elevated px-4 py-3">
        {[0, 1, 2, 3].map((i) => (
          <Bar key={i} className="h-1.5 flex-1 bg-subtle/70" />
        ))}
      </div>
      <div className="flex flex-1 flex-col justify-around px-4">
        {[0, 1, 2, 3, 4].map((r) => (
          <div key={r} className="flex items-center gap-4">
            <Bar className="h-2 flex-1 bg-foreground/70" />
            <Bar className="h-2 flex-1 bg-muted/40" />
            <Bar className="h-2 flex-1 bg-muted/40" />
            <span className="flex flex-1 justify-end">
              <Bar className={`h-3.5 w-14 rounded-full ${['bg-leaf/30', 'bg-accent/30', 'bg-line-strong'][r % 3]}`} />
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const SCREENS = { stream: Stream, dashboard: Dashboard, table: Table };

export const BrowserMock = ({ url, kind }) => {
  const Screen = SCREENS[kind] ?? Table;
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-line-strong bg-background">
      <div className="flex items-center gap-1.5 bg-elevated px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="ml-2 flex-1 truncate rounded-lg bg-background px-3 py-1 font-mono text-[11px] text-subtle">{url}</span>
      </div>
      <div className="aspect-[600/334]">
        <Screen />
      </div>
    </div>
  );
};
