# float_range

> 要約: 最小値と最大値の組（@experimental）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@experimental
# A range with a minimum and maximum value. For a value to fall inside of this range, the min value must be less than or equal to the max value.
float_range<native><public> := struct<concrete>:
    Minimum<native><public>:float = external {}

    @editable
    Maximum<native><public>:float = external {}
```

- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Minimum` | `Minimum<native><public>:float = external {}` |  |
| `Maximum` `@editable` | `Maximum<native><public>:float = external {}` |  |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `float_range{} の既定値と Minimum > Maximum で作ったとき` → `default=(0.000000,0.000000) reversed=(2.000000,1.000000)`
- 片側だけ確認（v44.00 実機）: `別の作り方: 既定値の var に Minimum > Maximum を set、配列に入れて読む、関数を通して返す` → `set after default (3.000000,1.000000) | inArray (9.000000,-9.000000) | through function (7.000000,6.000000)`
- 片側だけ確認（v44.00 実機）: `境界の入力: Minimum = Maximum、負の値の逆順（-1, -5）、Inf と -Inf の逆順` → `equal (2.000000,2.000000) | negative reversed (-1.000000,-5.000000) | Inf reversed (Inf,-Inf)`

## 仕様
- `/Verse.org/SceneGraph` の struct（`@experimental`）。フィールドは `Minimum:float` と `Maximum:float` の 2 つだけで、どちらも既定値は 0.0。
- 作るときに値を確かめる処理は無い（Minimum > Maximum・Inf・NaN もそのまま入る。UEFN 実機）。
- digest のコメント「値が範囲に入るには min <= max でなければならない」は、範囲を使う側（エンジンの関数）の前提で、struct 自身は守らせない。
- 範囲に入っているかを確かめる関数・範囲で Clamp する関数は v43.12 時点では無い（自分で `Clamp(X, R.Minimum, R.Maximum)` を書く。[Clamp](../Verse/Clamp.md) は両端の順を並べ替えるので、逆順の float_range でもそのまま使える）。

## 注意点
- Minimum > Maximum で作ってもエラーにならず、そのまま保持される。
- `@experimental` なので、公開する島では使えない。

## 例
```verse
using { /Verse.org/SceneGraph }
InRange(X:float, R:float_range)<computes><decides>:void =
    X >= Min(R.Minimum, R.Maximum)
    X <= Max(R.Minimum, R.Maximum)
```
