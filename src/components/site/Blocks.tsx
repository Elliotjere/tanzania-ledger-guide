import { Link, type LinkProps } from "@tanstack/react-router";
import { ChevronRight, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { COMPANY } from "@/lib/site";
import { track } from "@/lib/track";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">{children}</p>;
}

export function Breadcrumbs({ items }: { items: { name: string; to?: LinkProps["to"] }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1">
        <li><Link to="/" className="hover:text-primary">Home</Link></li>
        {items.map((c) => (
          <li key={c.name} className="flex items-center gap-1">
            <ChevronRight className="size-3.5" aria-hidden />
            {c.to ? <Link to={c.to} className="hover:text-primary">{c.name}</Link> : <span aria-current="page" className="text-foreground">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Faq({ items, heading = "Frequently asked questions" }: { items: { q: string; a: string }[]; heading?: string }) {
  return (
    <section className="py-16" aria-labelledby="faq-heading">
      <Container className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 id="faq-heading" className="text-3xl font-bold text-navy">{heading}</h2>
          <p className="mt-3 text-muted-foreground">Can't find your question? <Link to="/contact" className="text-primary underline underline-offset-2">Ask a consultant</Link> — we reply within one working day.</p>
        </div>
        <div className="divide-y border-y">
          {items.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex items-start justify-between gap-4 font-semibold text-navy">
                <h3 className="text-[17px]">{f.q}</h3>
                <Plus className="mt-1 size-4 shrink-0 transition group-open:rotate-45" aria-hidden />
              </summary>
              <p className="mt-3 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CtaBand({ title = "Not sure which accounting software fits your business?", text = "Tell us how you work today. A StellarTech consultant will walk you through the options — Zoho Books or otherwise — and give you an honest recommendation. No obligation.", primary = "Request a Free Consultation", intent }: { title?: string; text?: string; primary?: string; intent?: string }) {
  return (
    <section className="bg-navy py-16">
      <Container className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-navy-foreground">{title}</h2>
          <p className="mt-3 text-navy-muted">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" search={intent ? { intent } : {}} className="rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90">{primary}</Link>
          <a href={COMPANY.whatsapp} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { location: "cta_band" })} className="rounded-md border border-navy-muted/40 px-5 py-3 font-semibold text-navy-foreground hover:bg-navy-foreground/10">WhatsApp {COMPANY.phoneDisplay}</a>
        </div>
      </Container>
    </section>
  );
}

export function InlineCta({ text, label = "Talk to a consultant", intent }: { text: string; label?: string; intent?: string }) {
  return (
    <div className="my-8 flex flex-col gap-4 rounded-lg border border-primary/20 bg-accent p-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-medium text-navy">{text}</p>
      <Link to="/contact" search={intent ? { intent } : {}} className="shrink-0 rounded-md bg-primary px-4 py-2.5 text-center font-semibold text-primary-foreground hover:bg-primary/90">{label}</Link>
    </div>
  );
}

export function PageHeader({ crumbs, eyebrow, title, lead, children }: { crumbs: { name: string; to?: LinkProps["to"] }[]; eyebrow?: string; title: string; lead: string; children?: ReactNode }) {
  return (
    <section className="border-b bg-muted">
      <Container className="py-12 md:py-16">
        <Breadcrumbs items={crumbs} />
        <div className="mt-6 max-w-3xl">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-2 text-4xl font-bold text-navy md:text-[44px]">{title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{lead}</p>
          {children}
        </div>
      </Container>
    </section>
  );
}
