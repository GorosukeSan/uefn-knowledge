# navigatable

> 要約: NPCを歩かせる、待たせる、速さを変えるためのインターフェースです。非推奨なので、新しく書くときは`npc_actions_component`を使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 置き換え方
移る先は[npc_actions_component](../npc_actions_component/README.md)です。

| 今までの書き方 | これからの書き方 |
| --- | --- |
| `Character.GetNavigatable[]` | `Agent.GetComponent[npc_actions_component]` |
| `NavigateTo(目的地)` | `NavigateTo(目的地)`。戻り値は`result`になる |
| `Wait(?Duration := 3.0)` | `Idle(?Duration := 3.0)` |
| `StopNavigation()` | `StopNavigation()` |
| `SetMovementSpeedMultiplier(1.5)` | `set Actions.MovementSpeedMultiplier = 1.5` |
| `GetCurrentDestination[]` | `GetCurrentDestination[]`。`/Verse.org`の`vector3`が返る |

次の例は、NPCを目的地まで走らせて、着いたら2秒待たせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

RunTo(Npc:agent, Goal:vector3)<suspends>:void =
    if (Actions := Npc.GetComponent[npc_actions_component]):
        Move := Actions.NavigateTo(MakeNavigationTarget(Goal), ?MovementType := movement_type.Running)
        if (Move.GetSuccess[]):
            Actions.Idle(?Duration := 2.0)
```

## 動きと注意点
- デフォルトの設定のAIスポナーから出したNPCには`npc_actions_component`が付いておらず、`GetNavigatable[]`のほうは取れました（v44.00）。NPCの定義に`npc_behavior`を指定していないと、`npc_actions_component`は取り出せません。中身が空の行動でもよいので、先に指定します。
- `?ReachRadius`は、目的地までの正確な距離ではありません。`50.0`を渡した移動は、目的地まで75cmの所で`Reached`になりました（v44.00）。
- `SetMovementSpeedMultiplier`の倍率は、0.5〜2の範囲に収まります。
- `NavigateTo`は、目的地に着くか、あきらめるまで返りません。結果は[navigation_result](../navigation_result/README.md)です。

## 宣言
```verse
@deprecated {Message := "Use `npc_actions_component` instead."}
navigatable<public> := interface<epic_internal>:
    @deprecated {Message := "Use `npc_actions_component.GetCurrentDestination` instead."}
    # Return the current destination of the character
    GetCurrentDestination<public>()<transacts><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3

    @deprecated {Message := "Use `npc_actions_component.NavigateTo` instead."}
    # Navigate toward the specified target
    NavigateTo<public>(Target:navigation_target, ?MovementType:movement_type = external {}, ?ReachRadius:float = external {}, ?AllowPartialPath:logic = external {})<suspends>:navigation_result

    @deprecated {Message := "Use `npc_actions_component.StopNavigation` instead."}
    # Stop navigation
    StopNavigation<public>():void

    @deprecated {Message := "Use `npc_actions_component.Idle` instead."}
    # Wait for a specific duration
    Wait<public>(?Duration:float = external {})<suspends>:void

    @deprecated {Message := "Use `npc_actions_component.MovementSpeedMultiplier` instead."}
    # Apply a multiplier on the movement speed (Multiplier is clamped between 0.5 and 2)
    SetMovementSpeedMultiplier<public>(Multiplier:float):void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetNavigatable`（拡張） | キャラクターから取り出す |
| `NavigateTo` | 目的地まで歩かせる。`?MovementType`、`?ReachRadius`、`?AllowPartialPath`を指定できる |
| `Wait` | 決めた秒数だけ、その場で待たせる |
| `StopNavigation` | 移動をやめさせる |
| `GetCurrentDestination` | 今の目的地を返す。向かっている所が無ければ失敗する |
| `SetMovementSpeedMultiplier` | 移動の速さの倍率を変える |

## 関連
- [npc_actions_component](../npc_actions_component/README.md)
- [npc_behavior](../npc_behavior/README.md)
