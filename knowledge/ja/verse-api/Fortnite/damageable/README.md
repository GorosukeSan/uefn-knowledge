# damageable

> 要約: ダメージを受けられる Fortnite オブジェクトが実装するインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Implemented by Fortnite objects that can be damaged.
damageable<native><public> := interface<epic_internal>:
    # Damage the `damageable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no damage.
    # Use `Damage(:damage_args):void` when damage is being applied from a known instigator and source.
    Damage<public>(Amount:float):void

    # Damage the `damageable` object by `Args.Amount`. Setting `Amount` to less than 0 will cause no damage.
    Damage<public>(Args:damage_args):void

    # Signaled when damage is applied to the `damageable` object.
    DamagedEvent<public>():listenable(damage_result)
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Damage](Damage.md) | Damage the `damageable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no damage. Use `Damag |
| [DamagedEvent](DamagedEvent.md) | Signaled when damage is applied to the `damageable` object. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
