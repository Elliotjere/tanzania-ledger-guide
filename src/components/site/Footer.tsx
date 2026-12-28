import { Link } from "@tanstack/react-router";
import { COMPANY } from "@/lib/site";
import { industries } from "@/content/industries";
import { track } from "@/lib/track";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-navy text-navy-muted">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo inverted />
          <p className="mt-4 max-w-sm text-[15px]">
            An independent guide to choosing and implementing accounting software in Tanzania, operated by {COMPANY.legalName} ({COMPANY.name}), a Zoho solutions provider in {COMPANY.city}.
          </p>
          <p className="mt-4 max-w-sm text-xs">
            Zoho and Zoho Books are trademarks of Zoho Corporation. This is not an official Zoho website. QuickBooks and Tally Prime are trademarks of their respective owners.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-navy-foreground">Software</h2>
          <ul className="mt-4 space-y-2 text-[15px]">
            <li><Link to="/zoho-books/" className="hover:text-navy-foreground">Zoho Books Tanzania</Link></li>
            <li><Link to="/accounting-software-comparison/" className="hover:text-navy-foreground">Software comparison</Link></li>
            <li><Link to="/pricing/" className="hover:text-navy-foreground">Pricing & costs</Link></li>
            <li><Link to="/blog/" className="hover:text-navy-foreground">Guides & articles</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-navy-foreground">Industries</h2>
          <ul className="mt-4 space-y-2 text-[15px]">
            {industries.slice(0, 7).map((i) => (
              <li key={i.slug}><Link to="/industries/$slug/" params={{ slug: i.slug }} className="hover:text-navy-foreground">{i.name}</Link></li>
            ))}
            <li><Link to="/industries/" className="hover:text-navy-foreground">All industries →</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-navy-foreground">Contact</h2>
          <ul className="mt-4 space-y-2 text-[15px]">
            <li><a href={`tel:${COMPANY.phoneE164}`} onClick={() => track("phone_click", { location: "footer" })} className="hover:text-navy-foreground">{COMPANY.phoneDisplay}</a></li>
            <li><a href={COMPANY.whatsapp} onClick={() => track("whatsapp_click", { location: "footer" })} rel="noopener" target="_blank" className="hover:text-navy-foreground">WhatsApp us</a></li>
            <li><a href={`mailto:${COMPANY.email}`} className="hover:text-navy-foreground">{COMPANY.email}</a></li>
            <li>{COMPANY.city}, {COMPANY.country}</li>
            <li><Link to="/contact/" className="hover:text-navy-foreground">Contact form</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-muted/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5 text-sm md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-5">
            <li><Link to="/privacy-policy/" className="hover:text-navy-foreground">Privacy policy</Link></li>
            <li><Link to="/terms/" className="hover:text-navy-foreground">Terms of use</Link></li>
            <li><Link to="/editorial-standards/" className="hover:text-navy-foreground">Editorial standards</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
