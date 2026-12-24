# weighted_loot_entry_pool

> 要約: 選ばれたら、中にある別のプールでもう一度抽選する候補です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/LootPools`

## 使いどころ
「まずレアリティを決めて、その中から武器を決める」という2段階の抽選に使います。1段目は出やすさだけ、2段目は中身だけを考えればよいので、武器を足しても全体の確率は変わりません。

```verse
Weapons := weighted_loot_pool{}
Weapons.AddOption(weighted_loot_entry_item{EntityType := assault_rifle_template})
Weapons.AddOption(weighted_loot_entry_item{EntityType := shotgun_template})

Chest := weighted_loot_pool{}
Chest.AddOption(weighted_loot_entry_item:
    EntityType := pistol_template
    WeightCalculator := loot_weight_calculator_fixed{Weight := 9.0}
)
Chest.AddOption(weighted_loot_entry_pool{Pool := Weapons})
```

`Pool`を決めないと空のプールになり、選ばれても何も出ません。それでも引いた回数には数えられます（v44.00）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `weighted_loot_entry` that returns the loot selected from a nested `loot_pool`.
weighted_loot_entry_pool<public> := class<concrete>(weighted_loot_entry):
    @editable
    # The nested `loot_pool` to select from when this entry is selected. Defaults to an empty `weighted_loot_pool`.
    Pool<public>:loot_pool = external {}

    # Returns the result of `Pool.SelectLoot`.
    # Fails if `Pool.SelectLoot` fails.
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Pool` | `loot_pool` | 選ばれたときに抽選するプール。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetEntryValue` | 中のプールの抽選結果を返します。中が失敗すると失敗します。 |

## 関連
- [weighted_loot_entry（重みと上限）](../weighted_loot_entry/README.md)
