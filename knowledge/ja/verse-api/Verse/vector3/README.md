# vector3

> 要約: `float` 成分 3 つ（`Forward`・`Left`・`Up`、既定値 0.0）の struct。UE のワールドの X・−Y・Z にあたる（LUF）。`<persistable>` で、`=` で比べられる。演算子は `+ - * /` と前置 `-`。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@import_as("/*.FVVector3")
# 3-dimensional vector with `float` components.
vector3<native><public> := struct<concrete><computes><persistable><uht_comparable><predicts>:
    @editable
    # The Left (was -Y) component of this vector.
    Left<native><predicts><public>:float = external {}

    @editable
    # The Up (was Z) component of this vector.
    Up<native><predicts><public>:float = external {}

    @editable
    # The Forward (was X) component of this vector.
    Forward<native><predicts><public>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Left` `@editable` | `Left<native><predicts><public>:float = external {}` | The Left (was -Y) component of this vector. |
| `Up` `@editable` | `Up<native><predicts><public>:float = external {}` | The Up (was Z) component of this vector. |
| `Forward` `@editable` | `Forward<native><predicts><public>:float = external {}` | The Forward (was X) component of this vector. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [MakeUnitVector](MakeUnitVector.md)（拡張） | Makes a unit length `vector3` pointing in the same direction of `V`. |
| [Length](Length.md)（拡張） | Returns the length of `V`. |
| [LengthSquared](LengthSquared.md)（拡張） | Returns the squared length of `V`. |
| [LengthForwardLeft](LengthForwardLeft.md)（拡張） | Returns the length of `V` as if `V.Up = 0.0`. |
| [LengthSquaredForwardLeft](LengthSquaredForwardLeft.md)（拡張） | Returns the squared length of `V` as if `V.Up = 0.0`. |
| [IsFinite](IsFinite.md)（拡張） | Returns `V` if all components are finite. Fails if any of the components are not finite. |
| [IsAlmostZero](IsAlmostZero.md)（拡張） | Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`. |

## フィールドと既定値
| フィールド | 既定値 | 意味 |
|---|---|---|
| `Forward` | `0.0` | 前（UE の X） |
| `Left` | `0.0` | 左（UE の −Y。UE の Y は右） |
| `Up` | `0.0` | 上（UE の Z） |
- 宣言の並びは Left・Up・Forward だが、`ToString` の並びは Forward・Left・Up。
- 型は `<computes><persistable><uht_comparable>` の struct。`=` で比べられる（完全一致。NaN どうしも一致する）。`<persistable>` なのでセーブデータに入れられる（transform は `<persistable>` ではない）。
- 単位は UE と同じ cm（距離として使うとき）。

## 座標の向き（LUF）
- 拡大率（Scale）のような「向きでない」値は符号を変えない（`FromScalarFVector`）。`/UnrealEngine.com` との変換も向き用 `FromVector3` と拡大用 `FromScalarVector3` に分かれている（→ [FromVector3](../../UnrealEngine/SpatialMath/FromVector3.md)・[FromScalarVector3](../../UnrealEngine/SpatialMath/FromScalarVector3.md)）。
- 外積の向き: [CrossProduct](../SpatialMath/CrossProduct.md) は Forward×Left=+Up、[CrossProductLeftHanded](../SpatialMath/CrossProductLeftHanded.md) は −Up（UE の X×Y=Z と同じ向きになるのは LeftHanded の方）。

## 演算子（`/Verse.org/SpatialMath`）
| 演算 | 左 | 右 | 結果 | 効果 |
|---|---|---|---|---|
| `+` | vector3 | vector3 | 成分ごとの和 | `<computes>` |
| `-` | vector3 | vector3 | 成分ごとの差 | `<computes>` |
| `-`（前置） | — | vector3 | 各成分の符号反転 | `<computes>` |
| `*` | vector3 | vector3 | 成分ごとの積 | `<computes>` |
| `*` | vector3 | float | 各成分 × 数 | `<computes>` |
| `*` | float | vector3 | 数 × 各成分 | `<computes>` |
| `*` | vector3 | rotation | ベクトルを回す | `<reads><converges>` |
| `*` | vector3 | transform | 拡大 → 回転 → 移動 | `<reads>` |
| `*` | rotation | rotation | 回転の合成 | `<reads><converges>` |
| `/` | vector3 | float | 各成分 ÷ 数 | `<computes>` |
| `/` | vector3 | vector3 | 成分ごとの商 | `<computes>` |
- 詳細: [operator'+'](../SpatialMath/operator_add.md) / [operator'-'](../SpatialMath/operator_sub.md) / [prefix'-'](../SpatialMath/prefix_sub.md) / [operator'*'](../SpatialMath/operator_mul.md) / [operator'/'](../SpatialMath/operator_div.md)

## vector3 を受け取るモジュール関数
| 関数 | 内容 | 効果 |
|---|---|---|
| [DotProduct](../SpatialMath/DotProduct.md) | 内積 | `<reads>` |
| [CrossProduct](../SpatialMath/CrossProduct.md) / [CrossProductLeftHanded](../SpatialMath/CrossProductLeftHanded.md) | 外積（右手 / 左手） | `<reads>` |
| [Distance](../SpatialMath/Distance.md) / [DistanceSquared](../SpatialMath/DistanceSquared.md) | 距離 / 距離の 2 乗 | `<reads>` |
| [DistanceForwardLeft](../SpatialMath/DistanceForwardLeft.md) / [DistanceSquaredForwardLeft](../SpatialMath/DistanceSquaredForwardLeft.md) | Up を無視した距離 | `<reads>` |
| [Lerp](../SpatialMath/Lerp.md) | 線形補間（外挿する） | `<reads>` |
| [ReflectVector](../SpatialMath/ReflectVector.md) | 鏡映（法線は中で正規化） | `<reads>` |
| [IsAlmostEqual](../SpatialMath/IsAlmostEqual.md) | 成分ごとの差 ≤ 許容差 | `<computes><decides>` |
| [ToString](../SpatialMath/ToString.md) | `{Forward = …, Left = …, Up = …}` | `<reads>` |
| [MakeShortestRotationBetween](../SpatialMath/MakeShortestRotationBetween.md) / [MakeRotationRadians](../SpatialMath/MakeRotationRadians.md) | ベクトルから回転を作る | `<reads>` |

## /UnrealEngine.com の vector3 との違い
| | `/Verse.org/SpatialMath` | `/UnrealEngine.com/Temporary/SpatialMath` |
|---|---|---|
| 成分 | `Forward` / `Left` / `Up` | `X` / `Y`（右）/ `Z` |
| `MakeUnitVector` | `()` で呼ぶ、失敗しない（0 で NaN） | `[]` で呼ぶ、0 に近い（全成分 ≤ 1e-8）・非有限で失敗 |
| `ReflectVector` | 失敗しない | 法線を正規化できないと失敗 |
| 水平の長さ・距離 | `...ForwardLeft` | `...XY` |
| 外積 | `CrossProduct`（右手）と `CrossProductLeftHanded` | `CrossProduct`（UE の向き） |
| 変換 | — | `FromVector3`（向き、Y を反転）/ `FromScalarVector3`（拡大率、反転しない） |
- UE 版のページ: [UnrealEngine/vector3](../../UnrealEngine/vector3/README.md)・[UnrealEngine/SpatialMath](../../UnrealEngine/SpatialMath/README.md)。

## 注意点
- `MakeUnitVector` は失敗しない。0 ベクトルは NaN になるので、先に `IsAlmostZero` で除く（[MakeUnitVector](MakeUnitVector.md)）。
- `V * 2` は通らない（`vector3 * int` は無い）。`V * 2.0`。
- `rotation * V`・`transform * V` は無い。ベクトルを左に書く（`V * R`・`V * T`）。
- NaN の検出は `=` ではなく `IsFinite[]`。

## 例
```verse
using { /Verse.org/SpatialMath }

Origin():vector3 = vector3{}                       # 全成分 0.0
UpOnly():vector3 = vector3{Up := 5.0}              # 省いた成分は 0.0
Same(A:vector3, B:vector3)<computes><decides>:void = A = B   # 完全一致の比較
```
