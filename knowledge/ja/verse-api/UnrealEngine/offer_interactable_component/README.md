# offer_interactable_component

> 要約: `interactable_component` を継承するオファー用のインタラクション。成功イベントのハンドル `SucceededEventHandle` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
offer_interactable_component<native><public> := class(interactable_component):
    @editable
    var Offer<public>:offer

    var SucceededEventHandle<public>:?cancelable = external {}

    CanInteract<native><native_callable><override>(Agent:agent)<decides><reads>:void

    OnBeginSimulation<override>():void = external {}

    OnSucceed<protected>(Agent:agent):void = external {}

    InteractMessage<override>(Agent:agent)<decides><reads>:message = external {}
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
