# bundle_offer

> 要約: いくつかの商品をまとめて、1つの値段で売るための商品です。「回復薬3個と追加ステージのセット」のような売り方に使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 使いどころ
1つの権利だけを売るなら[entitlement_offer](../entitlement_offer/README.md)です。同じ商品を3個まとめて安く売る場合や、違う商品を組にする場合に、こちらを派生させます。

`Offers`に並べるのは、権利の型ではなく**商品（offer）の値と個数**の組です。先に1つずつの商品を`entitlement_offer`で定義しておきます。

## 使い方
回復薬を3個まとめて、1個ずつ買うより安くしたセットです。

```verse
# 断片: PotionIcon は、プロジェクトの画像の名前に置き換える
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

PotionPackName<localizes><public>:message = "回復薬3個セット"
PotionPackDescription<localizes><public>:message = "回復薬が3個入ったお得なセット"

# potion_offer は entitlement_offer のページで定義した商品
potion_pack_offer<public> := class<concrete>(bundle_offer):
    var Name<override>:message = PotionPackName
    var Description<override>:message = PotionPackDescription
    var ShortDescription<override>:message = PotionPackName
    var Icon<override>:texture = PotionIcon
    Price<override>:price_dimension = MakePriceVBucks(250.0)
    Offers<override>:[]tuple(offer, int) = array{(potion_offer{}, 3)}
```

セットの値段は`Price`に自分で書きます。中の商品の値段を変えても連動しないので、割引のつもりが割高になっていないか、値段を変えるたびに見直してください。

出し方は1つの商品と同じで、`BuyOffer(Player, potion_pack_offer{})`です。

## 動きと注意点
公式ドキュメントには、セットの中身について次の決まりがあります。

- 1つの商品の個数は、その権利の`MaxCount`を超えられません。使い切りでない商品なら1個だけです。
- セットの中に別のセットも入れられます。入れ子は5段までです。
- 中身をたどった先に、権利が1種類以上、100種類以内で入っている必要があります。

## 宣言
```verse
# A `bundle_offer` allows you to bundle multiple other `offer`s into a single purchasable `offer`.
bundle_offer<native><public> := class<castable>(offer):
    Offers<native><public>:[]tuple(offer, int) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Offers` | `[]tuple(offer, int)` | 中に入れる商品と個数のタプル。 |

## 関連
- [entitlement_offer（1つの権利を売る）](../entitlement_offer/README.md)
- [offer（年齢や地域の制限）](../offer/README.md)
- [島の中での販売](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
