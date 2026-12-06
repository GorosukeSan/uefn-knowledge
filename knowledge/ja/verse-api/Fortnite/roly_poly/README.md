# roly_poly

> 要約: `roly_poly_spawner_device` からスポーンするローリーポーリー。位置・体力・回復・ダメージの各インターフェースを実装し、`Energy`（0〜100 に丸められる）を取得・設定できる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Roly Poly spawned from the 'roly_poly_spawner_device'
roly_poly<public> := class<concrete><final>(positional, healthful, healable, damageable):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Energy` | `var Energy<public>:float = external {}` | Set/Get the Energy level of the spawned Roly Poly. Energy will be clamped to 0 - 100. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetTransform](GetTransform.md) | Returns the transform of the Roly Poly |
| [GetHealth](GetHealth.md) | Returns the health state of the Roly Poly. This value will be between 0.0 and 'GetMaxHealth' |
| [SetHealth](SetHealth.md) | Sets the health state of the Roly Poly to 'Health'. * Health state will be clamped between 1.0 and 'GetMaxHealth'. * Hea |
| [GetMaxHealth](GetMaxHealth.md) | Returns the maximum health of the Roly Poly. This value will be between 1.0 and 9999.0. |
| [SetMaxHealth](SetMaxHealth.md) | Sets the maximum health state of the Roly Poly. * MaxHealth will be clamped between 1.0 and 9999.0. * Current health sta |
| [Heal](Heal.md) | Heal the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no healing. Use 'Heal(:healing_ar |
| [HealedEvent](HealedEvent.md) | Signaled when healing is applied to the Roly Poly. |
| [Damage](Damage.md) | Damage the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no damage. Use 'Damage(:damage_ |
| [DamagedEvent](DamagedEvent.md) | Signaled when damage is applied to the Roly Poly. |
| [SetFrightened](SetFrightened.md) | Set the Frightened status of the Roly Poly. * Setting to true will frighten the Roly Poly. * Setting to false will sooth |
