import { createServerFn } from "@tanstack/react-start";
import { leadSchema } from "./leads";

// Lead delivery is configured with LEAD_WEBHOOK_URL (Zoho Flow / Zoho CRM webhook / any HTTPS endpoint).
export const getLeadFormStatus = createServerFn({ method: "GET" }).handler(async () => {
  return { configured: Boolean(process.env["LEAD_WEBHOOK_URL"]) };
});

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((d) => leadSchema.parse(d))
  .handler(async ({ data }) => {
    const url = process.env["LEAD_WEBHOOK_URL"];
    if (!url) return { ok: false as const, reason: "not_configured" as const };
    // Bots fill forms in under ~3 seconds.
    if (Date.now() - data.startedAt < 3000) return { ok: true as const };
    const { website: _hp, startedAt: _s, ...lead } = data;
    try {
      const headers: Record<string, string> = { "content-type": "application/json" };
      const token = process.env["LEAD_WEBHOOK_TOKEN"];
      if (token) headers["authorization"] = `Bearer ${token}`;
      const res = await fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify({ ...lead, source: "accountingsoftwaretanzania.com", submittedAt: new Date().toISOString() }),
      });
      if (!res.ok) {
        console.error("Lead webhook failed", res.status);
        return { ok: false as const, reason: "delivery_failed" as const };
      }
      return { ok: true as const };
    } catch (e) {
      console.error("Lead webhook error", e);
      return { ok: false as const, reason: "delivery_failed" as const };
    }
  });
