# has_objective

> 要約: `objective` を持つ型が実装するインターフェース。`Objective` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Implemented by types that hold an `objective`.
has_objective<native><public> := interface:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Objective` | `var<protected> Objective<native><public>:objective` | The objective this type holds. Write it with `SetObjective`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetObjective](SetObjective.md) | Replaces the objective. |
