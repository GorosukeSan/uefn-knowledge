# fort_down_but_not_out_component

> 要約: ダウン（DBNO）の設定と有効・無効。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating Down But Not Out settings for a Fortnite character
fort_down_but_not_out_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MaxSpeed` `@editable` | `var<private> MaxSpeed<native><public>:float = external {}` | Maximum movement speed while in the downed state, in cm/s. |
| `PercentageHealthAfterRevive` `@editable` | `var<private> PercentageHealthAfterRevive<native><public>:float = external {}` | Percentage of maximum health restored by a successful revive. |
| `Revivable` `@editable` | `var<private> Revivable<native><public>:logic = external {}` | Whether the character can be revived by interaction while downed. |
| `TimeToRevive` `@editable` | `var<private> TimeToRevive<native><public>:float = external {}` | Seconds a reviver must hold the revive interaction to complete it. |
| `EnterDBNOEvent` | `EnterDBNOEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitDBNOEvent` | `ExitDBNOEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetMaxSpeed](SetMaxSpeed.md) |  |
| [SetPercentageHealthAfterRevive](SetPercentageHealthAfterRevive.md) |  |
| [SetRevivable](SetRevivable.md) |  |
| [SetTimeToRevive](SetTimeToRevive.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `fort_down_but_not_out_component の IsEnabled` → `no component`

## 注意点
- v43.12 のエディターでは、プレイヤーのキャラクターの entity・player の entity・シミュレーション全体のどこにも、この component は付いていなかった。既定のキャラクターでは使われていない。自分で `AddComponents` して効くのか、特定の機能専用なのかは未検証。
