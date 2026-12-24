# has_objective
> 要約: 「中に目標を1つ持っている」ことを表すinterfaceです。`basic_quest`が実装しています。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
クエストの型を問わず、中の目標の進み具合を読みたいときに使います。引数を`has_objective`にしておけば、`basic_quest`の派生をどれでも渡せます。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

PrintProgress(Holder:has_objective):void =
    Text := Localize(Holder.Objective.GetProgress())
    Print("Progress: {Text}")
```

## 動きと注意点
`Objective`は外から直接書き換えられません。途中で目標を差し替えるときは`SetObjective`を呼びます。

`basic_quest`では、差し替えると、貢献している人が新しい目標にも引き継がれます。クエストが進行中なら新しい目標も始まり、すでに終わっている目標を渡すとクエストも終わります。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Objective` | `objective` | 持っている目標。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetObjective` | 目標を差し替える。 |

## 関連
- [objective](../objective/README.md)
- [has_objective_contributors](../has_objective_contributors/README.md)
- [basic_quest](../../UnrealEngine/basic_quest/README.md)
