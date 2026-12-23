# navigatable

> 要約: ナビゲーションの対象になれるオブジェクト用のインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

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
| [GetCurrentDestination](GetCurrentDestination.md) | Return the current destination of the character |
| [NavigateTo](NavigateTo.md) | Navigate toward the specified target |
| [StopNavigation](StopNavigation.md) | Stop navigation |
| [Wait](Wait.md) | Wait for a specific duration |
| [SetMovementSpeedMultiplier](SetMovementSpeedMultiplier.md) | Apply a multiplier on the movement speed (Multiplier is clamped between 0.5 and 2) |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
