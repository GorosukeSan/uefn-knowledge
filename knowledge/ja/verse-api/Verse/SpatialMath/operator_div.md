# SpatialMath.operator'/'

> 要約: Makes a `vector3` by dividing the components of `Left` by `Right`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Makes a `vector3` by dividing the components of `Left` by `Right`.
(/Verse.org/SpatialMath:)operator'/'<public>(Left:vector3, Right:float)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by component-wise division of `Left` by `Right`.
(/Verse.org/SpatialMath:)operator'/'<public>(Left:vector3, Right:vector3)<computes><predicts>:vector3 = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 仕様
- 0 で割ったとき: `0/0 = NaN`、`正/0 = Inf`、`負/0 = -Inf`（IEEE 754）。実行は止まらない。
- `float / vector3` は v43.12 時点では無い（3509）。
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
- 片側だけ確認（v44.00 実機）: `(0,1,0)/0.0 と (0,4,0)/(1,2,1)` → `{Forward = NaN, Left = NaN, Up = Inf} {Forward = 0.000000, Left = 0.000000, Up = 2.000000}`

## 注意点
- 長さで割って正規化するときは、長さが 0 だと NaN が混ざる（[MakeUnitVector](../vector3/MakeUnitVector.md) と同じ）。結果を [IsFinite](../vector3/IsFinite.md) で確かめるか、割る前に 0 を除く。
- NaN の入ったベクトルは `=` では自分と一致してしまうので、`=` では検出できない。

## 例
```verse
using { /Verse.org/SpatialMath }

# 割り算の結果が NaN / Inf なら失敗させる
SafeDiv(V:vector3, D:float)<computes><decides>:vector3 = (V / D).IsFinite[]
```
