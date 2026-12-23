# Lighting, Exposure and Per-Quality Switching (Non-Lumen and Lumen)

> Summary: Rules for designing lights, sky, exposure and post-process scope so that low/medium quality (non-Lumen) and high quality (Lumen) look alike. Lights, sky, sun, exposure and fog are one per map and apply to everyone's screen. Non-Lumen looks darker with the same light settings, so you need per-quality light switching and a correction for self-lit things (Unlit, Emissive). The editor's non-Lumen view cannot be used to judge brightness.
> Applies to: UEFN v43.12 | Confidence: Partially verified (editor / live-session records; versions are noted per item)

## Problem / Background
- Lumen (high quality) bounces indirect light, so non-Lumen (low/medium) looks darker with the same light settings.
- The manager actor that decides exposure switches values by quality (for example, non-Lumen and Lumen differ by about 2 stops of manual exposure, roughly 4x in brightness).
- Lights, sky, sun, exposure and fog are one per map and apply **to everyone's screen**. Writing a value from a sequence also affects people who are not watching that sequence.

## Solution

### 1. Switch non-Lumen-only lights with per-quality visibility flags (Partially verified (v43.00, editor); final visual tuning is done in a live session)
- Give each row of the list in Epic's standard quality-switching actor (`BP_LightingScalabilityManager`) visibility flags for low / medium / high / epic / cinematic. Lumen lights are High and above; duplicated lights for non-Lumen are Low / Medium only.
- Save non-Lumen lights with Visible off and Hidden in Game in the editor, Stationary / Movable, no shadows, and brighter values than the Lumen ones.
- Brightness guideline: even for a light (RectLight) whose pixel values matched Lumen, a few times brighter looked right to human eyes. **Prefer human judgment over pixel values.**
- Pitfalls:
  - The manager actor rewrites lights' Visible / Hidden in Game according to quality even in the editor. Saving with quality left on Low mixes the settings. **Set it back to Epic before saving.** If you turn a light on by hand to check, it can stay on even at High.
  - When rewriting the list, "empty it once and then fill it" (changing the element count and contents at the same time errors).
  - Naming right after duplicating in Python errors. Set labels, folders and the list through MCP (`ActorToolset.SetLabel` / `LevelToolset.SetActorFolder` / `ObjectToolset.SetProperties`).
  - Duplicating the manager actor leaves the copy pointing at the original lights. Repoint it.
  - If a parent/child's referenced light is in a different Data Layer, the World Partition validation at check-in fails.

### 2. Match the lighting channel the character receives with the light's channel (Partially verified (v43.10, live session; down to the isolation method))
- If the character (skeletal mesh) is only on lighting channel 1 and the non-Lumen sun is only on channel 0, the sun does not hit and the face goes black (in Lumen it was only visible through indirect light).
- Isolation: add channel 0 to just one target and compare in a live session. If it becomes visible, the cause is the light (channel), not the material.
- Fix: make the sun that the quality manager lights only at Low / Medium use channels 0+1 (it stays off in Lumen, so the look does not change). Adding a nearby spotlight had only a weak effect in non-Lumen in a live session (reason not confirmed).

### 3. Only "self-lit" things go dark: per-quality duplicate materials or scoped exposure (Partially verified (v43.12, comparison of editor exposure values); how it looks on a mobile device is partly unconfirmed)
- Lit objects can be adjusted with non-Lumen lights. Unlit / Emissive skies, boards and beams, however, take the exposure difference (about 4x) directly as darkness.
- Fixes: (a) make a duplicate material with its brightness gain raised by the exposure difference, show the duplicate only at Low / Medium via the quality manager actor, and the original at High and above. (b) Override exposure with a scoped post process (place it with weight 0 and enable it from a sequence). With many shared materials, "fix each material" ends up being skipped.
- Even with non-Lumen in the editor, `r.MaterialQualityLevel` stays at 3 (high), and the quality switch inside materials (Low / Medium) is not used. **Do the switching on the scene side.**
- Additive Unlit beams add up in brightness when stacked at the same position.
- `Blend_Overlay` has no clamp and breaks down when the source color exceeds 0.5. Raising only the source brightness does not give the same picture; **apply the gain after overlaying**.
- Haze (the emissive color of a `LocalFogVolume`) can be used to compensate dark things in non-Lumen, which has no reflections.

### 4. The editor's non-Lumen view cannot be used to judge brightness (Verified (v43.00: editor and a live session))
- Inside a fixed-exposure post process volume, the editor's GI Medium blew out regardless of sky and sun values, while a live session with the same values was dark.
- `SceneCaptureToolset.Capture` has post-process exposure different from the screen and cannot be used for measuring. Tune brightness by "change values, Push, and look in a live session". While a person cannot check, do not rely only on values an AI can measure (pixel values); the person's judgment is final ([PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)).
- With fixed-exposure post processing, the extra brightness given to non-Lumen lights directly becomes blown-out highlights.

### 5. Lights, sky, exposure and fog are one per map and shared by everyone. Restore them after changing in a sequence (Partially verified (v43.10, live session))
- The sun, sky light, sky sphere (display, multiplier) and exponential fog density, when changed in a sequence, also affect people who are not watching. Bugs where the screens of people who were not watching went dark or white kept occurring because there was no key restoring the original at the end of a section, or the next section lacked the same key.
- Check: list whether show sequences **write map-wide lights, fog or sky**. Confine local ones to a scoped post process volume or a `LocalFogVolume` (it does not affect things outside the box). In one case a density key attached to the actor itself rather than to `LocalFogVolumeComponent` had no effect.
- For how to restore at the end, see [SequencerSessionBehavior](SequencerSessionBehavior.md).

### 6. Exposure manager actors collide (Unverified: cause investigation only)
- There are several exposure managers for Lumen; a map-wide (unbound), auto-exposure, priority-10 one collides at the same priority with the intended scoped, manual-exposure, priority-10 one. If the automatic one wins, exposure follows the screen brightness and the result is suspected to look whitish. It does not reproduce in the editor with both enabled=false (the mechanism enables them during play under Lumen).
- When removing an unnecessary manager actor, before deleting, back up the external actors and check references (search by UAID).

### 7. Change the shading direction of anime-style skins with a weak directional light (Unverified: public information from April 2026)
- The shadow direction on anime-style skins appeared to follow the directional light. Placing an entity with a `directional_light_component` whose `Illuminance` is about 0.01 and rotating it moved only the shading direction, with almost no change to the surrounding brightness.
- Whether it works together with a Day Sequence has not been checked.

## Anti-patterns
- Deciding brightness only from the editor's non-Lumen view or from pixel values.
- Saving with quality left on Low.
- Writing map-wide lights or fog from a show and not restoring them at the end.
- Assuming that a material's per-quality switch can separate Low / Medium (it has no effect in the editor).

## Related
- [SequencerSessionBehavior](SequencerSessionBehavior.md)
- [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)
- [MobileRenderingChecklist](MobileRenderingChecklist.md)
- [MaterialParametersFromVerse](MaterialParametersFromVerse.md)
