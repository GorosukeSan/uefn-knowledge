# day_sequence_device

> 要約: 時刻、太陽、霧、空、雲など、島全体の光と空気を決めるデバイスです。どの項目もVerseから読み書きでき、少しずつ変えることもできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
夕方から夜へ進むホラー、ボスが出ると霧が濃くなる場面のように、ゲームの進み具合で空を変えたいときに使います。

変わるのは、全員が見る島の景色です。範囲を決めて、そこにいる人だけに見せることもできます。人によって違う画面にしたい場合は、[post_process_device](../post_process_device/README.md)を使います。ずっと同じ見た目でよければ、詳細パネルで決めるだけで、コードは要りません。

## 使い方
5分かけて18時から24時へ進め、夜が更けるほど霧を濃くします。

（型チェック済み・v44.10）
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
        # 時刻と霧の値を使えるようにする
        set Sky.DayNightCycleMode = day_night_cycle_mode.FixedTime
        set Sky.ShouldOverrideFog = true
        set Sky.IsFogEnabled = true

        StartTime := GetSimulationElapsedTime()
        loop:
            Elapsed := GetSimulationElapsedTime() - StartTime
            # 0.0 から 1.0 へ進む
            Progress := Min(1.0, Elapsed / NightfallSeconds)
            set Sky.DayNightCycleTime = 18.0 + 6.0 * Progress
            set Sky.FogDensity = FinalFogDensity * Progress
            if (Progress >= 1.0):
                break
            Sleep(0.5)
```

書き換える前に、2つの準備をします。

- 時刻を使うには、`DayNightCycleMode`を`FixedTime`・`StartAtSpecifiedTime`・`LocalFixedTime`のどれかにします。ほかのモードでは、`DayNightCycleTime`を書いても使われません（[day_night_cycle_mode](../day_night_cycle_mode/README.md)）。
- 太陽や霧の値を使うには、組ごとのスイッチを`true`にします。霧の値だけを書いても、`ShouldOverrideFog`が`false`なら見た目は変わりません。

| 変えたい物 | 先に`true`にする変数 |
| --- | --- |
| 太陽の光（`Sunlight…`、`IsSun…`） | `ShouldOverrideSunlight` |
| 霧（`Fog…`、`SecondaryFog…`、`SunlightVolumetricScattering`） | `ShouldOverrideFog` |
| 空から届く環境光（`Skylight…`） | `ShouldOverrideSkylight` |
| 空の色、太陽と月の見た目、星 | `ShouldOverrideSky` |
| 雲（`Cloud…`） | `ShouldOverrideCloud` |

### なめらかに切り替える
`FadeIn`と`FadeOut`は、このデバイスの効果をまとめて付けたり消したりします。昼用と夜用のデバイスを置き、夜用は始めに`FadeOut`しておきます。夜になったら`FadeIn`を呼べば、値を1つずつ動かさなくても切り替わります。両方が効いているときは、`Priority`が大きいデバイスの設定が上に重なります。

`FadeSpeed`は秒数ではなく速さの倍率です。`1.0`が元の速さで、`0.0`にすると途中で止まります。

### 一部の場所だけに効かせる
`IsVolumeEnabled`を`true`にすると、`VolumeExtent`で決めた箱の中だけになります。境目のなじませ方は`BlendMode`で選びます（[day_sequence_blend_mode](../day_sequence_blend_mode/README.md)）。`VolumeExtent`の単位はcmですが、詳細パネルの同じ項目はメートルです。

## 動きと注意点
- Verseから書いた値が残るのは、ラウンドが終わるまでです。その後は詳細パネルの値に戻るので、次のラウンドの始めにもう一度書きます。
- プレイヤーが出てきた瞬間に見せたい景色は、詳細パネルで決めておきます。Verseでの変更は`OnBegin`から当てます。
- 数値の項目は、範囲の外を渡すと端の値になります（角度の2つだけは0〜360で一周します）。`NaN`や`Inf`は無視されます。
- v43.10以降にアップロードしたプロジェクトで使えます。
- 太陽を消しただけでは真っ暗になりません。暗闇の作り方は[こちら](../../../uefn/03_UI_Presentation/DarknessAndFlashlight.md)です。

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

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DayNightCycleMode` | `var day_night_cycle_mode` | 時刻をどう決めるか（[day_night_cycle_mode](../day_night_cycle_mode/README.md)）。 |
| `DayNightCycleTime` | `var float` | 時刻（0.0〜24.0）。`FixedTime`・`StartAtSpecifiedTime`・`LocalFixedTime`のときに使う。 |
| `Priority` | `var int` | ほかのDay Sequenceデバイスに対する優先度。大きい方の設定が上に重なる。 |
| `FadeSpeed` | `var float` | フェードの速さの倍率。`1.0`が元の速さで、`0.0`は途中で止める。 |
| `IsVolumeEnabled` | `var logic` | `true`なら、箱の中だけに効かせる。 |
| `BlendMode` | `var day_sequence_blend_mode` | 箱の境目でのなじませ方。`IsVolumeEnabled`が`true`のときだけ使う（[day_sequence_blend_mode](../day_sequence_blend_mode/README.md)）。 |
| `BlendDistance` | `var float` | なじませる幅（cm、0.0〜1000000.0）。`BlendMode`が`Volume`のときだけ使う。 |
| `BlendTime` | `var float` | なじませる秒数（0.0〜1000000.0）。`BlendMode`が`Volume`か`Time`のときだけ使う。 |
| `VolumeExtent` | `var (/Verse.org/SpatialMath:)vector3` | 箱の大きさ（cm）。詳細パネルではメートル。0.0の軸は5cmになる。 |
| `ShouldOverrideSunlight` | `var logic` | `true`なら、このデバイスの太陽光の設定を使う。 |
| `IsSunEnabled` | `var logic` | `true`なら、太陽を出す。 |
| `SunlightIntensity` | `var float` | 太陽光の強さ（ルクス）で、`0.0`以上。 |
| `SunlightColor` | `var color` | 太陽光の色。 |
| `IsSunFlareEnabled` | `var logic` | `true`なら、太陽のレンズフレアを出す。 |
| `SunlightRotationZ` | `var float` | Z軸まわりの太陽光の回転（度）。0.0〜360.0の外の値は、一周して範囲内に戻る。 |
| `SunlightRotationX` | `var float` | X軸まわりの太陽光の回転（度）。0.0〜360.0の外の値は、一周して範囲内に戻る。 |
| `ShouldOverrideFog` | `var logic` | `true`なら、このデバイスの霧の設定を使う。 |
| `IsFogEnabled` | `var logic` | `true`なら、霧を出す。 |
| `FogDensity` | `var float` | 霧の濃さで、`0.0`から`10.0`まで。 |
| `FogColor` | `var color` | 霧の色。 |
| `FogHeightFalloff` | `var float` | 高さに応じて霧の濃さが薄れていく度合い。`0.0`から`2.0`まで。 |
| `FogDirectionalInscatteringColor` | `var color` | 太陽の方向を見たときに、霧に散った光の色。 |
| `FogMaxOpacity` | `var float` | 霧の最大不透明度で、`0.0`から`1.0`まで。 |
| `SecondaryFogDensity` | `var float` | 2層目の霧の濃さで、`0.0`から`10.0`まで。 |
| `SecondaryFogFalloff` | `var float` | 高さに応じて2層目の霧の濃さが薄れていく度合い。`0.0`から`2.0`まで。 |
| `SecondaryFogOffset` | `var float` | デバイスを基準にした、2層目の霧の高さのオフセット（センチメートル）。 |
| `SunlightVolumetricScattering` | `var float` | 霧の中で太陽光が散って見える強さ。`0.0`以上。 |
| `ShouldOverrideSkylight` | `var logic` | `true`なら、このデバイスのスカイライトの設定を使う。 |
| `IsSkylightEnabled` | `var logic` | `true`なら、スカイライトを使う。 |
| `SkylightIntensity` | `var float` | スカイライトの強さの倍率で、`0.0`以上。 |
| `SkylightColor` | `var color` | スカイライトの色。 |
| `ShouldOverrideSky` | `var logic` | `true`なら、このデバイスの空の設定を使う。 |
| `IsSkyAtmosphereEnabled` | `var logic` | `true`なら、大気（Sky Atmosphere）を使う。 |
| `IsSkyboxEnabled` | `var logic` | `true`なら、スカイボックスを使う。 |
| `SkyGradientBlend` | `var float` | 空にグラデーションの色を混ぜる強さで、`0.0`から`5.0`まで。 |
| `SkyGradientLowColor` | `var color` | 地平線付近の空のグラデーションの色。 |
| `SkyGradientMidColor` | `var color` | 地平線と天頂の間の空のグラデーションの色。 |
| `SkyGradientHighColor` | `var color` | 天頂の空のグラデーションの色。 |
| `SunSize` | `var float` | 空に見える太陽の大きさ。`0.0`以上。 |
| `SunIntensity` | `var float` | 空に見える太陽の明るさ。`0.0`以上。 |
| `SunColor` | `var color` | 空に見える太陽の色。 |
| `CustomSunColorBlend` | `var float` | 太陽の元の色に`SunColor`を混ぜる量で、`0.0`以上。`1.0`で`SunColor`だけになる。 |
| `MoonSize` | `var float` | 空の月の大きさで、`0.0`から`1.0`まで。 |
| `MoonIntensity` | `var float` | 空の月の明るさ。`0.0`以上。 |
| `MoonColor` | `var color` | 空の月の色。 |
| `MoonHaloSize` | `var float` | 月のまわりの光の輪（ハロー）の大きさ。`0.0`以上。 |
| `MoonHaloIntensity` | `var float` | 月のまわりの光の輪（ハロー）の明るさ。`0.0`以上。 |
| `StarBrightness` | `var float` | 星の明るさで、`0.0`から`20.0`まで。 |
| `ShouldOverrideCloud` | `var logic` | `true`なら、このデバイスの雲の設定を使う。 |
| `CloudLightColor` | `var color` | 雲の光が当たる側の色。 |
| `CloudShadowColor` | `var color` | 雲の影になる側の色。 |
| `CloudLightingBrightness` | `var float` | 雲のライティングの明るさ。`0.0`以上。 |
| `CloudCoverage` | `var float` | 雲の量で、`0.0`（雲なし）から`1.0`（全面を覆う）まで。 |
| `CloudSize` | `var float` | 雲の形の大きさの倍率で、`0.2`から`5.0`まで。`1.0`が元の値。 |
| `CloudOpacity` | `var float` | 雲の不透明度で、`0.0`から`1.0`まで。 |
| `CloudSpeed` | `var float` | 雲が動く速さの倍率。`0.0`以上で、`1.0`が元の値。 |
| `CloudDirectionX` | `var float` | 雲が動く向きのX成分で、`-1.0`から`1.0`まで。 |
| `CloudDirectionY` | `var float` | 雲が動く向きのY成分で、`-1.0`から`1.0`まで。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `IsEnabled` | 有効なら成功し、無効なら失敗する。 |
| `FadeIn` | 効果を`FadeSpeed`の速さで付ける。 |
| `FadeOut` | 効果を`FadeSpeed`の速さで消す。 |

## 関連
- [暗闇と懐中電灯](../../../uefn/03_UI_Presentation/DarknessAndFlashlight.md)
- [ライティング](../../../uefn/03_UI_Presentation/LightingAndNonLumen.md)
