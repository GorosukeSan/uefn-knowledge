# Marketplace.ConsumeEntitlement

> 要約: `Player`の`entitlement_type`の権利を`Count`個消費する。完了まで待機し（`<suspends>`）、結果を`logic`で返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Marketplace`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `ConsumeEntitlement` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `ConsumeEntitlement` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)ConsumeEntitlement<public>(Player:player, entitlement_type:concrete_subtype((/Fortnite.com/Marketplace:)entitlement), ?Count:int = external {})<suspends>:logic = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- `@deprecated {Message := "Use `ConsumeEntitlement` from the /UnrealEngine.com/Marketplace module instead."}`: 非推奨

## 注意点
- 非推奨：`/UnrealEngine.com/Marketplace`モジュールの同名のものを使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Marketplace }
using { /UnrealEngine.com/Temporary/Diagnostics }

consumeentitlement_example := class(creative_device):
    # 消費する権利の型（entitlement を継承した <concrete> のクラス）は呼び出し側から受け取る。
    Consume(Player:player, ItemType:concrete_subtype(entitlement))<suspends>:void =
        Consumed := ConsumeEntitlement(Player, ItemType, ?Count := 1)
        if (Consumed?):
            Print("権利を 1 個消費した")
        else:
            Print("消費できなかった")
```
