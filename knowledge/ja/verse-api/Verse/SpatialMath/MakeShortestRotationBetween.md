# SpatialMath.MakeShortestRotationBetween

> 要約: Makes the smallest angular `rotation` from `InitialVector` to `FinalVector` two vectors of arbitrary length such that: `InitialVector * MakeShortestRotationBetween(InitialVector, FinalVector) = FinalVector` and `MakeShortestRotationBetween(InitialVector, FinalVector)?.GetAngleRadians()` is as small as possible.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Makes the smallest angular `rotation` from `InitialVector` to `FinalVector` two vectors of arbitrary length such that:
# `InitialVector * MakeShortestRotationBetween(InitialVector, FinalVector) = FinalVector` and
# `MakeShortestRotationBetween(InitialVector, FinalVector)?.GetAngleRadians()` is as small as possible.
MakeShortestRotationBetween<native><public>(InitialVector:vector3, FinalVector:vector3)<reads><converges><predicts>:rotation
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算

## 仕様
  - `NormAB = Sqrt(|A|² × |B|²)`、`W = NormAB + Dot(A, B)`。
  - `W >= 1e-6 × NormAB` なら、四元数 (Cross(A, B), W) を正規化（A から B への最短の回転）。
- 長さは結果に関係しない（`Forward` → `Left × 5` も 90 度）。
- 逆向きとみなす範囲は「2 つの角度が 180 度から約 0.08 度以内」（1 + cos θ < 1e-6）。その中ではちょうど 180 度の回転になり、FinalVector と少しずれる。
- 回転どうしの版は v43.12 digest には無い。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Forward → Left の最短回転で Forward を回す` → `result={Forward = -0.000000, Left = 1.000000, Up = 0.000000} angle=90.000000`
- 確認済み（v44.00 実機、回転を当てた結果と、内積の ArcCos の角度）: `斜めの 2 ベクトルの間の回転を当てた結果と、角度を内積の ArcCos と比べる` → `vector=1 angle=1`

## 注意点
- 逆向きのときの回転軸は、入力の向きから決まる 1 本に固定される（Forward の逆は Up 軸まわり、Up の逆は Left 軸まわり）。キャラクターの向きを反転するときに、上下が逆になる軸を選ばれることがあるので、軸を決めたいときは `MakeRotationDegrees(軸, 180.0)` を使う。
- 長さ 0 のベクトルを渡しても失敗せず恒等回転になる。向きが決まらないことに気づけないので、必要なら先に長さを確かめる。
- ねじれ（向きの軸まわりの回転）は最小になるだけで、「上」をそろえる機能は無い。

## 例
```verse
using { /Verse.org/SpatialMath }

# Dir の向きを Target の向きへ回す回転
AimAt(Dir:vector3, Target:vector3)<reads>:rotation = MakeShortestRotationBetween(Dir, Target)
```
