# fort_leashable

> 要約: リーシュ（引き綱）できるオブジェクト用のインターフェース。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `guard_actions_component` instead."}
fort_leashable<public> := interface<epic_internal>:
    @deprecated {Message := "Use `guard_actions_component.Tether` instead."}
    # Set custom leash position.
    #  'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters).
    #  'OuterRadius' ranges from 0.0 to 20000.0 (in centimeters) and no less than 'InnerRadius'.
    SetLeashPosition<public>(Location:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, InnerRadius:float, OuterRadius:float):void

    @deprecated {Message := "Use `guard_actions_component.Tether` instead."}
    # Set the agent to be the new center of the leash.
    #  'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters).
    #  'OuterRadius' ranges from 0.0 to 20000.0 (in centimeters) and no less than 'InnerRadius'.
    SetLeashAgent<public>(Agent:agent, InnerRadius:float, OuterRadius:float):void

    @deprecated {Message := "Use `guard_actions_component.Untether` instead."}
    # Removes the current leash.
    ClearLeash<public>():void
```

- `@deprecated {Message := "Use `guard_actions_component` instead."}`: 非推奨

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetLeashPosition](SetLeashPosition.md) | リーシュの中心を任意の位置に設定する。`InnerRadius` は 0.0〜20000.0（cm）、`OuterRadius` は 0.0〜20000.0（cm）で `InnerRadius` 以上。 |
| [SetLeashAgent](SetLeashAgent.md) | `Agent` をリーシュの新しい中心にする。`InnerRadius` は 0.0〜20000.0（cm）、`OuterRadius` は 0.0〜20000.0（cm）で `InnerRadius` 以上。 |
| [ClearLeash](ClearLeash.md) | 現在のリーシュ（係留）を解除する。 |

## 注意点
- 非推奨: `guard_actions_component` を使う。
