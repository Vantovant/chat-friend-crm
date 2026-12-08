// 1-on-1 Maytapi WhatsApp send (NOT group). Used by Missed Inquiry Recovery + Phase 3 follow-ups.
//
// 🔒 UNIFIED TRUST ENTRY PROTOCOL — choke-point enforcement (2026-05-02)
// Every Maytapi outbound MUST give the recipient a clear way to verify who is messaging
// them and where to buy. If the conversation has NEVER had an outbound containing the
// approved distributor-proof URL, we PREPEND the trust header before sending:
//   <proof_url>
//   🌿 *APLGO Official Wellness Info*
//   Hi, I'm *Vanto from Get Well Africa* — an accredited APLGO distributor.
//   Shop: https://getwellafrica.com/shop
//   Learning guide: <toc_url>
//
// This catches recovery-tick, phase3-tick, and any future caller — no matter what
// "stalker" body the AI/template produced. Once trust has been established once on a
// conversation, follow-ups go out as-is. Twilio path enforces the same protocol in
// whatsapp-auto-reply (EMERGENCY FIRST-TOUCH TRUST PATCH).
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";
import { tagSiteLinks } from "../_shared/utm.ts";
import { strictSafetyPrecheck, reserveSend, finalizeSend, classifyMaytapi, refusalHttpStatus, refusalBody, sha256Hex, nextSastMidnightIso } from "../_shared/maytapi-cap.ts";
import { releaseMessageSlot } from "../_shared/rate-limit.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const DEFAULT_PROOF_URL = "https://vanto-zazi-bloom.lovable.app";
const SHOP_URL = "https://getwellafrica.com/shop";
const ONE_DAY_SALE_CUTOFF_SAST = Date.UTC(2026, 4, 26, 22, 0, 0); // 2026-05-27 00:00 Africa/Johannesburg
const ONE_DAY_SALE_MARKERS = [
  "APLGO WITH LOVE SALE",
  "4dFiGQp",
  "4dFiGpQ",
  "30-40% OFF",
  "90 MINUTES LEFT",
  "winter shield",
];

function isExpiredOneDaySaleMessage(message: string): boolean {
  const text = message.toLowerCase();
  const isSaleMessage = ONE_DAY_SALE_MARKERS.some((marker) => text.includes(marker.toLowerCase()));
  return isSaleMessage && Date.now() >= ONE_DAY_SALE_CUTOFF_SAST;
}

function normalizePhoneToE164(raw: string): string {
  const digits = String(raw || "").replace(/\D/g, "");
  return digits ? `+${digits}` : "";
}

function isWelcomeBundleText(message: string): boolean {
  const text = String(message || "");
  return text.includes("Vanto from GetWellAfrica")
    && text.includes("What would you like support with most")
    && text.includes("2-minute intro")
    && text.includes("9-step guide");
}

async function assertMaytapiReady(productId: string, phoneId: string, token: string): Promise<{ ok: boolean; reason?: string }> {
  try {
    const res = await fetch(`https://api.maytapi.com/api/${productId}/${phoneId}/status`, {
      headers: { "x-maytapi-key": token },
    });
    const data = await res.json().catch(() => ({}));
    const statusData = data?.status || data?.data || data;
    const stateStr = statusData?.state?.state || statusData?.state || "";
    const ok = res.ok && (statusData?.loggedIn === true || stateStr === "CONNECTED");
    return ok ? { ok: true } : { ok: false, reason: data?.message || stateStr || `status_http_${res.status}` };
  } catch (e) {
    return { ok: false, reason: e instanceof Error ? e.message : "status_check_failed" };
  }
}

// Lean wrapper: identity intro on top, message in middle, Shop + Local support at bottom.
// NOTE (2026-06-20): Proof-URL preview card has been SUSPENDED — the link preview was
// not rendering reliably. Identity is now carried by an explicit intro line so the
// recipient still knows who is messaging them (and that a Twilio number may call).
// 2026-09-27 (owner-approved): leads who first messaged the international (Twilio)
// WhatsApp line are told plainly that this is Vanto following up from his own number,
// so the second number doesn't look like spam. Everyone else gets a neutral intro.
function buildTrustWrap(
  message: string,
  _proofUrl: string,
  _tocUrl: string,
  localNumber: string,
  intlNumber: string | null = null,
): string {
  const intro = intlNumber
    ? `Hi, this is *Vanto from Get Well Africa*, an accredited APLGO distributor 👋\n` +
      `You messaged our international WhatsApp line (*${intlNumber}*) about our products, and I'm following up personally from my own WhatsApp: *${localNumber}*. Please save this number so we can stay in touch 🙏\n\n`
    : `Hi, this is *Vanto from Get Well Africa*, an accredited APLGO distributor 👋\n` +
      `This is my personal WhatsApp. Please save it so we can stay in touch 🙏\n\n`;
  const footerParts: string[] = [`Shop: ${SHOP_URL}`];
  if (localNumber) footerParts.push(`Local support: ${localNumber}`);
  const footer = `\n\n${footerParts.join("\n")}`;
  return `${intro}${message}${footer}`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    // 🔒 Invited-user gate: the workspace Maytapi number is the super-admin's personal
    // WhatsApp. Invited (agent) users must NOT be able to send through it.
    // System callers (cron / other edge functions using the service role) are unaffected.
    const { requireAdminOrSystem } = await import("../_shared/require-admin-or-system.ts");
    const guard = await requireAdminOrSystem(req);
    if (!guard.ok) {
      return new Response(JSON.stringify({
        success: false,
        error: "Shared Maytapi sending is disabled for invited users. Please connect your own Maytapi account (coming soon in Settings → Team).",
        reason: guard.reason,
      }), { status: guard.status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const { to_number, message, skip_trust_header, attach_image_url, contact_id: bodyContactId, skip_rate_limit, source, preview_url } = await req.json();
    if (!to_number || !message) {
      return new Response(JSON.stringify({ error: "to_number and message required" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // ── Strict safety precheck: emergency pause + suite freeze + readable daily cap. FAILS CLOSED. ──
    // (Authoritative, atomic enforcement happens again inside reserve_maytapi_send, right before the provider call.)
    const SUPABASE_URL_PRE = Deno.env.get("SUPABASE_URL");
    const SERVICE_ROLE_PRE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!SUPABASE_URL_PRE || !SERVICE_ROLE_PRE) {
      return new Response(JSON.stringify(refusalBody("safety_settings_unreadable", { paused: true })), {
        status: 423, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const svcCap = createClient(SUPABASE_URL_PRE, SERVICE_ROLE_PRE);
    const pre = await strictSafetyPrecheck(svcCap);
    if (!pre.ok) {
      console.log("[maytapi-send-direct] refusing send:", pre.reason);
      return new Response(JSON.stringify(refusalBody(pre.reason, {
        paused: true, allowed: false, blocked_until: pre.blocked_until ?? null,
        member_app_keys: ["getwell_hub"],
      })), { status: pre.status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    // ── Recipient opt-out gate (central, every caller). STOP / unsubscribe / do-not-contact always win. ──
    // Only the STOP confirmation itself is exempt. FAILS CLOSED on read errors.
    if (source !== "stop_handler") {
      const optRefuse = (reason: string, status: number) => new Response(JSON.stringify(refusalBody(reason, { allowed: false })),
        { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      const phoneNorm = "+" + String(to_number).replace(/[^\d]/g, "");
      const [{ data: optRow, error: optErr }, { data: dncRows, error: dncErr }] = await Promise.all([
        svcCap.from("auto_reply_optouts").select("phone_normalized").eq("phone_normalized", phoneNorm).limit(1),
        bodyContactId
          ? svcCap.from("contacts").select("id").eq("id", bodyContactId).eq("do_not_contact", true).limit(1)
          : svcCap.from("contacts").select("id").eq("phone_normalized", phoneNorm).eq("is_deleted", false).eq("do_not_contact", true).limit(1),
      ]);
      if (optErr || dncErr) {
        console.error("[maytapi-send-direct] opt-out check failed, refusing (fail closed):", optErr?.message ?? dncErr?.message);
        return optRefuse("optout_check_unavailable", 423);
      }
      if ((optRow?.length ?? 0) > 0) return optRefuse("opted_out", 423);
      if ((dncRows?.length ?? 0) > 0) return optRefuse("do_not_contact", 423);
    }

    // ── Atomic per-contact rate-limit reserve (30/5min + 100/24h, configurable) ──
    // Acts as the central choke point for all outbound sends. FAILS CLOSED: if the limiter cannot be
    // consulted (missing env, contact lookup error, RPC error/throw, unusable reply) the send is refused (503).
    // Only "no contact is known for this number" (a normal case) skips the per-contact check.
    let _reservedContactId: string | null = null;
    if (!skip_rate_limit) {
      const refuseLimiter = (why: string) => {
        console.error(`[maytapi-send-direct] rate limiter unavailable, refusing send (fail closed): ${why}`);
        return new Response(JSON.stringify(refusalBody("rate_limiter_unavailable", { detail: why })),
          { status: 423, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      };
      try {
        const SUPABASE_URL_RL = Deno.env.get("SUPABASE_URL");
        const SERVICE_ROLE_RL = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
        if (!SUPABASE_URL_RL || !SERVICE_ROLE_RL) return refuseLimiter("env_missing");
        const svcRl = createClient(SUPABASE_URL_RL, SERVICE_ROLE_RL);
        let contactIdForRl: string | null = bodyContactId || null;
        if (!contactIdForRl) {
          const normalized = "+" + String(to_number).replace(/[^\d]/g, "");
          const { data: cRow, error: cErr } = await svcRl
            .from("contacts")
            .select("id")
            .eq("phone_normalized", normalized)
            .maybeSingle();
          if (cErr) return refuseLimiter(`contact_lookup_failed: ${cErr.message}`);
          contactIdForRl = cRow?.id || null;
        }
        if (contactIdForRl) {
          const { reserveMessageSlot, logRateLimited } = await import("../_shared/rate-limit.ts");
          const r = await reserveMessageSlot(svcRl, contactIdForRl, { failClosed: true });
          if (r.failed_closed) return refuseLimiter(r.detail || "limiter_error");
          if (!r.ok) {
            await logRateLimited(svcRl, contactIdForRl, r.reason || "unknown", r.retry_after, { caller: "maytapi-send-direct" });
            console.log(`[maytapi-send-direct] rate-limited contact=${contactIdForRl} reason=${r.reason} retry_after=${r.retry_after}`);
            // v4: 423 + structured body (was 429). Pre-send refusal: nothing reserved, nothing sent. Legacy keys kept.
            return new Response(JSON.stringify({
              ...refusalBody(r.reason || "contact_rate_limited", { retry_after: r.retry_after ?? null, contact_id: contactIdForRl }),
              scope: "contact_rate_limit",
              rate_limited: true,
            }), {
              status: 423, headers: { ...corsHeaders, "Content-Type": "application/json" },
            });
          }
          _reservedContactId = contactIdForRl;
        }
      } catch (err) {
        return refuseLimiter(`exception: ${(err as Error).message}`);
      }
    }


    if (isExpiredOneDaySaleMessage(String(message))) {
      return new Response(JSON.stringify({
        success: false,
        error: "Expired one-day sale content blocked. The APLGO WITH LOVE SALE may not be sent after its 2026-05-26 SAST window.",
      }), {
        status: 409, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const PRODUCT_ID = Deno.env.get("MAYTAPI_PRODUCT_ID")?.trim();
    const PHONE_ID = Deno.env.get("MAYTAPI_PHONE_ID")?.trim();
    const TOKEN = Deno.env.get("MAYTAPI_API_TOKEN")?.trim();

    if (!PRODUCT_ID || !PHONE_ID || !TOKEN) {
      return new Response(JSON.stringify({ error: "Maytapi credentials not configured" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const readiness = await assertMaytapiReady(PRODUCT_ID, PHONE_ID, TOKEN);
    if (!readiness.ok) {
      return new Response(JSON.stringify({
        ...refusalBody("phone_not_ready", { phone_reason: readiness.reason }),
        error: "Maytapi phone is not ready; refusing to hand off messages that may backlog and send later.",
        reason: readiness.reason,
        scope: "phone_not_ready",
      }), {
        status: 423, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Normalize to E164 digits only (Maytapi expects "27821234567" without +)
    const cleanNumber = String(to_number).replace(/[^\d]/g, "");
    const normalizedTo = normalizePhoneToE164(cleanNumber);

    // ── Phone-level welcome-bundle duplicate guard ────────────────────────────
    // Maytapi delivers to a phone number, not to a CRM contact row. If duplicate
    // contact rows exist for the same phone, any caller trying to resend the same
    // welcome bundle must be blocked here before the provider call.
    if (isWelcomeBundleText(String(message))) {
      try {
        const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
        const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
        if (SUPABASE_URL && SERVICE_ROLE && normalizedTo) {
          const svc = createClient(SUPABASE_URL, SERVICE_ROLE);
          let duplicateFound = false;

          const { data: byPhone } = await svc
            .from("contact_activity")
            .select("id, created_at")
            .eq("type", "welcome_bundle_sent")
            .filter("metadata->>phone_normalized", "eq", normalizedTo)
            .limit(1)
            .maybeSingle();
          duplicateFound = !!byPhone;

          if (!duplicateFound) {
            const { data: siblings } = await svc
              .from("contacts")
              .select("id")
              .eq("phone_normalized", normalizedTo)
              .eq("is_deleted", false);
            const siblingIds = (siblings || []).map((s: any) => s.id).filter(Boolean);
            if (siblingIds.length) {
              const { data: bySibling } = await svc
                .from("contact_activity")
                .select("id, created_at")
                .eq("type", "welcome_bundle_sent")
                .in("contact_id", siblingIds)
                .limit(1)
                .maybeSingle();
              duplicateFound = !!bySibling;
            }
          }

          if (duplicateFound) {
            console.warn("[maytapi-send-direct] duplicate welcome bundle blocked", { normalizedTo, source: source || null, contact_id: bodyContactId || null });
            return new Response(JSON.stringify({
              success: false,
              duplicate_guard: true,
              reason: "welcome_bundle_already_sent_to_phone",
            }), {
              status: 409,
              headers: { ...corsHeaders, "Content-Type": "application/json" },
            });
          }
        }
      } catch (err) {
        console.warn("[maytapi-send-direct] welcome duplicate guard failed open:", (err as Error).message);
      }
    }

    // ── Trust-header enforcement ──────────────────────────────────────────────
    // Skip only if caller explicitly opts out (e.g., the trust header is already
    // baked into the message, or this is a system/test ping).
    let finalMessage = String(message);
    let trust_header_applied = false;
    let trust_skip_reason: string | null = null;

    if (skip_trust_header === true) {
      trust_skip_reason = "caller_opt_out";
    } else {
      try {
        const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
        const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
        if (SUPABASE_URL && SERVICE_ROLE) {
          const svc = createClient(SUPABASE_URL, SERVICE_ROLE);

          // Load configurable trust pieces from integration_settings
          const { data: settingRows } = await svc
            .from("integration_settings")
            .select("key,value")
            .in("key", ["distributor_proof_url", "table_of_contents_url", "local_support_number", "twilio_international_number"]);
          const s: Record<string, string> = {};
          for (const r of (settingRows || []) as any[]) s[r.key] = (r.value || "").trim();
          const PROOF_URL = s.distributor_proof_url || DEFAULT_PROOF_URL;
          const TOC_URL = s.table_of_contents_url || SHOP_URL;
          const LOCAL_NUMBER = s.local_support_number || "+27 79 083 1530";
          const INTL_NUMBER = s.twilio_international_number || "+1 555 768 9054";

          // If the message already contains the identity intro AND the shop URL, it has
          // been wrapped upstream — don't double-stamp.
          const INTRO_SIG = "Vanto from GetWellAfrica";
          const INTRO_SIG_2 = "Vanto from Get Well Africa*, an accredited";
          if ((finalMessage.includes(INTRO_SIG) || finalMessage.includes(INTRO_SIG_2)) && finalMessage.includes(SHOP_URL)) {
            trust_skip_reason = "message_already_contains_trust_intro";
          } else {
            // Lean wrap on every send (identity intro on top, Shop + Local support at bottom).
            // Proof-URL preview SUSPENDED 2026-06-20 — identity carried by intro line.
            // Did this person first reach us on the international (Twilio) line, and is
            // this the first message from Vanto's own WhatsApp? Then explain the switch.
            let intlForIntro: string | null = null;
            try {
              const digits = String(to_number || "").replace(/\D/g, "");
              let cid: string | null = bodyContactId || null;
              if (!cid && digits) {
                const { data: ct } = await svc.from("contacts").select("id")
                  .eq("phone_normalized", `+${digits}`).eq("is_deleted", false).limit(1).maybeSingle();
                cid = ct?.id ?? null;
              }
              if (cid) {
                const { data: convs } = await svc.from("conversations").select("id").eq("contact_id", cid).limit(20);
                const convIds = (convs || []).map((c: any) => c.id);
                if (convIds.length > 0) {
                  const { data: twIn } = await svc.from("messages").select("id")
                    .in("conversation_id", convIds).eq("provider", "twilio").eq("is_outbound", false)
                    .limit(1).maybeSingle();
                  const { data: mtOut } = await svc.from("messages").select("id")
                    .in("conversation_id", convIds).eq("provider", "maytapi").eq("is_outbound", true)
                    .limit(1).maybeSingle();
                  if (twIn && !mtOut) intlForIntro = INTL_NUMBER;
                }
              }
            } catch (_e) { intlForIntro = null; }
            finalMessage = buildTrustWrap(finalMessage, PROOF_URL, TOC_URL, LOCAL_NUMBER, intlForIntro);
            trust_header_applied = true;
          }
        } else {
          trust_skip_reason = "no_service_role_in_env";
        }
      } catch (e) {
        // Non-fatal: never block sends because of the guard. Log and continue.
        console.warn("[maytapi-send-direct] trust-header check failed (non-fatal):", e);
        trust_skip_reason = "guard_error";
      }
    }

    const url = `https://api.maytapi.com/api/${PRODUCT_ID}/${PHONE_ID}/sendMessage`;

    // Send modes (priority order):
    //   1) attach_image_url present → type:media (image attached, text as caption).
    //      Most reliable preview because no scraping is required.
    //   2) leading URL detected     → type:link (WhatsApp/Maytapi try to fetch OG card).
    //   3) otherwise                → type:text.
    // FIX 2026-09-25: previously only a URL at the very START of the message triggered
    // type:link. Because the trust wrap prepends an intro line, the URL was never leading,
    // so every wrapped send went out as plain type:text → no preview card, ever.
    // Now: the first non-shop URL anywhere in the message drives the preview.
    finalMessage = tagSiteLinks(finalMessage, { source: "whatsapp", medium: "dm", campaign: source ? String(source) : "crm_dm" });
    const allUrls = [...finalMessage.matchAll(/https?:\/\/[^\s)>\]*]+/gi)].map((m) => m[0].replace(/[.,!?;:_]+$/, ""));
    // Optional exact preview URL from the caller (e.g. calendar confirmations, whose Google links may legitimately end in
    // "_" which the sentence-punctuation strip above would remove). Used only if it is http(s) AND appears verbatim in the
    // final message; otherwise the detected URL is used as before.
    const explicitPreview = typeof preview_url === "string" && /^https?:\/\/\S+$/i.test(preview_url) && finalMessage.includes(preview_url) ? preview_url : null;
    const previewUrl = explicitPreview ?? (allUrls.find((u) => !u.startsWith(SHOP_URL)) ?? null);
    const useMedia = typeof attach_image_url === "string" && /^https?:\/\//i.test(attach_image_url);
    const usePreview = !useMedia && !!previewUrl;
    const payload: Record<string, unknown> = useMedia
      ? { to_number: cleanNumber, type: "media", message: attach_image_url, text: finalMessage }
      : usePreview
        ? { to_number: cleanNumber, type: "link", message: previewUrl, text: finalMessage }
        : { to_number: cleanNumber, type: "text", message: finalMessage };


    // Shared atomic reservation immediately before the provider call: counts toward the 40/SAST-day cap,
    // re-checks emergency/freeze/cap fail-closed, and blocks an identical in-flight or uncertain send (caller retries).
    const resv = await reserveSend(svcCap, "direct_1to1", null, source ? String(source) : null, cleanNumber,
      { dedupeKey: "dm:" + await sha256Hex(cleanNumber + "\n" + finalMessage) });
    if (!resv.ok) {
      await releaseMessageSlot(svcCap, _reservedContactId);
      return new Response(JSON.stringify(refusalBody(resv.reason)),
        { status: refusalHttpStatus(resv.reason), headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    let resp: Response | null = null;
    let data: any = null;
    let threw = false;
    try {
      resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-maytapi-key": TOKEN },
        body: JSON.stringify(payload),
      });
      data = await resp.json().catch(() => null);
    } catch { threw = true; }
    const outcome = classifyMaytapi(resp ? resp.status : null, data, threw);
    await finalizeSend(svcCap, resv.id, outcome, `direct_1to1 http=${resp ? resp.status : "none"}`);

    if (outcome === "uncertain") {
      // AMBIGUOUS: may or may not have been delivered. Slot stays counted. Callers must NOT retry automatically.
      console.error("Maytapi send-direct AMBIGUOUS outcome:", resp?.status ?? "none");
      return new Response(JSON.stringify({
        success: false, ambiguous: true, reason: "AMBIGUOUS_OUTCOME",
        error: "Send outcome unknown; do not retry automatically. Reconcile manually.",
      }), { status: 504, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    if (outcome === "failed_confirmed") {
      console.error("Maytapi send-direct failed:", resp?.status, data);
      await releaseMessageSlot(svcCap, _reservedContactId);
      return new Response(JSON.stringify({ error: data?.message || "Send failed", details: data }), {
        status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(
      JSON.stringify({
        success: true,
        message_id: data?.data?.msgId || null,
        trust_header_applied,
        trust_skip_reason,
        sent_length: finalMessage.length,
        link_preview: usePreview,
        media_attached: useMedia,
        raw: data,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );

  } catch (err) {
    console.error("maytapi-send-direct error:", err);
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : "Unknown" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
