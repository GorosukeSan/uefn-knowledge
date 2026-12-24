# advanced_storm_beacon_device

> 要約: `advanced_storm_controller_device` と組み合わせ、ストームの各フェーズを個別に調整するデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used in conjunction with `advanced_storm_controller_device` to customize individual storm phases.
advanced_storm_beacon_device<public> := class<concrete><final>(creative_device_base):
    # Teleports the `advanced_storm_beacon_device` to the specified `Position` and `Rotation`.
    # Existing storms will not target the new location, but newly generated storms will.
    TeleportTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `advanced_storm_beacon_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    # Existing storms will not target the new location, but newly generated storms will.
    TeleportTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `advanced_storm_beacon_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
    # Existing storms will not target the new location, but newly generated storms will.
    MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `advanced_storm_beacon_device` to the specified `Transform` over the specified time, in seconds.
    # Existing storms will not target the new location, but newly generated storms will.
    MoveTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [TeleportTo](TeleportTo.md) | `advanced_storm_beacon_device` を指定した位置・回転へテレポートする。既存の嵐は新しい位置を狙わないが、新しく生成される嵐は狙う。失敗することがある（`<decides>`）。 |
| [MoveTo](MoveTo.md) | `advanced_storm_beacon_device` を指定した位置・回転へ、指定秒数かけて移動する。既存の嵐は新しい位置を狙わないが、新しく生成される嵐は狙う。待機する（`<suspends>`）。 |
