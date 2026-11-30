import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";
import { referralServices } from "../_shared/referralServices.ts";

const schema = z.object({
  referrer_name: z.string().trim().min(1).max(100),
  referrer_email: z.string().trim().email().max(255),
  referrer_phone: z.string().trim().max(30).regex(/^[+\d\s().-]+$/).refine(value => {
    const digits = value.replace(/\D/g, "").length;
    return digits >= 10 && digits <= 15;
  }),
  project_service: z.enum(referralServices),
  project_details: z.string().trim().min(1).max(5000),
  website: z.string().max(0).optional(),
}).strict();

const respond = (body: unknown, status: number) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});

// Public lead-capture endpoint; visitors cannot read or modify stored submissions.
Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return respond({ error: "Method not allowed." }, 405);
  try {
    const raw = await req.text();
    if (new TextEncoder().encode(raw).length > 24000) return respond({ error: "Submission is too large." }, 413);
    const result = schema.safeParse(JSON.parse(raw));
    if (!result.success) return respond({ error: "Please check the referral fields." }, 400);
    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) return respond({ error: "Submissions are temporarily unavailable." }, 503);
    const client = createClient(url, key, { auth: { persistSession: false } });
    const { website: _website, ...submission } = result.data;
    const { data, error } = await client.from("customer_referral_submissions").insert(submission).select("id").single();
    if (error || !data) return respond({ error: "Could not save your referral. Please try again." }, 500);
    return respond({ ok: true, id: data.id }, 201);
  } catch {
    return respond({ error: "Invalid submission. Please try again." }, 400);
  }
});