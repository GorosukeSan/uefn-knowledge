# storm_controller_device.MoveTo

> 要約: `storm_controller_device` を、指定した `Position` と `Rotation` へ `OverTime` 秒かけて移動する。既存のストームは新しい位置を目標にしないが、新たに生成されるストームは目標にする。待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Moves the `storm_controller_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
# Existing storms will not target the new location, but newly generated storms will.
MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

# Moves the `storm_controller_device` to the specified `Transform` over the specified time, in seconds.
# Existing storms will not target the new location, but newly generated storms will.
MoveTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- 基底の関数の上書き

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

moveto_example := class(creative_device):
    @editable
    Device:basic_storm_controller_device = basic_storm_controller_device{}

    OnBegin<override>()<suspends>:void =
        Current := Device.GetTransform()
        Target := vector3{X := Current.Translation.X + 5000.0, Y := Current.Translation.Y, Z := Current.Translation.Z}
        Result := Device.MoveTo(Target, Current.Rotation, 10.0)
        case (Result):
            move_to_result.DestinationReached => Print("到着した")
            move_to_result.WillNotReachDestination => Print("到着できない")
```
