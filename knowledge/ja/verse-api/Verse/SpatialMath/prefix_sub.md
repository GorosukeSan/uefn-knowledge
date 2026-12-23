# SpatialMath.prefix'-'

> 要約: Makes a `vector3` by inverting the signs of `Operand`.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Makes a `vector3` by inverting the signs of `Operand`.
(/Verse.org/SpatialMath:)prefix'-'<public>(Operand:vector3)<computes><predicts>:vector3 = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 仕様
- `-vector3{}` は UEFN 実機で `0.000000` と表示される（`-0.000000` にならない）。`=` で比べると `vector3{}` と一致する。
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
- 片側だけ確認（v44.00 実機）: `-(1,2,3) と -(0,0,0)` → `neg=(L=-1.000000,U=-2.000000,F=-3.000000) negZero=(L=0.000000,U=0.000000,F=0.000000)`
- 確認済み（v44.00 実機、式 D - 2(D・N)N などの手計算との一致）: `ReflectVector を D - 2(D・N)N と比べる。単位回転の角度とベクトル、-V と 0 - V` → `reflect=1 identity vector=1 angle=1 neg=1`

## 注意点
- 向きを反対にするだけで、長さは変わらない。

## 例
```verse
using { /Verse.org/SpatialMath }

Midpoint(A:vector3, B:vector3)<computes>:vector3 = (A + B) / 2.0
Offset(A:vector3, Dir:vector3, Dist:float)<computes>:vector3 = A + Dir * Dist
Flip(V:vector3)<computes>:vector3 = -V
ScaleEach(V:vector3, S:vector3)<computes>:vector3 = V * S
Delta(A:vector3, B:vector3)<computes>:vector3 = B - A
```
