# weighted_loot_entry

> 要約: [weighted_loot_pool](../weighted_loot_pool/README.md)に入れる候補1つ分の、元になる型です。重みと、出る回数の上限を持ちます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/LootPools`

## 使いどころ
入れる物が1種類のアイテムなら[weighted_loot_entry_item](../weighted_loot_entry_item/README.md)、別の抽選につなげるなら[weighted_loot_entry_pool](../weighted_loot_entry_pool/README.md)を使います。

「剣と盾をセットで出す」のように、1つの候補から何個も出したいときは、この型から派生して`GetEntryValue`を書きます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Armory }
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }

sword := class<concrete>(held_item_template){}
shield := class<concrete>(held_item_template){}

# 剣と盾を一緒に出す候補
sword_and_shield_entry := class(weighted_loot_entry):
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity =
        array{sword{}, shield{}}

# ハズレの候補
blank_entry := class(weighted_loot_entry):
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity =
        array{}

MakePool():weighted_loot_pool =
    Pool := weighted_loot_pool{}
    Pool.AddOption(sword_and_shield_entry{})
    # 4回に3回はハズレ
    Pool.AddOption(blank_entry{WeightCalculator := loot_weight_calculator_fixed{Weight := 3.0}})
    Pool
```

## 動きと注意点
重みが0以下の候補は選ばれません。`Inf`にすると、`MaxSelectionCount`に達するまで必ず選ばれます。`Inf`が複数あるときは先に入れた方です。

`GetEntryValue`が失敗すると、その回は何も出ませんが、引いた回数には数えられます。ハズレを作りたいときは、わざと失敗させるより、例の`blank_entry`のように空の配列を返す候補を足す方が、確率を読みやすくなります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A single option in a `weighted_loot_pool`.
# Holds a selection weight and an optional limit on how many times the entry can be selected in a single call to `SelectLoot`.
# Concrete subclasses define the loot that is returned when the entry is selected.
weighted_loot_entry<public> := class<abstract><unique>:
    @editable
    # Calculates how likely this entry is to be selected, relative to the other entries in the pool.
    # A higher weight makes this entry more likely to be selected. Defaults to a fixed weight of `1.0`.
    WeightCalculator<public>:loot_weight_calculator = external {}

    @editable_number(int) {MinValue := option {0}}
    # The maximum number of times this entry can be selected in a single call to the owning pool's `SelectLoot`.
    # A value of `false` is unlimited. A value of `0` means this entry is never selected.
    MaxSelectionCount<public>:?type {_X:int where 0 <= _X} = external {}

    # Selects this entry and returns its loot, counting the selection against `MaxSelectionCount`.
    # Fails if this entry has no selections remaining. `GetEntryValue` failing returns an empty array.
    SelectAndDecrementCount<final><public>(Context:loot_context)<transacts><decides>:[]entity = external {}

    # Instantiates and returns a set of entities when this entry is selected. Override per new entry type.
    # Fails if no loot can be produced.
    GetEntryValue<protected>(Context:loot_context)<transacts><decides>:[]entity
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `WeightCalculator` | `loot_weight_calculator` | 出やすさ。決めなければ1.0です。 |
| `MaxSelectionCount` | `?type {_X:int where 0 <= _X}` | 1回の`SelectLoot`で選ばれる上限。`false`なら制限なし、0なら出ません。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SelectAndDecrementCount` | プールが呼びます。選んだ回数を数えながら中身を返し、上限を超えると失敗します。 |
| `GetEntryValue` | 選ばれたときに出す物を返します。派生クラスで書きます。 |
