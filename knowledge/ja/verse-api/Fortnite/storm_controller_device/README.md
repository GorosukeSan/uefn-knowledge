# storm_controller_device

> 要約: 各種ストームデバイスの基底クラス。ストームのリサイズ終了を知らせる `PhaseEndedEvent` を持つ。派生に `basic_storm_controller_device` と `advanced_storm_controller_device` がある。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Base class for various specialized storm devices. See also: * `basic_storm_controller_device` * `advanced_storm_controller_device`
storm_controller_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Signaled when storm resizing ends. Use this with the *On Finish Behavior* option for better controls.
    PhaseEndedEvent<public>:listenable(tuple()) = external {}

    # Generates the storm. *Generate Storm On Game Start* must be set to *No* if you choose to use `GenerateStorm`.
    GenerateStorm<public>():void = external {}

    # Destroys the storm.
    DestroyStorm<public>():void = external {}

    # Teleports the `storm_controller_device` to the specified `Position` and `Rotation`.
    # Existing storms will not target the new location, but newly generated storms will.
    TeleportTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `storm_controller_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    # Existing storms will not target the new location, but newly generated storms will.
    TeleportTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `storm_controller_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
    # Existing storms will not target the new location, but newly generated storms will.
    MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `storm_controller_device` to the specified `Transform` over the specified time, in seconds.
    # Existing storms will not target the new location, but newly generated storms will.
    MoveTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PhaseEndedEvent` | `PhaseEndedEvent<public>:listenable(tuple()) = external {}` | Signaled when storm resizing ends. Use this with the *On Finish Behavior* option for better controls. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GenerateStorm](GenerateStorm.md) | Generates the storm. *Generate Storm On Game Start* must be set to *No* if you choose to use `GenerateStorm`. |
| [DestroyStorm](DestroyStorm.md) | Destroys the storm. |
| [TeleportTo](TeleportTo.md) | Teleports the `storm_controller_device` to the specified `Position` and `Rotation`. Existing storms will not target the |
| [MoveTo](MoveTo.md) | Moves the `storm_controller_device` to the specified `Position` and `Rotation` over the specified time, in seconds. Exis |

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- `<epic_internal>` のためユーザーコードから直接継承・利用できない。
