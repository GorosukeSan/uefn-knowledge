# npc_actions_component

> 要約: Fortnite NPC の AI アクションを管理するコンポーネント。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite NPC AI actions management
npc_actions_component<native><public> := class<final_super><epic_internal>(component):
    # Return the current destination of the character.
    GetCurrentDestination<native><public>()<transacts><decides>:(/Verse.org/SpatialMath:)vector3

    # Navigate toward the specified navigation target.
    NavigateTo<native><public>(Target:navigation_target, ?MovementType:movement_type = external {}, ?ReachRadius:float = external {}, ?AllowPartialPath:logic = external {})<suspends>:result(navigation_action_success_type, navigation_action_error_type)

    var<private> DefaultMovementType<native><protected>:movement_type = external {}

    # Multiplier on the movement speed (value is clamped between 0.5 and 2).
    var MovementSpeedMultiplier<public>:float = external {}

    # Stop navigation.
    StopNavigation<native><public>():void

    # Stay idle for a specific duration.
    Idle<native><public>(?Duration:float = external {})<suspends>:void

    # Look at the specified location. If LockFocus is false, the action stops once the NPC is facing the position.
    Focus<native><public>(Location:(/Verse.org/SpatialMath:)vector3, ?LockFocus:logic = external {})<suspends>:void

    # Look at the specified Entity. If LockFocus is false, the action stops once the NPC is facing the entity.
    Focus<native><public>(Target:entity, ?LockFocus:logic = external {})<suspends>:void
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DefaultMovementType` | `var<private> DefaultMovementType<native><protected>:movement_type = external {}` |  |
| `MovementSpeedMultiplier` | `var MovementSpeedMultiplier<public>:float = external {}` | Multiplier on the movement speed (value is clamped between 0.5 and 2). |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetCurrentDestination](GetCurrentDestination.md) | Return the current destination of the character. |
| [NavigateTo](NavigateTo.md) | Navigate toward the specified navigation target. |
| [StopNavigation](StopNavigation.md) | Stop navigation. |
| [Idle](Idle.md) | Stay idle for a specific duration. |
| [Focus](Focus.md) | Look at the specified location. If LockFocus is false, the action stops once the NPC is facing the position. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
