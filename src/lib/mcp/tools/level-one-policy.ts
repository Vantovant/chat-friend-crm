// Pure rules for the permanent Level 1 whitelist (no I/O, unit-tested).

export type WindowDecision = "within_24h" | "level1_whitelist" | "refuse";

/** Opt-outs are checked before this; whitelist only replaces the 24-hour window prerequisite. */
export function decideWindow(opts: { withinWindow: boolean; whitelisted: boolean; enabled: boolean }): WindowDecision {
  if (opts.withinWindow) return "within_24h";
  if (opts.enabled && opts.whitelisted) return "level1_whitelist";
  return "refuse";
}

export type PacingConfig = { batchSize: number; batchGapMinutes: number; minGapSeconds: number };

/** Owner decision (8 Dec 2026): this pace is permanent, not a one-off for a single evening. */
export const DEFAULT_PACING: PacingConfig = { batchSize: 8, batchGapMinutes: 20, minGapSeconds: 90 };

export function parsePacing(get: (k: string) => string | null | undefined): PacingConfig {
  const num = (k: string, d: number) => {
    const n = Number(get(k));
    return Number.isFinite(n) && n > 0 ? n : d;
  };
  return {
    batchSize: Math.floor(num("level1_batch_size", DEFAULT_PACING.batchSize)),
    batchGapMinutes: num("level1_batch_gap_minutes", DEFAULT_PACING.batchGapMinutes),
    minGapSeconds: num("level1_min_gap_seconds", DEFAULT_PACING.minGapSeconds),
  };
}

/**
 * Batches: at most batchSize Level 1 sends inside any batchGapMinutes window,
 * and at least minGapSeconds between two sends, so messages go out individually and spaced.
 */
export function checkPacing(sentAtMs: number[], now: number, cfg: PacingConfig): { ok: true } | { ok: false; reason: "too_soon" | "batch_full"; next_allowed_at: string } {
  const sorted = [...sentAtMs].filter((t) => t <= now).sort((a, b) => b - a);
  const last = sorted[0];
  if (last !== undefined && now - last < cfg.minGapSeconds * 1000) {
    return { ok: false, reason: "too_soon", next_allowed_at: new Date(last + cfg.minGapSeconds * 1000).toISOString() };
  }
  const windowMs = cfg.batchGapMinutes * 60 * 1000;
  const inWindow = sorted.filter((t) => now - t < windowMs);
  if (inWindow.length >= cfg.batchSize) {
    const oldestCounted = inWindow[cfg.batchSize - 1];
    return { ok: false, reason: "batch_full", next_allowed_at: new Date(oldestCounted + windowMs).toISOString() };
  }
  return { ok: true };
}
