# Making transparent-background icons by capturing through MCP

> Summary: To turn devices, items, materials and Niagara into transparent-background PNG icons (such as an inventory-style list), solve alpha per pixel from 4 images: black and white backgrounds, each with a clean plate (no subject). Also covers capturing game view vs. editor view, avoiding blur, and stopping auto exposure.
> Applies to: UEFN v43.00 | Confidence: Partially verified (captured and checked in the v43.00 editor; not compared against the look on a device)

## Problem / Background
- Getting alpha from only a black and a white background leaves the screen edges semi-transparent because of the vignette (dark screen edges) on the white background.
- Semi-transparent edges, emission, translucent materials and Niagara do not cut out cleanly with chroma keying (cutting out a solid-colour background).
- Capturing at 1024px loses detail (such as thin-line patterns) and makes edges jagged.
- A device's bounds include editor-only icons, so a camera fitted to the bounds shows the subject small.
- In viewport capture, auto exposure changes with the content in view, and the brightness of the 4 images does not match.

## Solution

### 1. Solve alpha per pixel from 4 images
- Take 4 images with the same camera values: with subject (black background `Ib`, white background `Iw`) and without subject = clean plates (black background `Pb`, white background `Pw`).
- Uneven background brightness (such as vignette) appears the same in the clean plates, so it cancels out when you take the difference.

```python
import numpy as np  # images are floats in 0-1, shape (H, W, 3)
def solve_alpha(Ib, Iw, Pb, Pw, eps=1e-4):
    a = 1.0 - (Iw - Ib).mean(-1) / np.maximum((Pw - Pb).mean(-1), eps)
    a = np.clip(a, 0.0, 1.0)
    rgb = (Ib - (1.0 - a)[..., None] * Pb) / np.maximum(a, eps)[..., None]
    return np.clip(rgb, 0, 1), a
```
- Semi-transparent edges, emission, translucent materials and Niagara also came out without a background fringe.

### 2. Capture at high resolution and downscale (against blur)
- The cause of blur was isolated by comparing captures across resolution, anti-aliasing and texture streaming. The main cause was the capture resolution; streaming was irrelevant.
- Order: capture at 4096px -> downscale to 2048px -> solve alpha -> export at 1024 / 512px. This resolved it. Downscale before solving alpha (it also reduces noise).

### 3. Decide the framing in two passes
- On the first pass, capture with a camera computed from the bounds and measure the range the subject actually covers (where alpha is set). On the second pass, move the camera in to fit that range.
- For Niagara, old particles mix into the bounds, so use the actor's position as the reference.

### 4. Capture game view and editor view separately
| View | Means | What is captured | Constraints |
|---|---|---|---|
| Game view | Scene capture (off-screen capture) | What players see | Editor-only displays (such as a spawner's humanoid hologram) are not captured |
| Editor view | Viewport capture (`CaptureEditorViewport`) | Editor-only displays are captured too | FOV fixed at 90 degrees. Resolution is capped at the viewport's vertical pixel count (for example 912px). To capture larger, enlarge the viewport |
- For viewport capture, stop auto exposure only while capturing: in in-editor Python (MCP `execute_python`, [UefnPythonBasics](UefnPythonBasics.md)) set the console variable `r.EyeAdaptationQuality` to 0, and after capturing, restore the original value you read beforehand (it was 2 when checked). This made the 4 images match in brightness.

```python
# Fragment, unverified (`read_cvar` / `write_cvar` are your own functions that read and write a console variable; the API name for this in UEFN is Unverified)
original = read_cvar("r.EyeAdaptationQuality")   # note the original value before capturing (it was 2 when checked)
write_cvar("r.EyeAdaptationQuality", 0)          # 0 only while capturing
try:
    pass  # ... capture the 4 images ...
finally:
    write_cvar("r.EyeAdaptationQuality", original)  # restore even if an exception occurs
```
- For editor-only displays not wanted in the icon, such as the speaker sprite of audio devices, turn off that component's `bVisible` only while capturing and restore it afterwards.

### 5. Checking the result
- Make and look at a preview of the transparent PNG over a dark background and a light background (using only one can miss edge bleed).
- Reject mechanically first by numbers (empty image, blown-out highlights, subject area), then look at the images by eye. Cut-off ground and objects from the neighbouring capture position bleeding in were not found by numbers.

## Anti-patterns
- Getting alpha from only a black and a white image (the screen edges stay semi-transparent).
- Capturing at 1024px and using it as is (detail is lost and edges are jagged).
- Capturing 4 images in the viewport without stopping auto exposure (brightness does not match and the cut-out breaks).
- Finishing without restoring the console variable you stopped or the component you hid.
- Capturing with a camera at the raw bounds and exporting with the subject still small.

## Related
- [VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md) (6: how scene capture behaves)
- [UefnPythonBasics](UefnPythonBasics.md) (in-editor Python from MCP)
