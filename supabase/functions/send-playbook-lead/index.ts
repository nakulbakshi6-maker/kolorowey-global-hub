import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { z } from "https://esm.sh/zod@3.23.8";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const CAMPAIGN = "Black Friday Video Ad Revenue Playbook";
const opt = (max: number) => z.string().trim().max(max).optional().nullable();

const schema = z.object({
  firstName: z.string().trim().min(1).max(50),
  lastName: z.string().trim().min(1).max(50),
  email: z.string().trim().email().max(255),
  company: z.string().trim().min(1).max(100),
  jobTitle: opt(100),
  companyType: z.enum(["publisher", "advertiser", "agency", "other"]),
  monthlyTraffic: opt(100),
  message: z.string().trim().min(10).max(2000),
  utm: z.object({
    utm_source: opt(200), utm_medium: opt(200), utm_campaign: opt(200), utm_term: opt(200), utm_content: opt(200),
  }).partial().optional(),
  pageUrl: opt(1000),
});

const labels: Record<string, string> = { publisher: "Publisher", advertiser: "Advertiser", agency: "Agency", other: "Other" };
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...corsHeaders } });

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return json({ success: false, error: "Invalid input" }, 400);
    const d = parsed.data;
    const utm = d.utm ?? {};

    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: lead, error } = await supabase.from("playbook_leads").insert({
      campaign: CAMPAIGN,
      first_name: d.firstName, last_name: d.lastName, email: d.email, company: d.company,
      job_title: d.jobTitle || null, company_type: d.companyType,
      monthly_traffic: d.companyType === "publisher" ? d.monthlyTraffic || null : null,
      message: d.message,
      utm_source: utm.utm_source || null, utm_medium: utm.utm_medium || null, utm_campaign: utm.utm_campaign || null,
      utm_term: utm.utm_term || null, utm_content: utm.utm_content || null,
      page_url: d.pageUrl || null,
    }).select("id").single();
    if (error || !lead) {
      console.error("Lead insert failed:", error);
      return json({ success: false, error: "Could not record lead" }, 500);
    }

    // Owner notification (same recipients as the contact form). Lead is already stored if this fails.
    let notified = false;
    const key = Deno.env.get("RESEND_API_KEY");
    if (key) {
      const row = (k: string, v: unknown) => v ? `<tr><td style="padding:6px 0;color:#666;width:150px"><strong>${k}:</strong></td><td style="padding:6px 0;color:#333">${esc(v)}</td></tr>` : "";
      const html = `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px">
        <div style="background:linear-gradient(135deg,#1e3a5f 0%,#0a1628 100%);padding:30px;border-radius:12px 12px 0 0">
          <h1 style="color:#00d4aa;margin:0;font-size:22px">New Playbook Lead</h1>
          <p style="color:rgba(255,255,255,0.7);margin:10px 0 0">${CAMPAIGN}</p></div>
        <div style="background:#f8f9fa;padding:30px;border:1px solid #e9ecef;border-top:none"><table style="width:100%;border-collapse:collapse">
          ${row("Lead tag", CAMPAIGN)}${row("Name", `${d.firstName} ${d.lastName}`)}${row("Email", d.email)}${row("Company", d.company)}
          ${row("Job Title", d.jobTitle)}${row("Company Type", labels[d.companyType])}${row("Monthly Traffic", d.companyType === "publisher" ? d.monthlyTraffic : "")}
          ${row("UTM Source", utm.utm_source)}${row("UTM Medium", utm.utm_medium)}${row("UTM Campaign", utm.utm_campaign)}${row("UTM Term", utm.utm_term)}${row("UTM Content", utm.utm_content)}
          ${row("Page", d.pageUrl)}</table>
          <h2 style="color:#1e3a5f;font-size:16px;margin-top:20px">Message</h2>
          <div style="background:#fff;padding:15px;border-radius:8px;border:1px solid #e9ecef;white-space:pre-wrap">${esc(d.message)}</div></div></div>`;
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `playbook-lead-${lead.id}` },
        body: JSON.stringify({
          from: "Kolorowey Contact <noreply@kolorowey.com>",
          to: ["amit@kolorowey.com", "kshitiz@kolorowey.com", "nakul@kolorowey.com", "reach@kolorowey.com"],
          reply_to: d.email,
          subject: `[${CAMPAIGN}] New lead: ${d.firstName} ${d.lastName} - ${d.company}`,
          html,
        }),
      });
      notified = res.ok;
      if (!res.ok) console.error("Resend error:", await res.text());
      else await supabase.from("playbook_leads").update({ notification_sent: true }).eq("id", lead.id);
    }
    return json({ success: true, leadId: lead.id, notified });
  } catch (e) {
    console.error("send-playbook-lead error:", e);
    return json({ success: false, error: "Unexpected error" }, 500);
  }
});
