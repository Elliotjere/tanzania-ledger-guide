// An illustrative accounting dashboard built in HTML/CSS (not a vendor screenshot).
const bars = [42, 55, 48, 63, 58, 71, 66, 80, 74, 86, 79, 92];
const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

export function DashboardMock() {
  return (
    <figure className="relative">
      <div className="overflow-hidden rounded-xl border bg-card shadow-[0_30px_60px_-30px_rgba(16,27,53,0.35)]">
        <div className="flex items-center gap-2 border-b bg-muted px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-border" /><span className="size-2.5 rounded-full bg-border" /><span className="size-2.5 rounded-full bg-border" />
          <span className="ml-3 text-xs text-muted-foreground">Dashboard · Kilimanjaro Traders Ltd · FY 2026</span>
        </div>
        <div className="grid grid-cols-[110px_1fr] text-[13px]">
          <aside className="hidden space-y-1 border-r bg-muted/60 p-3 text-muted-foreground sm:block">
            {["Dashboard", "Sales", "Purchases", "Banking", "Items", "Reports"].map((x, i) => (
              <div key={x} className={`rounded px-2 py-1.5 ${i === 0 ? "bg-accent font-semibold text-accent-foreground" : ""}`}>{x}</div>
            ))}
          </aside>
          <div className="col-span-2 space-y-4 p-4 sm:col-span-1">
            <div className="grid grid-cols-3 gap-3">
              {[
                ["Receivables", "TZS 48.2M", "12 overdue"],
                ["Payables", "TZS 21.7M", "5 due this week"],
                ["Cash at bank", "TZS 134.9M", "CRDB · NMB · USD"],
              ].map(([l, v, s]) => (
                <div key={l} className="rounded-lg border p-3">
                  <div className="text-xs text-muted-foreground">{l}</div>
                  <div className="mt-1 text-[15px] font-bold text-navy">{v}</div>
                  <div className="text-[11px] text-muted-foreground">{s}</div>
                </div>
              ))}
            </div>
            <div className="rounded-lg border p-3">
              <div className="flex items-center justify-between text-xs"><span className="font-semibold text-navy">Income vs expense</span><span className="text-muted-foreground">Last 12 months</span></div>
              <div className="mt-3 flex h-28 items-end gap-1.5">
                {bars.map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <div className="flex w-full items-end gap-0.5" style={{ height: "96px" }}>
                      <div className="w-1/2 rounded-sm bg-primary" style={{ height: `${h}%` }} />
                      <div className="w-1/2 rounded-sm bg-primary/25" style={{ height: `${h * 0.62}%` }} />
                    </div>
                    <span className="text-[10px] text-muted-foreground">{months[i]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg border">
              {[
                ["INV-00482", "Mwanza Hardware Supplies", "TZS 6,840,000", "Paid"],
                ["INV-00483", "Arusha Safari Lodges", "TZS 3,215,500", "Overdue"],
                ["INV-00484", "Dodoma Medical Stores", "TZS 9,120,000", "Sent"],
              ].map(([n, c, a, st]) => (
                <div key={n} className="grid grid-cols-[70px_1fr_auto_60px] items-center gap-2 border-b px-3 py-2 last:border-0">
                  <span className="text-muted-foreground">{n}</span><span className="truncate">{c}</span><span className="font-semibold">{a}</span>
                  <span className={`text-right text-[11px] font-semibold ${st === "Paid" ? "text-success" : st === "Overdue" ? "text-destructive" : "text-primary"}`}>{st}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted-foreground">Illustration of a typical cloud accounting dashboard with sample TZS figures.</figcaption>
    </figure>
  );
}
