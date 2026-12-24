# offer_interactable_component

> 要約: 置いた物をインタラクトすると購入画面が出るcomponentです。`Offer`に商品を入れるだけで、売り場が1つできます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 使いどころ
棚に並べた商品を、1つずつ手に取って買ってもらうような売り場に向いています。見た目のentityにこのcomponentを付け、エディターで`Offer`に商品（[offer](../offer/README.md)）を入れます。

1つの画面に商品を並べたいときや、買う前に自分の確認画面をはさみたいときは、[Marketplace](../Marketplace/README.md)の`ShowOffersDialog`や`BuyOffer`を自分で呼びます。

## 使い方
売ってよい相手を絞るなら、派生させて`CanInteract`をオーバーライドします。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

# entity に付けて、Offer に売る商品を入れる
shop_shelf_component := class(offer_interactable_component):

    CanInteract<override>(Agent:agent)<decides><reads>:void =
        (super:)CanInteract[Agent]
        Player := player[Agent]
        # 購入をうながす表示が制限されている人は、インタラクトできない
        not RestrictDirectPromptsToPurchase[Player]
```

失敗させた人はインタラクトできません。最初に`(super:)CanInteract[Agent]`を呼んで、元の条件も残します。ラウンドの途中だけ閉める場合も、同じ場所に条件を足します。

## 動きと注意点
### インタラクトの成功は、購入の成功ではない
`OnSucceed`や`SucceededEvent`で分かるのは、インタラクトが済んだことまでです。購入画面は、その後で閉じられることもあります。買った効果は、`GetEntitlementsChangedEvent`で権利が増えたのを見てから渡します（[entitlement_change](../entitlement_change/README.md)）。

### 表示される文字
何もしなくても、商品の名前と値段が入った文字が出ます。v44.00で100 V-Bucksの商品を読むと、`Inspect 商品名 / <img id="MTXIcon"/> 100`でした。変えたいときは`InteractMessage`をオーバーライドします。

### Disableしても、CanInteractは成功する
`Disable()`した後や、シーンに入れる前に`CanInteract[Agent]`を呼んでも成功しました（v44.00）。売り場が開いているかは、`IsEnabled[]`も一緒に調べます。

### オーバーライドするときのsuper
シーンに入ると、`SucceededEventHandle`に中身が入ります（v44.00）。`OnBeginSimulation`をオーバーライドして`(super:)OnBeginSimulation()`を忘れると、この準備が抜けます。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Offer` | `offer` | 売る商品。エディターで必ず入れる。Verseからも変えられる。 |
| `SucceededEventHandle` | `?cancelable` | component自身が使うサブスクライブの控え。シーンに入る前は空。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `CanInteract` | その人がインタラクトできるなら成功する。オーバーライドして条件を足せる。 |
| `InteractMessage` | 近づいたときに出す文字を返す。 |
| `OnBeginSimulation` | シーンに入ったときの準備をする。 |
| `OnSucceed` | インタラクトが成功したときに呼ばれる。`<protected>`なので、派生したクラスの中からしか呼べない。 |

## 関連
- [Marketplace（売るまでの流れ）](../Marketplace/README.md)
- [島の中での販売](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
