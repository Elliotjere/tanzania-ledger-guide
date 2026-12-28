import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/Legal";
import { COMPANY, seo } from "@/lib/site";

export const Route = createFileRoute("/privacy-policy")({ staticData: { sitemap: true },
  head: () => seo({
    path: "/privacy-policy/",
    title: "Privacy Policy | Accounting Software Tanzania",
    description: "How Accounting Software Tanzania, operated by Stellar Technologies Limited, collects, uses and protects the information you send through its enquiry form, phone, WhatsApp and email.",
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <LegalPage
      crumbs={[{ name: "Privacy policy" }]}
      eyebrow="LEGAL"
      title="Privacy policy"
      lead="This page explains what information this website collects, why we collect it, and what you can ask us to do with it."
      updated="28 December 2026"
      sections={[
        {
          heading: "Who is responsible for your information",
          body: <>
            <p>accountingsoftwaretanzania.com is operated by {COMPANY.legalName}, trading as {COMPANY.name}, an IT solutions company based in {COMPANY.city}, {COMPANY.country}. We are an independent Zoho implementation provider, not Zoho Corporation.</p>
            <p>For any question about your personal information, email <a href={`mailto:${COMPANY.email}`} className="font-semibold text-primary">{COMPANY.email}</a> or call {COMPANY.phoneDisplay}.</p>
          </>,
        },
        {
          heading: "What we collect",
          body: <>
            <p><strong className="text-navy">Information you give us.</strong> When you use the enquiry form we receive the details you type: your full name, company name, business email, phone number, industry, business size, the accounting system you use today, what you want to achieve, and any message you add.</p>
            <p><strong className="text-navy">Information you give us another way.</strong> If you call, send a WhatsApp message, or email us, we keep that conversation so we can pick up where we left off.</p>
            <p><strong className="text-navy">Technical information.</strong> If analytics is enabled on this site, we collect aggregate information about which pages are read, roughly where visitors come from, and what device they use. This is not used to identify individual people.</p>
            <p>We do not ask for, and you should not send, bank details, passwords, tax identification numbers, or customer records through this website.</p>
          </>,
        },
        {
          heading: "Why we collect it",
          body: <p>We use your information only to reply to your enquiry, to prepare for a demo or consultation, to send the quotation or advice you asked for, and to keep a record of our conversation with you. We do not use it to decide anything about you automatically, and we do not sell it.</p>,
        },
        {
          heading: "Where enquiry form submissions go",
          body: <p>Form submissions are sent to our own enquiry system. If that delivery is not configured at the moment you submit, the website opens your own email application with your details already written out, so you can send them to us directly. In that case your details travel through your own email provider, and nothing is stored by this website until you send the email.</p>,
        },
        {
          heading: "Who we share it with",
          body: <p>We share information only with the service providers that host this website and deliver enquiries to our team, and only to the extent they need to do that job. We do not sell, rent or trade your personal information. We may disclose it where we are required to by law.</p>,
        },
        {
          heading: "Cookies and similar technology",
          body: <p>This website is built to work without tracking cookies. If we later add analytics or a marketing tool, we will update this page to name it and explain what it stores, and we will only enable it where the law requires us to ask first.</p>,
        },
        {
          heading: "How long we keep it",
          body: <p>We keep enquiry records for as long as we are in conversation with you, and afterwards for a reasonable period so we can honour a quotation or support a project we have agreed. When a record is no longer needed, we delete it.</p>,
        },
        {
          heading: "Your choices",
          body: <p>You can ask us to confirm what we hold about you, correct anything wrong, or delete it. Email {COMPANY.email} with the subject line "Privacy request" and tell us which of the three you want. We will answer as soon as we reasonably can.</p>,
        },
        {
          heading: "Links to other websites",
          body: <p>Pages here link to vendor sites such as Zoho, Intuit and Tally, and to the Tanzania Revenue Authority. Those sites have their own privacy practices, which this policy does not cover.</p>,
        },
        {
          heading: "Changes to this policy",
          body: <p>When we change this page we revise the "Last updated" date at the top. Material changes will be noted here rather than quietly replaced.</p>,
        },
      ]}
    />
  );
}
