import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container, Faq, PageHeader } from "@/components/site/Blocks";
import { COMPANY, seo } from "@/lib/site";
import { GOAL_OPTIONS, INDUSTRIES_OPTIONS, SIZE_OPTIONS, leadSchema } from "@/lib/leads";
import { submitLead } from "@/lib/leads.functions";
import { track } from "@/lib/track";
import { Button } from "@/components/ui/button";

type FormState = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  size: string;
  currentSystem: string;
  goal: string;
  message: string;
  intent: string;
  page: string;
  consent: boolean;
  website: string;
  startedAt: number;
};

const inputClass = "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring";
const selectClass = "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring";
const areaClass = "w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring";

export const Route = createFileRoute("/contact")({ staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>) => {
    const out: { intent?: string } = {};
    if (typeof search["intent"] === "string") out.intent = search["intent"];
    return out;
  },
  head: () => seo({
    path: "/contact/",
    title: "Contact StellarTech | Accounting Software Tanzania",
    description: "Request a Zoho Books demo, a free consultation, or a quotation from StellarTech in Dar es Salaam. Call, WhatsApp, email, or send the enquiry form.",
  }),
  component: Contact,
});

function mailtoUrl(f: FormState) {
  const subject = `${f.goal || "Enquiry"} — ${f.company}`;
  const body = [
    `Name: ${f.fullName}`,
    `Company: ${f.company}`,
    `Email: ${f.email}`,
    `Phone: ${f.phone}`,
    `Industry: ${f.industry}`,
    `Business size: ${f.size}`,
    `Current system: ${f.currentSystem || "Not stated"}`,
    `Goal: ${f.goal}`,
    "",
    f.message || "No additional message.",
    "",
    "Sent from accountingsoftwaretanzania.com",
  ].join("\n");
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function Field({ label, htmlFor, error, children }: { label: string; htmlFor: string; error?: string | undefined; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-navy">{label}</label>
      <div className="mt-1.5">{children}</div>
      {error ? <p className="mt-1 text-sm text-destructive">{error}</p> : null}
    </div>
  );
}

function Contact() {
  const { intent } = Route.useSearch();
  const [form, setForm] = useState<FormState>(() => ({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    industry: "",
    size: "",
    currentSystem: "",
    goal: intent === "demo" ? "Get a Zoho Books demo" : "",
    message: "",
    intent: intent ?? "",
    page: "/contact",
    consent: false,
    website: "",
    startedAt: Date.now(),
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<"idle" | "saved" | "email">("idle");
  const [busy, setBusy] = useState(false);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const parsed = leadSchema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setBusy(true);
    track("lead_form_submit", { intent: form.intent || "consultation" });
    const response = await submitLead({ data: form });
    setBusy(false);
    if (response.ok) {
      setResult("saved");
      return;
    }
    window.location.href = mailtoUrl(form);
    setResult("email");
  }

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Contact" }]}
        eyebrow="DAR ES SALAAM · TANZANIA"
        title="Talk to a consultant"
        lead="Tell us how you work today. We will tell you honestly whether Zoho Books — or something else — fits your business, and what it would take to set up."
      />

      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-[1fr_360px]">
          <div>
            {result !== "idle" ? (
              <div className="rounded-lg border border-primary/25 bg-accent p-8">
                <h2 className="text-2xl font-bold text-navy">Thank you — here is what happens next</h2>
                {result === "saved" ? (
                  <p className="mt-3 text-muted-foreground">
                    Your enquiry has reached our team. We will reply within one business day. If it is urgent, call {COMPANY.phoneDisplay} or message us on WhatsApp.
                  </p>
                ) : (
                  <p className="mt-3 text-muted-foreground">
                    Your email application should now be open with your details written out. If nothing opened, send them yourself to{" "}
                    <a href={`mailto:${COMPANY.email}`} className="font-semibold text-primary">{COMPANY.email}</a>{" "}
                    or WhatsApp{" "}
                    <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary">{COMPANY.phoneDisplay}</a>.
                  </p>
                )}
                <Button asChild className="mt-6">
                  <Link to="/">Back to the home page</Link>
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" htmlFor="fullName" error={errors["fullName"]}>
                    <input id="fullName" className={inputClass} value={form.fullName} onChange={(e) => set("fullName", e.target.value)} autoComplete="name" />
                  </Field>
                  <Field label="Company name" htmlFor="company" error={errors["company"]}>
                    <input id="company" className={inputClass} value={form.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" />
                  </Field>
                  <Field label="Business email" htmlFor="email" error={errors["email"]}>
                    <input id="email" type="email" className={inputClass} value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" />
                  </Field>
                  <Field label="Phone / WhatsApp" htmlFor="phone" error={errors["phone"]}>
                    <input id="phone" type="tel" className={inputClass} value={form.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" />
                  </Field>
                  <Field label="Industry" htmlFor="industry" error={errors["industry"]}>
                    <select id="industry" className={selectClass} value={form.industry} onChange={(e) => set("industry", e.target.value)}>
                      <option value="">Choose your industry</option>
                      {INDUSTRIES_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </Field>
                  <Field label="Business size" htmlFor="size" error={errors["size"]}>
                    <select id="size" className={selectClass} value={form.size} onChange={(e) => set("size", e.target.value)}>
                      <option value="">Choose your business size</option>
                      {SIZE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </Field>
                  <Field label="What you use today" htmlFor="currentSystem">
                    <input id="currentSystem" className={inputClass} value={form.currentSystem} onChange={(e) => set("currentSystem", e.target.value)} placeholder="Excel, Tally, Sage, nothing yet…" />
                  </Field>
                  <Field label="What you want to achieve" htmlFor="goal" error={errors["goal"]}>
                    <select id="goal" className={selectClass} value={form.goal} onChange={(e) => set("goal", e.target.value)}>
                      <option value="">Choose a goal</option>
                      {GOAL_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </Field>
                </div>

                <Field label="Anything else we should know" htmlFor="message">
                  <textarea id="message" rows={5} className={areaClass} value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="How many people need access, what your month-end looks like, when you want to go live…" />
                </Field>

                <div aria-hidden="true" className="hidden">
                  <label htmlFor="website">Leave this field empty</label>
                  <input id="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set("website", e.target.value)} />
                </div>

                <div>
                  <label htmlFor="consent" className="flex items-start gap-3 text-sm text-muted-foreground">
                    <input id="consent" type="checkbox" className="mt-1 size-4 accent-primary" checked={form.consent} onChange={(e) => set("consent", e.target.checked)} />
                    <span>I agree that {COMPANY.name} may contact me about my enquiry. We do not sell or share your details.</span>
                  </label>
                  {errors["consent"] ? <p className="mt-1 text-sm text-destructive">{errors["consent"]}</p> : null}
                </div>

                <Button type="submit" disabled={busy} className="h-auto px-6 py-3">
                  {busy ? "Sending…" : "Send my enquiry"}
                </Button>
                <p className="text-sm text-muted-foreground">
                  Prefer to talk now? Call {COMPANY.phoneDisplay} or WhatsApp us — we answer during business hours in {COMPANY.city}.
                </p>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-lg border p-6">
              <h2 className="text-lg font-bold text-navy">Reach us directly</h2>
              <ul className="mt-4 space-y-3 text-[15px]">
                <li>
                  <a href={`tel:${COMPANY.phoneE164}`} onClick={() => track("phone_click", { location: "contact_page" })} className="inline-flex items-center gap-2 font-semibold text-primary">
                    <Phone className="size-4" aria-hidden /> {COMPANY.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { location: "contact_page" })} className="inline-flex items-center gap-2 font-semibold text-primary">
                    <MessageCircle className="size-4" aria-hidden /> WhatsApp us
                  </a>
                </li>
                <li>
                  <a href={`mailto:${COMPANY.email}`} onClick={() => track("email_click", { location: "contact_page" })} className="inline-flex items-center gap-2 font-semibold text-primary">
                    <Mail className="size-4" aria-hidden /> {COMPANY.email}
                  </a>
                </li>
                <li className="inline-flex items-start gap-2 text-muted-foreground">
                  <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden /> {COMPANY.city}, {COMPANY.country}
                </li>
              </ul>
            </div>

            <div className="rounded-lg border bg-muted p-6">
              <h2 className="text-lg font-bold text-navy">What happens next</h2>
              <ol className="mt-4 space-y-3 text-[15px] text-muted-foreground">
                <li><span className="font-semibold text-navy">1.</span> We read your enquiry and check whether we can genuinely help.</li>
                <li><span className="font-semibold text-navy">2.</span> We call or email to agree a short conversation about how you work today.</li>
                <li><span className="font-semibold text-navy">3.</span> We show you the system running on your own figures, or tell you plainly if it is the wrong fit.</li>
                <li><span className="font-semibold text-navy">4.</span> If you want to proceed, we agree a written scope before any work starts.</li>
              </ol>
            </div>

            <div className="rounded-lg border p-6">
              <h2 className="text-lg font-bold text-navy">Who you are talking to</h2>
              <p className="mt-3 text-[15px] text-muted-foreground">
                {COMPANY.legalName} ({COMPANY.name}) is an independent IT solutions company in {COMPANY.city}. We implement, configure and support Zoho Books, and we are not Zoho Corporation.
              </p>
              <a href={COMPANY.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-primary">Visit stellartech.co.tz ↗</a>
            </div>
          </aside>
        </Container>
      </section>

      <Faq
        heading="Before you send an enquiry"
        items={[
          { q: "Do I need to know what I want before I contact you?", a: "No. Most people start with a symptom — month-end takes too long, stock never matches the shelf, or the TRA return is a scramble. Tell us the symptom and we will work out the requirement with you." },
          { q: "Will you push Zoho Books on me?", a: "No. We implement Zoho Books, so we have an interest in it, and we say so. If your needs do not fit it — for example you need a heavily customised manufacturing system — we will tell you that too." },
          { q: "How much does a consultation cost?", a: "The first conversation is free and carries no obligation. Implementation, migration and training are quoted separately once we understand your requirements." },
          { q: "Can you work with our accountant?", a: "Yes. We routinely set up access for external accountants and auditors, and we can align the chart of accounts and report formats with what they need at year end." },
        ]}
      />
    </>
  );
}
