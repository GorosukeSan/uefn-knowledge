# day_sequence_device

> Summary: Controls the light and atmosphere of the whole island: time of day, sun, fog, sky and clouds. Every value can be read and written from Verse, so you can also change them little by little.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when the sky should follow the game, such as a horror island that moves from dusk to night, or fog that thickens when the boss appears.

The change is visible to everyone, or only to players inside an area if you give the device one. To show different players different screens, use [post_process_device](../post_process_device/README.md). If the look never changes, set it in the Details panel; no code is needed.

## How to use it
Over five minutes, this example moves from 18:00 to 24:00 and thickens the fog as the night goes on.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

nightfall_device := class(creative_device):

    @editable
    Sky:day_sequence_device = day_sequence_device{}

    @editable
    NightfallSeconds:float = 300.0

    @editable
    FinalFogDensity:float = 2.0

    OnBegin<override>()<suspends>:void =
        # Make the time and fog values take effect
        set Sky.DayNightCycleMode = day_night_cycle_mode.FixedTime
        set Sky.ShouldOverrideFog = true
        set Sky.IsFogEnabled = true

        StartTime := GetSimulationElapsedTime()
        loop:
            Elapsed := GetSimulationElapsedTime() - StartTime
            # Goes from 0.0 to 1.0
            Progress := Min(1.0, Elapsed / NightfallSeconds)
            set Sky.DayNightCycleTime = 18.0 + 6.0 * Progress
            set Sky.FogDensity = FinalFogDensity * Progress
            if (Progress >= 1.0):
                break
            Sleep(0.5)
```

Two things have to be set up before the values take effect.

- To use the time, set `DayNightCycleMode` to `FixedTime`, `StartAtSpecifiedTime` or `LocalFixedTime`. In other modes, `DayNightCycleTime` is not used ([day_night_cycle_mode](../day_night_cycle_mode/README.md)).
- To use the values for the sun, fog and so on, set the switch for that group to `true`. Writing fog values changes nothing while `ShouldOverrideFog` is `false`.

| What to change | Set this to `true` first |
| --- | --- |
| Sunlight (`Sunlight…`, `IsSun…`) | `ShouldOverrideSunlight` |
| Fog (`Fog…`, `SecondaryFog…`, `SunlightVolumetricScattering`) | `ShouldOverrideFog` |
| Ambient light from the sky (`Skylight…`) | `ShouldOverrideSkylight` |
| Sky colors, the look of the sun and moon, stars | `ShouldOverrideSky` |
| Clouds (`Cloud…`) | `ShouldOverrideCloud` |

### Switching smoothly
`FadeIn` and `FadeOut` bring in or take out everything this device does. Place one device for day and one for night, and call `FadeOut` on the night device at the start. Calling `FadeIn` on it later switches to night without moving each value. When both are active, the settings of the one with the higher `Priority` go on top.

`FadeSpeed` is a speed multiplier, not seconds. `1.0` is the default and `0.0` stops a fade midway.

### Limiting it to an area
Set `IsVolumeEnabled` to `true` to apply it only inside the box given by `VolumeExtent`. `BlendMode` decides how the edge blends ([day_sequence_blend_mode](../day_sequence_blend_mode/README.md)). `VolumeExtent` is in centimeters, while the Details panel shows the same options in meters.

## Behavior and notes
- Values set from Verse last until the round ends. After that the Details panel settings return, so write them again at the start of the next round.
- Set what players should see the moment they spawn in the Details panel, and apply Verse changes from `OnBegin`.
- Numbers outside a field's range are clamped to its limits, except for the two rotation angles, which wrap around 0–360. `NaN` and `Inf` are ignored.
- Available for projects uploaded with v43.10 or later.
- Turning off the sun alone does not make the island dark. See [how to create darkness](../../../uefn/03_UI_Presentation/DarknessAndFlashlight.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
# Controls the lighting and atmosphere of your island over time. You can fade in and out the device's visual effects, and toggle individual components like fog, sun, skylight, sky atmosphere, skybox, and clouds based on the device's override settings. Values set from Verse are sent to every player and replace the Details panel settings until the round ends, then the device returns to those settings. Set the look players should see at spawn in the Details panel and apply Verse changes in `OnBegin`.
day_sequence_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enables this device.
    Enable<override>():void = external {}

    # Disables this device.
    Disable<override>():void = external {}

    # Succeeds if this device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Fades in this device's visual effects at the speed set by `FadeSpeed`.
    FadeIn<public>():void = external {}

    # Fades out this device's visual effects at the speed set by `FadeSpeed`.
    FadeOut<public>():void = external {}

    # Maps to the device option for *Day Night Cycle Mode*.How this device controls the day/night cycle time.
    var DayNightCycleMode<public>:day_night_cycle_mode = external {}

    # Maps to the device option for *Day Night Cycle Time*.Time of day in hours from `0.0` to `24.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Used when `DayNightCycleMode` is `FixedTime`, `StartAtSpecifiedTime` or `LocalFixedTime`.
    var DayNightCycleTime<public>:float = external {}

    # Maps to the device option for *Priority*.Priority of this device relative to other Day Sequence devices. Settings of a device with a higher priority are applied on top of those with a lower priority.
    var Priority<public>:int = external {}

    # Maps to the device option for *Fade Speed*.Unitless speed multiplier for `FadeIn` and `FadeOut`, `1.0` is the device default. `0.0` stops a fade from progressing. Setting it to `NaN`, `Inf` or `-Inf` is ignored.
    var FadeSpeed<public>:float = external {}

    # Maps to the device option for *Use Volume*.If `true`, this device only applies its settings inside its volume, blended according to `BlendMode`.
    var IsVolumeEnabled<public>:logic = external {}

    # Maps to the device option for *Blending*.How this device blends its settings at the volume boundary. Only used when `IsVolumeEnabled` is `true`.
    var BlendMode<public>:day_sequence_blend_mode = external {}

    # Maps to the device option for *Blend Distance*.Distance in centimeters from the volume boundary over which the settings are blended, from `0.0` to `1000000.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `BlendMode` is `Volume`.
    var BlendDistance<public>:float = external {}

    # Maps to the device option for *Blend Time*.Time in seconds over which the settings are blended, from `0.0` to `1000000.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `BlendMode` is `Volume` or `Time`.
    var BlendTime<public>:float = external {}

    # Maps to the device options *Volume Extent X*, *Volume Extent Y* and *Volume Extent Z*.Size of the trigger volume in centimeters along the Forward, Left and Up axes, `0.0` or more per axis. The Details panel shows these options in meters. Values below `0.0` are clamped to `0.0`. `0.0` on an axis shrinks the volume to 5 centimeters on that axis. A value with a `NaN`, `Inf` or `-Inf` component is ignored. Only used when `IsVolumeEnabled` is `true`.
    var VolumeExtent<public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # Maps to the device option for *Override Sunlight*.If `true`, the sunlight settings of this device are applied.
    var ShouldOverrideSunlight<public>:logic = external {}

    # Maps to the device option for *Enable Sun Component*.If `true`, the sun component of this device is enabled. Only used when `ShouldOverrideSunlight` is `true`.
    var IsSunEnabled<public>:logic = external {}

    # Maps to the device option for *Sunlight Intensity*.Intensity of the sunlight in lux, `0.0` or more. Values below `0.0` are clamped to `0.0`. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideSunlight` is `true`.
    var SunlightIntensity<public>:float = external {}

    # Maps to the device option for *Sunlight Color*.Color of the sunlight. A color with a `NaN`, `Inf` or `-Inf` channel is ignored. Only used when `ShouldOverrideSunlight` is `true`.
    var SunlightColor<public>:color = external {}

    # Maps to the device option for *Enable Sun Flare*.If `true`, the sun flare is enabled. Only used when `ShouldOverrideSunlight` is `true`.
    var IsSunFlareEnabled<public>:logic = external {}

    # Maps to the device option for *Sunlight Rotation Z*.Rotation of the sunlight around the Z axis in degrees. Values outside `0.0` to `360.0` wrap around. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideSunlight` is `true`.
    var SunlightRotationZ<public>:float = external {}

    # Maps to the device option for *Sunlight Rotation X*.Rotation of the sunlight around the X axis in degrees. Values outside `0.0` to `360.0` wrap around. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideSunlight` is `true`.
    var SunlightRotationX<public>:float = external {}

    # Maps to the device option for *Override Fog*.If `true`, the fog settings of this device are applied.
    var ShouldOverrideFog<public>:logic = external {}

    # Maps to the device option for *Enable Fog Component*.If `true`, the fog component of this device is enabled. Only used when `ShouldOverrideFog` is `true`.
    var IsFogEnabled<public>:logic = external {}

    # Maps to the device option for *Fog Density*.Unitless density of the fog from `0.0` to `10.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideFog` is `true`.
    var FogDensity<public>:float = external {}

    # Maps to the device option for *Fog Color*.Color of the fog. A color with a `NaN`, `Inf` or `-Inf` channel is ignored. Only used when `ShouldOverrideFog` is `true`.
    var FogColor<public>:color = external {}

    # Maps to the device option for *Fog Height Falloff*.Unitless rate at which the fog density falls off with height, from `0.0` to `2.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideFog` is `true`.
    var FogHeightFalloff<public>:float = external {}

    # Maps to the device option for *Fog Directional Inscattering Color*.Color of the fog inscattering towards the sun. A color with a `NaN`, `Inf` or `-Inf` channel is ignored. Only used when `ShouldOverrideFog` is `true`.
    var FogDirectionalInscatteringColor<public>:color = external {}

    # Maps to the device option for *Fog Max Opacity*.Maximum opacity of the fog from `0.0` to `1.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideFog` is `true`.
    var FogMaxOpacity<public>:float = external {}

    # Maps to the device option for *Secondary Fog Density*.Unitless density of the secondary fog layer from `0.0` to `10.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideFog` is `true`.
    var SecondaryFogDensity<public>:float = external {}

    # Maps to the device option for *Secondary Fog Falloff*.Unitless rate at which the secondary fog density falls off with height, from `0.0` to `2.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideFog` is `true`.
    var SecondaryFogFalloff<public>:float = external {}

    # Maps to the device option for *Secondary Fog Offset*.Height offset of the secondary fog layer in centimeters, relative to the device. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideFog` is `true`.
    var SecondaryFogOffset<public>:float = external {}

    # Maps to the device option for *Sunlight Volumetric Scattering*.Unitless intensity of the volumetric scattering of the sunlight in the fog, `0.0` or more. Values below `0.0` are clamped to `0.0`. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideFog` is `true`.
    var SunlightVolumetricScattering<public>:float = external {}

    # Maps to the device option for *Override Skylight*.If `true`, the skylight settings of this device are applied.
    var ShouldOverrideSkylight<public>:logic = external {}

    # Maps to the device option for *Enable Skylight Component*.If `true`, the skylight component of this device is enabled. Only used when `ShouldOverrideSkylight` is `true`.
    var IsSkylightEnabled<public>:logic = external {}

    # Maps to the device option for *Skylight Intensity*.Unitless intensity scale of the skylight, `0.0` or more. Values below `0.0` are clamped to `0.0`. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideSkylight` is `true`.
    var SkylightIntensity<public>:float = external {}

    # Maps to the device option for *Skylight Color*.Color of the skylight. A color with a `NaN`, `Inf` or `-Inf` channel is ignored. Only used when `ShouldOverrideSkylight` is `true`.
    var SkylightColor<public>:color = external {}

    # Maps to the device option for *Override Sky*.If `true`, the sky settings of this device are applied.
    var ShouldOverrideSky<public>:logic = external {}

    # Maps to the device option for *Enable Sky Atmosphere Component*.If `true`, the sky atmosphere component of this device is enabled. Only used when `ShouldOverrideSky` is `true`.
    var IsSkyAtmosphereEnabled<public>:logic = external {}

    # Maps to the device option for *Enable Skybox Component*.If `true`, the skybox component of this device is enabled. Only used when `ShouldOverrideSky` is `true`.
    var IsSkyboxEnabled<public>:logic = external {}

    # Maps to the device option for *Sky Gradient Blend*.How strongly the sky gradient colors blend onto the sky, from `0.0` to `5.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideSky` is `true`.
    var SkyGradientBlend<public>:float = external {}

    # Maps to the device option for *Sky Gradient Low Color*.Color of the sky gradient near the horizon. A color with a `NaN`, `Inf` or `-Inf` channel is ignored. Only used when `ShouldOverrideSky` is `true`.
    var SkyGradientLowColor<public>:color = external {}

    # Maps to the device option for *Sky Gradient Mid Color*.Color of the sky gradient between the horizon and the zenith. A color with a `NaN`, `Inf` or `-Inf` channel is ignored. Only used when `ShouldOverrideSky` is `true`.
    var SkyGradientMidColor<public>:color = external {}

    # Maps to the device option for *Sky Gradient High Color*.Color of the sky gradient at the zenith. A color with a `NaN`, `Inf` or `-Inf` channel is ignored. Only used when `ShouldOverrideSky` is `true`.
    var SkyGradientHighColor<public>:color = external {}

    # Maps to the device option for *Sun Size*.Unitless size of the sun disc in the sky, `0.0` or more. Values below `0.0` are clamped to `0.0`. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideSky` is `true`.
    var SunSize<public>:float = external {}

    # Maps to the device option for *Sun Intensity*.Unitless intensity of the sun disc in the sky, `0.0` or more. Values below `0.0` are clamped to `0.0`. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideSky` is `true`.
    var SunIntensity<public>:float = external {}

    # Maps to the device option for *Sun Color*.Color of the sun disc in the sky. A color with a `NaN`, `Inf` or `-Inf` channel is ignored. Only used when `ShouldOverrideSky` is `true`.
    var SunColor<public>:color = external {}

    # Maps to the device option for *Custom Sun Color Blend*.Blend between the default sun disc color and `SunColor`, `0.0` or more, `1.0` fully replaces the default color. Values below `0.0` are clamped to `0.0`. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideSky` is `true`.
    var CustomSunColorBlend<public>:float = external {}

    # Maps to the device option for *Moon Size*.Unitless size of the moon in the sky from `0.0` to `1.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideSky` is `true`.
    var MoonSize<public>:float = external {}

    # Maps to the device option for *Moon Intensity*.Unitless intensity of the moon in the sky, `0.0` or more. Values below `0.0` are clamped to `0.0`. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideSky` is `true`.
    var MoonIntensity<public>:float = external {}

    # Maps to the device option for *Moon Color*.Color of the moon in the sky. A color with a `NaN`, `Inf` or `-Inf` channel is ignored. Only used when `ShouldOverrideSky` is `true`.
    var MoonColor<public>:color = external {}

    # Maps to the device option for *Moon Halo Size*.Unitless size of the halo around the moon, `0.0` or more. Values below `0.0` are clamped to `0.0`. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideSky` is `true`.
    var MoonHaloSize<public>:float = external {}

    # Maps to the device option for *Moon Halo Intensity*.Unitless intensity of the halo around the moon, `0.0` or more. Values below `0.0` are clamped to `0.0`. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideSky` is `true`.
    var MoonHaloIntensity<public>:float = external {}

    # Maps to the device option for *Star Brightness*.Unitless brightness of the stars from `0.0` to `20.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideSky` is `true`.
    var StarBrightness<public>:float = external {}

    # Maps to the device option for *Override Clouds*.If `true`, the cloud settings of this device are applied.
    var ShouldOverrideCloud<public>:logic = external {}

    # Maps to the device option for *Cloud Light Color*.Color of the lit side of the clouds. A color with a `NaN`, `Inf` or `-Inf` channel is ignored. Only used when `ShouldOverrideCloud` is `true`.
    var CloudLightColor<public>:color = external {}

    # Maps to the device option for *Cloud Shadow Color*.Color of the shadowed side of the clouds. A color with a `NaN`, `Inf` or `-Inf` channel is ignored. Only used when `ShouldOverrideCloud` is `true`.
    var CloudShadowColor<public>:color = external {}

    # Maps to the device option for *Cloud Lighting Brightness*.Unitless brightness of the cloud lighting, `0.0` or more. Values below `0.0` are clamped to `0.0`. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideCloud` is `true`.
    var CloudLightingBrightness<public>:float = external {}

    # Maps to the device option for *Cloud Coverage*.Cloud coverage from `0.0` (no clouds) to `1.0` (full coverage). Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideCloud` is `true`.
    var CloudCoverage<public>:float = external {}

    # Maps to the device option for *Cloud Size*.Unitless scale of the cloud shapes from `0.2` to `5.0`, `1.0` is the device default. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideCloud` is `true`.
    var CloudSize<public>:float = external {}

    # Maps to the device option for *Cloud Opacity*.Opacity of the clouds from `0.0` to `1.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideCloud` is `true`.
    var CloudOpacity<public>:float = external {}

    # Maps to the device option for *Cloud Speed*.Unitless speed multiplier of the cloud movement, `0.0` or more, `1.0` is the device default. Values below `0.0` are clamped to `0.0`. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideCloud` is `true`.
    var CloudSpeed<public>:float = external {}

    # Maps to the device option for *Cloud Direction X*.X component of the direction in which the clouds move, from `-1.0` to `1.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideCloud` is `true`.
    var CloudDirectionX<public>:float = external {}

    # Maps to the device option for *Cloud Direction Y*.Y component of the direction in which the clouds move, from `-1.0` to `1.0`. Values outside the range are clamped. Setting it to `NaN`, `Inf` or `-Inf` is ignored. Only used when `ShouldOverrideCloud` is `true`.
    var CloudDirectionY<public>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `DayNightCycleMode` | `var day_night_cycle_mode` | How this device controls the day/night cycle time ([day_night_cycle_mode](../day_night_cycle_mode/README.md)). |
| `DayNightCycleTime` | `var float` | Time of day in hours from `0.0` to `24.0`. Used when `DayNightCycleMode` is `FixedTime`, `StartAtSpecifiedTime` or `LocalFixedTime`. |
| `Priority` | `var int` | Priority of this device relative to other Day Sequence devices. Higher ones are applied on top. |
| `FadeSpeed` | `var float` | Speed multiplier for `FadeIn` and `FadeOut`. `1.0` is the default and `0.0` stops a fade from progressing. |
| `IsVolumeEnabled` | `var logic` | If `true`, this device only applies its settings inside its volume. |
| `BlendMode` | `var day_sequence_blend_mode` | How this device blends its settings at the volume boundary. Only used when `IsVolumeEnabled` is `true` ([day_sequence_blend_mode](../day_sequence_blend_mode/README.md)). |
| `BlendDistance` | `var float` | Distance in centimeters from the boundary over which the settings are blended, from `0.0` to `1000000.0`. Only used when `BlendMode` is `Volume`. |
| `BlendTime` | `var float` | Time in seconds over which the settings are blended, from `0.0` to `1000000.0`. Only used when `BlendMode` is `Volume` or `Time`. |
| `VolumeExtent` | `var (/Verse.org/SpatialMath:)vector3` | Size of the volume in centimeters along the Forward, Left and Up axes. The Details panel shows it in meters. `0.0` on an axis becomes 5 centimeters. |
| `ShouldOverrideSunlight` | `var logic` | If `true`, the sunlight settings of this device are applied. |
| `IsSunEnabled` | `var logic` | If `true`, the sun component of this device is enabled. |
| `SunlightIntensity` | `var float` | Intensity of the sunlight in lux, `0.0` or more. |
| `SunlightColor` | `var color` | Color of the sunlight. |
| `IsSunFlareEnabled` | `var logic` | If `true`, the sun flare is enabled. |
| `SunlightRotationZ` | `var float` | Rotation of the sunlight around the Z axis in degrees. Values outside `0.0` to `360.0` wrap around. |
| `SunlightRotationX` | `var float` | Rotation of the sunlight around the X axis in degrees. Values outside `0.0` to `360.0` wrap around. |
| `ShouldOverrideFog` | `var logic` | If `true`, the fog settings of this device are applied. |
| `IsFogEnabled` | `var logic` | If `true`, the fog component of this device is enabled. |
| `FogDensity` | `var float` | Unitless density of the fog from `0.0` to `10.0`. |
| `FogColor` | `var color` | Color of the fog. |
| `FogHeightFalloff` | `var float` | Unitless rate at which the fog density falls off with height, from `0.0` to `2.0`. |
| `FogDirectionalInscatteringColor` | `var color` | Color of the fog inscattering towards the sun. |
| `FogMaxOpacity` | `var float` | Maximum opacity of the fog from `0.0` to `1.0`. |
| `SecondaryFogDensity` | `var float` | Unitless density of the secondary fog layer from `0.0` to `10.0`. |
| `SecondaryFogFalloff` | `var float` | Unitless rate at which the secondary fog density falls off with height, from `0.0` to `2.0`. |
| `SecondaryFogOffset` | `var float` | Height offset of the secondary fog layer in centimeters, relative to the device. |
| `SunlightVolumetricScattering` | `var float` | Unitless intensity of the volumetric scattering of the sunlight in the fog, `0.0` or more. |
| `ShouldOverrideSkylight` | `var logic` | If `true`, the skylight settings of this device are applied. |
| `IsSkylightEnabled` | `var logic` | If `true`, the skylight component of this device is enabled. |
| `SkylightIntensity` | `var float` | Unitless intensity scale of the skylight, `0.0` or more. |
| `SkylightColor` | `var color` | Color of the skylight. |
| `ShouldOverrideSky` | `var logic` | If `true`, the sky settings of this device are applied. |
| `IsSkyAtmosphereEnabled` | `var logic` | If `true`, the sky atmosphere component of this device is enabled. |
| `IsSkyboxEnabled` | `var logic` | If `true`, the skybox component of this device is enabled. |
| `SkyGradientBlend` | `var float` | How strongly the sky gradient colors blend onto the sky, from `0.0` to `5.0`. |
| `SkyGradientLowColor` | `var color` | Color of the sky gradient near the horizon. |
| `SkyGradientMidColor` | `var color` | Color of the sky gradient between the horizon and the zenith. |
| `SkyGradientHighColor` | `var color` | Color of the sky gradient at the zenith. |
| `SunSize` | `var float` | Unitless size of the sun disc in the sky, `0.0` or more. |
| `SunIntensity` | `var float` | Unitless intensity of the sun disc in the sky, `0.0` or more. |
| `SunColor` | `var color` | Color of the sun disc in the sky. |
| `CustomSunColorBlend` | `var float` | Blend between the default sun disc color and `SunColor`, `0.0` or more, `1.0` fully replaces the default color. |
| `MoonSize` | `var float` | Unitless size of the moon in the sky from `0.0` to `1.0`. |
| `MoonIntensity` | `var float` | Unitless intensity of the moon in the sky, `0.0` or more. |
| `MoonColor` | `var color` | Color of the moon in the sky. |
| `MoonHaloSize` | `var float` | Unitless size of the halo around the moon, `0.0` or more. |
| `MoonHaloIntensity` | `var float` | Unitless intensity of the halo around the moon, `0.0` or more. |
| `StarBrightness` | `var float` | Unitless brightness of the stars from `0.0` to `20.0`. |
| `ShouldOverrideCloud` | `var logic` | If `true`, the cloud settings of this device are applied. |
| `CloudLightColor` | `var color` | Color of the lit side of the clouds. |
| `CloudShadowColor` | `var color` | Color of the shadowed side of the clouds. |
| `CloudLightingBrightness` | `var float` | Unitless brightness of the cloud lighting, `0.0` or more. |
| `CloudCoverage` | `var float` | Cloud coverage from `0.0` (no clouds) to `1.0` (full coverage). |
| `CloudSize` | `var float` | Unitless scale of the cloud shapes from `0.2` to `5.0`, `1.0` is the device default. |
| `CloudOpacity` | `var float` | Opacity of the clouds from `0.0` to `1.0`. |
| `CloudSpeed` | `var float` | Unitless speed multiplier of the cloud movement, `0.0` or more, `1.0` is the device default. |
| `CloudDirectionX` | `var float` | X component of the direction in which the clouds move, from `-1.0` to `1.0`. |
| `CloudDirectionY` | `var float` | Y component of the direction in which the clouds move, from `-1.0` to `1.0`. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `IsEnabled` | Succeeds if this device is enabled, fails if it's disabled. |
| `FadeIn` | Fades in this device's visual effects at the speed set by `FadeSpeed`. |
| `FadeOut` | Fades out this device's visual effects at the speed set by `FadeSpeed`. |

## Related
- [Darkness and a flashlight](../../../uefn/03_UI_Presentation/DarknessAndFlashlight.md)
- [Lighting](../../../uefn/03_UI_Presentation/LightingAndNonLumen.md)
