# fort_skydive_component

> 要約: スカイダイブの設定と有効・無効。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating free-fall descent with lateral steering and a capped fall speed
fort_skydive_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MaxAcceleration` `@editable` | `var<private> MaxAcceleration<native><public>:float = external {}` | Maximum acceleration achievable while skydiving, in cm/s^2. |
| `DivingLateralFriction` `@editable` | `var<private> DivingLateralFriction<native><public>:float = external {}` | Horizontal friction applied while diving, damping lateral drift. |
| `DivingMaxLateralSpeed` `@editable` | `var<private> DivingMaxLateralSpeed<native><public>:float = external {}` | Maximum horizontal speed while diving, in cm/s. |
| `DivingTerminalVelocity` `@editable` | `var<private> DivingTerminalVelocity<native><public>:float = external {}` | Maximum downward speed while diving straight down, in cm/s. Blended with FreeFallTerminalVelocity by dive angle. |
| `FreeFallLateralFriction` `@editable` | `var<private> FreeFallLateralFriction<native><public>:float = external {}` | Horizontal friction applied while free falling without diving, damping lateral drift. |
| `FreeFallMaxLateralSpeed` `@editable` | `var<private> FreeFallMaxLateralSpeed<native><public>:float = external {}` | Maximum horizontal speed while free falling without diving, in cm/s. |
| `FreeFallTerminalVelocity` `@editable` | `var<private> FreeFallTerminalVelocity<native><public>:float = external {}` | Maximum downward speed while free falling without diving, in cm/s. |
| `EnterSkydiveEvent` | `EnterSkydiveEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitSkydiveEvent` | `ExitSkydiveEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetMaxAcceleration](SetMaxAcceleration.md) |  |
| [SetDivingLateralFriction](SetDivingLateralFriction.md) |  |
| [SetDivingMaxLateralSpeed](SetDivingMaxLateralSpeed.md) |  |
| [SetDivingTerminalVelocity](SetDivingTerminalVelocity.md) |  |
| [SetFreeFallLateralFriction](SetFreeFallLateralFriction.md) |  |
| [SetFreeFallMaxLateralSpeed](SetFreeFallMaxLateralSpeed.md) |  |
| [SetFreeFallTerminalVelocity](SetFreeFallTerminalVelocity.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `fort_skydive_component の IsEnabled` → `no component`

## 注意点
- v43.12 のエディターでは、プレイヤーのキャラクターの entity・player の entity・シミュレーション全体のどこにも、この component は付いていなかった。既定のキャラクターでは使われていない。自分で `AddComponents` して効くのか、特定の機能専用なのかは未検証。
