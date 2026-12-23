# Marketplace.GrantEntitlement

> 要約: `Player` に `entitlement` を直接付与する。EntitlementDisclosures による制限はかけず、MaxCount の条件に合う限り常に付与される。待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Grant an entitlement directly to `Player`.
# This function does not gate granting entitlements based on EntitlementDisclosures.
# Entitlements are always granted assuming they match the MaxCount requirement.
GrantEntitlement<native><public>(Player:player, entitlement_type:concrete_subtype(entitlement), ?Count:int = external {})<suspends>:logic
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Reward(Player:player, Kind:concrete_subtype(entitlement))<suspends>:void =
    Granted := GrantEntitlement(Player, Kind)
    if (Granted?):
        Print("granted")
    else:
        Print("grant failed")
```
