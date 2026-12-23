# Marketplace.GetEntitlementsChangedEvent

> 要約: そのプレイヤーの entitlement が変わったときのイベント。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
# Used to listen for entitlement change events during a game session.
# Runtime error if `entitlement` is used directly.
GetEntitlementsChangedEvent<native><public>(Player:player, entitlement_type:subtype(entitlement)):listenable(tuple(player, []entitlement_change(entitlement_type)))
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetEntitlementsChangedEvent(P, entitlement) を購読して 0.2 秒待つ` → `subscribed ok, eventsWithoutChange=0`

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Watch(Player:player, Kind:subtype(entitlement)):cancelable =
    GetEntitlementsChangedEvent(Player, Kind).Subscribe(OnChanged)

OnChanged(Change:tuple(player, []entitlement_change(entitlement))):void =
    Print("entitlements changed: {Change(1).Length}")
```
