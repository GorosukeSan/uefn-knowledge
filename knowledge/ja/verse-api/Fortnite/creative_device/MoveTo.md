# creative_device.MoveTo

> 要約: `creative_device` を指定した位置・回転へ、指定秒数かけて移動する。再生中のアニメーションは停止され `AnimationNotSet` 状態になる。待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Moves the `creative_device` to the specified `Position` and `Rotation` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
MoveTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

# Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
MoveTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

@available {MinUploadedAtFNVersion := 4000}
# Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
MoveTo<public>(Transform:(/Verse.org/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

- オーバーロード: 3 個

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 確認済み（v44.00 実機、MoveTo の結果と GetTransform の変化）: `MoveTo(X+100, 0.5 秒) の結果と GetTransform の変化 → TeleportTo で戻す` → `result=reached dx=100.000000 back=ok dxBack=0.000000`
<!-- CHK:BEGIN -->

## 注意点
- 再生中のアニメーションは停止される

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 指定したトランスフォームへ時間をかけて移動する。移動が終わるまで待つ。
moveto_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Start := Self.GetGlobalTransform()
        Destination := transform{Translation := Start.Translation + vector3{Forward := 0.0, Left := 0.0, Up := 200.0}, Rotation := Start.Rotation, Scale := Start.Scale}
        Result := Self.MoveTo(Destination, 2.0)
        Print("移動が終わった")
```
