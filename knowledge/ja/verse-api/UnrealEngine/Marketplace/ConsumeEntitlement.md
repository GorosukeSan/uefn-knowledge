# Marketplace.ConsumeEntitlement

> 要約: 消費可能な `entitlement` を消費する。消費不可の場合や、`Player` が要求された `Count` 分を所有していない場合は失敗する。待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Consumes a consumable `entitlement`.
# Fails if:
# * The `entitlement` is not consumable.
# * The `Player` does not own requested `Count` of `entitlement`.
ConsumeEntitlement<native><public>(Player:player, entitlement_type:concrete_subtype(entitlement), ?Count:int = external {})<suspends>:logic
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Spend(Player:player, Kind:concrete_subtype(entitlement))<suspends>:void =
    # 所持している権利を 1 個消費する
    Consumed := ConsumeEntitlement(Player, Kind, ?Count := 1)
    if (Consumed?):
        Print("consumed")
    else:
        Print("nothing to consume")
```
