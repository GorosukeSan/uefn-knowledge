# fort_sprint_component

> 要約: Component encapsulating sprint settings to drive Fortnite sprinting movement
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating sprint settings to drive Fortnite sprinting movement
fort_sprint_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SprintSpeed` `@editable` | `var<private> SprintSpeed<native><public>:float = external {}` | Ground speed while sprinting, in cm/s. |
| `SprintAcceleration` `@editable` | `var<private> SprintAcceleration<native><public>:float = external {}` | Sets the maximum acceleration, which is the rate of change of velocity. |
| `SprintEnergyCost` `@editable` | `var<private> SprintEnergyCost<native><public>:float = external {}` | Energy consumption per second, when actively Sprinting. |
| `SprintJumpEnergyCost` `@editable` | `var<private> SprintJumpEnergyCost<native><public>:float = external {}` | Energy consumed each time the character jumps while sprinting. |
| `ShoulderBash` `@editable` | `var<private> ShoulderBash<native><public>:logic = external {}` | Determines if a character can shoulder bash through closed doors while sprinting. |
| `EnterSprintEvent` | `EnterSprintEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitSprintEvent` | `ExitSprintEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetSprintSpeed](SetSprintSpeed.md) |  |
| [SetSprintAcceleration](SetSprintAcceleration.md) |  |
| [SetSprintEnergyCost](SetSprintEnergyCost.md) |  |
| [SetSprintJumpEnergyCost](SetSprintJumpEnergyCost.md) |  |
| [SetShoulderBash](SetShoulderBash.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 実機での挙動
（未検証）
