# vector2.MakeUnitVector

> 要約: （旧来の vector2）同じ向きの長さ 1 のベクトルを返す。成分に NaN・Inf があるか、すべての成分の絶対値が 1e-8 以下なら失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Makes a unit length `vector2` pointing in the same direction of `V`.
# Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)MakeUnitVector<public>()<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a unit length `vector2` pointing in the same direction of `V`.
# Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)MakeUnitVector<public>()<decides><reads>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `vector2` の値に対して `X.MakeUnitVector(...)` と呼ぶ
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 仕様
```verse
(V:vector2).MakeUnitVector<public>()<reads><decides>:vector2=
    V.IsFinite[]
    not V.IsAlmostZero[InternalTolerance]   # InternalTolerance = 0.00000001
    V / V.Length()
```
- 1e-8 を少しでも超える成分が 1 つあれば成功する（(1.5e-8, 0) → (1, 0)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(0,5) / (3,4) / (0,0) / (1e-10,0) の MakeUnitVector[]` → `(0,5)=(X=0.000000,Y=1.000000) (3,4)=(X=0.600000,Y=0.800000) zero=fail tiny=fail`

## 注意点
- 長さ 0 の判定に `Length() > 0.0` を自分で書くより、この関数の失敗で分けるほうが NaN・Inf も一緒に弾ける。
- 成功しても 成分が約 1.3e154 を超えるような巨大なベクトルでは (0, …) が返る。入力の大きさが読めないときは結果の長さも確かめる。
- `/Verse.org/SpatialMath` 版: v43.12 時点では `/Verse.org` に vector2 は無い。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExMU_vector2(V:vector2)<reads>:vector2 =
    if (U := V.MakeUnitVector[]) then U else vector2{X := 1.0}
```
