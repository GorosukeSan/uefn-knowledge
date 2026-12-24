# storm_controller_device

> 要約: 各種ストームデバイスの基底クラス。ストームのリサイズ終了を知らせる `PhaseEndedEvent` を持つ。派生に `basic_storm_controller_device` と `advanced_storm_controller_device` がある。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| `PhaseEndedEvent` | `PhaseEndedEvent<public>:listenable(tuple()) = external {}` | ストームのサイズ変更が終わったときに通知する。*On Finish Behavior* オプションと併せて使うと、より細かく制御できる。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GenerateStorm](GenerateStorm.md) | ストームを生成する。 |
| `DestroyStorm` | ストームを破壊する。 |
| `TeleportTo` | `storm_controller_device` を、指定した `Position` と `Rotation` へテレポートする。既存のストームは新しい位置を目標にしないが、新たに生成されるストームは目標にする。失敗することがある（`<decides>`）。 |
| `MoveTo` | `storm_controller_device` を、指定した `Position` と `Rotation` へ `OverTime` 秒かけて移動する。既存のストームは新しい位置を目標にしないが、新たに生成されるストームは目標にする。待機する（`<suspends>`）。 |

## 注意点
- `<epic_internal>` のためユーザーコードから直接継承・利用できない。
