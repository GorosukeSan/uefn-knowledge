# day_sequence_device

> 要約: 時間経過に合わせて島のライティングと大気を制御するデバイス。視覚効果のフェードイン・アウトや個別の切り替えができる。`enableable` を実装する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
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

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DayNightCycleMode` | `var DayNightCycleMode<public>:day_night_cycle_mode = external {}` | device の *Day Night Cycle Mode* オプションに対応する。この device が昼夜サイクルの時刻をどう制御するか。 |
| `DayNightCycleTime` | `var DayNightCycleTime<public>:float = external {}` | device の *Day Night Cycle Time* オプションに対応する。`0.0` から `24.0` までの時間で表す時刻。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`DayNightCycleMode` が `FixedTime`、`StartAtSpecifiedTime`、`LocalFixedTime` のときに使う。 |
| `Priority` | `var Priority<public>:int = external {}` | device の *Priority* オプションに対応する。他の Day Sequence device に対するこの device の優先度。優先度の高い device の設定は、低い device の設定の上に適用される。 |
| `FadeSpeed` | `var FadeSpeed<public>:float = external {}` | device の *Fade Speed* オプションに対応する。`FadeIn` と `FadeOut` の単位を持たない速度倍率で、`1.0` が device の既定値。`0.0` はフェードの進行を止める。`NaN`、`Inf`、`-Inf` の設定は無視される。 |
| `IsVolumeEnabled` | `var IsVolumeEnabled<public>:logic = external {}` | device の *Use Volume* オプションに対応する。`true` の場合、この device は自身の volume 内でだけ設定を適用し、`BlendMode` に従ってブレンドする。 |
| `BlendMode` | `var BlendMode<public>:day_sequence_blend_mode = external {}` | device の *Blending* オプションに対応する。この device が volume の境界で設定をどうブレンドするか。`IsVolumeEnabled` が `true` のときだけ使う。 |
| `BlendDistance` | `var BlendDistance<public>:float = external {}` | device の *Blend Distance* オプションに対応する。設定をブレンドする、volume の境界からの距離（センチメートル）。`0.0` から `1000000.0` まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`BlendMode` が `Volume` のときだけ使う。 |
| `BlendTime` | `var BlendTime<public>:float = external {}` | device の *Blend Time* オプションに対応する。設定をブレンドするのにかける時間（秒）。`0.0` から `1000000.0` まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`BlendMode` が `Volume` または `Time` のときだけ使う。 |
| `VolumeExtent` | `var VolumeExtent<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | device の *Volume Extent X*、*Volume Extent Y*、*Volume Extent Z* オプションに対応する。トリガー volume の Forward、Left、Up 軸方向の大きさ（センチメートル）で、各軸とも `0.0` 以上。Details パネルではこれらのオプションはメートルで表示される。`0.0` 未満の値は `0.0` にクランプされる。ある軸が `0.0` の場合、volume はその軸方向に 5 センチメートルまで縮む。`NaN`、`Inf`、`-Inf` の成分を持つ値は無視される。`IsVolumeEnabled` が `true` のときだけ使う。 |
| `ShouldOverrideSunlight` | `var ShouldOverrideSunlight<public>:logic = external {}` | device の *Override Sunlight* オプションに対応する。`true` の場合、この device の太陽光の設定が適用される。 |
| `IsSunEnabled` | `var IsSunEnabled<public>:logic = external {}` | device の *Enable Sun Component* オプションに対応する。`true` の場合、この device の sun component が有効になる。`ShouldOverrideSunlight` が `true` のときだけ使う。 |
| `SunlightIntensity` | `var SunlightIntensity<public>:float = external {}` | device の *Sunlight Intensity* オプションに対応する。太陽光の強さ（ルクス）で、`0.0` 以上。`0.0` 未満の値は `0.0` にクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideSunlight` が `true` のときだけ使う。 |
| `SunlightColor` | `var SunlightColor<public>:color = external {}` | device の *Sunlight Color* オプションに対応する。太陽光の色。`NaN`、`Inf`、`-Inf` のチャンネルを持つ色は無視される。`ShouldOverrideSunlight` が `true` のときだけ使う。 |
| `IsSunFlareEnabled` | `var IsSunFlareEnabled<public>:logic = external {}` | device の *Enable Sun Flare* オプションに対応する。`true` の場合、太陽のフレアが有効になる。`ShouldOverrideSunlight` が `true` のときだけ使う。 |
| `SunlightRotationZ` | `var SunlightRotationZ<public>:float = external {}` | device の *Sunlight Rotation Z* オプションに対応する。Z 軸まわりの太陽光の回転（度）。`0.0` から `360.0` の範囲外の値は一周して折り返す。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideSunlight` が `true` のときだけ使う。 |
| `SunlightRotationX` | `var SunlightRotationX<public>:float = external {}` | device の *Sunlight Rotation X* オプションに対応する。X 軸まわりの太陽光の回転（度）。`0.0` から `360.0` の範囲外の値は一周して折り返す。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideSunlight` が `true` のときだけ使う。 |
| `ShouldOverrideFog` | `var ShouldOverrideFog<public>:logic = external {}` | device の *Override Fog* オプションに対応する。`true` の場合、この device の霧の設定が適用される。 |
| `IsFogEnabled` | `var IsFogEnabled<public>:logic = external {}` | device の *Enable Fog Component* オプションに対応する。`true` の場合、この device の fog component が有効になる。`ShouldOverrideFog` が `true` のときだけ使う。 |
| `FogDensity` | `var FogDensity<public>:float = external {}` | device の *Fog Density* オプションに対応する。単位を持たない霧の濃さで、`0.0` から `10.0` まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideFog` が `true` のときだけ使う。 |
| `FogColor` | `var FogColor<public>:color = external {}` | device の *Fog Color* オプションに対応する。霧の色。`NaN`、`Inf`、`-Inf` のチャンネルを持つ色は無視される。`ShouldOverrideFog` が `true` のときだけ使う。 |
| `FogHeightFalloff` | `var FogHeightFalloff<public>:float = external {}` | device の *Fog Height Falloff* オプションに対応する。高さに応じて霧の濃さが薄れていく度合い。単位を持たず、`0.0` から `2.0` まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideFog` が `true` のときだけ使う。 |
| `FogDirectionalInscatteringColor` | `var FogDirectionalInscatteringColor<public>:color = external {}` | device の *Fog Directional Inscattering Color* オプションに対応する。太陽の方向に向かう霧の散乱光の色。`NaN`、`Inf`、`-Inf` のチャンネルを持つ色は無視される。`ShouldOverrideFog` が `true` のときだけ使う。 |
| `FogMaxOpacity` | `var FogMaxOpacity<public>:float = external {}` | device の *Fog Max Opacity* オプションに対応する。霧の最大不透明度で、`0.0` から `1.0` まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideFog` が `true` のときだけ使う。 |
| `SecondaryFogDensity` | `var SecondaryFogDensity<public>:float = external {}` | device の *Secondary Fog Density* オプションに対応する。単位を持たない 2 層目の霧の濃さで、`0.0` から `10.0` まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideFog` が `true` のときだけ使う。 |
| `SecondaryFogFalloff` | `var SecondaryFogFalloff<public>:float = external {}` | device の *Secondary Fog Falloff* オプションに対応する。高さに応じて 2 層目の霧の濃さが薄れていく度合い。単位を持たず、`0.0` から `2.0` まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideFog` が `true` のときだけ使う。 |
| `SecondaryFogOffset` | `var SecondaryFogOffset<public>:float = external {}` | device の *Secondary Fog Offset* オプションに対応する。device を基準にした、2 層目の霧の高さのオフセット（センチメートル）。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideFog` が `true` のときだけ使う。 |
| `SunlightVolumetricScattering` | `var SunlightVolumetricScattering<public>:float = external {}` | device の *Sunlight Volumetric Scattering* オプションに対応する。霧の中での太陽光のボリュメトリック散乱の強さ。単位を持たず、`0.0` 以上。`0.0` 未満の値は `0.0` にクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideFog` が `true` のときだけ使う。 |
| `ShouldOverrideSkylight` | `var ShouldOverrideSkylight<public>:logic = external {}` | device の *Override Skylight* オプションに対応する。`true` の場合、この device のスカイライトの設定が適用される。 |
| `IsSkylightEnabled` | `var IsSkylightEnabled<public>:logic = external {}` | device の *Enable Skylight Component* オプションに対応する。`true` の場合、この device の skylight component が有効になる。`ShouldOverrideSkylight` が `true` のときだけ使う。 |
| `SkylightIntensity` | `var SkylightIntensity<public>:float = external {}` | device の *Skylight Intensity* オプションに対応する。単位を持たないスカイライトの強さの倍率で、`0.0` 以上。`0.0` 未満の値は `0.0` にクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideSkylight` が `true` のときだけ使う。 |
| `SkylightColor` | `var SkylightColor<public>:color = external {}` | device の *Skylight Color* オプションに対応する。スカイライトの色。`NaN`、`Inf`、`-Inf` のチャンネルを持つ色は無視される。`ShouldOverrideSkylight` が `true` のときだけ使う。 |
| `ShouldOverrideSky` | `var ShouldOverrideSky<public>:logic = external {}` | device の *Override Sky* オプションに対応する。`true` の場合、この device の空の設定が適用される。 |
| `IsSkyAtmosphereEnabled` | `var IsSkyAtmosphereEnabled<public>:logic = external {}` | device の *Enable Sky Atmosphere Component* オプションに対応する。`true` の場合、この device の sky atmosphere component が有効になる。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `IsSkyboxEnabled` | `var IsSkyboxEnabled<public>:logic = external {}` | device の *Enable Skybox Component* オプションに対応する。`true` の場合、この device の skybox component が有効になる。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `SkyGradientBlend` | `var SkyGradientBlend<public>:float = external {}` | device の *Sky Gradient Blend* オプションに対応する。空のグラデーション色を空にどれだけ強くブレンドするかで、`0.0` から `5.0` まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `SkyGradientLowColor` | `var SkyGradientLowColor<public>:color = external {}` | device の *Sky Gradient Low Color* オプションに対応する。地平線付近の空のグラデーションの色。`NaN`、`Inf`、`-Inf` のチャンネルを持つ色は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `SkyGradientMidColor` | `var SkyGradientMidColor<public>:color = external {}` | device の *Sky Gradient Mid Color* オプションに対応する。地平線と天頂の間の空のグラデーションの色。`NaN`、`Inf`、`-Inf` のチャンネルを持つ色は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `SkyGradientHighColor` | `var SkyGradientHighColor<public>:color = external {}` | device の *Sky Gradient High Color* オプションに対応する。天頂の空のグラデーションの色。`NaN`、`Inf`、`-Inf` のチャンネルを持つ色は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `SunSize` | `var SunSize<public>:float = external {}` | device の *Sun Size* オプションに対応する。空の太陽の円盤の大きさ。単位を持たず、`0.0` 以上。`0.0` 未満の値は `0.0` にクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `SunIntensity` | `var SunIntensity<public>:float = external {}` | device の *Sun Intensity* オプションに対応する。空の太陽の円盤の明るさ。単位を持たず、`0.0` 以上。`0.0` 未満の値は `0.0` にクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `SunColor` | `var SunColor<public>:color = external {}` | device の *Sun Color* オプションに対応する。空の太陽の円盤の色。`NaN`、`Inf`、`-Inf` のチャンネルを持つ色は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `CustomSunColorBlend` | `var CustomSunColorBlend<public>:float = external {}` | device の *Custom Sun Color Blend* オプションに対応する。太陽の円盤の既定の色と `SunColor` のブレンド量で、`0.0` 以上。`1.0` で既定の色を完全に置き換える。`0.0` 未満の値は `0.0` にクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `MoonSize` | `var MoonSize<public>:float = external {}` | device の *Moon Size* オプションに対応する。単位を持たない空の月の大きさで、`0.0` から `1.0` まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `MoonIntensity` | `var MoonIntensity<public>:float = external {}` | device の *Moon Intensity* オプションに対応する。空の月の明るさ。単位を持たず、`0.0` 以上。`0.0` 未満の値は `0.0` にクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `MoonColor` | `var MoonColor<public>:color = external {}` | device の *Moon Color* オプションに対応する。空の月の色。`NaN`、`Inf`、`-Inf` のチャンネルを持つ色は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `MoonHaloSize` | `var MoonHaloSize<public>:float = external {}` | device の *Moon Halo Size* オプションに対応する。月の周りの暈の大きさ。単位を持たず、`0.0` 以上。`0.0` 未満の値は `0.0` にクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `MoonHaloIntensity` | `var MoonHaloIntensity<public>:float = external {}` | device の *Moon Halo Intensity* オプションに対応する。月の周りの暈の明るさ。単位を持たず、`0.0` 以上。`0.0` 未満の値は `0.0` にクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `StarBrightness` | `var StarBrightness<public>:float = external {}` | device の *Star Brightness* オプションに対応する。単位を持たない星の明るさで、`0.0` から `20.0` まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideSky` が `true` のときだけ使う。 |
| `ShouldOverrideCloud` | `var ShouldOverrideCloud<public>:logic = external {}` | device の *Override Clouds* オプションに対応する。`true` の場合、この device の雲の設定が適用される。 |
| `CloudLightColor` | `var CloudLightColor<public>:color = external {}` | device の *Cloud Light Color* オプションに対応する。雲の光が当たる側の色。`NaN`、`Inf`、`-Inf` のチャンネルを持つ色は無視される。`ShouldOverrideCloud` が `true` のときだけ使う。 |
| `CloudShadowColor` | `var CloudShadowColor<public>:color = external {}` | device の *Cloud Shadow Color* オプションに対応する。雲の影になる側の色。`NaN`、`Inf`、`-Inf` のチャンネルを持つ色は無視される。`ShouldOverrideCloud` が `true` のときだけ使う。 |
| `CloudLightingBrightness` | `var CloudLightingBrightness<public>:float = external {}` | device の *Cloud Lighting Brightness* オプションに対応する。雲のライティングの明るさ。単位を持たず、`0.0` 以上。`0.0` 未満の値は `0.0` にクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideCloud` が `true` のときだけ使う。 |
| `CloudCoverage` | `var CloudCoverage<public>:float = external {}` | device の *Cloud Coverage* オプションに対応する。雲の量で、`0.0`（雲なし）から `1.0`（全面を覆う）まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideCloud` が `true` のときだけ使う。 |
| `CloudSize` | `var CloudSize<public>:float = external {}` | device の *Cloud Size* オプションに対応する。単位を持たない雲の形の大きさの倍率で、`0.2` から `5.0` まで。`1.0` が device の既定値。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideCloud` が `true` のときだけ使う。 |
| `CloudOpacity` | `var CloudOpacity<public>:float = external {}` | device の *Cloud Opacity* オプションに対応する。雲の不透明度で、`0.0` から `1.0` まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideCloud` が `true` のときだけ使う。 |
| `CloudSpeed` | `var CloudSpeed<public>:float = external {}` | device の *Cloud Speed* オプションに対応する。雲の動きの速度倍率。単位を持たず、`0.0` 以上で、`1.0` が device の既定値。`0.0` 未満の値は `0.0` にクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideCloud` が `true` のときだけ使う。 |
| `CloudDirectionX` | `var CloudDirectionX<public>:float = external {}` | device の *Cloud Direction X* オプションに対応する。雲が動く向きの X 成分で、`-1.0` から `1.0` まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideCloud` が `true` のときだけ使う。 |
| `CloudDirectionY` | `var CloudDirectionY<public>:float = external {}` | device の *Cloud Direction Y* オプションに対応する。雲が動く向きの Y 成分で、`-1.0` から `1.0` まで。範囲外の値はクランプされる。`NaN`、`Inf`、`-Inf` の設定は無視される。`ShouldOverrideCloud` が `true` のときだけ使う。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | このデバイスを有効にする。 |
| [Disable](Disable.md) | このデバイスを無効にする。 |
| [IsEnabled](IsEnabled.md) | 有効なら成功し、無効なら失敗する（`<decides>`）。 |
| [FadeIn](FadeIn.md) | `FadeSpeed` の速度でこのデバイスの視覚効果をフェードインする。 |
| [FadeOut](FadeOut.md) | `FadeSpeed` の速度でこのデバイスの視覚効果をフェードアウトする。 |
