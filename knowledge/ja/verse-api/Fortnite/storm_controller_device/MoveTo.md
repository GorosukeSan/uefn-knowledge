# storm_controller_device.MoveTo

> 要約: `storm_controller_device` を、指定した `Position` と `Rotation` へ `OverTime` 秒かけて移動する。既存のストームは新しい位置を目標にしないが、新たに生成されるストームは目標にする。待機する（`<suspends>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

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
