# advanced_storm_beacon_device.MoveTo

> 要約: `advanced_storm_beacon_device` を指定した位置・回転へ、指定秒数かけて移動する。既存の嵐は新しい位置を狙わないが、新しく生成される嵐は狙う。待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Moves the `advanced_storm_beacon_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
# Existing storms will not target the new location, but newly generated storms will.
MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

# Moves the `advanced_storm_beacon_device` to the specified `Transform` over the specified time, in seconds.
# Existing storms will not target the new location, but newly generated storms will.
MoveTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- 基底の関数の上書き

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- 既存の嵐は新しい位置を対象にしない

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /UnrealEngine.com/Temporary/SpatialMath }

# ビーコンを今の位置から 3 秒かけて指定の位置へ動かす。
moveto_example := class(creative_device):
    @editable
    Beacon:advanced_storm_beacon_device = advanced_storm_beacon_device{}

    OnBegin<override>()<suspends>:void =
        Start := Beacon.GetTransform()
        Result := Beacon.MoveTo(Start.Translation + vector3{X := 0.0, Y := 0.0, Z := 300.0}, Start.Rotation, 3.0)
        Print("移動が終わった")
```
