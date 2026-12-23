# Marketplace.BuyOffer

> 要約: `Player` に Epic の購入 UI を表示して `Offer` を購入させる。オファーが購入されたかを `logic` で返す。待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
# Displays the Epic purchase UI to the player to purchase the `Offer`.
# Returns true if an offer was purchased.
BuyOffer<native><public>(Player:player, Offer:offer)<suspends>:logic
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Sell(Player:player, Item:offer)<suspends>:void =
    # 購入画面を出し、買われたかを待つ
    Bought := BuyOffer(Player, Item)
    if (Bought?):
        Print("purchased")
    else:
        Print("not purchased")
```
