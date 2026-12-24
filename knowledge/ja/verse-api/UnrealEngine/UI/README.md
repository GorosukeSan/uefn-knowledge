# UI（モジュール直下の関数・値）

> 要約: Verse のモジュール `UI`。直下の関数は 2 個（`GetPlayerUI`・`MakeCanvasSlot`）。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [ReflectVector](ReflectVector.md) | Direction の SurfaceNormal 成分を反転した vector2。 |
| [DotProduct](DotProduct.md) | 内積（vector2 は float、vector2i は int を返す）。 |
| [Distance](Distance.md) | 2 点間の距離。 |
| [DistanceSquared](DistanceSquared.md) | 2 点間の距離の 2 乗。 |
| [Lerp](Lerp.md) | From から To へ Parameter の割合で補間する（0〜1 の外も外挿する）。 |
| [ToString](ToString.md) | vector2 / vector2i を文字列にする。 |
| [prefix'-'](prefix_sub.md) | `Operand` の符号を反転した `vector2` を作る。 |
| [operator'+'](operator_add.md) | `Left` と `Right` を成分ごとに足して `vector2` を作る。 |
| [operator'-'](operator_sub.md) | `Left` から `Right` を成分ごとに引いて `vector2` を作る。 |
| [operator'*'](operator_mul.md) | `Left` と `Right` を成分ごとに掛けて `vector2` を作る。 |
| [operator'/'](operator_div.md) | `Left` の成分を `Right` で割って `vector2` を作る。 |
| [ToVector2](ToVector2.md) | vector2i の成分を float にした vector2。 |
| [IsAlmostEqual](IsAlmostEqual.md) | 2 つの vector2 の各成分の差が AbsoluteTolerance 以内なら成功する。 |
| [Equals](Equals.md) | 2 つの vector2i が等しければ成功し、その値を返す。 |
| [ToVector2i](ToVector2i.md) | vector2 の成分を int に切り捨てた vector2i（0 方向へ）。 |
| [GetPlayerUI](GetPlayerUI.md) | プレイヤーの player_ui（画面に widget を足す先）を返す。取れなければ失敗。 |
| [MakeCanvasSlot](MakeCanvasSlot.md) | 位置・大きさ・ZOrder・揃え位置から canvas_slot を作る。 |
