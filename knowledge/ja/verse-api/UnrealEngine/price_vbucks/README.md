# price_vbucks

> 要約: V-Bucksの値段を表す型です。`offer`の`Price`に入れます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 使いどころ
島の中で売る商品（[offer](../offer/README.md)）に値段を付けるときに使います。作るのは[MakePriceVBucks](../Marketplace/README.md)、金額を数値で読むのは[GetPriceVBucks](../Marketplace/README.md)です。`price_vbucks{}`のように直接作ることはできません。

足したり比べたりする関数は無いので、合計や割引を計算したいときは、先に数値へ戻します。

## 使い方
商品を作るときは、`offer`の派生クラスの`Price`に`MakePriceVBucks(500.0)`のように渡します。

反対に、商品から値段を読むときは少し手間が要ります。`offer.Price`の型は親の`price_dimension`なので、`price_vbucks[Item.Price]`でキャストしてから読みます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

# 商品の値段を V-Bucks で表示する
ShowPrice(Item:offer):void =
    if (Price := price_vbucks[Item.Price]):
        Print("{GetPriceVBucks(Price)} V-Bucks")
```

v44.10で、100と1234にした商品をこの形で読むと、どちらも設定した額が返りました。

## 動きと注意点
公式ドキュメントでは、値段は50〜5,000 V-Bucksの範囲で、50刻みと決められています。まとめて売る[bundle_offer](../bundle_offer/README.md)の値段も同じです。

`MakePriceVBucks`は、-1や1.5を渡してもそのままの値を持ちます（v44.00）。決まりに合わない額でも、作った時点では気付けません。計算で出さずに、額は定数で書いておくのが安全です。

`/Fortnite.com/Marketplace`にも同じ名前の型と関数がありますが、非推奨の別名です。新しく書くコードでは`/UnrealEngine.com/Marketplace`を使ってください。

## 宣言
```verse
price_vbucks<native><public> := class<final><computes><internal>(price_dimension):
```

## 関連
- [島の中での販売](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
- [BuyOffer](../Marketplace/README.md)
