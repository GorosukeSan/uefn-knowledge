# vector3.MakeUnitVector

> 要約: （旧来の vector3）同じ向きの長さ 1 のベクトルを返す。成分に NaN・Inf があるか、すべての成分の絶対値が 1e-8 以下なら失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a unit length `vector3` pointing in the same direction of `V`.
# Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)MakeUnitVector<public>()<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `vector3` の値に対して `X.MakeUnitVector(...)` と呼ぶ

## 仕様
```verse
(V:vector3).MakeUnitVector<public>()<reads><decides>:vector3=
    V.IsFinite[]
    not V.IsAlmostZero[InternalTolerance]   # InternalTolerance = 0.00000001
    V / V.Length()
```
- 1e-8 を少しでも超える成分が 1 つあれば成功する（(1.5e-8, 0) → (1, 0)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(0,0,5) / (2,3,6) / (0,0,0) / (1e-10,0,0) の MakeUnitVector[]` → `(0,0,5)=(X=0.000000,Y=0.000000,Z=1.000000) (2,3,6)=(X=0.285714,Y=0.428571,Z=0.857143) zero=fail tiny=fail`

## 注意点
- 長さ 0 の判定に `Length() > 0.0` を自分で書くより、この関数の失敗で分けるほうが NaN・Inf も一緒に弾ける。
- 成功しても 成分が約 1.3e154 を超えるような巨大なベクトルでは (0, …) が返る。入力の大きさが読めないときは結果の長さも確かめる。
- `/Verse.org/SpatialMath` 版: [../../Verse/vector3/MakeUnitVector.md](../../Verse/vector3/MakeUnitVector.md)（閾値・実装は別。比べるときは両方のページを見る）

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExMU_vector3(V:vector3)<reads>:vector3 =
    if (U := V.MakeUnitVector[]) then U else vector3{X := 1.0}
```
