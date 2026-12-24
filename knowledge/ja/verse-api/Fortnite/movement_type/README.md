# movement_type

> 要約: NPCを移動させるときの速さの種類です。歩き、走り、ダッシュから選びます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使い方
[npc_actions_component](../npc_actions_component/README.md)の`NavigateTo`や、ガードの`RoamAround`の`?MovementType`に渡します。次の例は、見回りは歩き、見つけたら走る、と使い分けます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }

MoveToward(Actions:npc_actions_component, Target:agent, IsChasing:logic)<suspends>:void =
    Pace := if (IsChasing?) then movement_type.Running else movement_type.Walking
    Actions.NavigateTo(MakeNavigationTarget(Target), ?MovementType := Pace)
```

種類で変わるのは走り方です。同じ走り方のまま少し速くしたいなら、`MovementSpeedMultiplier`を変えます。

## 宣言
```verse
movement_type<native><public> := enum<open>:
    (/Fortnite.com/AI/movement_type:)Walking
    (/Fortnite.com/AI/movement_type:)Running
    Sprinting
```

## 値
| 値 | 意味 |
| --- | --- |
| `Walking` | 歩く |
| `Running` | 走る |
| `Sprinting` | ダッシュする |

## 関連
- [npc_actions_component](../npc_actions_component/README.md)
- [guard_actions_component](../guard_actions_component/README.md)
