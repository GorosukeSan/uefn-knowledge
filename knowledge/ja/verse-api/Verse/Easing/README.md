# Easing（モジュール直下の関数・値）

> 要約: 補間関数（Linear / Ease / EaseIn / EaseOut / EaseInOut / CubicBezier）。通常は入力 0〜1 を出力 0〜1 に写す。範囲外の入力は、Linear ではそのまま通り、Ease・EaseOut・EaseInOut では 0〜1 に丸めた入力の値（1.5 は 1 の値、-0.5 は 0 の値）になる。EaseIn の 1.5 は 1 になる結果と 0 になる結果が分かれている。CubicBezier も入力が 0〜1 に丸められ、出力は制御点しだいで 0〜1 の外に出る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse/Easing`

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [CubicBezier](CubicBezier.md) | Make a cubic bezier interpolation function. |
| [Linear](Linear.md) | Linear interpolation function. `Linear` animations move at a constant speed. |
| [Ease](Ease.md) | Ease interpolation function. `Ease` animations start slowly, speed up, then end slowly. The speed of the animation is sl |
| [EaseIn](EaseIn.md) | Ease-in interpolation function. `EaseIn` animations start slow, then speed up towards the end. |
| [EaseOut](EaseOut.md) | Ease-out interpolation function. `EaseOut` animations start fast, then slow down towards the end. |
| [EaseInOut](EaseInOut.md) | Ease-in-out interpolation function. `EaseInOut` animations are similar to `Ease` but the start and end animation speed i |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Easing の 5 関数を 0.25 で評価` → `linear=0.250000 ease=0.408511 in=0.093465 out=0.378138 inout=0.129162`
- 片側だけ確認（v44.00 実機）: `範囲外（1.5 / -0.5）と端（0 / 1）` → `linear(1.5)=1.500000 ease(-0.5)=0.000000 in(1.0)=1.000000 out(0.0)=0.000002`
- 片側だけ確認（v44.00 実機）: `CubicBezier(0.42,0,0.58,1) と CubicBezier(0,0,1,1) を評価して EaseInOut と比べる` → `cb(0.42,0,0.58,1)@0.25=0.129162 @0.5=0.500000 | cb(0,0,1,1)@0.25=0.250000 | inout@0.25=0.129162`
- 片側だけ確認（v44.00 実機）: `境界の入力: Linear / Ease / EaseIn / EaseOut / EaseInOut を -0.5 / 0 / 1 / 1.5 で評価（5 関数を同じ入力で並べる）` → `@-0.5 lin=-0.500000 ease=0.000000 in=0.000000 out=0.000000 inout=0.000000 | @0 lin=0.000000 ease=0.000000 in=0.000000 out=0.000002 inout=0.000000 | @1 lin=1.000000 ease=1.000000 in=1.000000 out=1.000000 inout=1.000000 | @1.5 lin=1.500000 ease=1.000000 in=0.000000 out=1.000000 inout=1.000000`
- 片側だけ確認（v44.00 実機）: `出力を丸めるのか入力を丸めるのかを分ける: 制御点がはみ出す CubicBezier(0.3,-2,0.7,3) を範囲内（0.1 / 0.9）と範囲外（-0.5 / 1.5）で評価` → `overshoot CubicBezier(0.3,-2,0.7,3): @-0.5=0.000000 @0=0.000000 @0.1=-0.419776 @0.9=1.419776 @1=1.000000 @1.5=1.000000`

## 仕様

## 注意点
- 範囲外の入力は関数で扱いが違う。Linear は 1.5 を 1.5 のまま返し、Ease 系は -0.5 を 0 にする。
