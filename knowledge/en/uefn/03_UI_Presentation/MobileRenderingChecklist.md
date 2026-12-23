# Checklist for Things That Disappear, Get Coarse or Go Dark on Mobile

> Summary: What to check when something is correct on PC but text or sky is coarse, effects do not appear, small objects vanish or logos break only on mobile (phones, low quality). Eliminate the candidate causes from the top. Textures must not use `Never Stream` (it fails the check-in cook), Niagara emitter Platforms settings, Nanite ignores Opacity Mask, `RenderTransform` Scale blurs text, and so on.
> Applies to: UEFN v43.12 | Confidence: Partially verified (editor / check-in cook validation records; how things look on a real mobile device is unconfirmed for many items and is stated per item)

## Problem / Background
- Mobile differs from PC in texture streaming, LOD, material precision, draw distance and the handling of Nanite.
- Even though the editor has a "mobile preview", it does not necessarily match a real device. **There is not always a single cause for disappearing or coarse things, and there are several cases where the assumed cause was wrong.**

## Solution (checklist)

### 1. Text images or narration images are coarse (Partially verified (v43.12; check-in cook validation); improvement on a real mobile device is unconfirmed)
- UEFN images **must be streamable**. Turning `Never Stream` on gives "Texture needs to support streaming" in the check-in cook validation.
- Texture groups: images in the UI group are basically not streamed and always appear sharpest (Epic's "Textures Best Practices in Fortnite"; under 2048, power of two not required). Other groups such as World forbid `Never Stream` and require mips, and violating this is a cook error. If a text image made in World is coarse, change it to the UI group. Non-streaming images count toward the island-wide memory limit (even an image of about 4 MB).
- Changing LOD Bias / LOD Group also affects PC. Avoid it when you want to improve only mobile.
- Instead of a 4096 text image, there is a method using a 2048-class SDF (distance image; each pixel stores the distance from the edge as 0.5 ± d/24), imported with Grayscale compression, sRGB off and LOD bias 0, and cut out in the material by clamping `(d−0.5)/(|DDX d|+|DDY d|)+0.5` to 0–1.
- When importing under the same name as an existing asset, textures could be "replaced with the same name" (`SoundWaveToolset.ImportFile` cannot overwrite existing assets; [AudioDevices](AudioDevices.md)). For localized textures, replace only the contents at the same path and name ([UITextLocalization](UITextLocalization.md)).

### 2. Coarseness or banding in a sky cubemap (Partially verified (v43.12, editor and cook records); not confirmed on a real mobile device)
- In the sky material, setting Float Precision Mode to Full (mobile default is 16 bit) and Compression Quality to Highest (ASTC blocks become finer; PC's BC is unaffected) is expected to improve only mobile without changing PC's look (Unverified: the mobile appearance was not checked).
- Putting a large `sin` value (such as time × 12) into the random number breaks lines at the cell boundaries and makes mobile coarse. Build it from small integers 0–63 only (Unverified).
- The mobile (ES3_1) sky differed between a build that smoothly compresses the bright end via another path and one without it. For stacking Overlay, see [LightingAndNonLumen](LightingAndNonLumen.md).

### 3. A Niagara emitter appears on PC but not on mobile (Partially verified (v43.12; reading and fixing the editor settings; whether it now appears on a real mobile device is unconfirmed))
- The emitter's Platforms had `qualityLevelMask 0` (never show at any quality) for Mobile, IOS and Android. Fixed with `deviceProfileStates: []` and `qualityLevelMask: 31`. The author may have turned it off intentionally for weight, so if it is heavy, reduce the count for mobile only.
- Niagara's effect type `NET_All_Same` had no per-device culling.
- Contact glow via Distance Field is disabled on mobile (Unverified).

### 4. Only small meshes disappear (Unverified: assumed cause; one case turned out to have a different cause)
- With the initial project settings, small StaticMeshes can get `cached_max_draw_distance` (for example, a few thousand). In a session the draw distance shrinks with quality, and when the camera pulls back only those small objects vanish (the editor has a long distance so they appear). Skeletal meshes are 0 (not culled by distance).

### 5. Nanite meshes break or masks do not work
- Nanite meshes cannot be used on mobile and switch to LOD 1 and 2 (triangles 1/2 and 1/4) (Unverified: no record of the basis). Flat text logos are suspected to break and look vanished. Fix logos that appear small to LOD0 (`ForceLod0`) (Unverified: suspicion).
- **Nanite meshes ignore Opacity Mask (masks)** (Partially verified (v43.12, editor; before/after comparison of screenshots); `r.Nanite.AllowProgrammableRaster=0`). To break up an edge with a mask, set the placed object to "do not use Nanite". Boards with a mask (Nanite on) may have the same problem.
- Even when changing Opaque → Masked with a script, the material's internal "masked but may be treated as opaque" flag is not recomputed and `get_blend_mode` stays Opaque in some cases (Unverified: it appears not readable or writable from Python or MCP. The expectation is that changing the blend mode in the material editor and back, then applying and saving, recomputes it).

### 6. Body textures are blurry (Unverified: assumed cause)
- Many textures had LOD bias 1 (always used one level smaller). Setting it to 0 is expected to increase GPU memory by that amount.

### 7. Scaling UI makes text blurry only on mobile (Partially verified (v43.12; a report from a real device and an explanation of the mechanism))
- `RenderTransform` Scale draws the text at its original size and then stretches it as a picture. Cards and lists scaled 1.5x or 2x for touch were blurry. **Raise the font size and field sizes and rewrite with Scale 1.0** ([UMGHitTestAndLayout](UMGHitTestAndLayout.md)).

### 8. At low quality the original board vanishes and the duplicate does not appear (Unverified: suspicion)
- With the quality manager actor's High / Low switching, the duplicate's material is suspected not to be drawn. Do the switching on the scene side; the quality switch inside materials is not used ([LightingAndNonLumen](LightingAndNonLumen.md)).

## Anti-patterns
- Seeing mobile coarseness and changing LOD Bias or LOD Group (it affects PC too).
- Fixing on a single cause and not investigating the others (there are cases where the assumed cause was wrong).
- Treating something as verified from the editor's mobile preview alone.

## Related
- [LightingAndNonLumen](LightingAndNonLumen.md)
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md)
- [UITextLocalization](UITextLocalization.md)
- [AudioDevices](AudioDevices.md)
