# fort_boosted_jump_component

> 要約: Component encapsulating an amplified launch impulse when jumping from a ledge while sprinting
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating an amplified launch impulse when jumping from a ledge while sprinting
fort_boosted_jump_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `VerticalVelocity` `@editable` | `var<private> VerticalVelocity<native><public>:float = external {}` | Vertical jump velocity during a boosted jump, in cm/s. |
| `HorizontalVelocity` `@editable` | `var<private> HorizontalVelocity<native><public>:float = external {}` | Horizontal velocity the character is instantly boosted to when performing a boosted jump, in cm/s. |
| `BoostedJumpEvent` | `BoostedJumpEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetVerticalVelocity](SetVerticalVelocity.md) |  |
| [SetHorizontalVelocity](SetHorizontalVelocity.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 実機での挙動
（未検証）
