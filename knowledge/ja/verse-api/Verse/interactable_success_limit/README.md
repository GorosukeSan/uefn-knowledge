# interactable_success_limit

> 要約: 成功できる回数の上限（MaxSuccessfulInteractions）と今までの成功回数。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Used to set a limit of times to interact.
interactable_success_limit<native><public> := class<concrete>:
    # The number of times the component can be successfully interacted with. A value of false is unlimited.
    # When SuccessfulInteractionCount reaches MaxSuccessfulInteractions all active interactions are canceled, and the component cannot be interacted with.
    var MaxSuccessfulInteractions<public>:?int = external {}

    # The number of times this component has had a successful interaction.
    var SuccessfulInteractionCount<public>:int = external {}

    # Resets the counter for the times this component has had a successful interaction.
    ClearSuccessfulInteractionCount<native><public>()<transacts>:void
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MaxSuccessfulInteractions` | `var MaxSuccessfulInteractions<public>:?int = external {}` | The number of times the component can be successfully interacted with. A value of false is unlimited. When SuccessfulInteractionCount reaches MaxSuccessfulInter |
| `SuccessfulInteractionCount` | `var SuccessfulInteractionCount<public>:int = external {}` | The number of times this component has had a successful interaction. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [ClearSuccessfulInteractionCount](ClearSuccessfulInteractionCount.md) | Resets the counter for the times this component has had a successful interaction. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `interactable_success_limit{} の既定と、成功回数を 1 にして ClearSuccessfulInteractionCount` → `defaultMax=none count set1=0 afterClear=0`

## 仕様
- 宣言は `class<concrete>`（digest）。`interactable_success_limit{}` で作れ、`MaxSuccessfulInteractions` は未設定（無制限）、`SuccessfulInteractionCount` は 0（UEFN 実機の記録）。`basic_interactable_component` の `SuccessLimit` に持たせる。
- v44.00 の実機では、Verse の `Start[]` による成功では `SuccessfulInteractionCount` が増えず、上限 1 回でも `CanInteract[]` は成功のままだった（UEFN 実機の記録）。プレイヤーが実際にインタラクトしたときの数え方は未確認。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 3 回まで使える
MakeLimit():interactable_success_limit =
    interactable_success_limit{MaxSuccessfulInteractions := option{3}}

Remaining(S:interactable_success_limit):?int =
    if (M := S.MaxSuccessfulInteractions?) then option{M - S.SuccessfulInteractionCount} else false
```
