# Marketplace.BuyOffer

> 要約: `Player`に`Offer`を購入させる。完了まで待機し（`<suspends>`）、結果を`logic`で返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Marketplace`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `BuyOffer` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `BuyOffer` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)BuyOffer<public>(Player:player, Offer:(/Fortnite.com/Marketplace:)offer)<suspends>:logic = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- `@deprecated {Message := "Use `BuyOffer` from the /UnrealEngine.com/Marketplace module instead."}`: 非推奨

## 注意点
- 非推奨：`/UnrealEngine.com/Marketplace`モジュールの同名のものを使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Marketplace }
using { /UnrealEngine.com/Temporary/Diagnostics }

coin_offer_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    Offer:?offer = false

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent], Chosen := Offer?):
            spawn{Buy(Player, Chosen)}

    Buy(Player:player, Chosen:offer)<suspends>:void =
        Bought := BuyOffer(Player, Chosen)
        if (Bought?):
            Print("購入できた")
        else:
            Print("購入されなかった")
```
