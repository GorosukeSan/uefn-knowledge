# Make a pitch-dark scene lit only by a flickering flashlight

> Summary: For horror or stealth scenes, turn off the sun, sky and fog with the Day Sequence device, fix exposure to Manual, and use a `spot_light_component` as the flashlight. Turning off only the sun while exposure stays automatic does not give darkness. Also covers layering flicker, blinks and hand shake, and maps on dark scenes.
> Applies to: UEFN v44.00 | Confidence: Partially verified (editor captures; darkness, flicker and cost were not checked in a live session)

## Problem / Background
- Even with the sun off, the scene is not dark if the sky, skylight or fog remain.
- With auto exposure the dark picture is brightened to compensate, so it may not become dark.
- Lights, sky and exposure are shared by everyone and cannot differ per player ([LightingAndNonLumen](LightingAndNonLumen.md), section 5).

## Solution

### 1. Darken in two layers
1. In `day_sequence_device`, override and disable the sun, skylight, sky (atmosphere and skybox) and fog. Leave Use Volume off.
2. Place an Unbound post process volume with a high priority, set exposure to Manual, turn Apply Physical Camera Exposure off, and set compensation to 0.

- Set a look that should be dark from the start in the details panel (values written from Verse return to the details panel values at the end of the round, per the digest description).
- Unverified: writing this device's values through MCP left the editor view bright (even with `Preview In Editor` on). Whether it gets dark in a live session has not been checked.

### 2. To check darkness in the editor, temporarily hide the preview sky (Partially verified (v44.00, editor))
- The editor's sun and sky belong to a transient `DaySequenceActor` that is not saved in the level. Find its components with Python's `unreal.ObjectIterator(unreal.SceneComponent)`, call `set_visibility(False, False)`, capture, then restore. It does not appear in the actor list.
- Compare brightness by placing temporary spot lights with the same candela and angle as the real ones. **Always delete temporary lights before saving.**
- `CaptureEditorViewport` showed differences in exposure compensation (compared 0 and 2).

### 3. Attach a `spot_light_component` as a child of the body entity
- Guide values (exposure Manual, compensation 0): handheld 600 cd, radius 3500 cm, outer cone 24 degrees. At 900 cd a wall 3 m away was blown out. Enemies: 450 cd, outer cone 45 degrees.
- Set `CastShadows = true`. Without shadows light passes through walls.
- Put the light about 45 cm in front of the eyes. Inside the body it is darkened by the body's own shadow.
- Make it a child of the character entity and set, relative to the parent, the difference between view yaw and body yaw plus the view pitch. Let the parent handle following the body (whether there is lag is Unverified).
- The body changes when a character is eliminated, so remove the light when `IsActive[]` fails and attach it again when the character returns.
- For enemy lights, **derive the lit area from the sight range (angle and distance)**: players can see that "entering the light means being spotted", and the values are kept in one place.

(type-checked, v44.00)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Random }
using { /Verse.org/SpatialMath }

# Where: on an entity that follows the character. Creates a child entity with a light and makes it flicker
flashlight_component<public> := class<final_super>(component):
    @editable
    BaseIntensity:float = 600.0

    OnSimulate<override>()<suspends>:void =
        Lamp := entity{}
        Light := spot_light_component{Entity := Lamp}
        set Light.AttenuationRadius = option{3500.0}
        set Light.OuterConeAngleDegrees = 24.0
        set Light.CastShadows = true
        Lamp.AddComponents(array{Light})
        Entity.AddEntities(array{Lamp})
        # Remove the light when the component stops
        defer:
            Lamp.RemoveFromParent()
        Phase := GetRandomFloat(0.0, 6.28)
        loop:
            Time := GetSimulationElapsedTime() + Phase
            # Multiply sines with mismatched periods for an irregular flicker
            Wobble := Abs(Sin(Time * 7.3) * Sin(Time * 2.9))
            set Light.Intensity = BaseIntensity * (1.0 - 0.15 * Wobble)
            Sleep(0.05)
```

### 4. Layer three kinds of instability
- Fine flicker: multiply sines with mismatched periods and add a little randomness.
- Blinks: every 7-9 seconds on average, darken 2-5 times for 0.04-0.12 seconds each. Randomise the interval.
- Hand shake: add a sine of about 1 degree to the direction.
- Offset the phase per light; lights flickering in unison look fake.
- Update every 0.05 s for handheld lights and 0.1 s for enemies, and space updates further apart as the number grows (Unverified: the cost was not measured).
- Calling `GetRandomFloat` in a `class` field default gives V3582. Decide values at runtime and pass them in.

### 5. A dark scene needs light for the map too
- `map_capture_source` renders the actual scenery, so walls are expected to disappear from the map in darkness (Unverified). Placing Unlit planes facing only upward on top of walls gives a floor plan visible only from directly above.
- Planes on boxes lower than eye level look like they glow in the dark. Put them only on walls 3 m or taller.

### 6. To go from pitch dark to faintly visible, add weak light from above (Partially verified (v44.00, editor captures))
- Raising exposure compensation leaves unlit areas black and only blows out what the flashlight hits.
- Place one shadowless point light high up. Guide values (exposure Manual, compensation 0, height 60 m, radius 140 m): 1200 cd makes the floor barely visible, 2600 cd faintly shows floor and box shapes, 5000 cd is like a moonlit night. A 450 cd flashlight still stands out.
- The light comes from straight above, so wall faces stay dark.

## Anti-patterns
- Turning off only the sun and leaving exposure automatic.
- Saving without restoring the hidden sky or deleting temporary lights.
- Flickering every flashlight with the same formula and phase.

## Related
- [LightingAndNonLumen](LightingAndNonLumen.md)
- [MapVerseApi](MapVerseApi.md)
- [DepthScanWave](DepthScanWave.md)
