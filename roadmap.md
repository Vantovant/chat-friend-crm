# Vanto CRM Task Roadmap

- [x] Add Duplication Movement to both connector allowlists; regenerate, deploy and verify the live bridge reports 12 groups without creating posts.
- [ ] Verify the published OAuth connector policy — requires an OAuth connector session; the app session is rejected with 401.

- [x] Add `list_group_messages` MCP tool (`src/lib/mcp/tools/list-group-messages.ts`)
- [x] Register tool in `src/lib/mcp/index.ts` and update instructions
- [x] Verify `maytapi_messages` RLS SELECT policy covers super_admin
- [x] Extract MCP manifest and deploy `mcp` edge function
- [x] Publish app so Claude connector picks up the new tool
- [x] Facebook Page write tools: `fb_outbound_posts` table, `fb-create-post` edge function, `create_fb_post` + `list_fb_posts` MCP tools (Get Well Africa page only)

## Group Guard (2026-09-30)
- [x] URGENT: enforce +234 country block now (spam flood #2); flood guard stays log_only

## AI Intent Auto-Tagger (2026-10-13)
- [x] contact_tags + proposals tables, unclassified default, kill switch / 0.75 threshold
- [x] contact-intent-tag function + hooks in Twilio, Maytapi 1:1, Messenger (Vanto Page)
- [x] Lead Call Report Prospects-only + Source/Why columns; MCP get_lead_call_report filters (1.13.0)
- [x] Contact protected-tag buttons; backfill preview + duplicates review screen
- [ ] Run backfill — waiting on Vanto (count + cost review)
- [ ] Website form source — waiting on which form feeds contacts
- [ ] Grow existing:team/customer lookup — no reachable synced record
- [x] Maytapi auto-reply: switch mode to live (owner said go live 2 Nov)
- [x] Deploy auto-reply/webhook/phase3 functions, extract MCP manifest v1.17.0

## Permanent Level 1 whitelist (2026-12-08)
- [x] Confirm all 47 uploaded associates are Level 1 and include every GO/Diamond status
- [x] Trace Prospector, MCP, Maytapi and opt-out paths read-only
- [x] Present implementation, access-control, rollback and test plan for owner approval (awaiting yes)
- [x] Build: whitelist table + 47 seeded, paced send tool, central opt-out gate, tests
- [ ] Publish so ChatGPT/Claude get the updated send tool
