# weighted_loot_entry_item

> 要約: 「このアイテムが、この重みで出る」という候補です。抽選ではこれを一番よく使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/LootPools`

## 使いどころ
`EntityType`に出したいプレハブの型を入れて、[weighted_loot_pool](../weighted_loot_pool/README.md)の`AddOption`へ渡します。

```verse
weighted_loot_entry_item:
    EntityType := pistol_template
    WeightCalculator := loot_weight_calculator_fixed{Weight := 3.0}
    MaxSelectionCount := option{1}
```

渡すのは型なので、`{}`は付けません。選ばれるたびに、新しいentityが初期値のまま1つ作られます。威力やレアリティを変えたい場合は、受け取ってから設定するか、設定済みのプレハブを用意します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `weighted_loot_entry` that returns a new instance of `EntityType` when selected.
weighted_loot_entry_item<public> := class<concrete>(weighted_loot_entry):
    @editable
    # The type of `entity` to instantiate when this entry is selected.
    EntityType<public>:castable_concrete_subtype(entity) = external {}

    # Returns an array containing one new instance of `EntityType`, constructed with default values.
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `EntityType` | `castable_concrete_subtype(entity)` | 出すアイテムの型。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetEntryValue` | 新しいアイテムを1つ作って返します。プールが呼びます。 |

## 関連
- [weighted_loot_entry（重みと上限）](../weighted_loot_entry/README.md)
