import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, Phone, Mail } from "lucide-react";
import { COMPANY } from "@/lib/site";
import { industries } from "@/content/industries";
import { track } from "@/lib/track";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/zoho-books/", label: "Zoho Books" },
  { to: "/accounting-software-comparison/", label: "Compare" },
  { to: "/pricing/", label: "Pricing" },
  { to: "/blog/", label: "Guides" },
  { to: "/about/", label: "About" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
      <div className="hidden border-b bg-muted text-sm text-muted-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5">
          <p className="max-w-[55%] text-xs xl:text-sm">Zoho Books implementation & support in Tanzania · By {COMPANY.name}</p>
          <div className="flex items-center gap-5">
            <a href={`tel:${COMPANY.phoneE164}`} onClick={() => track("phone_click", { location: "topbar" })} className="inline-flex items-center gap-1.5 hover:text-primary">
              <Phone className="size-3.5" aria-hidden /> {COMPANY.phoneDisplay}
            </a>
            <a href={`mailto:${COMPANY.email}`} onClick={() => track("email_click", { location: "topbar" })} className="inline-flex items-center gap-1.5 hover:text-primary">
              <Mail className="size-3.5" aria-hidden /> {COMPANY.email}
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3">
        <Link to="/" aria-label="Accounting Software Tanzania home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <Link to="/zoho-books/" className="rounded-md px-3 py-2 text-[15px] font-medium hover:text-primary" activeProps={{ className: "text-primary" }}>Zoho Books</Link>
          <div className="group relative">
            <Link to="/industries/" className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-[15px] font-medium hover:text-primary" activeProps={{ className: "text-primary" }}>
              Industries <ChevronDown className="size-4" aria-hidden />
            </Link>
            <div className="invisible absolute left-0 top-full w-[520px] translate-y-1 rounded-lg border bg-popover p-3 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <ul className="grid grid-cols-2 gap-1">
                {industries.map((i) => (
                  <li key={i.slug}>
                    <Link to="/industries/$slug/" params={{ slug: i.slug }} className="block rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground">
                      <span className="font-medium">{i.name}</span>
                      <span className="block text-xs text-muted-foreground">{i.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {nav.slice(1).map((n) => (
            <Link key={n.to} to={n.to} className="rounded-md px-3 py-2 text-[15px] font-medium hover:text-primary" activeProps={{ className: "text-primary" }}>{n.label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="link"><Link to="/contact/" search={{ intent: "demo" }} onClick={() => track("demo_request", { location: "header" })}>Request a demo</Link></Button>
          <Button asChild><Link to="/contact/">Free consultation</Link></Button>
        </div>
        <details className="relative lg:hidden" onClick={(event) => { if ((event.target as HTMLElement).closest("a")) event.currentTarget.open = false; }}>
          <summary aria-label="Open menu" className="rounded-md border p-2"><Menu className="size-5" aria-hidden /></summary>
          <div className="absolute right-0 top-12 w-72 rounded-lg border bg-popover p-3 shadow-lg">
            <ul className="space-y-1">
              {nav.map((n) => (
                <li key={n.to}><Link to={n.to} className="block rounded-md px-3 py-2 font-medium hover:bg-accent">{n.label}</Link></li>
              ))}
              <li><Link to="/industries/" className="block rounded-md px-3 py-2 font-medium hover:bg-accent">Industries</Link></li>
              <li><Link to="/contact/" className="mt-2 block rounded-md bg-primary px-3 py-2 text-center font-semibold text-primary-foreground">Request a Free Consultation</Link></li>
            </ul>
          </div>
        </details>
      </div>
    </header>
  );
}
