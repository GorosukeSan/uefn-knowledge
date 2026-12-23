# Marketplace.ShowOffersDialog

> 要約: 指定した `Offers` を含む、Epic 提供のストアフロントを表示する。待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
# Shows the Epic provided store front contain the specified `Offers`.
ShowOffersDialog<native><public>(Player:player, Offers:[]offer, ?Title:message = external {})<suspends>:void
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Open(Player:player, Offers:[]offer)<suspends>:void =
    ShowOffersDialog(Player, Offers)
```
