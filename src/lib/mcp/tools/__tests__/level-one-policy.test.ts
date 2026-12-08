import { describe, it, expect } from "vitest";
import { decideWindow, checkPacing, DEFAULT_PACING, parsePacing } from "../level-one-policy";

const T = Date.parse("2026-12-08T10:00:00Z");
const min = 60_000;

describe("Level 1 window rule", () => {
  it("whitelisted person can be messaged outside 24h", () => {
    expect(decideWindow({ withinWindow: false, whitelisted: true, enabled: true })).toBe("level1_whitelist");
  });
  it("non-listed person (any rank) is refused outside 24h", () => {
    expect(decideWindow({ withinWindow: false, whitelisted: false, enabled: true })).toBe("refuse");
  });
  it("switch off stops whitelist sends", () => {
    expect(decideWindow({ withinWindow: false, whitelisted: true, enabled: false })).toBe("refuse");
  });
});

describe("Level 1 batch pacing", () => {
  it("refuses a send within 90 seconds of the previous one", () => {
    const r = checkPacing([T - 30_000], T, DEFAULT_PACING);
    expect(r.ok).toBe(false);
  });
  it("allows up to 5 per 30 minutes then waits for the next batch", () => {
    const five = [2, 4, 6, 8, 10].map((m) => T - m * min);
    const r = checkPacing(five, T, DEFAULT_PACING);
    expect(r).toMatchObject({ ok: false, reason: "batch_full" });
    if (r.ok === false) expect(r.next_allowed_at).toBe(new Date(T - 10 * min + 30 * min).toISOString());
    expect(checkPacing(five.slice(0, 4), T, DEFAULT_PACING).ok).toBe(true);
  });
  it("next batch opens after the gap", () => {
    const old = [31, 33, 35, 37, 39].map((m) => T - m * min);
    expect(checkPacing(old, T, DEFAULT_PACING).ok).toBe(true);
  });
  it("bad settings fall back to safe defaults", () => {
    expect(parsePacing(() => "abc")).toEqual(DEFAULT_PACING);
  });
});
