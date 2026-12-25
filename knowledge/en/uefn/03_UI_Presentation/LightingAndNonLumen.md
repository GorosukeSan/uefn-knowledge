# Lighting, Exposure and Per-Quality Switching (Non-Lumen and Lumen)

> Summary: Rules for designing lights, sky, exposure and post-process scope so that low/medium quality (non-Lumen) and high quality (Lumen) look alike. Lights, sky, sun, exposure and fog are one per map and apply to everyone's screen. Non-Lumen looks darker with the same light settings, so you need per-quality light switching and a correction for self-lit things (Unlit, Emissive). The editor's non-Lumen view cannot be used to judge brightness.
> Applies to: UEFN v43.12

## Problem / Background
- Lumen (high quality) bounces indirect light, so non-Lumen (low/medium) looks darker with the same light settings.
- The manager actor that decides exposure switches values by quality (for example, non-Lumen and Lumen differ by about 2 stops of manual exposure, roughly 4x in brightness).
- Lights, sky, sun, exposure and fog are one per map and apply **to everyone's screen**. Writing a value from a sequence also affects people who are not watching that sequence.

## Solution

### 1. Switch non-Lumen-only lights with per-quality visibility flags
- Give each row of the list in Epic's standard quality-switching actor (`BP_LightingScalabilityManager`) visibility flags for low / medium / high / epic / cinematic. Lumen lights are High and above; duplicated lights for non-Lumen are Low / Medium only.
- Save non-Lumen lights with Visible off and Hidden in Game in the editor, Stationary / Movable, no shadows, and brighter values than the Lumen ones.
- Brightness guideline: even for a light (RectLight) whose pixel values matched Lumen, a few times brighter looked right to human eyes. **Prefer human judgment over pixel values.**
- Pitfalls:
  - The manager actor rewrites lights' Visible / Hidden in Game according to quality even in the editor. Saving with quality left on Low mixes the settings. **Set it back to Epic before saving.** If you turn a light on by hand to check, it can stay on even at High.
  - When rewriting the list, "empty it once and then fill it" (changing the element count and contents at the same time errors).
  - Naming right after duplicating in Python errors. Set labels, folders and the list through MCP (`ActorToolset.SetLabel` / `LevelToolset.SetActorFolder` / `ObjectToolset.SetProperties`).
  - Duplicating the manager actor leaves the copy pointing at the original lights. Repoint it.
  - If a parent/child's referenced light is in a different Data Layer, the World Partition validation at check-in fails.

### 2. Match the lighting channel the character receives with the light's channel
- If the character (skeletal mesh) is only on lighting channel 1 and the non-Lumen sun is only on channel 0, the sun does not hit and the face goes black (in Lumen it was only visible through indirect light).
- Isolation: add channel 0 to just one target and compare in a live session. If it becomes visible, the cause is the light (channel), not the material.
- Fix: make the sun that the quality manager lights only at Low / Medium use channels 0+1 (it stays off in Lumen, so the look does not change). Adding a nearby spotlight had only a weak effect in non-Lumen in a v43.10 session.

### 3. Only "self-lit" things go dark: per-quality duplicate materials or scoped exposure
- Lit objects can be adjusted with non-Lumen lights. Unlit / Emissive skies, boards and beams, however, take the exposure difference (about 4x) directly as darkness.
- Fixes: (a) make a duplicate material with its brightness gain raised by the exposure difference, show the duplicate only at Low / Medium via the quality manager actor, and the original at High and above. (b) Override exposure with a scoped post process (place it with weight 0 and enable it from a sequence). With many shared materials, "fix each material" ends up being skipped.
- Even with non-Lumen in the editor, `r.MaterialQualityLevel` stays at 3 (high), and the quality switch inside materials (Low / Medium) is not used. **Do the switching on the scene side.**
- Additive Unlit beams add up in brightness when stacked at the same position.
- `Blend_Overlay` has no clamp and breaks down when the source color exceeds 0.5. Raising only the source brightness does not give the same picture; **apply the gain after overlaying**.
- Haze (the emissive color of a `LocalFogVolume`) can be used to compensate dark things in non-Lumen, which has no reflections.

### 4. The editor's non-Lumen view cannot be used to judge brightness
- Inside a fixed-exposure post process volume, the editor's GI Medium blows out regardless of sky and sun values, while a live session with the same values is dark (v43.00).
- `SceneCaptureToolset.Capture` has post-process exposure different from the screen and cannot be used for measuring. Tune brightness by "change values, Push, and look in a live session". While a person cannot check, do not rely only on values an AI can measure (pixel values); the person's judgment is final ([Post process and screen effects](PostProcessAndScreenEffects.md)).
- With fixed-exposure post processing, the extra brightness given to non-Lumen lights directly becomes blown-out highlights.

### 5. Lights, sky, exposure and fog are one per map and shared by everyone. Restore them after changing in a sequence
- The sun, sky light, sky sphere (display, multiplier) and exponential fog density, when changed in a sequence, also affect people who are not watching. If there is no key restoring the original at the end of a section, or the next section lacks the same key, the screens of people who are not watching also go dark or white.
- Check: list whether show sequences **write map-wide lights, fog or sky**. Confine local ones to a scoped post process volume or a `LocalFogVolume` (it does not affect things outside the box). Attach the density key to `LocalFogVolumeComponent`; a key attached to the actor itself has no effect.
- For how to restore at the end, see [Why sequencer cutscenes break in a session](SequencerSessionBehavior.md).

## Anti-patterns
- Deciding brightness only from the editor's non-Lumen view or from pixel values.
- Saving with quality left on Low.
- Writing map-wide lights or fog from a show and not restoring them at the end.
- Assuming that a material's per-quality switch can separate Low / Medium (it has no effect in the editor).

## Related
- [Why sequencer cutscenes break in a session](SequencerSessionBehavior.md)
- [Post process and screen effects](PostProcessAndScreenEffects.md)
- [Checklist for Things That Disappear, Get Coarse or Go Dark on Mobile](MobileRenderingChecklist.md)
- [Writing Material Parameters from Verse](MaterialParametersFromVerse.md)
