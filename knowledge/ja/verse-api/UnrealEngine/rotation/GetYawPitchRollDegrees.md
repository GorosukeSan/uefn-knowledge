# rotation.GetYawPitchRollDegrees

> 要約: （旧来の rotation）ヨー・ピッチ・ロールを度で [3] の配列で返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Makes an `[]float` with three elements:
# * *yaw* degrees of `rotation`
# * *pitch* degrees of `rotation`
# * *roll* degrees of `rotation`
# using the conventions of `MakeRotationFromYawPitchRollDegrees`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)GetYawPitchRollDegrees<native><public>()<reads>:[]float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `rotation` の値に対して `X.GetYawPitchRollDegrees(...)` と呼ぶ

## 仕様
- 範囲: Yaw と Roll は -180〜180、Pitch は -90〜90。Pitch が ±90 を超える回転は、Yaw と Roll を 180 ずらした形で返る（Pitch 100 → (180, 80, -180)）。
- 約束は `MakeRotationFromYawPitchRollDegrees`（[../SpatialMath/MakeRotationFromYawPitchRollDegrees.md](../SpatialMath/MakeRotationFromYawPitchRollDegrees.md)）と同じ: Yaw は +Z まわり（正で右）、Pitch は新しい Y まわり（正で機首上げ）、Roll は新しい X まわり（正で +X から見て時計回り）。
- `<reads>`（`@vm_no_effect_token`）。
- 片側だけ確認（範囲の正規化）: 実機記録（Yaw 200 → -160、Pitch 100 → (180, 80, -180)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakeRotationFromYawPitchRollDegrees(10,20,30) / (200,0,0) / (0,100,0) を読み戻す` → `(10,20,30)->(10.000000,20.000000,30.000000) len=3 (200,0,0)->(-160.000000,0.000000,0.000000) (0,100,0)->(180.000000,80.000000,-180.000000)`

## 注意点
- Yaw・Roll は -180〜180 に正規化される（Yaw 200 → -160）。Pitch 100 は (Yaw 180, Pitch 80, Roll -180) として返る。
- 戻り値は `[]float`（tuple ではない）。要素を取るには `YPR[0]` を失敗コンテキストで使う。
- Pitch ±90 付近（ジンバルロック）では Yaw と Roll の分け方が一通りに決まらない。実機記録では Pitch -90 のとき (90, -90, 0) と返った。
- `/Verse.org/SpatialMath` 版は tuple を返す: [../../Verse/rotation/GetYawPitchRollDegrees.md](../../Verse/rotation/GetYawPitchRollDegrees.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExYawDeg(R:rotation)<reads>:float =
    YPR := R.GetYawPitchRollDegrees()
    YPR[0] or 0.0
```
