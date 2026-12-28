import type { ReactNode } from "react";
import { Link, type LinkProps } from "@tanstack/react-router";
import { Container, PageHeader } from "./Blocks";
import { COMPANY } from "@/lib/site";

export type LegalSection = { heading: string; body: ReactNode };

export function LegalPage({
  crumbs,
  eyebrow,
  title,
  lead,
  updated,
  sections,
}: {
  crumbs: { name: string; to?: LinkProps["to"] }[];
  eyebrow: string;
  title: string;
  lead: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHeader crumbs={crumbs} eyebrow={eyebrow} title={title} lead={lead} />
      <article className="py-16">
        <Container className="grid gap-12 lg:grid-cols-[220px_1fr]">
          <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">On this page</h2>
            <ol className="mt-4 space-y-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#s-${i + 1}`} className="text-muted-foreground hover:text-primary">{i + 1}. {s.heading}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-3xl">
            <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
            <div className="mt-8 space-y-10">
              {sections.map((s, i) => (
                <section key={s.heading} id={`s-${i + 1}`}>
                  <h2 className="text-xl font-bold text-navy">{s.heading}</h2>
                  <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted-foreground">{s.body}</div>
                </section>
              ))}
            </div>
            <div className="mt-12 rounded-lg border bg-muted p-6">
              <h2 className="text-lg font-bold text-navy">Questions about this page?</h2>
              <p className="mt-2 text-[15px] text-muted-foreground">
                Email <a href={`mailto:${COMPANY.email}`} className="font-semibold text-primary">{COMPANY.email}</a>, call {COMPANY.phoneDisplay}, or{" "}
                <Link to="/contact/" className="font-semibold text-primary">use the contact form</Link>.
              </p>
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}
