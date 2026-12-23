# Marketplace.GetPurchasedEntitlements

> 要約: プレイヤーが持っている、指定した型の entitlement と数の配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
# Get all available `entitlement`s for `Player`, along with the number of those `entitlement`s.
# This includes finding `entitlement`s of derived types.
# Calling GetPurchasedEntitlements(Player, entitlement) will suspend forever.
GetPurchasedEntitlements<native><public>(Player:player, entitlement_type:subtype(entitlement))<suspends>:[]tuple(entitlement_type, int)
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーで GetPurchasedEntitlements(P, entitlement)（1 秒まで待つ）` → `count=0`

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

ShowOwned(Player:player, Kind:subtype(entitlement))<suspends>:void =
    Owned := GetPurchasedEntitlements(Player, Kind)
    for (Pair : Owned):
        Print("count: {Pair(1)}")
```
