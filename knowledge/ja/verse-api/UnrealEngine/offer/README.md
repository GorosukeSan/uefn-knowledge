# offer

> 要約: プレイヤーにエンタイトルメントを販売するためのオファーを表す抽象クラス。`entitlement_offer` と `bundle_offer` がある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
# Offers are used to sell entitlements to players. See `entitlement_offer` and `bundle_offer` classes for more information.
offer<native><public> := class<abstract><castable><internal>(has_icon, has_description):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Price` `@editable` | `Price<native><public>:price_dimension` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetMinPurchaseAge](GetMinPurchaseAge.md) | Override this method to restrict availability of an offer in certain regions and minimum ages.  Parameters: CountryCode: |

## 注意点
- `<internal>` のためユーザーコードからは直接使えない。
