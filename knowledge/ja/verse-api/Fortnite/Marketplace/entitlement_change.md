# Marketplace.entitlement_change

> 要約: `entitlement_change`を`/UnrealEngine.com/Marketplace`モジュールの同名型へ転送する型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Marketplace`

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

## 注意点
- 非推奨：`/UnrealEngine.com/Marketplace`モジュールの同名のものを使う。
