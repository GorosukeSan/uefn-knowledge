# fort_crouch_component

> 要約: しゃがみ移動の速さと有効・無効。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating crouch settings to drive Fortnite crouched movement
fort_crouch_component<native><public> := class<final_super><epic_internal>(component, enableable, fort_strafeable):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CrouchWalkSpeed` `@editable` | `var<private> CrouchWalkSpeed<native><public>:float = external {}` | Ground speed while walking crouched, in cm/s. |
| `CrouchJogSpeed` `@editable` | `var<private> CrouchJogSpeed<native><public>:float = external {}` | Ground speed while jogging crouched, in cm/s. The character is always running when moving forward, so this applies when it isn't, such as backward. |
| `CrouchRunSpeed` `@editable` | `var<private> CrouchRunSpeed<native><public>:float = external {}` | Ground speed while running crouched, in cm/s. By default, the character is always considered to be running when moving forward, so this is the forward crouched |
| `SidewaysSpeedModifier` `@editable` | `var SidewaysSpeedModifier<override><native>:float = external {}` | Ground speed multiplier, from 0.0 to 1.0, while moving sideways crouched. |
| `BackwardSpeedModifier` `@editable` | `var BackwardSpeedModifier<override><native>:float = external {}` | Ground speed multiplier, from 0.0 to 1.0, while moving backwards crouched. |
| `EnterCrouchEvent` | `EnterCrouchEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitCrouchEvent` | `ExitCrouchEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetCrouchWalkSpeed](SetCrouchWalkSpeed.md) |  |
| [SetCrouchJogSpeed](SetCrouchJogSpeed.md) |  |
| [SetCrouchRunSpeed](SetCrouchRunSpeed.md) |  |
| [SetSidewaysSpeedModifier](SetSidewaysSpeedModifier.md) |  |
| [SetBackwardSpeedModifier](SetBackwardSpeedModifier.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `fort_crouch_component の IsEnabled` → `no component`

## 注意点
- v43.12 のエディターでは、プレイヤーのキャラクターの entity・player の entity・シミュレーション全体のどこにも、この component は付いていなかった。既定のキャラクターでは使われていない。自分で `AddComponents` して効くのか、特定の機能専用なのかは未検証。
