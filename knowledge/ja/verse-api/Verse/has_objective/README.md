# has_objective

> 要約: `objective` を持つ型が実装するインターフェース。`Objective` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Implemented by types that hold an `objective`.
has_objective<native><public> := interface:
    # Replaces the objective.
    SetObjective<native_callable><public>(InObjective:objective)<transacts>:void = external {}

    # The objective this type holds.
    # Write it with `SetObjective`.
    var<protected> Objective<native><public>:objective
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Objective` | `var<protected> Objective<native><public>:objective` | この型が持つ objective。`SetObjective` で書き換える。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetObjective](SetObjective.md) | 目標（`objective`）を `InObjective` に置き換える。 |
