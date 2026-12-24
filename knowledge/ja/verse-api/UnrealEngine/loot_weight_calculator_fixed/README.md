# loot_weight_calculator_fixed

> 要約: いつも同じ重みを返す、一番簡単な決め方です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/LootPools`

## 使いどころ
候補の`WeightCalculator`に`loot_weight_calculator_fixed{Weight := 3.0}`のように入れます。何も入れない候補は重み1.0として扱われるので、基準にする候補には書かなくてもかまいません。

重みはほかの候補との比です。0にした候補は6回引いても出ませんでした（v44.00）。一時的に出したくない物は、候補を消さずに0にできます。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Weight` | `type {_X:float where 0.000000 <= _X, _X <= Inf}` | 重み。0以上で、`Inf`も入れられます。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetWeight` | `Weight`をそのまま返します。 |
