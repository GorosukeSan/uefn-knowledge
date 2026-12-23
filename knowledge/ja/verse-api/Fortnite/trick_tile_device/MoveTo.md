# trick_tile_device.MoveTo

> 要約: `trick_tile_device` を、指定した `Position` と `Rotation` へ `OverTime` 秒かけて移動する。移動するのはトリガーだけで、対象の建築物は変わらない。待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Moves the `trick_tile_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
# Only the trigger will move, the target buildings will not change.
MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

# Moves the `trick_tile_device` to the specified `Transform` over the specified time, in seconds.
# Only the trigger will move, the target buildings will not change.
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
    Device:trick_tile_device = trick_tile_device{}

    OnBegin<override>()<suspends>:void =
        # 移動するのはトリガーだけで、対象の建築物は変わらない。
        Current := Device.GetTransform()
        Result := Device.MoveTo(Current, 3.0)
        case (Result):
            move_to_result.DestinationReached => Print("到着した")
            move_to_result.WillNotReachDestination => Print("到着できない")
```
