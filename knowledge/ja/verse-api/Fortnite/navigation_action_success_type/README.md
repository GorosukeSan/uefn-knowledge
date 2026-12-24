# navigation_action_success_type

> 要約: NPCの移動が成功したときに、目的地まで着いたのか、行ける所までだったのかを表します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使い方
[npc_actions_component](../npc_actions_component/README.md)の`NavigateTo`に`?AllowPartialPath := true`を付けたときに見分けます。付けていなければ、成功は`Reached`だけと考えてかまいません。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 本当に着いたときだけ true
ReachesGoal(Actions:npc_actions_component, Goal:vector3)<suspends>:logic =
    Move := Actions.NavigateTo(MakeNavigationTarget(Goal), ?AllowPartialPath := true)
    if (Move.GetSuccess[] = navigation_action_success_type.Reached):
        true
    else:
        false
```

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
navigation_action_success_type<native><public> := enum<open>:
    # The destination has been reached.
    Reached
    # The destination was partially reached (the destination is currently not reachable).
    PartiallyReached
```

## 値
| 値 | 意味 |
| --- | --- |
| `Reached` | 目的地に着いた |
| `PartiallyReached` | 目的地までは行けず、近くまで進んだ |

## 関連
- [navigation_action_error_type](../navigation_action_error_type/README.md)
- [npc_actions_component](../npc_actions_component/README.md)
