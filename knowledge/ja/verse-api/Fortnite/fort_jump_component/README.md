# fort_jump_component

> 要約: キャラクターのジャンプの設定（速度・連続ジャンプの間隔と倍率）と有効・無効。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating jumping settings to drive Fortnite movement settings
fort_jump_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `JumpVelocity` `@editable` | `var<private> JumpVelocity<native><public>:float = external {}` | Initial vertical velocity applied when the pawn jumps, in cm/s. |
| `JumpChainInterval` `@editable` | `var<private> JumpChainInterval<native><public>:float = external {}` | The max time between jumps, sequencing through values in the JumpChainVelocityScalars. |
| `JumpChainVelocityScalars` `@editable` | `var<private> JumpChainVelocityScalars<native><public>:[]float = external {}` | Penalty applied to the `JumpVelocity` when jumping in quick succession. Index 0 is the first jump. |
| `JumpEvent` | `JumpEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetJumpVelocity](SetJumpVelocity.md) |  |
| [SetJumpChainInterval](SetJumpChainInterval.md) |  |
| [SetJumpChainVelocityScalars](SetJumpChainVelocityScalars.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `キャラクターの fort_jump_component：IsEnabled → Disable → Enable、SetJumpVelocity` → `no component`
- 片側だけ確認（v43.12 実機）: `プレイヤーの子孫から fort_jump_component を探し、IsEnabled → Disable → Enable` → `none`

## 注意点
- v43.12 のエディターでは、プレイヤーのキャラクターの entity・player の entity・シミュレーション全体のどこにも、この component は付いていなかった。既定のキャラクターでは使われていない。自分で `AddComponents` して効くのか、特定の機能専用なのかは未検証。
