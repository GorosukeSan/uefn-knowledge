# loot_roll_calculator_fixed

> 要約: すべての `loot_context` に対して同じ選択回数を返す `loot_roll_calculator`。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `loot_roll_calculator` that returns the same number of selections for every `loot_context`.
loot_roll_calculator_fixed<public> := class<final>(loot_roll_calculator):
    @editable_number(int) {MinValue := option {0}}
    # The number of selections returned by `GetRollCount`.
    Rolls<public>:type {_X:int where 0 <= _X} = external {}

    # Returns `Rolls`, ignoring `Context`.
    GetRollCount<override><final>(Context:loot_context)<transacts>:int = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Rolls` `@editable` | `Rolls<public>:type {_X:int where 0 <= _X} = external {}` | The number of selections returned by `GetRollCount`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetRollCount](GetRollCount.md) | Returns `Rolls`, ignoring `Context`. |

## 注意点
- 実験的（`@experimental`）な機能。
