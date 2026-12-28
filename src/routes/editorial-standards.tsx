import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/Legal";
import { COMPANY, seo } from "@/lib/site";

export const Route = createFileRoute("/editorial-standards")({ staticData: { sitemap: true },
  head: () => seo({
    path: "/editorial-standards/",
    title: "Editorial Standards | Accounting Software Tanzania",
    description: "How the guides, comparisons and industry pages on Accounting Software Tanzania are researched, written, disclosed and corrected.",
  }),
  component: EditorialStandards,
});

function EditorialStandards() {
  return (
    <LegalPage
      crumbs={[{ name: "Editorial standards" }]}
      eyebrow="HOW WE WORK"
      title="Editorial standards"
      lead="This site is read by people choosing a system their business will live with for years. Here is how the content is produced and what we refuse to publish."
      updated="28 December 2026"
      sections={[
        {
          heading: "Who writes it",
          body: <p>The guides, comparison pages and industry pages are written by {COMPANY.name} consultants who configure these systems for Tanzanian businesses — setting up charts of accounts, importing opening balances, wiring approvals, and training finance teams. That is the vantage point the content is written from.</p>,
        },
        {
          heading: "How we research",
          body: <>
            <p>Before a page is published we work from:</p>
            <ul className="ml-5 list-disc space-y-1">
              <li>the vendor's own documentation, help centre and pricing pages;</li>
              <li>hands-on configuration work in the product itself;</li>
              <li>published requirements from the Tanzania Revenue Authority where tax handling is discussed;</li>
              <li>questions real prospects have asked us during implementations.</li>
            </ul>
            <p>Where we cannot verify something, the page says so instead of guessing.</p>
          </>,
        },
        {
          heading: "What we will not publish",
          body: <>
            <p>These are hard rules, not aspirations:</p>
            <ul className="ml-5 list-disc space-y-1">
              <li>no invented testimonials, customer names, or case studies;</li>
              <li>no made-up statistics such as "used by 500 businesses";</li>
              <li>no certifications, partner tiers or awards we cannot point to;</li>
              <li>no prices quoted here when the vendor publishes them — we link to the vendor's page instead;</li>
              <li>no claims that a system makes a business tax-compliant on its own.</li>
            </ul>
          </>,
        },
        {
          heading: "Independence and disclosure",
          body: <p>{COMPANY.name} earns its income from Zoho Books implementation, training and support. That is disclosed on the pages where it could colour a recommendation, and in the site footer. It does not make this an official Zoho website, and it does not stop us from telling a reader that Zoho Books is the wrong tool for their situation.</p>,
        },
        {
          heading: "How comparisons are built",
          body: <p>Comparison pages list what each product does according to its own vendor, link to those vendors' pages so you can check for yourself, and describe the practical differences that matter in Tanzania: offline working, multi-currency, inventory, user permissions, and how a local accountant gets access. We do not score products with a star rating we invented.</p>,
        },
        {
          heading: "Corrections",
          body: <p>If you find something wrong or out of date, email {COMPANY.email} with the page address and what needs fixing. We check it against the vendor's current documentation, correct the page, and update the "Last updated" date.</p>,
        },
        {
          heading: "Advertising and sponsorship",
          body: <p>This site does not sell advertising space and does not accept payment in exchange for a position in a comparison. If that ever changes, this page will say so before it happens.</p>,
        },
      ]}
    />
  );
}
