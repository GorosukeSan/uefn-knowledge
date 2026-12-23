# Marketplace.GrantEntitlement

> 要約: `Player`に`entitlement_type`の権利を`Count`個付与する。完了まで待機し（`<suspends>`）、結果を`logic`で返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Marketplace`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `GrantEntitlement` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `GrantEntitlement` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)GrantEntitlement<public>(Player:player, entitlement_type:concrete_subtype((/Fortnite.com/Marketplace:)entitlement), ?Count:int = external {})<suspends>:logic = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- `@deprecated {Message := "Use `GrantEntitlement` from the /UnrealEngine.com/Marketplace module instead."}`: 非推奨

## 注意点
- 非推奨：`/UnrealEngine.com/Marketplace`モジュールの同名のものを使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Marketplace }
using { /UnrealEngine.com/Temporary/Diagnostics }

grantentitlement_example := class(creative_device):
    # 付与する権利の型（entitlement を継承した <concrete> のクラス）は呼び出し側から受け取る。
    Grant(Player:player, ItemType:concrete_subtype(entitlement))<suspends>:void =
        Granted := GrantEntitlement(Player, ItemType, ?Count := 3)
        if (Granted?):
            Print("権利を 3 個付与した")
        else:
            Print("付与できなかった")
```
