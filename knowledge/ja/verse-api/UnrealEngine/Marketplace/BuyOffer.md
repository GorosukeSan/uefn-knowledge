# Marketplace.BuyOffer

> 要約: `Player` に Epic の購入 UI を表示して `Offer` を購入させる。オファーが購入されたかを `logic` で返す。待機する（`<suspends>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Displays the Epic purchase UI to the player to purchase the `Offer`.
# Returns true if an offer was purchased.
BuyOffer<native><public>(Player:player, Offer:offer)<suspends>:logic
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
