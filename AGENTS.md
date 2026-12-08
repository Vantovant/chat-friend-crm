# Architecture Rules

- Facebook-to-WhatsApp media recovery must prefer the exact Facebook post image, then an unambiguous same-Page image within ten minutes, and use the configured fallback only when both fail; Meta may assign scheduled and published copies different post IDs.
- Per-user brand links (website, shop, Facebook Page URL) live in user_brand_settings keyed by user_id, and the env Facebook token serves only the owner Page id; no other account may fall back to the owner's values, so accounts never mix.
- Contact intent tags live in contact_tags (manual rows always win, enforced by trigger); only the contact-intent-tag function writes AI/system tags and it never sends messages, because tagging must stay read-and-tag only.
- Call Sheet tiers are computed only in the security_invoker view call_list_cards (signals from call_list_signals feed it; overrides win), and calls are logged/undone only through the log_call_sheet_call / undo_call_sheet_call RPCs, so the page and MCP tools share one transaction and one rule set.
- Call Sheet drafts (call_list_drafts) are never sent by the app; a DB trigger forces new drafts to status draft and requires approved_via on approval, so approval is always traceable to the page or an explicit connector instruction.
- The personal-number (Maytapi) auto-reply passes through _shared/maytapi-autoreply-gate.ts (fail-closed, logs every decision to maytapi_auto_reply_log), and all private auto-replies pass through _shared/prospect-reply-rules.ts right before dispatch, so the reply rules live in one place.
- Level 1 whitelist lives in level_one_whitelist (revoke via revoked_at, never delete); it only replaces the 24h-window prerequisite inside send_whatsapp_message, with pacing rules in src/lib/mcp/tools/level-one-policy.ts, so connector clients need no changes.
- maytapi-send-direct refuses opted-out / do-not-contact recipients for every caller (only source stop_handler exempt), fail closed, because opt-outs must win on every path.
