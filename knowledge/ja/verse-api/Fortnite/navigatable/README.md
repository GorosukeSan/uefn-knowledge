# navigatable

> 要約: ナビゲーションの対象になれるオブジェクト用のインターフェース。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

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

- `@deprecated {Message := "Use `npc_actions_component` instead."}`: 非推奨

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetCurrentDestination](GetCurrentDestination.md) | キャラクターの現在の目的地を`vector3`で返す。失敗することがある（`<decides>`）。 |
| [NavigateTo](NavigateTo.md) | 指定した`Target`へ向かって移動する。完了まで待機し（`<suspends>`）、`navigation_result`を返す。`?MovementType`・`?ReachRadius`・`?AllowPartialPath`で挙動を指定できる。 |
| [StopNavigation](StopNavigation.md) | ナビゲーションを停止する。 |
| [Wait](Wait.md) | 指定した時間（`?Duration`）だけ待機する（`<suspends>`）。 |
| [SetMovementSpeedMultiplier](SetMovementSpeedMultiplier.md) | 移動速度に倍率をかける。`Multiplier`は0.5から2の範囲に収められる。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
