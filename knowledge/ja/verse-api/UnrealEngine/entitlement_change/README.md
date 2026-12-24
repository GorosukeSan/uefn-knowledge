# entitlement_change

> 要約: 数量が変化したエンタイトルメントを表すパラメトリッククラス。対象 `Entitlement`、数量 `Quantity`、変化量 `Change` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
# Entitlements that have changed in quantity.
# This will also include entitlement changes triggered by moderation, refunds and other commerce operations.
entitlement_change<native><public>(t:type) := class<internal>:
    (/UnrealEngine.com/Marketplace/entitlement_change:)Marketplace_entitlement_change_Variance<private>():tuple(t) = external {}

    # Entitlement that has changed in quantity.
    Entitlement<native><public>:t

    # Total quantity of the entitlement now owned.
    Quantity<native><public>:int

    # Change to the original quantity of entitlement.
    Change<native><public>:int
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Entitlement` | `Entitlement<native><public>:t` | 数量が変わった entitlement。 |
| `Quantity` | `Quantity<native><public>:int` | 現在所有している entitlement の合計数。 |
| `Change` | `Change<native><public>:int` | 元の entitlement の数量からの増減。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Marketplace_entitlement_change_Variance](Marketplace_entitlement_change_Variance.md) |  |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
