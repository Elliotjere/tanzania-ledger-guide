import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/Legal";
import { COMPANY, seo } from "@/lib/site";

export const Route = createFileRoute("/terms")({ staticData: { sitemap: true },
  head: () => seo({
    path: "/terms/",
    title: "Terms of Use | Accounting Software Tanzania",
    description: "The terms that apply when you use accountingsoftwaretanzania.com, an independent guide to accounting software in Tanzania operated by Stellar Technologies Limited.",
  }),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage
      crumbs={[{ name: "Terms of use" }]}
      eyebrow="LEGAL"
      title="Terms of use"
      lead="These terms set out what you can expect from this website, and what we expect from you, when you read it or send us an enquiry."
      updated="28 December 2026"
      sections={[
        {
          heading: "About this website",
          body: <p>accountingsoftwaretanzania.com is an independent information and enquiry site run by {COMPANY.legalName} ({COMPANY.name}) of {COMPANY.city}, {COMPANY.country}. It exists to help Tanzanian businesses understand their accounting software options and to arrange a consultation with our team.</p>,
        },
        {
          heading: "Not professional advice",
          body: <p>Everything here is general information. It is not accounting, tax, audit, legal or investment advice, and it is not tailored to your business. Tax and reporting obligations in Tanzania change, and the correct treatment depends on your company's structure, sector and licences. Before you act, confirm the position with a qualified adviser or with the Tanzania Revenue Authority.</p>,
        },
        {
          heading: "Accuracy and the way vendors work",
          body: <p>We write from vendor documentation and from the work we do configuring these systems, and we correct what we get wrong. Even so, software vendors change features, modules and prices without notice. Where a page points to a vendor's own pricing or feature page, that page is the authority, not ours.</p>,
        },
        {
          heading: "Our business interest, stated plainly",
          body: <p>{COMPANY.name} sells Zoho Books implementation, training and support services, so we have a commercial interest in Zoho Books. We disclose this on the pages where it matters, and we still say plainly where Zoho Books is the wrong fit. Nothing on this site is a paid endorsement from any vendor.</p>,
        },
        {
          heading: "Trademarks",
          body: <p>Zoho and Zoho Books are trademarks of Zoho Corporation. QuickBooks is a trademark of Intuit. Tally and Tally Prime are trademarks of their respective owners. This website is not an official Zoho, Intuit or Tally site, and it is not authorised or endorsed by them. We use these names only to describe and compare the products.</p>,
        },
        {
          heading: "Using this website",
          body: <>
            <p>You may read, print and share this content for your own business use. Please do not:</p>
            <ul className="ml-5 list-disc space-y-1">
              <li>copy the site's text or design and republish it as your own;</li>
              <li>submit false or someone else's details through the enquiry form;</li>
              <li>use automated scripts to harvest content or flood the form;</li>
              <li>represent this site, or our team, as an official vendor channel.</li>
            </ul>
          </>,
        },
        {
          heading: "Enquiries are not a contract",
          body: <p>Sending the enquiry form, calling, or messaging us on WhatsApp starts a conversation. It does not create a contract, reserve a price, or commit either side to anything. Work begins only when we have agreed a written scope and you have accepted it.</p>,
        },
        {
          heading: "Limits of liability",
          body: <p>This website is provided as it is, without a warranty that it is complete, current, or error free. To the extent the law allows, we are not liable for losses arising from decisions made on the strength of information on this site. Nothing here excludes liability we cannot lawfully exclude.</p>,
        },
        {
          heading: "Third-party links",
          body: <p>We link out to vendors, to the Tanzania Revenue Authority, and to other resources. We do not control those sites and are not responsible for their content or their handling of your data.</p>,
        },
        {
          heading: "Changes and governing law",
          body: <p>We may update these terms; the "Last updated" date above shows the current version. These terms are governed by the laws of the United Republic of Tanzania.</p>,
        },
      ]}
    />
  );
}
