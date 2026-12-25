# Checklist for Things That Disappear, Get Coarse or Go Dark on Mobile

> Summary: What to check when something is correct on PC but text or sky is coarse, effects do not appear, small objects vanish or logos break only on mobile (phones, low quality). Eliminate the candidate causes from the top. Textures must not use `Never Stream` (it fails the check-in cook), Niagara emitter Platforms settings, Nanite ignores Opacity Mask, `RenderTransform` Scale blurs text, and so on.
> Applies to: UEFN v43.12

## Problem / Background
- Mobile differs from PC in texture streaming, LOD, material precision, draw distance and the handling of Nanite.
- Even though the editor has a "mobile preview", it does not necessarily match a real device. **There is not always a single cause, so check the items that apply one by one.**

## Solution (checklist)

### 1. Text images or narration images are coarse
- UEFN images **must be streamable**. Turning `Never Stream` on gives "Texture needs to support streaming" in the check-in cook validation.
- Texture groups: images in the UI group are basically not streamed and always appear sharpest (Epic's "Textures Best Practices in Fortnite"; under 2048, power of two not required). Other groups such as World forbid `Never Stream` and require mips, and violating this is a cook error. If a text image made in World is coarse, change it to the UI group. Non-streaming images count toward the island-wide memory limit (even an image of about 4 MB).
- Changing LOD Bias / LOD Group also affects PC. Avoid it when you want to improve only mobile.
- Instead of a 4096 text image, there is a method using a 2048-class SDF (distance image; each pixel stores the distance from the edge as 0.5 ± d/24), imported with Grayscale compression, sRGB off and LOD bias 0, and cut out in the material by clamping `(d−0.5)/(|DDX d|+|DDY d|)+0.5` to 0–1.
- When importing under the same name as an existing asset, textures are replaced (`SoundWaveToolset.ImportFile` cannot overwrite existing assets; [Audio Devices](AudioDevices.md)). For localized textures, replace only the contents at the same path and name ([UI text and localization](UITextLocalization.md)).

### 2. Coarseness or banding in a sky cubemap
- In the sky material, set Float Precision Mode to Full (mobile default is 16 bit) and Compression Quality to Highest. ASTC blocks become finer; PC's BC is unaffected.
- The mobile (ES3_1) sky looks different between a build that smoothly compresses the bright end via another path and one without it. For stacking Overlay, see [Lighting, Exposure and Per-Quality Switching](LightingAndNonLumen.md).

### 3. A Niagara emitter appears on PC but not on mobile
- If the emitter's Platforms have `qualityLevelMask 0` (never show at any quality) for Mobile, IOS and Android, it does not appear on mobile. `deviceProfileStates: []` and `qualityLevelMask: 31` make it show at every quality. If it is heavy, reduce the count for mobile only.
- Niagara's effect type `NET_All_Same` has no per-device culling.

### 4. Only small meshes disappear
- Check `cached_max_draw_distance` on small StaticMeshes. If it holds a value, the mesh is not drawn once the camera is farther than that distance. With 0 it is never culled by distance.

### 5. Nanite meshes break or masks do not work
- On devices that cannot use Nanite, a Nanite mesh is drawn with its fallback mesh (Unreal Engine documentation), which has fewer triangles. If fine shapes break, choose a Fallback Target in the mesh's Nanite settings and raise the share of triangles that remain (Fallback Triangle Percent).
- **Nanite meshes ignore Opacity Mask (masks)** (`r.Nanite.AllowProgrammableRaster=0`). To break up an edge with a mask, set the placed object to "do not use Nanite".

### 6. Body textures are blurry
- A texture with LOD bias 1 is always used one level smaller. Setting it to 0 restores the original resolution and uses that much more GPU memory.

### 7. Scaling UI makes text blurry only on mobile
- `RenderTransform` Scale draws the text at its original size and then stretches it as a picture. Cards and lists scaled 1.5x or 2x for touch become blurry. **Raise the font size and field sizes and rewrite with Scale 1.0** ([Why UMG cannot be pressed, drifts or blurs](UMGHitTestAndLayout.md)).

### 8. At low quality the original board vanishes and the duplicate does not appear
- When you prepare a duplicate for low quality, do the High / Low switching on the scene side. The quality switch inside materials is not used ([Lighting, Exposure and Per-Quality Switching](LightingAndNonLumen.md)).

## Anti-patterns
- Seeing mobile coarseness and changing LOD Bias or LOD Group (it affects PC too).
- Fixing on a single cause and not investigating the others.
- Judging from the editor's mobile preview alone. Look at a real device too.

## Related
- [Lighting, Exposure and Per-Quality Switching](LightingAndNonLumen.md)
- [Niagara and Character-Following VFX](NiagaraAndCharacterVFX.md)
- [Why UMG cannot be pressed, drifts or blurs](UMGHitTestAndLayout.md)
- [UI text and localization](UITextLocalization.md)
- [Audio Devices](AudioDevices.md)
