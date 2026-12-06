# offer_interactable_component

> 要約: `interactable_component` を継承するオファー用のインタラクション。成功イベントのハンドル `SucceededEventHandle` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
offer_interactable_component<native><public> := class(interactable_component):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Offer` `@editable` | `var Offer<public>:offer` |  |
| `SucceededEventHandle` | `var SucceededEventHandle<public>:?cancelable = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [CanInteract](CanInteract.md) |  |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnSucceed](OnSucceed.md) |  |
| [InteractMessage](InteractMessage.md) |  |
