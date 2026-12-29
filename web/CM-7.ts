/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * CM-7 ASSAY: the spectral centroid, the flatness and the crest factor over time.
 *
 * Why: one module, one repository (CM = Code Module, software only). Used by: SUB MODULE - Scanalyzers.WBSps.ca/web/index.ts (the rack), where this repository is mounted as `SUB MODULE - CM-7.WBSps.ca/`.
 */
import { LOWEST_FREQUENCY, type AnalysisWindow } from '../../web/engine';
import { zoom, clamp, LABEL, frequencyPosition, type Surface } from '../../web/kit';

/** Draws the song assay over time (the newest at the top): the spectral centroid as a line on the logarithmic frequency scale, the flatness (tonal … noise) in red, the crest factor as a bar from the left. Why: the history of CM-7. */
export function drawAssay(surface: Surface, rows: AnalysisWindow[]): void {
  const { context, width, height } = surface;
  const top = 12;
  context.font = LABEL; context.textAlign = 'left'; context.fillStyle = surface.ink; context.fillText('CENTROID', 2, 9);
  context.textAlign = 'right'; context.fillStyle = surface.red; context.fillText('FLAT', width - 2, 9);
  for (const hertz of [100, 1000, 10000]) { context.fillStyle = surface.dim; context.fillRect(Math.round(frequencyPosition(hertz) * width), top, 1, height - top); }
  rows.forEach((row, rowIndex) => {
    const rowTop = top + rowIndex * zoom.row;
    if (rowTop > height || row.crest <= 0) return;
    context.fillStyle = surface.mark; context.globalAlpha = 0.18;
    context.fillRect(0, rowTop, Math.min(1, row.crest / 24) * width, Math.max(1, zoom.row));
    context.globalAlpha = 1;
  });
  const line = (measure: (row: AnalysisWindow) => number, colour: string) => {
    context.beginPath(); let pen = false;
    rows.forEach((row, rowIndex) => {
      const vertical = top + rowIndex * zoom.row + zoom.row / 2;
      if (vertical > height) return;
      if (row.crest <= 0) { pen = false; return; }
      const horizontal = measure(row) * width;
      if (pen) context.lineTo(horizontal, vertical); else context.moveTo(horizontal, vertical);
      pen = true;
    });
    context.strokeStyle = colour; context.lineWidth = 2; context.stroke();
  };
  line((row) => clamp(frequencyPosition(Math.max(LOWEST_FREQUENCY, row.centroid)), 0, 1), surface.mark);
  line((row) => clamp(Math.sqrt(row.flatness), 0, 1), surface.red); // The square root: music has a low flatness.
}
