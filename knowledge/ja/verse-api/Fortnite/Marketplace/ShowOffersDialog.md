# Marketplace.ShowOffersDialog

> 要約: `Player`に`Offers`のオファー一覧ダイアログを表示する。`?Title`でタイトルを指定できる。完了まで待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Marketplace`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `ShowOffersDialog` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `ShowOffersDialog` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)ShowOffersDialog<public>(Player:player, Offers:[](/Fortnite.com/Marketplace:)offer, ?Title:message = external {})<suspends>:void = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- `@deprecated {Message := "Use `ShowOffersDialog` from the /UnrealEngine.com/Marketplace module instead."}`: 非推奨

## 注意点
- 非推奨：`/UnrealEngine.com/Marketplace`モジュールの同名のものを使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Marketplace }

showoffersdialog_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    Offer:?offer = false

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent], Chosen := Offer?):
            spawn{ShowOffersDialog(Player, array{Chosen}, ?Title := ShopTitle)}

    ShopTitle<localizes>:message = "おすすめ"
```
