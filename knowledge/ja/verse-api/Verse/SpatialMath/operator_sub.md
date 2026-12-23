# SpatialMath.operator'-'

> 要約: Makes a `vector3` by component-wise subtraction of `Right` from `Left`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Makes a `vector3` by component-wise subtraction of `Right` from `Left`.
(/Verse.org/SpatialMath:)operator'-'<public>(Left:vector3, Right:vector3)<computes><predicts>:vector3 = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 仕様
- vector3 の演算子の一覧:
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

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(1,2,3) - (10,20,30)` → `(L=-9.000000,U=-18.000000,F=-27.000000)`

## 注意点
- 「A から B への向き」は `B - A`。

## 例
```verse
using { /Verse.org/SpatialMath }

Midpoint(A:vector3, B:vector3)<computes>:vector3 = (A + B) / 2.0
Offset(A:vector3, Dir:vector3, Dist:float)<computes>:vector3 = A + Dir * Dist
Flip(V:vector3)<computes>:vector3 = -V
ScaleEach(V:vector3, S:vector3)<computes>:vector3 = V * S
Delta(A:vector3, B:vector3)<computes>:vector3 = B - A
```
