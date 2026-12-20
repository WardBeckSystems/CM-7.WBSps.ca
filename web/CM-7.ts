/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * CM-7 ASSAY: the spectral centroid, the flatness and the crest factor over time.
 *
 * Why: one module, one repo (CM = Code Module, software only). Used by: Scanalyzers.WBSps.ca/web/index.ts (the rack), where this repo is mounted as `CM-7.WBSps.ca/`.
 */
import { LOWEST_FREQUENCY, type AnalysisWindow } from '../../web/engine';
import { Z, clamp, LABEL, fx, type G } from '../../web/kit';

/** Draws the song assay over time (the newest at the top): the spectral centroid as a line on the log frequency scale, the flatness (tonal … noise) in red, the crest factor as a bar from the left. Why: the history of CM-7. */
export function drawAssay(g: G, rows: AnalysisWindow[]): void {
  const { ctx, w, h } = g;
  const top = 12;
  ctx.font = LABEL; ctx.textAlign = 'left'; ctx.fillStyle = g.ink; ctx.fillText('CENTROID', 2, 9);
  ctx.textAlign = 'right'; ctx.fillStyle = g.red; ctx.fillText('FLAT', w - 2, 9);
  for (const hz of [100, 1000, 10000]) { ctx.fillStyle = g.dim; ctx.fillRect(Math.round(fx(hz) * w), top, 1, h - top); }
  rows.forEach((r, k) => {
    const y = top + k * Z.row;
    if (y > h || r.crest <= 0) return;
    ctx.fillStyle = g.mark; ctx.globalAlpha = 0.18;
    ctx.fillRect(0, y, Math.min(1, r.crest / 24) * w, Math.max(1, Z.row));
    ctx.globalAlpha = 1;
  });
  const line = (val: (r: AnalysisWindow) => number, col: string) => {
    ctx.beginPath(); let pen = false;
    rows.forEach((r, k) => {
      const y = top + k * Z.row + Z.row / 2;
      if (y > h) return;
      if (r.crest <= 0) { pen = false; return; }
      const x = val(r) * w;
      if (pen) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      pen = true;
    });
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
  };
  line((r) => clamp(fx(Math.max(LOWEST_FREQUENCY, r.centroid)), 0, 1), g.mark);
  line((r) => clamp(Math.sqrt(r.flatness), 0, 1), g.red); // The square root: music has a low flatness.
}
