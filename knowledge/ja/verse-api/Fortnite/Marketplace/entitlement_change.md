# Marketplace.entitlement_change

> 要約: `entitlement_change`を`/UnrealEngine.com/Marketplace`モジュールの同名型へ転送する型。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Marketplace`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `entitlement_change` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `entitlement_change` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)entitlement_change<public>(t:type) := (/UnrealEngine.com/Marketplace:)entitlement_change(t)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- `@deprecated {Message := "Use `entitlement_change` from the /UnrealEngine.com/Marketplace module instead."}`: 非推奨

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `entitlement_change(entitlement) を受け取る関数で購読 → 0.5 秒 → Cancel（付与はしない）` → `subscribed events=0`

## 注意点
- 非推奨：`/UnrealEngine.com/Marketplace`モジュールの同名のものを使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Marketplace }
using { /UnrealEngine.com/Temporary/Diagnostics }

coin_entitlement := class<final>(entitlement){}

entitlement_change_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            GetEntitlementsChangedEvent(Player, coin_entitlement).Subscribe(OnChanged)

    OnChanged(Result:tuple(player, []entitlement_change(coin_entitlement))):void =
        for (Change : Result(1)):
            Print("コインの権利が変化した")
```
