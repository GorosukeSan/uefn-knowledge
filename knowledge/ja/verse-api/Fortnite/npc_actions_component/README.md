# npc_actions_component

> 要約: Fortnite NPC の AI アクションを管理するコンポーネント。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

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
| `MovementSpeedMultiplier` | `var MovementSpeedMultiplier<public>:float = external {}` | 移動速度の倍率（値は0.5〜2の範囲に制限される）。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetCurrentDestination](GetCurrentDestination.md) | キャラクターの現在の目的地を`vector3`で返す。失敗することがある（`<decides>`）。 |
| [NavigateTo](NavigateTo.md) | 指定した`Target`へ向かって移動する。完了まで待機し（`<suspends>`）、`result(navigation_action_success_type, navigation_action_error_type)`を返す。`?MovementType`・`?ReachRadius`・`?AllowPartialPath`で挙動を指定できる。 |
| [StopNavigation](StopNavigation.md) | ナビゲーションを停止する。 |
| [Idle](Idle.md) | 指定した時間（`?Duration`）だけ何もせず待機する（`<suspends>`）。 |
| [Focus](Focus.md) | 指定した位置（`vector3`）または`entity`の方を向く。完了まで待機する（`<suspends>`）。`?LockFocus`が`false`なら、NPCがその方向を向いた時点で終了する。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
