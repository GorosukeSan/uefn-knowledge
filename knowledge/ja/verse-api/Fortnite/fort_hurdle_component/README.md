# fort_hurdle_component

> 要約: Component encapsulating traversal over low obstacles at full forward speed
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating traversal over low obstacles at full forward speed
fort_hurdle_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AutoHurdle` `@editable` | `var<private> AutoHurdle<native><public>:logic = external {}` | Whether the character automatically hurdles. |
| `HurdleOverJumpableObjects` `@editable` | `var<private> HurdleOverJumpableObjects<native><public>:logic = external {}` | Whether the character can hurdle over low obstacles when they can be jumped over. |
| `HurdleEvent` | `HurdleEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetAutoHurdle](SetAutoHurdle.md) |  |
| [SetHurdleOverJumpableObjects](SetHurdleOverJumpableObjects.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 実機での挙動
（未検証）
