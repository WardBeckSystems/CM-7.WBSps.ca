# CM-7.WBSps.ca

<!-- made:top -->
| Module | What it does | Live module | Archive document | Core code |
|---|---|---|---|---|
| **CM-7 Assay** | HOW BRIGHT, NOISY AND SPIKY IT IS | [#scanalyzers-2](https://xtm.wbsps.ca/#scanalyzers-2) | new module | [web/engine.ts](https://github.com/WardBeckSystems/CM-1-Scanalyzers.WBSps.ca/blob/main/web/engine.ts) |
<!-- /made:top -->

**CM-7 ASSAY**, a Code Module (software only) of the Ward-Beck XTM's SCANALYZERS bucket, 2 units wide: the crest factor: the spectral centroid (a log frequency line), the flatness (red, tonal … noise) and the crest factor (a bar), the Scanalyzer's song assay.

It listens to what the XTM meters: the sound card, a browser tab or a flow from the Ward-Beck Audio Tap. It changes no sound.
It works only while it is on the screen.

To reuse it: the drawing is a plain function over a list of analysed windows. The analysis (`ScanEngine`) is in
[Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/CM-1-Scanalyzers.WBSps.ca) (`web/engine.ts`), so take that repo with its modules.

## Manual

<!-- made:manual -->
The same manual is in the console: put the pointer on the module and press **?**.

### CM-7 Assay

#### What it is for

The CM-7 shows three numbers of a sound over time: how bright, how noisy and how peaky it is. Use it to compare recordings or to find the place where the character changes.

#### How it works

The page calculates the values from the metered sound each 0.1 s. The plain line is the centre of the spectrum: more to the right is brighter. The red line is the flatness: more to the right is more noise. The bar is the crest, the peak level above the average level.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **Crest screen** | Shows CF (crest factor) in dB, or NO INPUT. A low number is dense sound, and a high number has strong peaks. |
| 2 | **Assay window** | Shows CENTROID with marks at 100, 1k and 10k Hz, FLAT in red, and the crest as a bar. The full width of the bar is 24 dB. The newest sound is at the top. Turn the wheel, or move one finger, to go back up to five minutes. Hold Ctrl and turn the wheel to zoom. A double-click goes back to now. |

#### How to see how much a programme is compressed

1. Hold the key of INPUT 1 to open the list of inputs.
2. Pick the source that you want to see.
3. Play a loud part of the programme.
4. Read the Crest screen.
5. Play the same part of an original recording and compare.

**Result:** The version with the lower number has less difference between its peaks and its average.

#### How to find the place where a recording changes

1. Play the recording from start to end.
2. Hold Ctrl and turn the wheel on the Assay window to see more time.
3. Look for a step in the plain line or in the red line.

**Result:** A step shows the moment when the sound became brighter, darker or more noisy.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The window stays empty. | No input of the console is selected. | Hold the key of INPUT 1, pick a source and play it. |
| The screen does not react to a quiet sound. | The module takes a sound below about −50 dBFS as silence. | Turn the source up at its fader or its own output. |
| The lines do not move, but sound plays. | The window shows the past. | Double-click the Assay window. |
<!-- /made:manual -->

## Front

<!-- made:front -->
<img src="docs/front.png" alt="The front of the CM-7 Assay" height="560">
<!-- /made:front -->

## In its bucket

<!-- made:bucket -->
<img src="docs/bucket.png" alt="The whole bucket: SCANALYZERS in the XTM" width="100%">
<!-- /made:bucket -->

## Its board

<!-- made:board -->
Hold the model number CM-7 for 0.6 s: the board opens.

<img src="docs/pcb.png" alt="The board: IN, GUIDE, CIRCUIT, SETTINGS, OUT" width="100%">
<!-- /made:board -->

## How to use

<!-- made:use -->
Open the XTM at [#scanalyzers-2](https://xtm.wbsps.ca/#scanalyzers-2).

1. HOLD input key 1 to open the list.
2. PICK a source with sound.
3. WATCH the plain line: right is brighter.
4. WATCH the red line: right is more noise.
5. WATCH the screen: a high number is spiky.
<!-- /made:use -->

## Controls

| Control | What it does |
|---|---|
| Screen | the crest factor (CF) in dB: the peak over the mean level; NO INPUT when no sound comes |
| Plain line | CENTROID: how bright the sound is, on a log frequency line |
| Red line | FLAT: left a tone, right noise |
| Bar | the crest factor over time |
| The history | the newest at the top, 0.1 s a step, 5 minutes at most. Wheel, or one finger: back in time. Ctrl+wheel, or two fingers: zoom. Double click: back to now |

## Ins and outs

<!-- made:io -->
In: audio; out: nothing.

It runs in the page of the XTM: no engine in the Audio Tap, so no MXL flow of its own.
<!-- /made:io -->

## Hooks and handles

<!-- made:hooks -->
### Face

| Export | File | What it is |
|---|---|---|
| `drawAssay(surface, rows)` | [web/CM-7.ts](web/CM-7.ts) | Draws the song assay over time (the newest at the top): the spectral centroid as a line on the logarithmic frequency scale, the flatness (tonal … noise) in … |
<!-- /made:hooks -->

## Build with it

<!-- made:build -->
The example [docs/example.ts](docs/example.ts):

```ts
// Two seconds of a 440 hertz tone, drawn as CM-7 draws its history.
import { ScanEngine } from '../../web/engine';
import { sized } from '../../web/kit';
import { drawAssay } from '../web/CM-7';

const engine = new ScanEngine(); // it needs no page: it runs in a worker or a test too
for (let at = 0; at < 96000; at += 1024) {
  const block = Float32Array.from({ length: 1024 }, (_, sampleIndex) => 0.2 * Math.sin((2 * Math.PI * 440 * (at + sampleIndex)) / 48000));
  engine.push(block, block, 48000); // left, right, the sample rate
}
const surface = sized(document.querySelector('canvas')!); // null while the canvas has no size
if (surface) drawAssay(surface, [...engine.history].reverse()); // the newest window first
```

Build and test:

```sh
# the face, in the XTM
git clone --recurse-submodules https://github.com/WardBeckSystems/XTM.WBSps.ca && cd XTM.WBSps.ca
npm install && npx vite
```
<!-- /made:build -->

## Reuse it

<!-- made:reuse -->
- **As a face**: the XTM mounts this repo as `Scanalyzers.WBSps.ca/CM-7.WBSps.ca/`. The face imports the parts that it shares (the module shell, the dot screens) from the `src/` of the XTM, so it runs inside the XTM or a page with that folder.
- **Licence**: Apache 2.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)). Keep the notices. Ward-Beck Systems is a trademark; the licence does not cover the name.
<!-- /made:reuse -->

## Test

<!-- made:test -->
The tests and the procedure by hand: [TEST.md](TEST.md).
<!-- /made:test -->

## Files

| File | Job |
|---|---|
| `module.json` | the card of the module: its board, its steps and its README come from it |
| `docs/example.ts` | the analysis and the drawing, without the bucket |
| `web/CM-7.ts` | the module's face and its drawing, mounted in [Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/CM-1-Scanalyzers.WBSps.ca) as `CM-7.WBSps.ca/`; it draws from that bucket's shared engine (`Scanalyzers.WBSps.ca/web/`), which the bucket's view runs once for all its modules |

See [TEST.md](TEST.md) for the test.

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
