# Marketplace（モジュール直下の関数・値）
> 要約: [/UnrealEngine.com/Marketplace](../../UnrealEngine/Marketplace/README.md)へ移った販売のAPIの、古い呼び名です。中身はすべて非推奨の別名なので、新しいコードでは使いません。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Marketplace`

## 書き直し方
`using { /Fortnite.com/Marketplace }`を`using { /UnrealEngine.com/Marketplace }`に替えます。型も関数も同じ名前なので、呼び出しの方は直さずに済みます。

`(/Fortnite.com/Marketplace:)BuyOffer`のように完全な名前で書いた所があれば、そこだけは`using`を替えても古い方を指したままです。検索して一緒に直してください。

古い方のままでも、`GetPriceVBucks`・`GetPurchasedEntitlements`・購入の制限を調べる関数は、新しい方と同じ結果を返しました（v44.00）。急いで直さないと壊れる物ではありませんが、使うと警告2009が出ます。

## 関連
- [島の中での販売](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
