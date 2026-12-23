# loot_weight_calculator_fixed

> 要約: すべての `loot_context` に対して同じウェイトを返す `loot_weight_calculator`。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `loot_weight_calculator` that returns the same weight for every `loot_context`.
loot_weight_calculator_fixed<public> := class<final>(loot_weight_calculator):
    @editable_number(float) {MinValue := option {0.000000}}
    # The weight returned by `GetWeight`.
    Weight<public>:type {_X:float where 0.000000 <= _X, _X <= Inf} = external {}

    # Returns `Weight`, ignoring `Context`.
    GetWeight<override><final>(Context:loot_context)<transacts>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Weight` `@editable` | `Weight<public>:type {_X:float where 0.000000 <= _X, _X <= Inf} = external {}` | The weight returned by `GetWeight`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetWeight](GetWeight.md) | Returns `Weight`, ignoring `Context`. |

## 注意点
- 実験的（`@experimental`）な機能。
