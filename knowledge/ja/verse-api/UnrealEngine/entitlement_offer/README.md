# entitlement_offer
> 要約: 1つの[entitlement](../entitlement/README.md)に値段を付けて、買えるようにした商品です。`BuyOffer`や店の画面に渡します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 使いどころ
派生クラスを作り、`EntitlementType`に売る権利の型、`Price`に値段を入れます。名前とアイコンは購入画面に出るので、権利の側と同じ物を入れておきます。

## 使い方
[entitlement](../entitlement/README.md)のページで定義した回復薬に、100 V-Bucksの値段を付けます。

```verse
# 断片: PotionIcon は、プロジェクトの画像の名前に置き換える
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# PotionName などの文字は、entitlement のファイルと同じ物を使う
potion_offer<public> := class<concrete>(entitlement_offer):
    var Name<override>:message = PotionName
    var Description<override>:message = PotionDescription
    var ShortDescription<override>:message = PotionShortDescription
    var Icon<override>:texture = PotionIcon
    EntitlementType<override>:concrete_subtype(entitlement) = potion_entitlement
    Price<override>:price_dimension = MakePriceVBucks(100.0)
```

`BuyOffer(Player, potion_offer{})`のように、作った値を渡すと購入画面が出ます（[Marketplace](../Marketplace/README.md)）。

## 動きと注意点
商品を増やすときにコピーして作ると、`EntitlementType`の書き換え忘れが起きやすいです。前の商品の型が残ったままでもコンパイルは通り、買った人には別の商品が渡ります。

いくつかの商品をまとめて1つの値段で売るなら[bundle_offer](../bundle_offer/README.md)です。

## 宣言
```verse
# An `entitlement_offer` allows an individual `entitlement` to be purchased.
entitlement_offer<native><public> := class<castable>(offer):
    @available {MinUploadedAtFNVersion := 3800}
    @editable
    EntitlementType<native><public>:concrete_subtype(entitlement)
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `EntitlementType` | `concrete_subtype(entitlement)` | 買った人に渡る権利の型。 |

## 関連
- [offer（年齢や地域の制限）](../offer/README.md)
- [Marketplace](../Marketplace/README.md)
