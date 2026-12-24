# entitlement
> 要約: 島で売る商品の「持っている権利」です。何個まで持てるか、使ったら減るかと、販売の決まりに関わる申告をここに書きます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 使いどころ
1つの商品につき、`entitlement`の派生クラスを1つ作ります。`<concrete>`を付けないと、購入の仕組みでは使えません。

`Consumable`は、使うと減る物（回復薬、応援ポイント）なら`true`、一度買えばずっと有効な物（追加ステージ、見た目）なら`false`です。`false`の商品は1人1つまで、`true`の商品は`MaxCount`個まで持てます。公式ドキュメントでは、`false`の商品の`MaxCount`は1、`true`の商品の上限は10,000,000です。

値段はここには書きません。売り方は[entitlement_offer](../entitlement_offer/README.md)の方に書くので、同じ権利を別の値段で売ることもできます。

## 使い方
使い切りの商品を1つ定義したファイルです。`Icon`にはデフォルトの画像が無いので、必ずプロジェクトのテクスチャを指定します。

```verse
# 断片: PotionIcon は、プロジェクトの画像の名前に置き換える
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

PotionName<localizes><public>:message = "回復薬"
PotionDescription<localizes><public>:message = "使うと体力が全回復する"
PotionShortDescription<localizes><public>:message = "体力を全回復"

potion_entitlement<public> := class<concrete>(entitlement):
    var Name<override>:message = PotionName
    var Description<override>:message = PotionDescription
    var ShortDescription<override>:message = PotionShortDescription
    var Icon<override>:texture = PotionIcon
    Consumable<override>:logic = true
    MaxCount<override>:int = 10
    ConsequentialToGameplay<override>:logic = true
```

渡すのは値ではなく型（`potion_entitlement`）なので、`MaxCount`やアイコンを実行中に変えることはできません。条件で変えたい場合は、クラスを分けます。

## 動きと注意点
`PaidRandomItem`・`PaidArea`・`ConsequentialToGameplay`は、動きではなく申告のための設定です。当てはまる商品では、必ず`true`にします。特に`ConsequentialToGameplay`は、島の中で有利になる商品なら`true`にするよう、digestでも求められています。同じ有利さを誰でも無料で得られる場合や、勝ち負けに関わらない見た目の違いなら要りません。

`PaidRandomItem`の商品は、買う前に中身ごとの確率を見せます。有料のランダムな商品が制限されている人には、[RestrictPaidRandomItems](../Marketplace/README.md)で調べて売らないようにします。

購入画面に出る文字には上限があります。公式ドキュメントでは、`Name`が50文字、`Description`が500文字、`ShortDescription`が100文字までです。

## 宣言
```verse
# An entitlement that is tracked by the commerce system.
# 
# * A player may only have one `entitlement` if the entitlement is not consumable.
# * A player may have `MaxCount` of a consumable entitlement.
# * Your derived type must be <concrete> to be used by the purchase system.
# * If the entitlement you are selling gives players a meaningful advantage in your island, you must set ConsequentialToGameplay to true.
entitlement<native><public> := class<castable>(has_icon, has_description):
    MaxCount<native><public>:int = external {}

    Consumable<native><public>:logic = external {}

    PaidRandomItem<native><public>:logic = external {}

    PaidArea<native><public>:logic = external {}

    ConsequentialToGameplay<native><public>:logic = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `MaxCount` | `int` | 使い切りの商品を持てる上限。デフォルトは1。 |
| `Consumable` | `logic` | 使うと減る商品なら`true`。 |
| `PaidRandomItem` | `logic` | 中身がランダムな有料の商品なら`true`。 |
| `PaidArea` | `logic` | 有料のエリアに入る権利なら`true`。 |
| `ConsequentialToGameplay` | `logic` | ゲームで有利になる商品なら`true`。 |

## 関連
- [Marketplace（売るまでの流れ）](../Marketplace/README.md)
- [島の中での販売](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
