# SpatialMath.CrossProduct

> 要約: Returns the right-handed cross product of `V1` and `V2`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
# Returns the right-handed cross product of `V1` and `V2`.
CrossProduct<public>(V1:vector3, V2:vector3)<reads><predicts>:vector3 = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）

## 仕様
  - `CrossProduct`: `Forward := V1.Left*V2.Up - V1.Up*V2.Left`、`Left := V1.Up*V2.Forward - V1.Forward*V2.Up`、`Up := V1.Forward*V2.Left - V1.Left*V2.Forward`。成分を (Forward, Left, Up) の順に並べたふつうの外積の式。
  - `CrossProductLeftHanded`: `Left` の符号を反転して計算し直した式で、結果はどの入力でも `-CrossProduct(V1, V2)` と同じ。
- 単位軸どうしの結果:
| 入力 | `CrossProduct` | `CrossProductLeftHanded` |
|---|---|---|
| Forward × Left | +Up | −Up |
| Left × Up | +Forward | −Forward |
| Up × Forward | +Left | −Left |
- 座標との関係: `/Verse.org` の vector3 は UE のワールド（X 前・Y 右・Z 上）の Y を反転して Left にしたもの。UE の `FVector` の外積は X×Y=Z、つまり Forward×Right=Up で、Left で書き直すと Forward×Left=−Up。このため **UE（/UnrealEngine.com 版 `CrossProduct`）と同じ向きの結果になるのは `CrossProductLeftHanded` の方**。式からの導出（`diag(1,-1,1)` の行列式が −1）で、UEFN 実機で 2 つを並べて比べてはいない。
- 平行・同じベクトルどうしは (0,0,0)。0 ベクトルの判定はしない（失敗しない）。
- **片側だけ確認**（UEFN 実機）: Forward×Left は `CrossProduct` で +Up、`CrossProductLeftHanded` で −Up。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Forward × Left を 2 つの関数で` → `cross={Forward = 0.000000, Left = 0.000000, Up = 1.000000} leftHanded={Forward = 0.000000, Left = 0.000000, Up = -1.000000}`

## 注意点
- UE（X/Y/Z）のコードから移植するときは、UE の `CrossProduct` と同じ向きになるのは [CrossProductLeftHanded](CrossProductLeftHanded.md)。そのまま `CrossProduct` に置き換えると法線の向きが逆になる。
- `/UnrealEngine.com` 版は [UnrealEngine/SpatialMath/CrossProduct](../../UnrealEngine/SpatialMath/CrossProduct.md)（X/Y/Z の式）。
- 結果は正規化されない。面の法線に使うなら `MakeUnitVector()` をかける（[MakeUnitVector](../vector3/MakeUnitVector.md) は 0 ベクトルで NaN になる）。

## 例
```verse
using { /Verse.org/SpatialMath }

# 前方向 Forward と横方向 Side から、上向きの法線を作る
UpNormal(Forward:vector3, Side:vector3)<reads>:vector3 =
    CrossProduct(Forward, Side)          # Forward×Left = +Up

# UE の X/Y/Z と同じ向きの外積が欲しいとき
UeStyleCross(A:vector3, B:vector3)<reads>:vector3 =
    CrossProductLeftHanded(A, B)         # = -CrossProduct(A, B)
```
