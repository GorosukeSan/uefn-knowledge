# Marketplace.GetPurchasedEntitlements

> 要約: `Player`が購入済みの`entitlement_type`の権利を、型と個数のタプルの配列で返す。完了まで待機する（`<suspends>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Marketplace`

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

## 注意点
- 非推奨：`/UnrealEngine.com/Marketplace`モジュールの同名のものを使う。
