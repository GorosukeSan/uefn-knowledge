# healthful

> 要約: 体力の状態を持ち、倒されうる Fortnite オブジェクトが実装するインターフェース。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Implemented by Fortnite objects that have health state and can be eliminated.
healthful<native><public> := interface<epic_internal>:
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetHealth](GetHealth.md) | Returns the health state of the object. This value will be between 0.0 and `GetMaxHealth` |
| [SetHealth](SetHealth.md) | Sets the health state of the object to `Health`. * Health state will be clamped between 1.0 and `GetMaxHealth`. * Health |
| [GetMaxHealth](GetMaxHealth.md) | Returns the maximum health of the object. This value will be between 1.0 and Inf. |
| [SetMaxHealth](SetMaxHealth.md) | Sets the maximum health state of the object. * MaxHealth will be clamped between 1.0 and Inf. * Current health state wil |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
