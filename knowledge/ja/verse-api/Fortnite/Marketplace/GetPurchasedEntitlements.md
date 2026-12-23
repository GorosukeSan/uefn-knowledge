# Marketplace.GetPurchasedEntitlements

> 要約: `Player`が購入済みの`entitlement_type`の権利を、型と個数のタプルの配列で返す。完了まで待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Marketplace`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `GetPurchasedEntitlements` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `GetPurchasedEntitlements` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)GetPurchasedEntitlements<public>(Player:player, entitlement_type:subtype((/UnrealEngine.com/Marketplace:)entitlement))<suspends>:[]tuple(entitlement_type, int) = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- `@deprecated {Message := "Use `GetPurchasedEntitlements` from the /UnrealEngine.com/Marketplace module instead."}`: 非推奨

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `型 entitlement で、Fortnite と UnrealEngine の GetPurchasedEntitlements` → `fn=0 ue=0`

## 注意点
- 非推奨：`/UnrealEngine.com/Marketplace`モジュールの同名のものを使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Marketplace }
using { /UnrealEngine.com/Temporary/Diagnostics }

coin_entitlement := class<final>(entitlement){}

getpurchasedentitlements_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            spawn{Show(Player)}

    Show(Player:player)<suspends>:void =
        Owned := GetPurchasedEntitlements(Player, entitlement)
        Print("購入済みの権利の種類: {Owned.Length}")
```
