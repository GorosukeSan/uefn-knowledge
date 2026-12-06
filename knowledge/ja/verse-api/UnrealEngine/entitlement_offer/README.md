# entitlement_offer

> 要約: 個々の `entitlement` を購入可能にする `offer`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# An `entitlement_offer` allows an individual `entitlement` to be purchased.
entitlement_offer<native><public> := class<castable>(offer):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `EntitlementType` `@editable` | `EntitlementType<native><public>:concrete_subtype(entitlement)` |  |
