# fort_swim_component

> 要約: 泳ぐ速さと有効・無効。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating surface water traversal with a dedicated movement speed
fort_swim_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SwimSpeed` `@editable` | `var<private> SwimSpeed<native><public>:float = external {}` | Maximum speed while swimming, in cm/s. |
| `EnterSwimEvent` | `EnterSwimEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitSwimEvent` | `ExitSwimEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetSwimSpeed](SetSwimSpeed.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `fort_swim_component の IsEnabled` → `no component`

## 注意点
- v43.12 のエディターでは、プレイヤーのキャラクターの entity・player の entity・シミュレーション全体のどこにも、この component は付いていなかった。既定のキャラクターでは使われていない。自分で `AddComponents` して効くのか、特定の機能専用なのかは未検証。
