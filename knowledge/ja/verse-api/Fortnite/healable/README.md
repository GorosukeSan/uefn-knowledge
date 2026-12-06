# healable

> 要約: 回復を受けられる Fortnite オブジェクトが実装するインターフェース。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Implemented by Fortnite objects that can be healed.
healable<native><public> := interface<epic_internal>:
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Heal](Heal.md) | Heal the `healable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no healing. Use `Heal(:he |
| [HealedEvent](HealedEvent.md) | Signaled when healing is applied to the `healable` object. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
